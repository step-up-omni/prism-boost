// Content-pack validation shared by the browser app and tools/validate-content.mjs.
import { GRADES, SKILL_IDS } from "./config.js";

const TYPES = ["mcq", "true_false", "gap_fill", "order", "match", "categorize", "spot", "speak", "write"];
const OBJ = ["mcq", "true_false", "gap_fill", "order", "match", "categorize", "spot"];
const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const bi = (v) => v && isStr(v.en) && isStr(v.ar);
const strs = (a, n = 1) => Array.isArray(a) && a.length >= n && a.every(isStr);

function checkItem(it, p, e, { nested = false } = {}) {
  if (!it || !TYPES.includes(it.type)) { e.push(`${p}.type must be one of ${TYPES.join(", ")}`); return; }
  if (!isStr(it.prompt)) e.push(`${p}.prompt is required`);
  if (it.type === "mcq" || it.type === "gap_fill") {
    if (!strs(it.options, 2)) e.push(`${p}.options needs 2+ strings`);
    else if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= it.options.length) e.push(`${p}.answer must be a valid option index`);
    else if (new Set(it.options.map((o) => o.toLowerCase())).size !== it.options.length) e.push(`${p}.options must be unique`);
    if (it.icons != null && !(Array.isArray(it.icons) && it.icons.length === (it.options || []).length)) e.push(`${p}.icons must match options`);
    if (it.optionHints != null) for (const k of Object.keys(it.optionHints)) if (!(it.options || []).includes(k)) e.push(`${p}.optionHints key "${k}" is not an option`);
  }
  if (it.type === "true_false" && typeof it.answer !== "boolean") e.push(`${p}.answer must be true or false`);
  if (it.type === "order" && !strs(it.answer, 2)) e.push(`${p}.answer needs 2+ tokens in the correct order`);
  if (it.type === "match" && !(Array.isArray(it.pairs) && it.pairs.length >= 3 && it.pairs.every((x) => strs(x, 2) && x.length === 2))) e.push(`${p}.pairs needs 3+ [left, right] pairs`);
  if (it.type === "match" && it.pairs && new Set(it.pairs.map((x) => x[1])).size !== it.pairs.length) e.push(`${p}.pairs right side must be unique`);
  if (it.type === "categorize") {
    if (!strs(it.categories, 2)) e.push(`${p}.categories needs 2+ strings`);
    if (!(Array.isArray(it.items) && it.items.length >= 4 && it.items.every((x) => Array.isArray(x) && isStr(x[0]) && Number.isInteger(x[1]) && x[1] >= 0 && x[1] < (it.categories || []).length))) e.push(`${p}.items needs 4+ [text, categoryIndex]`);
    else for (let c = 0; c < it.categories.length; c++) if (!it.items.some((x) => x[1] === c)) e.push(`${p}: category ${c} has no items`);
  }
  if (it.type === "spot" && !(strs(it.tokens, 3) && Number.isInteger(it.answer) && it.answer >= 0 && it.answer < it.tokens.length && isStr(it.fix))) e.push(`${p} spot needs tokens, answer index and fix`);
  if (it.type === "speak") {
    if (!isStr(it.model)) e.push(`${p}.model (sentence to say) is required`);
    if (!["repeat", "swap", "free"].includes(it.mode)) e.push(`${p}.mode must be repeat, swap or free`);
    if (!strs(it.checklist, 2)) e.push(`${p}.checklist needs 2+ self-check points`);
    if (it.mode === "swap" && !(isStr(it.frame) && it.frame.includes("___") && strs(it.choices, 2))) e.push(`${p}: swap needs frame with ___ and 2+ choices`);
  }
  if (it.type === "write") {
    if (!strs(it.checklist, 2)) e.push(`${p}.checklist needs 2+ points`);
    if (!isStr(it.model)) e.push(`${p}.model is required (one example to compare)`);
    if (it.minWords != null && !(Number.isInteger(it.minWords) && it.minWords > 0)) e.push(`${p}.minWords must be a positive integer`);
  }
  if (it.feedback != null && !(typeof it.feedback === "object" && ["correct", "wrong"].every((k) => it.feedback[k] == null || isStr(it.feedback[k])))) e.push(`${p}.feedback must be {correct?, wrong?} strings`);
  if (it.tips != null && !strs(it.tips)) e.push(`${p}.tips must be a non-empty array of strings`);
  if (it.passage != null && !(isStr(it.passage.text) || isStr(it.passage.audioText) || isStr(it.passage.audioSrc))) e.push(`${p}.passage is empty`);
  if (OBJ.includes(it.type) && !nested && !isStr(it.explain)) e.push(`${p}.explain is required for objective items`);
  if (it.recovery != null) {
    if (nested) e.push(`${p}.recovery cannot be nested`);
    else if (!OBJ.includes(it.recovery.type)) e.push(`${p}.recovery must be an objective item`);
    else checkItem(it.recovery, `${p}.recovery`, e, { nested: true });
  }
}

