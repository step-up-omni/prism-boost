# Prism Boost — final approval and production release

Approved by the owner on 2026-12-03. Built on top of the branch head, which includes commit `5e44f1f` ("Clarify past time in passive practice and recovery"). That commit's wording is kept: *"The prizes ___ given to the best teams yesterday."* and *"The windows ___ broken in the storm last night."*

- **Site:** https://step-up-omni.github.io/prism-boost/
- **Base link for Prism Info:** `https://step-up-omni.github.io/prism-boost/`

## 1. Informal emails replace formal emails
| Path / session | Before | Now |
|---|---|---|
| G8 Writing · session 6 | "A short email" to a **teacher** (Dear Ms…, I am writing to ask…) | **"A short email to a friend"**: Hi + name → Thank you for your email / How are you? → one piece of news → **Take care, / See you soon, / Best wishes,** |
| G9 Writing · session 4 | "A formal request" to the principal (I would be grateful…, Yours sincerely) | **"An informal email: invitation"**: thank the friend → news → invitation with when and where → friendly ending. Includes a polite way to decline. |
| G9 Vocabulary · session 6 | "Formal and informal words" (receive, assist, request, Yours sincerely) | **"Words for friendly emails"**: Hi …, How are you?, Thank you for your email, Take care, Best wishes, See you soon |

Scope: **friendly correspondence only — greeting, message and friendly closing** (المراسلات الودّية فقط: التحية، متن الرسالة، وخاتمة ودّية). Models, hints, distractors and checklists were rewritten to match; after the 2026-12 pedagogical review no formal phrase remains anywhere in the bank, not even as a distractor, and a test enforces this for every string including recovery tasks. Letter and email models put the greeting, message, closing and name on separate lines. A test now fails if an email task's model uses *Dear Sir/Madam*, *Yours sincerely/faithfully* or *I am writing to*. Every short or informal email model must end with *Best wishes,*, *Take care,* or *See you soon,*.

## 2. Corrections from the full manual review
I read all 594 activities (432 main + 162 recovery) in their source, including prompts, options, answer keys, hints, explanations, models and audio scripts.

