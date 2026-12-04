# Prism Boost — Visual Elevation & Navigation (branch `feature/visual-elevation`)

## Identity
- `assets/js/prism.js` builds the 3D glass prism: a white beam goes in and five spectrum bands come out.
  - `prismSVG(lit)` lights `lit` of the 5 bands.
  - It is used on the home hero, the Prism Journey, the Shine screen and the leave dialog.
  - `assets/img/prism.svg` is the same prism as a standalone asset, used in the header.
- The six skill icons are reusable local SVG files, `assets/img/skill-*.svg` (128×128, about 2 KB each).

  | Skill | Icon file | Shows |
  |---|---|---|
  | Sound Explorer | `listening` | headphones and waves |
  | Speak with Confidence | `speaking` | microphone |
  | Reading Detective | `comprehension` | book and magnifier |
  | Word Builder | `vocabulary` | letter cubes |
  | Grammar Lab | `grammar` | flask and gear |
  | Writing Studio | `writing` | notebook and pen |

- No external libraries, images or fonts. All text is real HTML text.
- Motion is short and calm: a slow float, bands fading in, and a single refraction on Shine. All of it switches off under `prefers-reduced-motion` and in the lite/calm modes.

## Prism Journey and Prism Power
- The path map shows six crystal stations on a visible path: Start — انطلق, Grow — تقدّم, Rise — ارتقِ.
- Station states:
  - recommended: dashed ring and gentle glow
  - independent mastery: ★, filled skill colour
  - self-review: ✓, green crystal
  - supported: ◆, light crystal
  - completed: ○, pale crystal
- Prism Power is the number of sessions mastered or self-reviewed, scaled to 5 bands.
- The refraction animation plays on Shine only when a session was mastered independently or self-reviewed. "Supported" and "completed" never trigger it, and the wording never treats completion as mastery.
- `recommend()`, `recordAttempt()` and `evaluateSession()` are unchanged. The scoring and availability logic is untouched.

## Navigation
- Back — رجوع and Home — الرئيسية appear on the path map and on every session screen: Discover, Learn, Play, recovery, Master and Shine.
- Back from a session goes to the path map. Back from the path map goes home. Home goes to the home page.
- A session is one browser-history entry above the path map, so the browser or phone Back button behaves the same way. This includes direct Impact links (`&session=&code=`).
- Leaving an unfinished session that already has answers opens a confirmation dialog.
  - Keep learning: the dialog closes and the question, answer and state stay as they were. Esc does the same.
  - Leave session: nothing from the session is stored or sent. It is not counted as an attempt, and no Impact result is produced.
- Results are recorded only on Shine, as before.
- Speech synthesis stops on leaving and on `pagehide`. The app uses no microphone.

## Optional assets the school can supply later
The SVG set is complete and production-ready. Photoreal renders are optional and would replace the SVG files one-for-one; the only code change is the file extension in `skillArt` (one line of `app.js`).
- **Format:** WebP with a transparent background, 512×512, at most 40 KB each, centred, with a soft shadow at the bottom.
- **Files:** `skill-listening.webp`, `skill-speaking.webp`, `skill-comprehension.webp`, `skill-vocabulary.webp`, `skill-grammar.webp`, `skill-writing.webp`, and `prism.webp` (1200×750).
