# Prism Boost — Content bank (Signature Edition)

The engine never changes when content changes. Each of the 18 paths is one JSON file:
`content/g{7,8,9}/{listening,speaking,comprehension,vocabulary,grammar,writing-prompt}.json`.
The link from Skill Prism `?grade=8&skill=comprehension` opens `content/g8/comprehension.json`. Links never change.

## Governance — listed is not approved
| State | Manifest entry | Pack `status` | Students see |
|---|---|---|---|
| Draft | `{ "status": "draft" }` | `"draft"` | «قريبًا» |
| Approved (all 18 now) | `{ "status": "approved" }` | `"reviewed"` | the path |

Both must agree; `npm run validate` fails if the manifest says approved but the pack is not reviewed.
Reviewers open any draft with `&preview=1` (a banner says it is not approved). Never approve a pack without a human pedagogical and language review.

## Structure of a path
24 activities = 3 levels (Start / Grow / Rise) × 2 short sessions × 4 activities.
A session is: **Discover** (item 1, diagnostic) → **Learn** (`lesson`) → **Play** (items 2–3) → **Master** (item 4, a new context) → **Shine**.

| Field | Rule |
|---|---|
| `sets[].session` | `{en, ar}` focus of the session — distinct inside a pack |
| `sets[].lesson` | `{en, ar, example, more}` — `more` opens automatically if Discover was wrong |
| `sets[].passage` | shared text (`text`) or clip (`audioText` / `audioSrc`); an item may have its own `passage` (Master uses a new one) |
| item `hint` | Arabic, linked to the likely error; `optionHints` gives a hint per wrong option |
| item `explain` | English: the concept plus a NEW example — never just "Answer: X" |
| item `recovery` | a separately authored objective item on the same idea (required on Play items of objective skills) |

Types: `mcq` (optional `icons`), `gap_fill`, `true_false`, `order` (`layout: "lines"` for events/ideas), `match` (3+ pairs), `categorize`, `spot` (tap the mistake, `fix`), `speak` (`mode`: repeat / swap / free, `checklist`), `write` (`model`, `checklist`, hideable `tips`).
Options are written in any order and shuffled on screen.

## Fair progress
- Objective sessions: **mastered** (★★★, Master right first time without help + at least half of Play right first time) · **supported** (★★, right with hints / second try / recovery) · **completed** (★).
- Speaking / writing sessions: **self-reviewed** when every checklist point is ticked — no stars, because the app does not assess speech or writing quality. Word count is shown but never used as a quality gate.
- A session that is not mastered is recommended again at most twice; then the path moves on (no endless loop).

## Privacy
No accounts, no tracking, no server. Links carry only grade and skill (plus `preview` for reviewers).
The device stores only session statuses (`pb2:g8:grammar`); answers and writing are never saved or sent.
**Speaking:** the microphone tool is optional and off by default. It starts only after a notice: the browser may send the voice to its provider's speech service (e.g. Google or Apple); Prism Boost does not record or store it. Results are rough word matching, not pronunciation assessment, and never affect progress.
**Achievement card:** a PNG drawn on the device (grade, skill, session, status). No name, no server.
