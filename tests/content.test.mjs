import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePack } from "../assets/js/validate.js";
import { GRADES, SKILL_IDS } from "../assets/js/config.js";

const manifest = JSON.parse(readFileSync(new URL("../content/manifest.json", import.meta.url), "utf8"));
const load = (g, s) => JSON.parse(readFileSync(new URL(`../content/g${g}/${s}.json`, import.meta.url), "utf8"));

for (const g of GRADES) for (const s of SKILL_IDS) {
  test(`g${g}/${s}: listed, valid, three levels`, () => {
    assert.equal(manifest.packs[`g${g}/${s}`], true);
    const p = load(g, s);
    assert.deepEqual(validatePack(p, { grade: g, skill: s }), []);
    assert.deepEqual(p.sets.map((x) => x.level), [1, 2, 3]);
    assert.ok(p.learn.length >= 2, "at least two learn cards");
    for (const set of p.sets) for (const it of set.items) {
      if (it.type === "match") assert.ok(it.pairs.length >= 3, "match needs 3+ pairs");
      if (["mcq", "gap_fill"].includes(it.type)) assert.ok(it.explain && !/^Answer:/.test(it.explain), `explain teaches: ${it.prompt}`);
      if (it.type === "speak") assert.ok(!/real name|your name/i.test(it.prompt) || /made-up/i.test(it.prompt), "no personal data prompts");
    }
  });
}
test("bank has 108 activities across 18 paths", () => {
  let n = 0; for (const g of GRADES) for (const s of SKILL_IDS) n += load(g, s).sets.reduce((a, x) => a + x.items.length, 0);
  assert.equal(n, 108);
});
