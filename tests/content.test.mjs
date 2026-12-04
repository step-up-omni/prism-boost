// Quality gates for the Term 1 bank. These do not replace human review; they catch what a machine can.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePack } from "../assets/js/validate.js";
import { GRADES, SKILL_IDS } from "../assets/js/config.js";
import { OBJECTIVE } from "../assets/js/boost-session.js";

const manifest = JSON.parse(readFileSync(new URL("../content/manifest.json", import.meta.url), "utf8"));
const load = (g, s) => JSON.parse(readFileSync(new URL(`../content/g${g}/${s}.json`, import.meta.url), "utf8"));
const packs = GRADES.flatMap((g) => SKILL_IDS.map((s) => ({ g, s, p: load(g, s) })));
const all = packs.flatMap(({ g, s, p }) => p.sets.flatMap((set) => set.items.map((it, k) => ({ g, s, set, it, k }))));
const textOf = (it) => [it.prompt, it.options, it.answer, it.pairs, it.items, it.tokens, it.model, it.frame, it.choices, it.explain, it.fix, it.passage && (it.passage.text || it.passage.audioText)].flat(3).filter((x) => typeof x === "string").join(" ");

test("exactly 432 activities: 18 paths × 3 levels × 2 sessions × 4", () => {
  assert.equal(packs.length, 18);
  for (const { g, s, p } of packs) {
    assert.deepEqual(p.sets.map((x) => x.level), [1, 1, 2, 2, 3, 3], `g${g}/${s} levels`);
    assert.ok(p.sets.every((x) => x.items.length === 4), `g${g}/${s} 4 per session`);
  }
  assert.equal(all.length, 432);
  assert.equal(packs.reduce((n, x) => n + x.p.sets.length, 0), 108, "108 sessions");
});
test("every pack is valid, human-reviewed and approved in the manifest (both are required to go live)", () => {
  for (const { g, s, p } of packs) {
    assert.deepEqual(validatePack(p, { grade: g, skill: s }), [], `g${g}/${s}`);
    assert.equal(p.status, "reviewed");
    assert.deepEqual(manifest.packs[`g${g}/${s}`], { status: "approved" });
  }
});
test("no duplicate activities (ids or content)", () => {
  const ids = new Set(), sig = new Map();
  for (const x of all) {
    assert.ok(!ids.has(x.it.id), `duplicate id ${x.it.id}`); ids.add(x.it.id);
    const key = textOf(x.it).toLowerCase().replace(/\s+/g, " ");
    assert.ok(!sig.has(key), `duplicate content: ${x.it.id} = ${sig.get(key)}`); sig.set(key, x.it.id);
  }
  // Session focus is never repeated inside a pack.
  for (const { g, s, p } of packs) assert.equal(new Set(p.sets.map((x) => x.session.en)).size, 6, `g${g}/${s} sessions distinct`);
});
test("each session follows Discover → Play → Master with a lesson", () => {
  for (const { g, s, p } of packs) for (const set of p.sets) {
    assert.ok(set.lesson && set.lesson.example, `${g}/${s}/${set.id} lesson`);
    assert.ok(OBJECTIVE.includes(set.items[0].type), `${g}/${s}/${set.id} Discover must be objective (diagnostic)`);
    if (["speaking", "writing-prompt"].includes(s)) assert.ok(["speak", "write"].includes(set.items[3].type), `${s} Master is productive`);
    else assert.ok(OBJECTIVE.includes(set.items[3].type), `${s} Master is objective`);
  }
});
test("objective items teach: Arabic hint + English explanation; Play items have a separate recovery", () => {
  const ar = /[؀-ۿ]/;
  for (const { g, s, set, it, k } of all) {
    if (!OBJECTIVE.includes(it.type)) continue;
    assert.ok(ar.test(it.hint || ""), `${it.id} hint in Arabic`);
    assert.ok(it.explain && it.explain.length >= 20 && !/^Answer:/i.test(it.explain), `${it.id} explain teaches`);
    if (k > 0 && k < 3) {
      assert.ok(it.recovery, `${it.id} play item needs recovery`);
      assert.notEqual(textOf(it.recovery), textOf(it), `${it.id} recovery is a new item`);
    }
    if (it.options) {
      assert.equal(new Set(it.options.map((o) => o.toLowerCase().trim())).size, it.options.length, `${it.id} distinct options`);
      assert.ok(it.options.length >= 3, `${it.id} at least 3 options (guessing ≤ 33%)`);
    }
    if (it.type === "gap_fill") assert.ok(it.prompt.includes("___"), `${it.id} gap`);
  }
});
test("answer positions are balanced after build", () => {
  const pos = [0, 0, 0]; for (const { it } of all) if (it.options && it.options.length === 3) pos[it.answer]++;
  const total = pos.reduce((a, b) => a + b, 0);
  for (const n of pos) assert.ok(n / total > 0.22 && n / total < 0.45, `position balance ${pos}`);
});
test("British spelling", () => {
  const us = /\b(color|colors|favorite|center|organize|organized|organizing|realize|recognize|practice (?:speaking|reading|every)|program(?!me)|neighbor|behavior|traveled|traveling|theater|gray|apologize|meter|liter|catalog|mom|vacation|cookie|candy|soccer|garbage|apartment|elevator|gasoline|zip code)\b/i;
  for (const { it } of all) assert.ok(!us.test(textOf(it)), `${it.id}: ${textOf(it).match(us)}`);
});
test("cultural and values screen", () => {
  const banned = /\b(pork|bacon|ham|pig|wine|beer|alcohol|pub|bar|casino|gambl\w*|bet|lottery|boyfriend|girlfriend|dating|date night|kiss|christmas|easter|halloween|valentine|disco|nightclub|horoscope|magic spell|gun|kill|fight)\b/i;
  for (const { it } of all) assert.ok(!banned.test(textOf(it)), `${it.id}: ${textOf(it).match(banned)}`);
});
test("no prompt asks for real personal data", () => {
  const pii = /\b(real name|surname|full name|home address|your address|phone number|email address|password is)\b/i;
  for (const { it } of all) assert.ok(!pii.test(it.prompt), it.id);
});
test("tasks that need names or personal details require made-up data", () => {
  const needsData = /\b(introduce yourself|note|email|invite a friend|a good friend|someone you admire)\b/i;
  for (const { it } of all) if (["speak", "write"].includes(it.type) && needsData.test(it.prompt))
    assert.ok(/made-up|imaginary|invented/i.test(it.prompt), `${it.id}: ${it.prompt}`);
});
test("no formal-email practice: emails are friendly and use Best wishes / Take care / See you soon", () => {
  for (const { it } of all) if (["speak", "write"].includes(it.type) && /email/i.test(it.prompt)) {
    assert.ok(!/Dear (Mr|Ms|Sir|Madam)|Yours (sincerely|faithfully)|I am writing to/i.test(it.model), it.id);
    if (/short email|informal email/i.test(it.prompt)) assert.ok(/(Best wishes|Take care|See you soon),/.test(it.model), it.id);
  }
});
test("speaking/writing never gate on word count and always offer a checklist + model", () => {
  for (const { it } of all) if (["speak", "write"].includes(it.type)) {
    assert.ok(it.checklist.length >= 2 && it.model);
    assert.equal(it.minWords, undefined, `${it.id} minWords not used as a quality gate`);
  }
});
test("friendly correspondence only: no formal letter phrases anywhere in the bank, recovery tasks included", () => {
  const strings = (o) => (typeof o === "string" ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === "object" ? Object.values(o).flatMap(strings) : []);
  const formal = /Dear (Mr|Mrs|Ms|Sir|Madam)\b|Yours (sincerely|faithfully)|To whom it may concern|I am writing to (complain|request|ask|apply)/i;
  for (const { g, s, p } of packs) for (const t of strings(p)) assert.ok(!formal.test(t), `g${g}/${s}: ${t}`);
});
test("letter and email models put the greeting, message, closing and name on separate lines", () => {
  for (const { it } of all) if (it.type === "write" && /\b(note|email)\b/i.test(it.prompt) && /^(Hi|Hello|Dear) /.test(it.model)) {
    assert.ok(/^(Hi|Hello|Dear) [^\n]+,\n/.test(it.model), `${it.id}: greeting on its own line`);
    if (/(Best wishes|Take care|See you soon|Thanks),/.test(it.model)) assert.ok(/(Best wishes|Take care|See you soon|Thanks),\n[^\n]+$/.test(it.model), `${it.id}: closing then name on its own line`);
  }
});
test("every recovery task keeps a valid answer and option hints that match its options", () => {
  for (const { it } of all) for (const x of [it, it.recovery].filter(Boolean)) {
    if (Array.isArray(x.options) && Number.isInteger(x.answer)) assert.ok(x.answer >= 0 && x.answer < x.options.length, x.id || `${it.id}/recovery`);
    for (const k of Object.keys(x.optionHints || {})) assert.ok((x.options || []).includes(k), `${it.id}: hint key ${k}`);
    if (x.icons) assert.ok(x.icons.length === x.options.length && x.icons.every(Boolean), `${it.id}: icons`);
  }
});
test("no literal dotted keys (e.g. \"passage.audioText\") in any activity or recovery task", () => {
  const walk = (o, at) => { if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { assert.ok(Array.isArray(o) || !k.includes("."), `${at}: key ${k}`); walk(v, `${at}.${k}`); } };
  for (const { g, s, p } of packs) walk(p, `g${g}/${s}`);
});
