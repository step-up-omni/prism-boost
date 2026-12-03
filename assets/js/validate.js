// Content-pack validation shared by the browser app and tools/validate-content.mjs.
import { GRADES, SKILL_IDS } from "./config.js";

const TYPES = ["mcq", "true_false", "gap_fill", "order", "match", "speak", "write"];
const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const bi = (v) => v && isStr(v.en) && isStr(v.ar);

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
    if (s.passage && !(isStr(s.passage.text) || isStr(s.passage.audioText) || isStr(s.passage.audioSrc))) e.push(`${at}.passage is empty`);
    if (pack.skill === "listening" && !(s.passage && (isStr(s.passage.audioText) || isStr(s.passage.audioSrc)))) e.push(`${at}: listening sets need passage.audioText or passage.audioSrc`);
    if (!Array.isArray(s.items) || !s.items.length) { e.push(`${at}.items must be non-empty`); return; }
    s.items.forEach((it, ii) => {
      const p = `${at}.items[${ii}]`;
      if (!TYPES.includes(it.type)) { e.push(`${p}.type must be one of ${TYPES.join(", ")}`); return; }
      if (!isStr(it.prompt) && it.type !== "match") e.push(`${p}.prompt is required`);
      if (it.type === "mcq" || it.type === "gap_fill") {
        if (!Array.isArray(it.options) || it.options.length < 2 || !it.options.every(isStr)) e.push(`${p}.options needs 2+ strings`);
        else if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer >= it.options.length) e.push(`${p}.answer must be a valid option index`);
        else if (new Set(it.options).size !== it.options.length) e.push(`${p}.options must be unique`);
      }
      if (it.type === "true_false" && typeof it.answer !== "boolean") e.push(`${p}.answer must be true or false`);
      if (it.type === "order") {
        if (!Array.isArray(it.answer) || it.answer.length < 2 || !it.answer.every(isStr)) e.push(`${p}.answer needs 2+ tokens in the correct order`);
      }
      if (it.type === "match") {
        if (!Array.isArray(it.pairs) || it.pairs.length < 2 || !it.pairs.every((x) => Array.isArray(x) && x.length === 2 && x.every(isStr))) e.push(`${p}.pairs needs 2+ [left, right] pairs`);
      }
      if (it.feedback != null && !(typeof it.feedback === "object" && ["correct", "wrong"].every((k) => it.feedback[k] == null || isStr(it.feedback[k])))) e.push(`${p}.feedback must be {correct?, wrong?} strings`);
      if (it.tips != null && !(Array.isArray(it.tips) && it.tips.length && it.tips.every(isStr))) e.push(`${p}.tips must be a non-empty array of strings`);
      if (it.type === "speak" && !isStr(it.model)) e.push(`${p}.model (sentence to say) is required`);
      if (it.type === "write") {
        if (!Array.isArray(it.checklist) || !it.checklist.length) e.push(`${p}.checklist is required`);
        if (it.minWords != null && !(Number.isInteger(it.minWords) && it.minWords > 0)) e.push(`${p}.minWords must be a positive integer`);
      }
    });
  });
  return e;
}
