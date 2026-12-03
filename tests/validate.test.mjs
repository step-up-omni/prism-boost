import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePack } from "../assets/js/validate.js";

const example = JSON.parse(readFileSync(new URL("../docs/example-pack.json", import.meta.url), "utf8"));
test("documented example pack is valid", () => assert.deepEqual(validatePack(example, { grade: 8, skill: "comprehension" }), []));
test("detects wrong location, bad answers and missing curriculum reference", () => {
  const bad = structuredClone(example);
  bad.curriculumRef = ""; bad.sets[0].items[0].answer = 9; bad.sets[0].items[1].answer = "yes";
  const e = validatePack(bad, { grade: 9, skill: "grammar" }).join(" | ");
  for (const s of ["grade 8 does not match", "skill comprehension does not match", "curriculumRef", "valid option index", "true or false"]) assert.ok(e.includes(s), s);
});
test("listening sets require audio", () => {
  const l = structuredClone(example); l.skill = "listening";
  assert.ok(validatePack(l).some((x) => x.includes("listening sets need")));
});
