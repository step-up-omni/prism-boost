// Prism Send — the one-click WhatsApp message of Skill Prism (Excel), built here, in the teacher's browser.
//
// Why this page exists: Excel's HYPERLINK accepts at most 255 characters, far too few for a full Arabic message with one
// tracked training link per skill. Skill Prism therefore links here with a SHORT description of the plan, and this page
// writes the full message and opens WhatsApp on the chosen number with the text ready; the teacher only presses Send.
//
// Privacy: everything travels after «#» (the URL fragment). Browsers never send the fragment to any server, so GitHub
// Pages receives only «GET /prism-boost/send.html» — no number, no code, no plan. Nothing is stored, nothing is fetched,
// no name or mark is ever in the link. The only place the data goes is WhatsApp itself, exactly as with the previous
// wa.me links. The fragment is removed from the address bar before WhatsApp opens.
//
// Safety: the text is a fixed template; the link can only choose a number (digits), a follow-up code, a file key, and up
// to four skill/session pairs from fixed lists. Anything else is rejected, so the page cannot be used to send other text
// or to redirect anywhere but WhatsApp.
//
// Fragment (version 1):  #v=1&p=<digits>&c=<G7-XXXXX>&k=<file key, optional>&m=<skill><session>[.<skill><session>]…
//   skill 1..6 = listening, speaking, comprehension, vocabulary, grammar, writing-prompt (SKILL_IDS order)
//   session 1..6 = start-1, start-2, grow-1, grow-2, rise-1, rise-2 — in priority order (the most needed skill first)
import { SKILL_IDS } from "./config.js";
import { SESSION_IDS, CODE_RE, FILE_KEY_RE } from "./impact.js";

export const SEND_VERSION = "1";
const MAIN = { listening: "L", speaking: "S", comprehension: "R", vocabulary: "R", grammar: "W", "writing-prompt": "W" };
// the message names the main skill only (one plan per main skill); the link itself carries the exact part trained
const MAIN_NAME = { L: { en: "Listening", ar: "الاستماع" }, S: { en: "Speaking", ar: "التحدث" }, R: { en: "Reading", ar: "القراءة" }, W: { en: "Writing", ar: "الكتابة" } };

export function parseSend(hash) {
  const h = String(hash || "").replace(/^#/, "");
  if (!h) return { error: "empty" };
  const p = new URLSearchParams(h);
  if (p.get("v") !== SEND_VERSION) return { error: "version" };
  const phone = (p.get("p") || "").trim();
  if (!/^[1-9]\d{7,14}$/.test(phone)) return { error: "phone" };
  const code = (p.get("c") || "").trim().toUpperCase();
  if (!CODE_RE.test(code)) return { error: "code" };
  const grade = Number(code[1]);
  const kRaw = (p.get("k") || "").trim().toUpperCase();
  if (kRaw && !FILE_KEY_RE.test(kRaw)) return { error: "key" };
  const m = (p.get("m") || "").trim();
  if (!/^[1-6][1-6](\.[1-6][1-6]){0,3}$/.test(m)) return { error: "plan" };
  const items = m.split(".").map((t) => ({ skill: SKILL_IDS[+t[0] - 1], session: SESSION_IDS[+t[1] - 1] }));
  const mains = new Set(items.map((i) => MAIN[i.skill]));
  if (mains.size !== items.length) return { error: "plan" };   // one plan per main skill (at most four)
  return { phone, code, grade, fileKey: kRaw || null, items };
}

// base = the Prism Boost address this page is served from (…/prism-boost/), so the training links always point to the
// same site as this page
export function trainingLink(base, d, it) {
  const u = new URL(base);
  u.search = `?grade=${d.grade}&skill=${it.skill}&session=${it.session}&code=${d.code}` + (d.fileKey ? `&fk=${d.fileKey}` : "");
  u.hash = "";
  return u.toString();
}

export function buildMessage(base, d) {
  const many = d.items.length > 1;
  const L = [];
  L.push("السلام عليكم ورحمة الله وبركاته", "");
  L.push("Prism Boost | تعزيز المهارات", "");
  L.push(many ? "حرصًا على تطوير مهارات الطالب في اللغة الإنجليزية، نرجو تشجيعه على إكمال التدريبات التالية:"
              : "حرصًا على تطوير مهارات الطالب في اللغة الإنجليزية، نرجو تشجيعه على إكمال التدريب التالي:", "");
  // one block per skill, most needed first; the link sits directly under its skill
  for (const it of d.items) { const m = MAIN_NAME[MAIN[it.skill]]; L.push(`${m.en} | ${m.ar}`, trainingLink(base, d, it), ""); }
  L.push(many ? "يرجى إرسال نتيجة كل تدريب بعد إكماله." : "يرجى إرسال نتيجة التدريب بعد إكماله.", "");
  L.push("مع تمنياتنا بدوام التوفيق والتميز.", "");
  L.push("Learn · Play · Shine");
  L.push("قسم اللغة الإنجليزية");
  return L.join("\n");
}

export const whatsappUrl = (d, text) => `https://wa.me/${d.phone}?text=${encodeURIComponent(text)}`;

const ERR = {
  empty: "افتح الإرسال من خلية Prism Boost في ملف Skill Prism.",
  version: "هذا الرابط من إصدار لا تدعمه الصفحة. أعد فتحه من ملف Skill Prism.",
  phone: "رقم الإرسال غير صالح. صحّحه في ملف Skill Prism ثم أعد المحاولة.",
  code: "رمز المتابعة غير صالح. راجع هوية الطالب في ملف Skill Prism.",
  key: "مفتاح الملف غير صالح. أعد فتح الإرسال من ملف Skill Prism.",
  plan: "الرابط ناقص أو معدّل. أعد فتح الإرسال من ملف Skill Prism.",
};

// browser bootstrap (not run under Node tests)
export function run(win) {
  const doc = win.document; const out = doc.getElementById("send");
  const say = (t, cls) => { const p = doc.createElement("p"); p.className = cls || "lead"; p.textContent = t; out.replaceChildren(p); return p; };
  const d = parseSend(win.location.hash);
  if (d.error) { say(ERR[d.error] || ERR.plan, "notice"); try { win.history.replaceState(null, "", win.location.pathname); } catch {} return; }
  const base = new URL("./", win.location.href).toString();
  const text = buildMessage(base, d); const url = whatsappUrl(d, text);
  try { win.history.replaceState(null, "", win.location.pathname); } catch {}   // the number leaves the address bar
  const p = say("…جارٍ فتح WhatsApp والرسالة جاهزة. اضغط «إرسال» في WhatsApp.");
  const a = doc.createElement("a"); a.href = url; a.className = "primary"; a.rel = "noreferrer"; a.textContent = "فتح WhatsApp";
  const note = doc.createElement("p"); note.className = "lead"; note.textContent = "إن لم يُفتح WhatsApp تلقائيًا فاضغط الزر.";
  out.append(a, note); void p;
  win.location.replace(url);
}