| Where | Problem | Fix |
|---|---|---|
| G7 Reading · recovery (aunt's lemons) | distractor "in a farm" (wrong preposition) | "on a farm" |
| G7 Reading · recovery (Reem) | "Reem forgot her lunch, so she shared her friend's sandwich": unclear who *she* / *her* is | "Reem forgot her lunch, so her friend Huda shared a sandwich with Reem." → "Why did Huda share a sandwich with Reem?" |
| G8 Vocabulary · feelings (Reem) | "proud" vs "jealous": both possible from the text | added evidence: "Reem smiled and hugged her sister"; distractors are now *scared* / *bored* |
| G7 Reading · recovery (Mona) | red cheeks could mean *angry* as well as *embarrassed* | added context (forgot her poem in front of the class); *angry* removed |
| G7 Writing · and/but | "Ali plays football ___ his sister plays basketball": *but* also possible | "Ali likes football ___ he likes basketball, too." |
| G7 Writing · build a sentence | "clean and bright" / "bright and clean": two correct orders | "My classroom has big windows." (one order) |
| G7 Vocabulary · morning order | wash face / get dressed could swap | wake up → get up → get dressed → leave home (fixed sequence) |
| G9 Writing · persuasive order | two reasons could swap | the second reason starts with "Also," |
| G9 Writing · problem–solution | "However" could also fit grammatically | distractor changed to "Although" |
| G9 Vocabulary · watch/see | "We saw the match on TV" is also acceptable | distractors are now *heard* / *looked* |
| G8 Vocabulary · passenger | a pilot also "travels on a plane" | "A person who pays for a ticket to travel…" |
| G7 Listening · recovery (neighbour) | answer "Yes, he is" but the audio never says the neighbour is male | "Our neighbour, Mr Jassim, is friendly…" → "Is Mr Jassim friendly?" |
| G7 Vocabulary · fruit/vegetable | cucumber is botanically a fruit | carrot |
| G8 Reading · fact/opinion | "Souq Waqif opens in the afternoon" is not accurate | facts now: it is in the centre of Doha; it has spice shops and small restaurants |
| G8 Vocabulary · endangered | "Turtles are endangered" (too general) | "Sea turtles are…" |
| G8 Grammar · lesson | "Doha Tower is one of the tallest buildings here" (unneeded claim) | "This is the tallest building in our town." |
| G8 Vocabulary · Sadu | "a traditional Bedouin ___ of weaving" (awkward) | "Sadu weaving is a traditional Bedouin ___." |
| G7 Listening · club time | odd distractor "4:13" | "4:15" |
| G8 Listening · recovery | "DVD" (dated); "a towel" offered as the answer to "instead of a towel" | "library book"; distractor "a cap" |
| G9 Listening · pharmacy | "cough medicine… take two tablets" | "cough tablets" |

## 3. Made-up names and details are required
Every task that asks for personal details now requires made-up data: introducing yourself (a made-up name **and** age), notes, emails, inviting a friend, and describing a friend. Describing a room or a weekend may be real or imaginary. Notes and emails say "Never write your real address or phone number." A new test fails if any speaking or writing task of this kind does not require made-up data.

## 4. Simplicity and support
- The email sessions use short, fixed phrases and one piece of news, and every task has a model and sentence starters.
- Each session stays at 4 activities with a mini-lesson; there is no timer, and errors lead to a hint, a second try and a recovery task.
- No new features were added. Design, the session journey, fair progress, privacy and the 18 direct links are unchanged.

## 5. Governance change
All 18 packs: manifest `{ "status": "approved" }` + pack `"status": "reviewed"`. The validator still enforces that both must agree.

## 6. Tests after the corrections
| Check | Result | Evidence |
|---|---|---|
| Unit, content and quality gates (`npm test`) | 31/31 pass, including the 2 new gates (made-up data; no formal emails) | `tests/` |
| Validator (`npm run validate`) | 18 packs, 0 errors, 18 approved | — |
| Counts | 432 activities + 162 recovery = 594; 108 sessions; 18 paths | `docs/content-map.md` |
| Local e2e in student mode (no preview), desktop + iPhone 13 | 108 + 108 sessions played; 18/18 links live; 5/5 invalid links show the notice | `evidence/e2e_release_*.log` |
| **Published site** e2e, desktop + iPhone 13 | **all checks passed**: 18/18 direct links open the live path (6 sessions, **no «قريبًا»**, no draft banner); 216 sessions played (errors, hints and recovery included); card generated; storage holds statuses only; 0 external requests; 0 console errors; no horizontal scroll on phone | `evidence/e2e_live_site_*.log`, `evidence/live_*.jpg` |

The first local release run flagged «قريبًا» on the home page. It was a false positive: the word appears inside «تقريبًا» ("about 3 to 5 minutes"). The check now matches the standalone word, and the rerun passed (`evidence/e2e_release_links_recheck_*.log`).

## 7. Publishing
- `main` was fast-forwarded to the approved commit (no merge conflicts; `main` held only the initial commit).
- GitHub Pages is served from the `gh-pages` branch (same commit as `main`); the "pages build and deployment" workflow succeeded.
- Links for Skill Prism are unchanged: `https://step-up-omni.github.io/prism-boost/?grade=<7|8|9>&skill=<listening|speaking|comprehension|vocabulary|grammar|writing-prompt>`

## 8. Remaining limits
- Tested in Chromium (desktop and iPhone 13 emulation), not on physical phones or Safari.
- Speech recognition is not part of the pupil release. Browser voices and the phone share menu vary by device: check the British voice, the text fallback and line breaks on the school's devices.
- Session length (3–5 min) is an estimate, not measured with students.
- Future updates: change `main`, then update `gh-pages` to the same commit; GitHub republishes automatically.
