import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePack } from "../assets/js/validate.js";

const example = JSON.parse(readFileSync(new URL("../docs/example-pack.json", import.meta.url), "utf8"));
test("documented example pack is valid", () => assert.deepEqual(validatePack(example, { grade: 8, skill: "comprehension" }), []));
test("detects wrong location, bad answers and missing curriculum reference", () => {
  const bad = structuredClone(example);
  bad.curriculumRef = ""; bad.sets[0].items[0].answer = 9;
  const e = validatePack(bad, { grade: 9, skill: "grammar" }).join(" | ");
  for (const s of ["grade 8 does not match", "skill comprehension does not match", "curriculumRef", "valid option index"]) assert.ok(e.includes(s), s);
});
test("listening items require audio", () => {
  const l = structuredClone(example); l.skill = "listening";
  assert.ok(validatePack(l).some((x) => x.includes("audioText")));
});
test("objective items need an explanation and recovery cannot nest", () => {
  const b = structuredClone(example); delete b.sets[0].items[0].explain; b.sets[0].items[1].recovery.recovery = { type: "mcq" };
  const e = validatePack(b).join(" | ");
  assert.ok(e.includes("explain is required")); assert.ok(e.includes("cannot be nested"));
});
test("swap speaking needs a frame; categorize needs every category used", () => {
  const b = structuredClone(example);
  b.sets[0].items.push({ type: "speak", mode: "swap", prompt: "x", model: "y", checklist: ["a", "b"], frame: "no blank", choices: ["a", "b"] });
  b.sets[0].items[2].items = b.sets[0].items[2].items.map(([t]) => [t, 0]);
  const e = validatePack(b).join(" | ");
  assert.ok(e.includes("swap needs frame")); assert.ok(e.includes("category 1 has no items"));
});
