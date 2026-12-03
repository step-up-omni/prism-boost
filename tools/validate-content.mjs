#!/usr/bin/env node
// Validates every content pack and the manifest. Usage: node tools/validate-content.mjs
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { validatePack } from "../assets/js/validate.js";
import { GRADES, SKILL_IDS } from "../assets/js/config.js";

const root = new URL("../content/", import.meta.url).pathname;
let failed = 0, found = 0;
const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));
for (const g of GRADES) {
  const dir = join(root, `g${g}`);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const skill = f.replace(/\.json$/, ""); found++;
    if (!SKILL_IDS.includes(skill)) { console.error(`✗ g${g}/${f}: unknown skill file name`); failed++; continue; }
    let pack; try { pack = JSON.parse(readFileSync(join(dir, f), "utf8")); } catch (e) { console.error(`✗ g${g}/${f}: invalid JSON — ${e.message}`); failed++; continue; }
    const errs = validatePack(pack, { grade: g, skill });
    if (errs.length) { failed++; console.error(`✗ g${g}/${f}\n   - ${errs.join("\n   - ")}`); } else console.log(`✓ g${g}/${f}`);
  }
}
// Governance: listing a pack is not approval. "approved" in the manifest requires "reviewed" in the pack itself.
let approved = 0;
for (const [key, v] of Object.entries(manifest.packs || {})) {
  const [g, s] = key.split("/");
  const file = join(root, g || "", `${s}.json`);
  if (!existsSync(file)) { console.error(`✗ manifest lists ${key} but the file is missing`); failed++; continue; }
  if (!v || typeof v !== "object" || !["draft", "approved"].includes(v.status)) { console.error(`✗ manifest ${key}: use { "status": "draft" | "approved" }`); failed++; continue; }
  if (v.status === "approved") {
    approved++;
    const p = JSON.parse(readFileSync(file, "utf8"));
    if (p.status !== "reviewed") { console.error(`✗ ${key} is approved in the manifest but the pack status is "${p.status}"`); failed++; }
  }
}
console.log(`${approved} pack(s) approved for students; the rest are drafts (preview only).`);
console.log(`${found} pack(s) checked, ${failed} with errors.`);
process.exit(failed ? 1 : 0);
