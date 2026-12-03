# Prism Boost — Small steps. Brighter skills.

Interactive English skill remediation for Grades 7–9. Powered by **Skill Prism**, by Step Up Omni.
**Learn · Play · Shine** — one link, no sign-in, no app to install.

## How it works
- Static web app for **GitHub Pages** only — no Firebase, database, accounts, APIs or paid services.
- 18 paths: grades `7 | 8 | 9` × skills `listening · speaking · comprehension · vocabulary · grammar · writing-prompt`.
- Direct links used by Skill Prism: `https://<pages-url>/?grade=8&skill=comprehension`
- Links carry no names, marks or personal data. Progress stars stay on the device only.

## Structure
| Path | Purpose |
|---|---|
| `index.html`, `assets/` | the engine (router, activity renderers, Learn → Play → Shine flow) |
| `content/` | the content bank — one JSON pack per path, plus `manifest.json` (see `content/README.md`) |
| `docs/example-pack.json` | format illustration (placeholders only, not teaching content) |
| `tools/validate-content.mjs` | validates every pack before publishing |
| `tests/` | engine tests (`npm test`) |

Content can be updated without touching the engine or the Skill Prism links. A path without a pack shows «قريبًا».

## Develop
```
npm test            # engine tests (Node 18+, no installs)
npm run validate    # content checks
npm run serve       # http://localhost:8080/?grade=8&skill=grammar
```

Publishing to GitHub Pages and merging to `main` happen only with the owner's approval.
