// Prism Impact — follow-up links and the return message read by Skill Prism (Excel).
// Privacy: a follow-up code is a random-looking token made inside the teacher's Excel file. It carries no name,
// mark or personal data, and Prism Boost never stores it (it lives only in the link the student opened).
// Integrity: the checksum only catches broken or partly copied messages. It is NOT tamper-proof: without a
// central server, a determined student could edit a message. Teachers should treat results as practice evidence.
import { SKILL_IDS, GRADES } from "./config.js";
import { OBJECTIVE, PRODUCTIVE } from "./boost-session.js";

export const DATA_VERSION = "PBR1";       // link without a file key (legacy, still fully supported)
export const DATA_VERSION_FK = "PBR2";    // link carries the teacher work-file key (&fk=…): the result can only be counted in that file
export const SESSION_IDS = ["start-1", "start-2", "grow-1", "grow-2", "rise-1", "rise-2"];
export const STATUS_IDS = ["mastered", "supported", "completed", "self"];
export const FINAL_IDS = ["I", "H", "X", "R", "N"]; // Independent · with Help · not correct · Reviewed (self) · Not reviewed
export const SELF_IDS = ["Y", "N", "-"];
export const CODE_RE = /^G[789]-[0-9A-Z]{5}(-[2-9])?$/;
// Work-file key: 6 characters from the Skill Prism alphabet (no 0/1/I/O). It identifies the teacher's FILE, not the
// student, and it is not a secret or an anti-forgery measure — it only stops results being counted in another file.
export const FILE_KEY_RE = /^[2-9A-HJ-NP-Z]{6}$/;

// ?session=grow-1 (or ?level=grow&session=1), ?code=G8-K3Q9F and ?fk=K7M2Q9. Invalid values are ignored, never shown.
export function parseImpact(search, grade) {
  const p = new URLSearchParams(search || "");
  let s = (p.get("session") || "").trim().toLowerCase();
  const lv = (p.get("level") || "").trim().toLowerCase();
  if (/^[12]$/.test(s) && ["start", "grow", "rise"].includes(lv)) s = `${lv}-${s}`;
  const session = SESSION_IDS.includes(s) ? s : null;
  const raw = (p.get("code") || "").trim().toUpperCase();
  const code = CODE_RE.test(raw) && (!grade || raw[1] === String(grade)) ? raw : null;
  const fkRaw = (p.get("fk") || "").trim().toUpperCase();
  const fileKey = code && FILE_KEY_RE.test(fkRaw) ? fkRaw : null;   // a key is only meaningful with a follow-up code
  return { session, code, fileKey };
}

// Separate what the student did alone, what needed help, and the recovery work.
export function summarise(records) {
  const main = records.filter((r) => r.phase !== "recovery");
  const obj = main.filter((r) => OBJECTIVE.includes(r.type));
  const prod = main.filter((r) => PRODUCTIVE.includes(r.type));
  const independent = obj.filter((r) => r.firstCorrect === true && !r.supported).length;
  const helped = obj.filter((r) => r.correct && !(r.firstCorrect === true && !r.supported)).length;
  const rec = records.filter((r) => r.phase === "recovery");
  const master = main.find((r) => r.phase === "master");
  let final = "X";
  if (master && PRODUCTIVE.includes(master.type)) final = master.reviewed ? "R" : "N";
  else if (master) final = master.firstCorrect === true && !master.supported ? "I" : master.correct ? "H" : "X";
  const self = prod.length ? (prod.every((r) => r.reviewed) ? "Y" : "N") : "-";
  return { objective: obj.length, independent, helped, recoveryDone: rec.length, recoveryNeeded: rec.length, final, self, productive: prod.length > 0 };
}

const charSum = (s, n) => { const t = (String(s) + "~".repeat(n)).slice(0, n); let v = 0; for (let i = 0; i < n; i++) v += t.charCodeAt(i) * (i + 1); return v; };
// Same formula is rebuilt in Excel (XImpact sheet). Keep both in step and bump DATA_VERSION if it changes.
export function checksum(f) {
  const v = f.grade * 11 + (SKILL_IDS.indexOf(f.skill) + 1) * 31 + (SESSION_IDS.indexOf(f.session) + 1) * 23 + (STATUS_IDS.indexOf(f.status) + 1) * 29
    + f.independent * 13 + f.helped * 17 + f.recoveryDone * 19 + f.recoveryNeeded * 7 + (FINAL_IDS.indexOf(f.final) + 1) * 5 + (SELF_IDS.indexOf(f.self) + 1) * 3
    + charSum(f.code, 10) + charSum(f.attempt, 4) * 2 + (f.fileKey ? charSum(f.fileKey, 6) * 3 : 0);
  return v % 97;
}
export const newAttemptId = () => {
  const a = new Uint8Array(4); (globalThis.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => (a[i] = Math.random() * 256));
  return Array.from(a, (b) => "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ"[b % 34]).join("");
};

