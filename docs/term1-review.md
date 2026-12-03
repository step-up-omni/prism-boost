# Term 1 remediation bank — review notes

Source: `docs/term1-draft-bank.json` (commit c2b083f, 108 activities / 18 paths). It is now split into
`content/g{7,8,9}/{listening,speaking,comprehension,vocabulary,grammar,writing-prompt}.json` and all 18 are listed in
`content/manifest.json`. The single-file draft was removed so there is one source of truth. Every pack keeps
`status: "draft"` until the owner approves it.

## Content corrections
- **G7 Vocabulary L1 match:** `clean → dirty` was an opposite inside a "words and meanings" task → `clean → not dirty`.
- **G7 Vocabulary L1 MCQ:** "A person who is not late is ___ (early)" was inaccurate (not late = on time) → "Salem arrives before the lesson starts. He is ___."
- **G9 Vocabulary L1:** distractor "journey" could also complete "Learning a new skill can be a ___" → "window".
- **G8 Vocabulary L2:** distractor "collect" could fit "The bus will ___ at eight" → "borrow".
- **G7 Listening L2:** "Mariam helps her mother" → "her family" (neutral roles).
- **All match items** now have 3 pairs (with 2 pairs the second was solved automatically).

## Pedagogy and feedback
- "Answer: X." explanations replaced: listening/comprehension quote the clue sentence; grammar states the rule then the full sentence; vocabulary gives the full sentence and the word's meaning.
- Wrong-answer hints before a second try (e.g. "Look at the subject and the time words, then try again.").
- Grammar items became `gap_fill`; two Learn cards per pack (strategy + a skill/grade-specific rule for grammar).
- Level names Start / Grow / Rise (انطلق / تقدّم / ارتقِ) — "Shine" is kept for the results screen only.
- Writing: specific 4-point checklist per level (task, sentence count / linking words, capitals and full stops, spelling) and tap-to-insert sentence starters; the model is shown as "one example, not the only answer".
- Speaking: tips, slower model playback, and prompts that use a made-up name and age (no personal data).

## Cultural and linguistic check
Names (Ali, Mariam, Fahad, Noura, Khalid, Aisha …), themes (family, heritage, environment, reading, school life) and
examples are appropriate for Gulf students and not tied to any national textbook. British spelling is consistent
(colour, organise, tyre, favourite). All 108 answer keys were re-checked.

## Engine changes
Option shuffling (the draft had answer position 1 in 31 of 63 MCQs), hint + second try, partial credit, progress counter
and level-up banner, listening replay at normal / slower speed with the transcript available after answering (shown
immediately when the browser has no speech voice), speaking consent gate and word-matching disclaimer, shareable
achievement card, larger touch targets and focus outlines.

## Tests
- `npm test` — 26 tests (router, validator, all 18 packs: listed, valid, 3 levels, 2+ Learn cards, 3+ pairs, teaching explanations, 108 activities).
- `npm run validate` — 18 packs, 0 errors.
- Playwright (Chromium, desktop 1280×900 and iPhone 13): every path played from Learn to Shine via its direct link, hint/retry path, match,
  speaking consent (no recognition before consent or after "No"), writing word-count gate, share card PNG, invalid links → notice,
  no horizontal scroll on mobile, localStorage holds only `{best: stars}`, 0 console errors.
- Not testable here: real speech recognition and voices on student devices, and the native share sheet on iOS/Android (the fallback image + save button was tested).
