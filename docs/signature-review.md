# Prism Boost — Signature Edition: review and test report

Branch `content/term1-remediation`. All 18 packs remain **draft**: students see «قريبًا» until the owner approves.
Reviewers open any path with `&preview=1`, for example `?grade=8&skill=grammar&preview=1`.

## 1. What changed
| Area | Before (6ccd4dd / ea0b123) | Now |
|---|---|---|
| Content | 108 activities, 6 per path | **432 activities**, 24 per path, 3 levels × 2 sessions × 4 (= **108 sessions**), plus **162 separately written recovery tasks** |
| Journey | Learn → Play → Shine over the whole path | **Discover → Learn → Play → Master → Shine** per short session; path map with a recommended next session |
| `boost-session.js` | planner + evaluator (not used by the app) | kept and extended, **now drives `app.js`**: fair statuses, recommendation rules, attempt cap, recovery |
| Errors | hint + second try | hint linked to the error (per option where useful) → second try → explanation with a new example → **recovery task** → supported ≠ independent |
| Interaction types | mcq, gap, true/false, order, match, speak, write | + **categorize**, **spot the mistake**, order as lines (events / ideas), picture choice, speaking modes repeat / swap / free, writing with hideable help |
| Progress | stars from score | **mastered / supported / completed / self-reviewed** — speaking and writing never get mastery stars |
| Visual | burgundy theme | **Prism Power**: inline-SVG glass prism whose spectrum lights up with progress, five-colour phase rail, SVG skill icons, calm transitions, Reduce Motion, light mode |
| Card | 1 star card | portrait card with prism and spectrum, session status in English and Arabic, no personal data, shared via the phone's share menu or saved on the device (no server) |
| Governance | manifest `true` = live | listing ≠ approval: live only when manifest `approved` **and** pack `reviewed`; validator enforces it |

## 2. Session design and progression rules
- **Discover** (activity 1): diagnostic, one attempt, answer and explanation shown. Wrong → the Learn screen opens the extra example automatically; right → Learn says it is a quick reminder.
- **Learn**: rule in English and Arabic, example (listenable), optional extra example.
- **Play** (activities 2–3): wrong first try → Arabic hint linked to the error (option-specific for grammar) → second try. Then the answer is revealed with the concept and a *new* example. If the first try was wrong, a **short recovery task** (different item, same idea) follows; Next stays locked until it is answered. Recovery tasks are never nested (no loops).
- **Master** (activity 4): a new context (new clip / text / sentence). A hint and a second try are allowed, but any help makes it "supported".
- **Shine** statuses (`evaluateSession`):
  - **Independently demonstrated mastery** ★★★ — Master right first time without help **and** at least half of Play right first time.
  - **Practised with support** ★★ — finished with at least one correct answer, but help was needed.
  - **Activity completed** ★ — finished, no correct answers yet.
  - **Self-reviewed practice** (no stars) — speaking / writing session with every checklist point ticked. The app says these skills depend on the student's or teacher's review. An incomplete checklist = "completed", also without stars.
- **Transitions** (`recommend`): sessions in order Start 1 → Start 2 → Grow 1 … A session is done when its best result is *mastered* or *self-reviewed*. Otherwise it is recommended again — **at most 2 attempts**, then the path moves on and keeps the "supported" result for a conversation with the teacher. Students may open any session from the map at any time (no locks, no timer).
- **Length**: about 3–5 minutes per session (4 short activities plus a mini-lesson). This is an estimate; no time limit is set.

## 3. Pedagogical, linguistic and cultural review
**Method.** I wrote and reviewed every activity, re-read each answer key against its distractors, and ran automated gates (section 5). Automated gates do not replace a human review; the bank stays draft for your review.

**The original 108 were re-reviewed first.** 29 prompts were kept, all revised; the others were rewritten or replaced inside the new sessions. Earlier corrections stay fixed (clean ≠ dirty; "not late" ≠ early; ambiguous distractors).

**Corrections made during this round**
| Item | Problem | Fix |
|---|---|---|
| G8 Grammar comparatives | "The Arabian oryx is faster than a camel" is not reliably true | "A plane is faster than a train." |
| G9 Vocabulary precise word | "nicer" could also complete the sentence | the sentence now gives the evidence: "20 minutes instead of 40" → *shorter* |
| G9 Reading purpose | "In 1972 it almost disappeared" was inaccurate | "By 1972 it had disappeared from the wild, but it was later saved." |
| G9 Reading reference | falcon speed claim exaggerated | "more than 80 kilometres per hour" |
| G7 Grammar have/has | match with two identical "have" answers (ambiguous) | changed to categorize have / has |
| G7 Listening routine | the question named Mariam but the clip didn't | the clip now starts "Hi, I'm Mariam." |
| G7 Listening | emoji clocks showed 7:00 for 7:15 | misleading pictures removed; pictures kept only where they help |

**Linguistic.** British English throughout (colour, favourite, organise, centre, practise as a verb, petrol station, car park, revise, timetable, "Yours sincerely"). Every gap has one grammatical answer; distractors are real learner errors (e.g. *studyed*, *goed*, *more large*, *Although…, but*). Arabic hints and lessons use Modern Standard Arabic and were proofread for grammar and spelling.

**Progression differs by grade, not only difficulty.** G7 works on core forms and literal detail (be/have, routines, finding details). G8 works on past narrative, comparison, instructions, inference from context and fact versus opinion. G9 works on present perfect and passive, the speaker's or writer's purpose, reference words, comparing texts, summarising, and formal and persuasive writing.

