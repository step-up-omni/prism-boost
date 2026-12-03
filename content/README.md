# Prism Boost — Content bank

The engine never changes when content changes. Each of the 18 paths is one JSON file:

```
content/g7/listening.json      content/g8/listening.json      content/g9/listening.json
content/g7/speaking.json       …                              …
content/g7/comprehension.json
content/g7/vocabulary.json
content/g7/grammar.json
content/g7/writing-prompt.json
```

The link from Skill Prism `?grade=8&skill=comprehension` opens `content/g8/comprehension.json`.
If the file is missing or fails validation, the student sees «قريبًا» — the link never breaks.

## Publishing a pack
1. Add `content/g<grade>/<skill>.json` (format: `docs/example-pack.json`).
2. Run `npm run validate` (Node 18+, no installs) — fix every error it reports.
3. Mark it in `content/manifest.json`: `"packs": { "g8/comprehension": true }`.

## Pack format (schemaVersion 1)
| Field | Rule |
|---|---|
| `grade`, `skill` | must match the file location |
| `title` | `{ "en", "ar" }` |
| `curriculumRef` | required — the term / unit / lesson the pack is aligned to |
| `status` | `"draft"` or `"reviewed"` (pedagogical + language review done) |
| `learn` | 1+ short strategy cards `{ "en", "ar" }` (the **Learn** step) |
| `sets` | 1+ sets, `level` 1–3 (played easiest first), unique `id` |
| `passage` | optional `text`, `audioText` (read aloud by the browser), or `audioSrc` (file under `content/`). Listening sets require `audioText` or `audioSrc`. |

Item types (the **Play** step, instant feedback):
`mcq`, `true_false`, `gap_fill` (scored) · `order`, `match` (scored) · `speak` (model + optional word matching + self-check) · `write` (word count + checklist + model answer).

Optional on any item: `feedback: { "correct", "wrong" }` (the `wrong` text is shown as a hint before the second try) and `explain` (shown after the answer — quote the clue or state the rule, never just "Answer: X"). `tips`: on `speak`, short advice; on `write`, sentence starters the student can tap.

Feedback and scoring: options are shuffled on every visit. `mcq` / `gap_fill` allow one more try after a hint (1 point first try, ½ point second try); `match` loses ¼ point per wrong pairing; `speak` and `write` are self-checked practice and are not scored. Stars: ≥85 % → 3, ≥60 % → 2, otherwise 1.

## Privacy
No accounts, no tracking, no personal data. Links carry only grade and skill. Progress stars stay on the student's own device (localStorage); written answers are never saved or sent.

**Speaking:** the microphone tool is optional and starts only after the student reads a notice and taps «موافق، جرّب». The notice says that the browser sends the voice to its own speech service (e.g. Google or Apple) to turn it into text, and that Prism Boost does not record or store it. The result is shown as *words recognised out of the model's words* — it is rough word matching, **not** a pronunciation assessment, and it does not affect stars.

**Achievement card:** a PNG drawn on the device with grade, skill and stars only (no name, no score details, no link parameters).