export function validatePack(pack, expect = {}) {
  const e = [];
  if (!pack || typeof pack !== "object") return ["pack is not an object"];
  if (pack.schemaVersion !== 1) e.push("schemaVersion must be 1");
  if (!GRADES.includes(pack.grade)) e.push("grade must be 7, 8 or 9");
  if (!SKILL_IDS.includes(pack.skill)) e.push(`skill must be one of ${SKILL_IDS.join(", ")}`);
  if (expect.grade && pack.grade !== expect.grade) e.push(`grade ${pack.grade} does not match file location (${expect.grade})`);
  if (expect.skill && pack.skill !== expect.skill) e.push(`skill ${pack.skill} does not match file location (${expect.skill})`);
  if (!bi(pack.title)) e.push("title needs en and ar");
  if (!isStr(pack.curriculumRef)) e.push("curriculumRef is required (unit / lesson reference)");
  if (!["draft", "reviewed"].includes(pack.status)) e.push('status must be "draft" or "reviewed"');
  if (!Array.isArray(pack.learn) || !pack.learn.length || !pack.learn.every(bi)) e.push("learn needs at least one {en, ar} card");
  if (!Array.isArray(pack.sets) || !pack.sets.length) { e.push("sets must be a non-empty array"); return e; }
  const ids = new Set();
  pack.sets.forEach((s, si) => {
    const at = `sets[${si}]`;
    if (!isStr(s.id) || ids.has(s.id)) e.push(`${at}.id missing or duplicated`); else ids.add(s.id);
    if (![1, 2, 3].includes(s.level)) e.push(`${at}.level must be 1, 2 or 3`);
    if (!bi(s.title)) e.push(`${at}.title needs en and ar`);
    if (s.session != null && !bi(s.session)) e.push(`${at}.session needs en and ar`);
    if (s.lesson != null && !(bi(s.lesson) && isStr(s.lesson.example))) e.push(`${at}.lesson needs en, ar and example`);
    if (s.passage && !(isStr(s.passage.text) || isStr(s.passage.audioText) || isStr(s.passage.audioSrc))) e.push(`${at}.passage is empty`);
    if (!Array.isArray(s.items) || !s.items.length) { e.push(`${at}.items must be non-empty`); return; }
    s.items.forEach((it, ii) => {
      checkItem(it, `${at}.items[${ii}]`, e);
      if (pack.skill === "listening" && OBJ.includes(it.type)) {
        const src = it.passage || s.passage;
        if (!(src && (isStr(src.audioText) || isStr(src.audioSrc)))) e.push(`${at}.items[${ii}]: listening items need passage.audioText or passage.audioSrc`);
      }
    });
    if (pack.skill === "listening" && !s.items.some((it) => it.passage) && !(s.passage && (isStr(s.passage.audioText) || isStr(s.passage.audioSrc)))) e.push(`${at}: listening sets need passage.audioText or passage.audioSrc`);
  });
  return e;
}
