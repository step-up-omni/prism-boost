// Pure URL parsing — no DOM access, unit-tested in /tests.
import { GRADES, SKILL_IDS } from "./config.js";

export function parseRoute(search) {
  const params = new URLSearchParams(search || "");
  const rawGrade = (params.get("grade") || "").trim();
  const rawSkill = (params.get("skill") || "").trim().toLowerCase();
  if (!rawGrade && !rawSkill) return { view: "home", errors: [] };
  const errors = [];
  const grade = Number(rawGrade);
  if (!/^\d+$/.test(rawGrade) || !GRADES.includes(grade)) errors.push("grade");
  if (!SKILL_IDS.includes(rawSkill)) errors.push("skill");
  if (errors.length) return { view: "home", errors, rawGrade, rawSkill };
  return { view: "path", grade, skill: rawSkill, errors: [] };
}

export function pathLink(grade, skill) {
  return `?grade=${encodeURIComponent(grade)}&skill=${encodeURIComponent(skill)}`;
}