**Cultural and values check.** The themes are family, school, honesty, cooperation, volunteering, Ramadan giving, the environment, and Gulf heritage: Al Zubarah Fort, pearl diving and the *fattam*, Sadu weaving, Arabic coffee, dates, falcons, the Arabian oryx and Souq Waqif. Names are Arab and gender roles are neutral. There are no inappropriate topics, and an automated screen backs this up. Speaking and writing prompts never ask for real personal data; students use a made-up name and age.

## 4. Privacy and speaking
- No accounts, database, analytics or external requests; the tests confirm **0 requests outside the site**.
- The device stores only session statuses, for example `pb2:g8:grammar → {"start-1":{"attempts":1,"best":"mastered","last":"mastered"}}`. Answers and writing are not stored.
- **Microphone**: off by default. It starts only after a consent notice, and "No, thanks" is respected. The notice says the browser may send the voice to its provider's speech service and that Prism Boost does not record it. The result reads "the browser recognised X of Y words" with a clear statement that **this is rough word matching, not pronunciation assessment**. It never affects progress.
- **Listening audio** is synthetic speech from the student's browser, and the page says so. The transcript appears after answering; it opens immediately if there is no voice.

## 5. Evidence (all in `docs/evidence/`)
| Gate | Result | Evidence |
|---|---|---|
| 1 Exact count | 432 activities · 108 sessions · 18 paths · 162 recovery tasks; no duplicate ids or content | `tests/content.test.mjs`, `docs/content-map.md` |
| 2 Answer keys / distractors | validator plus tests: valid index, 3 options per question (guessing ≤ 33%), unique options, balanced answer positions; manual review | `npm test`, section 3 |
| 3 British English | automated US-spelling screen (0 hits) plus manual review | `content.test.mjs` |
| 4 Arabic | every hint contains Arabic; manual proofreading | `content.test.mjs` |
| 5 Culture and values | banned-topic screen (0 hits) plus manual review | `content.test.mjs` |
| 6 Transitions | unit tests: mastery advances, practice is capped at 2 attempts, best result kept | `tests/boost-session.test.mjs` |
| 7 Right / wrong / second try / hint / recovery | played in every path: one session per path with errors (hint checked, Next locked until recovery done) | `e2e_desktop.log`, `e2e_mobile.log` |
| 8 Fair progress | expected status checked on all 216 played sessions; productive sessions never show stars | same logs |
| 9 All 18 paths, phone and desktop | 108 sessions on desktop 1280×900 and 108 on iPhone 13, 0 failures | same logs |
| 10 Links | 18/18 direct links → «قريبًا» for students (drafts hidden); 5 invalid links → notice | same logs |
| 11 No mic / no voice | listening shows transcript and notice; speaking completes by self-check | `a11y.log`, `no_tts_listening.jpg`, `no_mic_speaking.jpg` |
| 12 Errors / scrolling / speed | 0 console errors; no horizontal scroll on any mobile screen; home loads in about 0.1 s locally | logs |
| 13 Accessibility and keyboard | axe-core WCAG 2 A/AA: **0 violations** on home, map, Discover, Learn, Play, Shine. Three full sessions done keyboard-only. Colours adjusted to ≥ 4.5:1 | `a11y.log` |
| 14 Visual | real screenshots on desktop and phone, plus the card | `docs/evidence/*.jpg` |
| 15 Not testable here | see section 6 | — |

The full runs above came before two final wording fixes (G8 grammar comparatives, G9 vocabulary precise word); both paths were re-run on desktop and phone (`e2e_retest_*.log`).

## 6. Limits and what was not tested
- **Real devices:** tested in Chromium (desktop and iPhone 13 emulation), not on physical iPhones, Android phones or Safari. Still to check: the native share menu, synthetic voices per device, and Safari's speech recognition.
- **Real speech recognition** was simulated; the provider service was not called.
- **Session length (3–5 min)** is an estimate, not measured with students.
- **Low-power mode** is chosen automatically from browser hints (memory, CPU, data saver) or `?lite=1`; it was not measured on a real low-end phone.
- **Human review:** the bank is original and carefully reviewed, but it should still be read by a second English teacher before approval.
- Pictures are emoji, used only where they help understanding. There are no recorded human voices.

## 7. Requirements versus delivery
| Requirement | Status |
|---|---|
| 432 original activities, 18 × 24, 3 levels × 8, sessions of 4 | ✅ proven by tests |
| Real variety, no name/option swaps | ✅ 108 distinct session topics; duplicate gate; 9 interaction types |
| Grade progression, G9 not a harder copy of G7 | ✅ different sub-skills per grade (section 3) |
| British English, MSA Arabic, Islamic and Gulf values, no childishness | ✅ manual review plus automated screens; a second human review is recommended |
| No ambiguous answers; feedback explains the concept | ✅ (fixes listed) |
| Discover → Learn → Play → Master → Shine, about 3–5 min, no timer | ✅ (duration estimated) |
| `boost-session.js` used and corrected | ✅ integrated in `app.js`; extended with tests |
| Smart Error Recovery 1–5, no endless loop | ✅ |
| Six distinct experiences | ✅ Sound Explorer · Speak with Confidence · Reading Detective · Word Builder · Grammar Lab · Writing Studio |
| Prism Power visual identity, mobile, Reduce Motion, light mode, no heavy libraries | ✅ pure SVG / CSS; 0 dependencies |
| Fair progress (4 states), stronger card without personal data, share or save locally | ✅ |
| Governance: draft, listing ≠ approval, links unchanged, no tracking, no database, no login | ✅ |
| No merge to main, no Pages, no publishing | ✅ nothing merged or published |
