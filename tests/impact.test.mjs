import { test } from "node:test";
import assert from "node:assert/strict";
import { parseImpact, summarise, dataLine, parseLine, checksum, message, SESSION_IDS } from "../assets/js/impact.js";

const base = { grade: 8, skill: "grammar", session: "grow-1", status: "mastered", independent: 3, helped: 0, recoveryDone: 1, recoveryNeeded: 1, final: "I", self: "-", code: "G8-K3Q9F", attempt: "7KQ2", objective: 4 };

test("deep links: session + code are optional and validated; the 18 base links still parse as before", () => {
  assert.deepEqual(parseImpact("?grade=8&skill=grammar", 8), { session: null, code: null, fileKey: null });
  assert.deepEqual(parseImpact("?grade=8&skill=grammar&session=grow-1&code=G8-K3Q9F", 8), { session: "grow-1", code: "G8-K3Q9F", fileKey: null });
  assert.deepEqual(parseImpact("?level=rise&session=2", 9), { session: "rise-2", code: null, fileKey: null });
  assert.equal(parseImpact("?session=grow-9").session, null);
  assert.equal(parseImpact("?code=G7-K3Q9F", 8).code, null, "code from another grade is ignored");
  assert.equal(parseImpact("?code=<script>", 8).code, null);
  assert.equal(parseImpact("?code=Ali%20Ahmed", 8).code, null, "names are never accepted as codes");
});
test("summary separates independent, helped, recovery, final and self-review", () => {
  const r = summarise([
    { phase: "discover", type: "mcq", firstCorrect: true, correct: true, supported: false },
    { phase: "play", type: "mcq", firstCorrect: false, correct: true, supported: true },
    { phase: "recovery", type: "mcq", firstCorrect: true, correct: true, supported: true },
    { phase: "play", type: "gap_fill", firstCorrect: true, correct: true, supported: false },
    { phase: "master", type: "spot", firstCorrect: false, correct: true, supported: true }]);
  assert.deepEqual([r.objective, r.independent, r.helped, r.recoveryDone, r.final, r.self], [4, 2, 2, 1, "H", "-"]);
  const p = summarise([{ phase: "discover", type: "mcq", firstCorrect: true, correct: true }, { phase: "play", type: "speak", reviewed: true }, { phase: "master", type: "speak", reviewed: false }]);
  assert.deepEqual([p.final, p.self, p.productive], ["N", "N", true]);
});
test("data line round-trips, is one line with no spaces, and detects edits", () => {
  const l = dataLine(base);
  assert.ok(!/\s/.test(l) && l.startsWith("PBR1|") && l.split("|").length === 14);
  assert.equal(parseLine("hello " + l).valid, true);
  assert.equal(parseLine(l.replace("|3|0|", "|4|0|")).valid, false, "edited count breaks the checksum");
  assert.equal(parseLine(l.slice(0, -6)), null, "truncated line is rejected");
  assert.equal(parseLine("no data here"), null);
  for (const s of SESSION_IDS) assert.equal(parseLine(dataLine({ ...base, session: s })).valid, true);
});
test("message is a single line and never contains personal data fields", () => {
  const m = message(base, "إتقان مستقل");
  assert.ok(!m.includes("\n")); assert.ok(m.includes("‖ PBR1|"));
  assert.ok(message({ ...base, code: null }, "x").includes("PBR1|NOCODE|"));
});
test("checksum matches the Excel reference value", () => { assert.equal(checksum(base), 26); });

// ---------- work-file key (PBR2) ----------
const fkBase = { ...base, fileKey: "K7M2Q9" };
test("file key: read only with a valid code, validated against the Skill Prism alphabet", () => {
  assert.deepEqual(parseImpact("?session=grow-1&code=G8-K3Q9F&fk=k7m2q9", 8), { session: "grow-1", code: "G8-K3Q9F", fileKey: "K7M2Q9" });
  assert.equal(parseImpact("?code=G8-K3Q9F&fk=K7M2Q0", 8).fileKey, null, "0 is not in the alphabet");
  assert.equal(parseImpact("?code=G8-K3Q9F&fk=K7M2Q", 8).fileKey, null, "5 characters");
  assert.equal(parseImpact("?code=G8-K3Q9F&fk=<b>xx", 8).fileKey, null);
  assert.equal(parseImpact("?fk=K7M2Q9", 8).fileKey, null, "no code → no key");
});
test("PBR2 line carries the key, round-trips, and its checksum covers the key", () => {
  const l = dataLine(fkBase);
  assert.ok(l.startsWith("PBR2|G8-K3Q9F|K7M2Q9|8|") && l.split("|").length === 15 && !/\s/.test(l));
  const p = parseLine("x " + l); assert.equal(p.valid, true); assert.equal(p.fileKey, "K7M2Q9"); assert.equal(p.version, "PBR2");
  assert.equal(parseLine(l.replace("|K7M2Q9|", "|K7M2Q8|")).valid, false, "changing the key breaks the checksum");
  assert.equal(parseLine(l.replace("|K7M2Q9|", "|")), null, "removing the key makes the line incomplete");
  assert.equal(checksum(fkBase), 41, "reference value shared with the Excel workbook (SP-IMPACT 1.5)");
});
test("links without fk keep emitting PBR1 exactly as before (backward compatible)", () => {
  assert.equal(dataLine(base), dataLine({ ...base, fileKey: null }));
  assert.ok(dataLine(base).startsWith("PBR1|"));
  assert.ok(dataLine({ ...base, code: null, fileKey: "K7M2Q9" }).startsWith("PBR1|NOCODE|"), "no code → no key in the line");
  assert.ok(message(fkBase, "إتقان مستقل").includes("‖ PBR2|G8-K3Q9F|K7M2Q9|"));
});
