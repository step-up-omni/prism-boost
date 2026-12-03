# Prism Boost — Small steps. Brighter skills.

Interactive English skill remediation for Grades 7–9. Powered by **Skill Prism**, by Step Up Omni.
**Discover · Learn · Play · Master · Shine** — short sessions of about 3–5 minutes, one link, no sign-in, no app to install.

## How it works
- Static web app for **GitHub Pages** only — no Firebase, database, accounts, APIs or paid services.
- 18 paths: grades `7 | 8 | 9` × skills `listening · speaking · comprehension · vocabulary · grammar · writing-prompt`.
- Live site: https://step-up-omni.github.io/prism-boost/
- Direct links used by Skill Prism: `https://step-up-omni.github.io/prism-boost/?grade=8&skill=comprehension` (grades 7–9 × listening, speaking, comprehension, vocabulary, grammar, writing-prompt)
- 432 activities: 18 paths × 3 levels (Start / Grow / Rise) × 2 sessions × 4 activities = 108 sessions.
- Six experiences: Sound Explorer, Speak with Confidence, Reading Detective, Word Builder, Grammar Lab, Writing Studio.
- Smart Error Recovery: hint linked to the error → second try → explanation with a new example → short remedial task.
- Prism Power visual identity: inline-SVG glass prism, spectrum lights up with progress; light mode for low-power devices and Reduce Motion.
- Links carry no names, marks or personal data. Only session statuses stay on the device.
- Governance: all 18 packs were reviewed and **approved** by the owner on 2026-12-03 (manifest `approved` + pack `reviewed`). A pack set back to draft shows «قريبًا» again (see `content/README.md`). Reviewers: add `&preview=1`.

## Structure
| Path | Purpose |
|---|---|
| `index.html`, `assets/` | the engine: router, activity renderers (`activities.js`), session logic (`boost-session.js`), Prism Power UI (`app.js`, `icons.js`, `app.css`) |
| `content/` | the content bank — one JSON pack per path, plus `manifest.json` (see `content/README.md`) |
| `docs/example-pack.json` | format illustration (placeholders only, not teaching content) |
| `tools/validate-content.mjs` | validates every pack before publishing |
| `tests/` | engine, session-logic and content quality-gate tests (`npm test`) |
| `docs/signature-review.md` | pedagogical, linguistic and cultural review, progression rules, test evidence |

Content can be updated without touching the engine or the Skill Prism links. A path without a pack shows «قريبًا».

## Develop
```
npm test            # engine tests (Node 18+, no installs)
npm run validate    # content checks
npm run serve       # http://localhost:8080/?grade=8&skill=grammar
```

Published from `main` to GitHub Pages with the owner's approval (see `docs/final-release.md`). Further changes go through a branch and the owner's review.