// PBR1|code|grade|skill|session|status|ind|helped|recDone|recNeed|final|self|attempt|check          (no file key)
// PBR2|code|fk|grade|skill|session|status|ind|helped|recDone|recNeed|final|self|attempt|check       (with file key)
// No spaces, one line. The checksum of PBR2 also covers the file key.
export function dataLine(f) {
  const code = f.code || "NOCODE";
  const fk = f.code && f.fileKey && FILE_KEY_RE.test(f.fileKey) ? f.fileKey : null;
  const head = fk ? [DATA_VERSION_FK, code, fk] : [DATA_VERSION, code];
  const parts = [...head, f.grade, f.skill, f.session, f.status, f.independent, f.helped, f.recoveryDone, f.recoveryNeeded, f.final, f.self, f.attempt];
  return parts.join("|") + "|" + checksum({ ...f, code, fileKey: fk });
}
export function parseLine(text) {
  const m = String(text).match(/PBR([12])\|[^\s]+/);
  if (!m) return null;
  let p = m[0].split("|"); const v2 = m[1] === "2";
  if (p.length !== (v2 ? 15 : 14)) return null;
  const fileKey = v2 ? p[2] : null; if (v2) p = [p[0], p[1], ...p.slice(3)];
  const f = { version: v2 ? DATA_VERSION_FK : DATA_VERSION, code: p[1], fileKey, grade: Number(p[2]), skill: p[3], session: p[4], status: p[5], independent: Number(p[6]), helped: Number(p[7]),
    recoveryDone: Number(p[8]), recoveryNeeded: Number(p[9]), final: p[10], self: p[11], attempt: p[12], check: Number(p[13]) };
  f.valid = GRADES.includes(f.grade) && SKILL_IDS.includes(f.skill) && SESSION_IDS.includes(f.session) && STATUS_IDS.includes(f.status) && (!v2 || FILE_KEY_RE.test(fileKey)) && checksum(f) === f.check;
  return f;
}

export const LEVEL_EN = { start: "Start", grow: "Grow", rise: "Rise" };
export const sessionLabel = (id) => { const [lv, n] = id.split("-"); return `${LEVEL_EN[lv]} ${n}`; };
const FINAL_AR = { I: "صحيح دون مساعدة", H: "صحيح بعد مساعدة", X: "لم يُحل بعد", R: "راجعه الطالب بقائمة التحقق", N: "لم تكتمل المراجعة الذاتية" };
export const finalAr = (k) => FINAL_AR[k];

// A short, kind next step. The teacher's Excel file makes the actual decision.
export function adviceAr(f) {
  if (f.productive || f.status === "self") return "أرسل الرسالة إلى معلمك ليراجع عملك؛ فالتحدث والكتابة يحتاجان إلى مراجعة المعلم.";
  return { mastered: "أحسنت! أرسل النتيجة إلى معلمك ليقترح عليك الخطوة الأعلى.",
    supported: "تقدّمت بمساعدة. جلسة أخرى في المستوى نفسه تثبّت الفكرة.",
    completed: "راجع الدرس مرة أخرى، وسيقترح عليك معلمك تدريبًا أبسط أو يساعدك مباشرة." }[f.status];
}

// One line on purpose: pasting a single line into one Excel cell never spills into the rows below.
export function message(f, statusAr) {
  const skill = { listening: "Listening", speaking: "Speaking", comprehension: "Comprehension", vocabulary: "Vocabulary", grammar: "Grammar", "writing-prompt": "Writing Prompt" }[f.skill];
  const parts = [`Prism Boost ✦ نتيجة جلسة`, `الصف ${f.grade}`, skill, sessionLabel(f.session), statusAr];
  if (f.objective) parts.push(`صحيحة دون مساعدة ${f.independent} من ${f.objective}`, `بعد مساعدة ${f.helped}`);
  if (f.recoveryNeeded) parts.push(`أنشطة علاجية مكتملة ${f.recoveryDone} من ${f.recoveryNeeded}`);
  parts.push(`الختامي: ${finalAr(f.final)}`);
  parts.push(f.code ? `رمز المتابعة ${f.code}` : "دون رمز متابعة");
  return parts.join(" · ") + " ‖ " + dataLine(f);
}
