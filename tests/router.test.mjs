import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRoute, pathLink } from "../assets/js/router.js";
import { SKILL_IDS, GRADES, packPath } from "../assets/js/config.js";

test("all 18 Skill Prism links resolve to a path", () => {
  for (const g of GRADES) for (const s of SKILL_IDS) {
    const r = parseRoute(pathLink(g, s));
    assert.deepEqual([r.view, r.grade, r.skill], ["path", g, s]);
    assert.equal(packPath(g, s), `content/g${g}/${s}.json`);
  }
  assert.equal(GRADES.length * SKILL_IDS.length, 18);
});
test("skill ids match Skill Prism exactly", () => {
  assert.deepEqual(SKILL_IDS, ["listening", "speaking", "comprehension", "vocabulary", "grammar", "writing-prompt"]);
});
test("tolerates case and spaces in skill", () => {
  assert.equal(parseRoute("?grade=8&skill= Comprehension ").skill, "comprehension");
});
test("invalid links fall back to home with errors, never crash", () => {
  assert.deepEqual(parseRoute("").errors, []);
  assert.deepEqual(parseRoute("?grade=10&skill=grammar").errors, ["grade"]);
  assert.deepEqual(parseRoute("?grade=8&skill=writing").errors, ["skill"]);
  assert.deepEqual(parseRoute("?grade=8.5&skill=xyz").errors, ["grade", "skill"]);
  assert.equal(parseRoute("?grade=8&skill=grammar&name=Ali").view, "path");
});
