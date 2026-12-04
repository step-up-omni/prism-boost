import { GRADES, SKILLS, SKILL_IDS, SPECTRUM, packPath, CONTENT_ROOT } from "./config.js";
import { parseRoute, pathLink } from "./router.js";
import { validatePack } from "./validate.js";
import { renderItem, speak, stopSpeech, hasTTS, gbVoice, GB_FALLBACK, h, put, en } from "./activities.js";
import { planSession, evaluateSession, recommend, recordAttempt, STATUS, PRODUCTIVE } from "./boost-session.js";
import { icon } from "./icons.js";
import { parseImpact, summarise, newAttemptId, message, adviceAr, finalAr, sessionLabel } from "./impact.js";
import { prismSVG } from "./prism.js";

const app = document.getElementById("app");
const params = new URLSearchParams(location.search);
const PREVIEW = params.has("preview"); // reviewers only: shows draft packs with a clear banner
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: progress is optional */ } },
};

// ---- Prism Power: light mode for reduced motion or low-power devices ----
(function perf() {
  const root = document.documentElement;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator || {};
  const low = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.connection && nav.connection.saveData);
  if (reduce) root.classList.add("calm");
  if (low || params.has("lite")) root.classList.add("lite");
})();

const theme = (skill) => { const s = SKILLS[skill]; document.documentElement.style.setProperty("--skill", s.color); document.documentElement.style.setProperty("--tint", s.tint); };
const focusHead = () => { const t = app.querySelector("[data-focus]"); if (t) t.focus({ preventScroll: false }); window.scrollTo({ top: 0 }); };
const screen = (...kids) => { stopSpeech(); put(app, h("div", { class: "screen enter" }, kids.flat(Infinity))); focusHead(); };

async function loadManifest() {
  try { const r = await fetch(`${CONTENT_ROOT}/manifest.json`, { cache: "no-store" }); return r.ok ? await r.json() : { packs: {} }; } catch { return { packs: {} }; }
}
// Governance: a pack is live for students only if the manifest marks it "approved" AND the pack itself says "reviewed".
const entry = (m, g, s) => { const v = (m.packs || {})[`g${g}/${s}`]; return v && typeof v === "object" ? v : null; };
const approvedIn = (m, g, s) => (entry(m, g, s) || {}).status === "approved";

// ---------- Prism Power: the glass prism lights one spectrum band per step of real progress ----------
function prism(lit = 0, size = "lg", { refract = false } = {}) {
  const el = h("div", { class: `prism ${size}${refract ? " refract" : ""}`, role: "img", "aria-label": `Prism Power: ${lit} / 5`, style: `--lit:${lit}` });
  el.innerHTML = prismSVG(lit);
  return el;
}
// 3D skill art (local, reusable SVG assets in assets/img)
const ART = { listening: "listening", speaking: "speaking", comprehension: "comprehension", vocabulary: "vocabulary", grammar: "grammar", "writing-prompt": "writing" };
const skillArt = (skill, cls = "skill-art") => h("img", { class: cls, src: `assets/img/skill-${ART[skill]}.svg`, alt: "", width: "96", height: "96", decoding: "async" });
const HOME_HREF = "./" + (PREVIEW ? "?preview=1" : "");

// ---------- Home ----------
async function home(route) {
  document.documentElement.style.removeProperty("--skill");
  const manifest = await loadManifest();
  const live = (g, s) => approvedIn(manifest, g, s);
  const anyLive = GRADES.some((g) => SKILL_IDS.some((s) => live(g, s)));
  screen(
    route.errors.length ? h("div", { class: "notice", role: "alert" }, "الرابط غير مكتمل أو غير صحيح. اختر مسارك من القائمة أدناه.") : null,
    PREVIEW ? h("div", { class: "notice draft" }, "وضع المعاينة للمراجعين: المسارات المعروضة مسودات غير معتمدة للطلاب.") : null,
    h("section", { class: "hero home-hero" },
      h("div", { class: "hero-text" },
        h("h1", { dir: "ltr", lang: "en", tabindex: "-1", "data-focus": "" }, "Small Steps. Brighter Skills."),
        h("p", { class: "hero-ar" }, "جلسات قصيرة تُضيء مهاراتك"),
        h("p", { class: "phases", dir: "ltr", lang: "en" }, ["Discover", "Learn", "Play", "Master", "Shine"].flatMap((w, i) => [i ? h("span", { class: "sep", "aria-hidden": "true" }, " · ") : null, h("span", { class: "ph", style: `--c:${SPECTRUM[i]}` }, w)])),
        h("p", { class: "hero-note" }, "3–5 دقائق تقريبًا لكل جلسة، دون تسجيل أو تحميل."),
        !anyLive && !PREVIEW ? h("p", { class: "small" }, "المسارات قيد المراجعة التربوية، وستفتح هنا فور اعتمادها.") : null),
      prism(5, "lg")),
    h("div", { class: "grid" }, SKILL_IDS.map((s) => h("section", { class: "skill", style: `--skill:${SKILLS[s].color};--tint:${SKILLS[s].tint}` },
      h("div", { class: "skill-top" }, skillArt(s),
        h("h2", {}, h("span", { dir: "ltr", lang: "en", class: "exp" }, SKILLS[s].exp), h("small", {}, SKILLS[s].ar))),
      h("div", { class: "grades" }, GRADES.map((g) => {
        const on = live(g, s), draft = !on && PREVIEW && entry(manifest, g, s);
        return h("a", { class: `grade ${on || draft ? "" : "soon"}`, href: pathLink(g, s) + (PREVIEW ? "&preview=1" : ""), "aria-label": `${SKILLS[s].exp} · G${g} · ${on ? "ابدأ" : draft ? "مسودة" : "قريبًا"}` },
          h("span", { class: "g" }, `G${g}`), h("small", {}, on ? "ابدأ" : draft ? "مسودة" : "قريبًا"), h("span", { class: "go", "aria-hidden": "true" }, "▶"));
      }))))),
  );
}

// ---------- Path ----------
async function path(route) {
  const { grade, skill } = route; theme(skill);
  const S = SKILLS[skill];
  put(app, h("p", { class: "lead" }, "…جارٍ التحميل"));
  const manifest = await loadManifest();
  const listed = Boolean(entry(manifest, grade, skill));
  let pack = null, problems = [];
  try {
    const r = listed ? await fetch(packPath(grade, skill), { cache: "no-store" }) : { ok: false };
    if (r.ok) { pack = await r.json(); problems = validatePack(pack, { grade, skill }); }
  } catch { pack = null; }
  const live = pack && !problems.length && approvedIn(manifest, grade, skill) && pack.status === "reviewed";
  const reviewable = pack && !problems.length && PREVIEW;
  const head = () => h("header", { class: "path-head" }, skillArt(skill, "head-art"),
    h("div", {}, h("p", { class: "exp", dir: "ltr" }, S.exp), h("p", { class: "sub" }, `${S.ar} · الصف ${grade} · `, h("span", { dir: "ltr" }, `${S.en} · Grade ${grade}`))));
  if (!live && !reviewable) {
    screen(head(), h("div", { class: "card soon-card" }, h("h2", { tabindex: "-1", "data-focus": "" }, "✨ قريبًا"),
      h("p", {}, "هذا المسار قيد الإعداد والمراجعة التربوية. احتفظ بالرابط، وسيعمل تلقائيًا عند اعتماده."),
      problems.length && params.has("debug") ? h("pre", { dir: "ltr" }, problems.join("\n")) : null,
      h("a", { class: "ghost", href: HOME_HREF }, "كل المسارات")));
    return;
  }
  const banner = () => (!live ? h("div", { class: "notice draft" }, "معاينة للمراجعة — هذا المسار مسودة غير معتمدة للطلاب بعد.") : null);
  const key = `pb2:g${grade}:${skill}`;
  // Prism Impact: a teacher link may open one session directly and carry a follow-up code (kept in memory only).
  const imp = parseImpact(location.search, grade);
  const progress = () => store.get(key) || {};

  // ----- Navigation: Back / Home everywhere, browser & phone Back included -----
  // A session is one history entry above the path map. Leaving an unfinished session that has answers asks first;
  // nothing from it is saved or sent (results are recorded only on Shine).
  const nav = { inSession: false, dirty: false, finished: false };
  const exitToMap = () => {
    nav.dirty = false; stopSpeech();
    if (nav.inSession && history.state && history.state.pb === "s") { nav.inSession = false; history.back(); }  // popstate → map
    else { nav.inSession = false; map(); }
  };
  const mustAsk = () => nav.inSession && nav.dirty && !nav.finished;
  const leaveThen = (go) => (mustAsk() ? confirmLeave(go) : go());
  const goBack = () => (nav.inSession ? leaveThen(exitToMap) : (location.href = HOME_HREF));
  const goHome = (e) => { if (mustAsk()) { e.preventDefault(); confirmLeave(() => { nav.dirty = false; stopSpeech(); location.href = HOME_HREF; }); } else stopSpeech(); };
  const navBar = () => h("nav", { class: "nav", "aria-label": "التنقل" },
    h("button", { type: "button", class: "nav-btn back", onclick: goBack }, h("span", { class: "arr", "aria-hidden": "true" }, "→"), h("span", {}, "رجوع"), h("small", { dir: "ltr", lang: "en" }, "Back")),
    h("a", { class: "nav-btn home", href: HOME_HREF, onclick: goHome }, h("span", { class: "arr", "aria-hidden": "true" }, "⌂"), h("span", {}, "الرئيسية"), h("small", { dir: "ltr", lang: "en" }, "Home")));
  const enterSession = () => {
    if (!nav.inSession) { history.pushState({ pb: "s" }, ""); nav.inSession = true; }
    nav.dirty = false; nav.finished = false;
  };
  window.addEventListener("popstate", () => {
    if (nav.inSession && mustAsk()) { history.pushState({ pb: "s" }, ""); confirmLeave(exitToMap); return; }  // stay until the student decides
    nav.inSession = false; nav.dirty = false; stopSpeech(); map();
  });
  const DIRTY = ".opt,.chip,.tok,.cat-btns button,.match button,.checks input,textarea,.card.play .primary,.card.learn .primary,.recovery .primary";
  app.addEventListener("click", (e) => { if (nav.inSession && !nav.finished && e.target.closest(DIRTY) && !e.target.closest(".passage")) nav.dirty = true; }, true);
  app.addEventListener("input", () => { if (nav.inSession && !nav.finished) nav.dirty = true; }, true);

  // ----- Prism Journey: six crystal stations over Start · Grow · Rise -----
  const GLYPH = { mastered: "★", self: "✓", supported: "◆", completed: "○" };
  const map = () => {
    const prog = progress(); const rec = recommend(pack, prog);
    const done = pack.sets.filter((s) => ["mastered", "self"].includes((prog[s.id] || {}).best)).length;
    const lit = Math.round((done / pack.sets.length) * 5);
    let n = 0;
    const stations = [1, 2, 3].flatMap((lv) => {
      const sets = pack.sets.filter((s) => s.level === lv);
      return [h("h3", { class: `leg l${lv}` }, h("span", { class: "leg-dot", "aria-hidden": "true" }, "◆".repeat(lv)), h("span", { dir: "ltr", lang: "en" }, sets[0].title.en), " — ", h("span", {}, sets[0].title.ar)),
        ...sets.map((s) => {
          const p = prog[s.id] || {}; const st = p.best && STATUS[p.best]; const prod = s.items.some((i) => PRODUCTIVE.includes(i.type));
          const isRec = rec.set && rec.set.id === s.id; n++;
          return h("button", { type: "button", class: `tile station l${lv}${isRec ? " rec" : ""}${p.best ? ` st-${p.best}` : ""}`, style: `--n:${n}`, onclick: () => session(s) },
            h("span", { class: "node", "aria-hidden": "true" }, h("span", { class: "gem" }), h("span", { class: "glyph" }, p.best ? GLYPH[p.best] : String(n))),
            h("span", { class: "s-text" },
              isRec ? h("span", { class: "badge" }, rec.reason === "practice" ? "تدرّب مرة أخرى" : "الجلسة المقترحة") : null,
              h("span", { class: "t-en", dir: "ltr" }, s.session.en), h("span", { class: "t-ar" }, s.session.ar),
              h("span", { class: "t-st" }, st ? (st.stars && !prod ? `${"★".repeat(st.stars)}${"☆".repeat(3 - st.stars)} · ${st.ar}` : `✓ ${st.ar}`) : "لم تبدأ بعد")));
        })];
    });
    const allDone = done === pack.sets.length;              // every session mastered or self-reviewed
    const triedAll = !allDone && rec.reason === "complete"; // attempts used up without meeting the criteria
    screen(navBar(), head(), banner(),
      h("section", { class: "hero small-hero" }, prism(lit, "md"), h("div", {},
        h("h2", { tabindex: "-1", "data-focus": "" }, allDone ? "أكملت المسار كله!" : h("span", {}, h("span", { dir: "ltr", lang: "en" }, "Prism Journey"), " · رحلة المسار")),
        h("p", {}, `${done} من ${pack.sets.length} جلسات مكتملة · 3 مستويات · كل جلسة 4 أنشطة`),
        h("p", { class: "power small" }, h("span", { dir: "ltr", lang: "en" }, `Prism Power ${lit}/5`), " · يضيء المنشور مع كل جلسة تتقنها وحدك أو تراجعها ذاتيًا."),
        triedAll ? h("p", { class: "small" }, "جرّبت جميع الجلسات. يمكنك العودة للتدرّب من جديد.") : null,
        rec.set ? h("button", { type: "button", class: "primary", onclick: () => session(rec.set) }, `ابدأ: ${rec.set.session.ar} ←`) : null,
        allDone ? h("button", { type: "button", class: "ghost", onclick: () => shareCard({ grade, skill, kind: "path", done }) }, "🏆 بطاقة إتمام المسار") : null)),
      h("div", { class: "tiles journey", style: `--p:${done / pack.sets.length}` }, stations),
      h("ul", { class: "legend", "aria-label": "دليل الحالات" },
        h("li", { class: "lg-rec" }, h("i", { "aria-hidden": "true" }), "الجلسة المقترحة"),
        h("li", {}, h("b", { "aria-hidden": "true" }, "★"), STATUS.mastered.ar), h("li", {}, h("b", { "aria-hidden": "true" }, "◆"), STATUS.supported.ar),
        h("li", {}, h("b", { "aria-hidden": "true" }, "○"), STATUS.completed.ar), h("li", {}, h("b", { "aria-hidden": "true" }, "✓"), STATUS.self.ar)),
      h("details", { class: "how" }, h("summary", {}, "كيف أتعلّم في هذا المسار؟"),
        pack.learn.map((c) => h("div", { class: "how-card" }, en(c.en), h("p", {}, c.ar))),
        h("p", { class: "small" }, "اكتشف ← تعلّم ← العب ← أتقِن ← تألّق. في الأسئلة ذات الإجابة المحددة قد يظهر تلميح ومحاولة أخرى، وفي بعض الأنشطة يظهر تدريب علاجي قصير. في التحدث والكتابة استخدم النموذج وقائمة التحقق الذاتي.")));
  };

  // ----- Session: Discover → Learn → Play → Master → Shine -----
  const session = (set) => {
    enterSession();
    const plan = planSession(pack, set.level, pack.sets.filter((s) => s.level === set.level).indexOf(set));
    const records = []; let discoverOk = null;
    const productive = plan.items.some((p) => PRODUCTIVE.includes(p.item.type));
    const rail = (phase) => {
      const names = [["discover", "اكتشف"], ["learn", "تعلّم"], ["play", "العب"], ["master", "أتقِن"], ["shine", "تألّق"]];
      const idx = names.findIndex((n) => n[0] === phase);
      return h("ol", { class: "rail", "aria-label": "مراحل الجلسة" }, names.map(([id, ar], i) =>
        h("li", { class: i < idx ? "done" : i === idx ? "on" : "", style: `--c:${SPECTRUM[i]}`, "aria-current": i === idx ? "step" : null }, h("span", { class: "dot" }), h("span", {}, ar))));
    };
    const top = (phase) => [navBar(), head(), banner(), rail(phase),
      h("p", { class: "set-title" }, h("span", { class: "lvl" }, `${set.title.ar} · `, h("span", { dir: "ltr" }, set.title.en)), " — ", h("span", {}, set.session.ar), " · ", h("bdi", { dir: "ltr" }, set.session.en))];

    let readFallback = false; // a listening text was read (no British voice / no audio) before answering
    const passageEl = (P, revealLater) => {
      if (!P) return { el: null, reveal: () => {} };
      const audio = Boolean(P.audioText || P.audioSrc);
      const tts = hasTTS();
      let transcript = null; let answered = false;
      const gbNote = h("p", { class: "small notice-inline", hidden: true }, GB_FALLBACK);
      if (P.audioText) {
        const turns = P.audioText.split(/\s+—\s+/);
        const body = turns.length > 1
          ? turns.map((t, i) => h("p", { class: "en turn" }, h("span", { class: "who", dir: "rtl", lang: "ar" }, i % 2 ? "المتحدث الثاني: " : "المتحدث الأول: "), h("span", { dir: "ltr", lang: "en" }, t)))
          : [h("p", { class: "en", dir: "ltr", lang: "en" }, P.audioText)];
        transcript = h("details", { class: "transcript" }, h("summary", {}, "📄 النص المكتوب"), body);
        if (tts && revealLater) transcript.hidden = true; else if (!tts) { transcript.open = true; if (revealLater) readFallback = true; }
      }
      const readBtn = h("button", { type: "button", class: "link read-fallback" }, "الصوت لا يعمل؟ اقرأ النص للتدرّب.");
      const fallback = (why) => {
        if (!transcript || !tts) return;
        if (why !== "user") gbNote.hidden = false;
        transcript.hidden = false; transcript.open = true; readBtn.hidden = true;
        if (revealLater && !answered) readFallback = true;
      };
      readBtn.addEventListener("click", () => fallback("user"));
      if (P.audioText && tts) {
        const st = gbVoice();
        if (st === "none") fallback();
        else if (st === "unknown") {
          try {
            const vs = window.speechSynthesis;
            const once = () => { vs.removeEventListener("voiceschanged", once); if (gbVoice() === "none") fallback(); };
            vs.addEventListener("voiceschanged", once);
          } catch { /* older browsers */ }
        }
      }
      const el = h("div", { class: `passage${audio ? " audio" : ""}` },
        audio ? h("p", { class: "p-label" }, icon("ear", "ico tiny"), " استمع للمقطع") : h("p", { class: "p-label" }, "📖 اقرأ النص"),
        P.text && !audio ? h("p", { class: "en", dir: "ltr", lang: "en" }, P.text) : null,
        P.audioSrc ? h("audio", { controls: "", src: `${CONTENT_ROOT}/${P.audioSrc}`, preload: "none" }) : null,
        P.audioText && tts ? h("div", { class: "row tight" },
          h("button", { type: "button", class: "primary", onclick: () => speak(P.audioText, 0.92, fallback) }, "🔊 استمع"),
          h("button", { type: "button", class: "ghost", onclick: () => speak(P.audioText, 0.7, fallback) }, "🐢 أبطأ")) : null,
        P.audioText && tts ? h("p", { class: "small" }, "الصوت مولَّد آليًا من متصفحك بلهجة بريطانية عند توفرها، وقد تختلف جودته بين الأجهزة. يظهر النص المكتوب بعد إجابتك.") : null,
        P.audioText && !tts ? h("p", { class: "small notice-inline" }, "الصوت غير متاح في هذا المتصفح، فاقرأ النص بدلًا من الاستماع.") : null,
        P.audioText && tts && revealLater ? readBtn : null, gbNote, transcript);
      return { el, reveal: () => { answered = true; readBtn.hidden = true; if (transcript) transcript.hidden = false; } };
    };

    const itemScreen = (k, phase, after) => {
      const { item } = plan.items[k];
      const next = h("button", { type: "button", class: "primary", disabled: true, onclick: after }, phase === "master" ? "النتيجة ←" : phase === "discover" ? "تعلّم ←" : "التالي ←");
      const recoveryZone = h("div", { class: "recovery-zone" });
      const P = passageEl(item.passage || set.passage, true);
      const label = { discover: ["🔎 اكتشف", "نشاط تشخيصي سريع — لا بأس إن أخطأت؛ سيساعدنا على اختيار الشرح المناسب."],
        play: ["🎯 العب", productive ? "تدرّب باستخدام النموذج وقائمة التحقق الذاتي." : "تدرّب: إن أخطأت في سؤال ذي إجابة محددة سيظهر تلميح ومحاولة أخرى."],
        master: ["🏅 أتقِن", "طبّق وحدك في موقف جديد. إن احتجت تلميحًا سيظهر، لكنه يُحسب تدرّبًا بمساعدة."] }[phase];
      const r = renderItem(item, (res) => {
        P.reveal();
        if (r.objective) {
          records.push({ phase, type: item.type, firstCorrect: res.firstCorrect, correct: res.correct, supported: res.supported });
          if (phase === "discover") discoverOk = res.firstCorrect;
          if (phase === "play" && !res.firstCorrect && item.recovery) {
            const RP = passageEl(item.recovery.passage, true);
            const rr = renderItem(item.recovery, (rres) => {
              RP.reveal();
              records.push({ phase: "recovery", type: item.recovery.type, firstCorrect: rres.firstCorrect, correct: rres.correct, supported: true });
              next.disabled = false; next.focus();
            }, { mode: "recovery" });
            put(recoveryZone, h("div", { class: "card recovery enter" }, h("h3", {}, "🔁 مهمة علاجية قصيرة"), h("p", { class: "small" }, "طبّق الفكرة نفسها في مثال جديد."), RP.el, rr.el));
            return;
          }
        } else records.push({ phase, type: item.type, firstCorrect: null, reviewed: res.reviewed });
        next.disabled = false; next.focus();
      }, { mode: phase === "discover" ? "diagnostic" : "practice" });
      screen(...top(phase),
        h("div", { class: "card play" }, h("p", { class: "phase-tag", tabindex: "-1", "data-focus": "" }, label[0]), h("p", { class: "small" }, label[1]), P.el, r.el),
        recoveryZone, h("div", { class: "row end" }, next));
    };

    const learn = () => {
      const L = set.lesson; const needHelp = discoverOk === false;
      screen(...top("learn"),
        h("div", { class: "card learn" },
          h("p", { class: "phase-tag", tabindex: "-1", "data-focus": "" }, "📘 تعلّم"),
          discoverOk === true ? h("p", { class: "small good" }, "أحسنت في الاكتشاف! هذا تذكير سريع، ويمكنك الانتقال مباشرة.") : discoverOk === false ? h("p", { class: "small" }, "لنفهم الفكرة معًا بمثال واضح.") : null,
          h("p", { class: "en big", dir: "ltr", lang: "en" }, L.en), h("p", { class: "ar-exp" }, L.ar),
          h("div", { class: "example" }, h("span", { class: "ex-label" }, "مثال"), en(L.example), hasTTS() ? h("button", { type: "button", class: "ghost small-btn", onclick: () => speak(L.example) }, "🔊") : null),
          L.more ? h("details", { class: "more", open: needHelp ? "" : null }, h("summary", {}, "مثال إضافي"), en(L.more)) : null,
          h("div", { class: "row" }, h("button", { type: "button", class: "primary", onclick: () => itemScreen(1, "play", () => itemScreen(2, "play", () => itemScreen(3, "master", shine))) }, "هيا نلعب ←"))));
    };

    const shine = () => {
      const ev = evaluateSession(records);
      const viaText = readFallback && skill === "listening";
      if (viaText && ev.status === "mastered") ev.status = "supported";   // reading the transcript is not independent listening
      const st = STATUS[ev.status];
      const prog = recordAttempt(progress(), set.id, ev.status); store.set(key, prog); nav.finished = true;
      const doneNow = pack.sets.filter((s) => ["mastered", "self"].includes((prog[s.id] || {}).best)).length;
      const litNow = Math.round((doneNow / pack.sets.length) * 5);
      const earned = !viaText && (ev.status === "mastered" || ev.status === "self");   // only real progress refracts the light
      const rec = recommend(pack, prog);
      const result = { grade, skill, session: set.id, status: ev.status, code: imp.code, fileKey: imp.fileKey, attempt: newAttemptId(), ...summarise(records) };
      const msg0 = { mastered: "رائع! أثبتّ الفكرة وحدك في موقف جديد.", supported: "أحسنت! تقدّمت بمساعدة التلميحات. جلسة أخرى تثبّت الفكرة.", completed: "بداية جيدة! كل خطوة صغيرة تقرّبك من الإتقان.", self: "أحسنت! تدرّبت وراجعت نفسك بقائمة التحقق." }[ev.status];
      const msg = viaText ? "أكملت التدرّب بالبديل النصي — تدرّب بمساعدة النص." : msg0;
      const shareBox = h("div", { class: "feedback", "aria-live": "polite" });
      screen(...top("shine"),
        h("div", { class: "card shine" }, prism(litNow, "md", { refract: earned }),
          h("p", { class: "power small" }, h("span", { dir: "ltr", lang: "en" }, `Prism Power ${litNow}/5`), earned ? " · أضاءت جلستك المنشور." : " · يضيء المنشور حين تتقن الجلسة وحدك أو تراجعها ذاتيًا."),
          h("h2", { tabindex: "-1", "data-focus": "" }, msg),
          viaText ? h("p", { class: "small" }, "تدرّبت بقراءة النص لأن الصوت لم يكن متاحًا؛ هذا تدريب على الفهم، ولا يُعدّ إتقانًا للاستماع. جرّب الجلسة بالصوت حين يتوفر.") : null,
          st.stars && !productive && !viaText ? h("div", { class: "stars", "aria-label": `${st.stars} من 3 نجوم` }, "★".repeat(st.stars) + "☆".repeat(3 - st.stars)) : h("div", { class: "self-badge" }, "✓"),
          viaText ? h("p", { class: "status" }, h("strong", {}, "تدرّب بمساعدة النص")) : h("p", { class: "status" }, h("strong", {}, st.ar), " · ", h("span", { dir: "ltr" }, st.en)),
          productive ? h("p", { class: "small" }, "التحدث والكتابة يعتمدان على مراجعتك الذاتية أو مراجعة معلمك؛ لذلك لا تُمنح نجوم إتقان آلية فيهما.") : null,
          h("p", { class: "small", dir: "ltr" }, "Small Steps. Brighter Skills."),
          h("div", { class: "row center" },
            rec.set ? h("button", { type: "button", class: "primary", onclick: () => session(rec.set) }, rec.set.id === set.id ? "أعد الجلسة ←" : `الجلسة التالية: ${rec.set.session.ar} ←`) : null,
            h("button", { type: "button", class: "ghost", onclick: exitToMap }, "خريطة المسار"))),
        returnPanel(result, st, set, shareBox));
    };
    itemScreen(0, "discover", learn);
  };
  const direct = imp.session && pack.sets.find((s) => s.id === imp.session);
  if (direct) session(direct); else map();   // a direct link still gets Back → path map (session = one entry above it)
}

// ---------- Leave-session confirmation (unfinished session with answers) ----------
function confirmLeave(onLeave) {
  if (document.querySelector("dialog.leave")) return;
  const keep = h("button", { type: "button", class: "primary" }, "Keep learning — متابعة التعلّم");
  const leave = h("button", { type: "button", class: "ghost" }, "Leave session — مغادرة الجلسة");
  const d = h("dialog", { class: "leave", "aria-labelledby": "leave-t", "aria-describedby": "leave-d" },
    h("div", { class: "leave-prism", "aria-hidden": "true" }),
    h("h2", { id: "leave-t" }, h("span", { dir: "ltr", lang: "en" }, "Leave this session?"), h("span", { class: "ar" }, "هل تريد مغادرة الجلسة؟")),
    h("div", { id: "leave-d" }, h("p", { dir: "ltr", lang: "en" }, "Your answers in this unfinished session will not be saved."), h("p", {}, "لن تُحفظ إجابات الجلسة غير المكتملة.")),
    h("div", { class: "row center" }, keep, leave));
  d.querySelector(".leave-prism").innerHTML = prismSVG(3);
  const close = () => { try { d.close(); } catch { /* not open */ } d.remove(); };
  keep.addEventListener("click", close);
  leave.addEventListener("click", () => { close(); onLeave(); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });   // Esc = keep learning
  document.body.append(d);
  if (typeof d.showModal === "function") { d.showModal(); keep.focus(); }
  else { d.remove(); if (window.confirm("Leave this session? — هل تريد مغادرة الجلسة؟\nلن تُحفظ إجابات الجلسة غير المكتملة.")) onLeave(); }
}
window.addEventListener("pagehide", stopSpeech);

// ---------- Prism Impact return panel: details, card, and the message for the teacher ----------
function returnPanel(r, st, set, box) {
  const rows = [];
  if (r.objective) rows.push(["صحيحة دون مساعدة", `${r.independent} من ${r.objective}`], ["صحيحة بعد مساعدة", String(r.helped)]);
  if (r.recoveryNeeded) rows.push(["أنشطة علاجية مكتملة", `${r.recoveryDone} من ${r.recoveryNeeded}`]);
  rows.push(["النشاط الختامي", finalAr(r.final)]);
  if (r.productive) rows.push(["المراجعة الذاتية", r.self === "Y" ? "مكتملة" : "غير مكتملة"]);
  rows.push(["رمز المتابعة", r.code || "— (افتح رابط معلمك لتظهر)"]);
  const text = message(r, st.ar);
  const area = h("textarea", { class: "msg", readonly: "", rows: "4", dir: "auto", "aria-label": "رسالة النتيجة للمعلم" }, text);
  const note = h("p", { class: "small", "aria-live": "polite" });
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); note.textContent = "✓ نُسخت الرسالة. الصقها في محادثة معلمك."; }
    catch { area.focus(); area.select(); note.textContent = "حدّد النص وانسخه يدويًا."; }
  };
  const shareText = async () => {
    try { if (navigator.share) { await navigator.share({ text }); note.textContent = "✓ تمت المشاركة"; return; } } catch (e) { if (e && e.name === "AbortError") return; }
    copy();
  };
  return h("section", { class: "card impact" },
    h("h3", {}, "Return Card · ", h("span", {}, "بطاقة العودة إلى المعلم")),
    h("dl", { class: "facts" }, rows.flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, h("bdi", {}, v))])),
    h("p", { class: "advice" }, adviceAr(r)),
    h("div", { class: "row center" },
      h("button", { type: "button", class: "primary", onclick: shareText }, "📨 أرسل النتيجة لمعلمك"),
      h("button", { type: "button", class: "ghost", onclick: copy }, "📋 نسخ الرسالة"),
      h("a", { class: "ghost", href: `https://wa.me/?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener" }, "💬 واتساب"),
      h("button", { type: "button", class: "ghost", onclick: () => shareCard({ grade: r.grade, skill: r.skill, kind: "session", status: r.status, set, result: r }, box) }, "📤 بطاقة الإنجاز")),
    area, note,
    h("p", { class: "small" }, "لا تكتب اسمك أو أي بيانات شخصية. الرسالة والبطاقة تحملان رمز متابعة فقط، ومعلمك وحده يعرف صاحبه."),
    box);
}

// ---------- Achievement card (drawn locally; grade, skill, session and status only) ----------
function drawCard(c) {
  const S = SKILLS[c.skill]; const cv = document.createElement("canvas"); cv.width = 1080; cv.height = 1350;
  const x = cv.getContext("2d");
  const bg = x.createLinearGradient(0, 0, 1080, 1350); bg.addColorStop(0, "#5A0C29"); bg.addColorStop(.55, "#3A0719"); bg.addColorStop(1, "#1C0A14");
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1350);
  // spectrum beam
  SPECTRUM.forEach((col, i) => { x.fillStyle = col; x.globalAlpha = .9; x.beginPath(); x.moveTo(560, 330 + i * 6); x.lineTo(1080, 170 + i * 70); x.lineTo(1080, 230 + i * 70); x.lineTo(560, 342 + i * 6); x.closePath(); x.fill(); });
  x.globalAlpha = 1;
  // white beam in
  const wb = x.createLinearGradient(0, 0, 420, 0); wb.addColorStop(0, "rgba(255,255,255,0)"); wb.addColorStop(1, "rgba(255,255,255,.95)");
  x.strokeStyle = wb; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(20, 350); x.lineTo(430, 336); x.stroke();
  // glass prism
  const gg = x.createLinearGradient(380, 120, 640, 520); gg.addColorStop(0, "rgba(255,255,255,.95)"); gg.addColorStop(1, "rgba(220,190,205,.55)");
  x.fillStyle = gg; x.strokeStyle = "#fff"; x.lineWidth = 6; x.lineJoin = "round";
  x.beginPath(); x.moveTo(500, 110); x.lineTo(650, 540); x.lineTo(350, 540); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.moveTo(500, 110); x.lineTo(650, 540); x.lineTo(700, 505); x.lineTo(560, 95); x.closePath(); x.fill();
  x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 8; x.beginPath(); x.moveTo(455, 300); x.lineTo(490, 190); x.stroke();
  const fit = (t, px, weight, max, fam = "'Segoe UI', Arial, sans-serif") => { let s = px; do { x.font = `${weight} ${s}px ${fam}`; s -= 2; } while (x.measureText(t).width > max && s > 18); };
  x.textAlign = "center";
  x.direction = "ltr"; x.fillStyle = "#F3D9B0"; fit("Prism Boost", 76, 800, 900); x.fillText("Prism Boost", 540, 650);
  x.font = "500 34px 'Segoe UI', Arial, sans-serif"; x.fillStyle = "#F7EADF"; x.fillText("Learn · Play · Shine", 540, 700);
  if (c.result) { returnCardPanel(x, c, S, fit); }
  else {
    // panel
    x.fillStyle = "rgba(255,255,255,.96)"; x.beginPath(); x.roundRect(90, 750, 900, 470, 44); x.fill();
    x.fillStyle = S.color; x.beginPath(); x.roundRect(90, 750, 900, 16, [44, 44, 0, 0]); x.fill();
    x.fillStyle = S.color; fit(`${S.exp} · Grade ${c.grade}`, 60, 800, 820); x.fillText(`${S.exp} · Grade ${c.grade}`, 540, 840);
    x.direction = "rtl"; x.fillStyle = "#3E3036"; fit(`${S.ar} · الصف ${c.grade}`, 44, 700, 820, "Tahoma, Arial, sans-serif"); x.fillText(`${S.ar} · الصف ${c.grade}`, 540, 905);
    let line1, line2, stars = 0;
    if (c.kind === "path") { line1 = "Path complete · 6 sessions"; line2 = "أكملت المسار كاملًا"; }
    else { const st = STATUS[c.status]; stars = c.status === "self" ? 0 : st.stars; line1 = `${c.set.title.en} · ${c.set.session.en}`; line2 = st.ar; }
    x.direction = "ltr"; x.fillStyle = "#2B1B22"; fit(line1, 40, 700, 820); x.fillText(line1, 540, 975);
    if (stars) { x.fillStyle = "#E0A21B"; x.font = "110px Arial, sans-serif"; x.fillText("★".repeat(stars) + "☆".repeat(3 - stars), 540, 1100); }
    else { x.fillStyle = "#0B6B4A"; x.font = "800 92px Arial, sans-serif"; x.fillText("✓", 540, 1090); }
    x.direction = "rtl"; x.fillStyle = "#3E3036"; fit(line2, 40, 700, 820, "Tahoma, Arial, sans-serif"); x.fillText(line2, 540, 1170);
  }
  x.direction = "ltr"; x.fillStyle = "#F3D9B0"; x.font = "italic 600 40px 'Segoe UI', Arial, sans-serif"; x.fillText("Small steps. Brighter skills.", 540, 1280);
  x.font = "500 28px 'Segoe UI', Arial, sans-serif"; x.fillStyle = "#E9CFC0"; x.fillText("Powered by Skill Prism · Step Up Omni", 540, 1325);
  return cv;
}
// Return Card panel: grade, skill, level and session, follow-up code, and an honest breakdown of the result.
function returnCardPanel(x, c, S, fit) {
  const r = c.result; const st = STATUS[r.status];
  x.fillStyle = "rgba(255,255,255,.97)"; x.beginPath(); x.roundRect(70, 735, 940, 510, 44); x.fill();
  x.fillStyle = S.color; x.beginPath(); x.roundRect(70, 735, 940, 16, [44, 44, 0, 0]); x.fill();
  x.textAlign = "center"; x.direction = "ltr"; x.fillStyle = S.color; fit(`${S.exp} · Grade ${r.grade}`, 54, 800, 860); x.fillText(`${S.exp} · Grade ${r.grade}`, 540, 812);
  x.direction = "rtl"; x.fillStyle = "#3E3036"; fit(`${S.ar} · الصف ${r.grade}`, 36, 700, 860, "Tahoma, Arial, sans-serif"); x.fillText(`${S.ar} · الصف ${r.grade}`, 540, 862);
  x.direction = "ltr"; x.fillStyle = "#2B1B22"; const l1 = `${sessionLabel(r.session)} · ${c.set.session.en}`; fit(l1, 34, 700, 860); x.fillText(l1, 540, 912);
  const stars = r.productive ? 0 : st.stars;
  if (stars) { x.fillStyle = "#E0A21B"; x.font = "72px Arial, sans-serif"; x.fillText("★".repeat(stars) + "☆".repeat(3 - stars), 540, 990); }
  else { x.fillStyle = "#0B6B4A"; x.font = "800 64px Arial, sans-serif"; x.fillText("✓", 540, 985); }
  x.direction = "rtl"; x.fillStyle = "#3E3036"; fit(st.ar, 34, 700, 860, "Tahoma, Arial, sans-serif"); x.fillText(st.ar, 540, 1035);
  const cells = r.productive
    ? [["المراجعة الذاتية", r.self === "Y" ? "مكتملة" : "غير مكتملة"], ["الختامي", r.final === "R" ? "روجِع ذاتيًا" : "غير مكتمل"], ["مراجعة المعلم", "مطلوبة"], ["علاج", r.recoveryNeeded ? `${r.recoveryDone}/${r.recoveryNeeded}` : "—"]]
    : [["دون مساعدة", `${r.independent}/${r.objective}`], ["بعد مساعدة", String(r.helped)], ["علاج مكتمل", r.recoveryNeeded ? `${r.recoveryDone}/${r.recoveryNeeded}` : "—"], ["الختامي", { I: "مستقل", H: "بمساعدة", X: "لم يُحل" }[r.final]]];
  cells.forEach(([k, v], i) => {
    const cx = 880 - i * 228, cy = 1072; // right-to-left reading order
    x.fillStyle = "#F7EEF2"; x.beginPath(); x.roundRect(cx - 100, cy, 200, 104, 22); x.fill();
    x.fillStyle = SPECTRUM[i]; x.beginPath(); x.roundRect(cx - 100, cy, 200, 8, [22, 22, 0, 0]); x.fill();
    x.direction = "rtl"; x.fillStyle = "#2B1B22"; fit(v, 38, 800, 180, "Tahoma, Arial, sans-serif"); x.fillText(v, cx, cy + 58);
    x.fillStyle = "#5A4A52"; fit(k, 24, 600, 180, "Tahoma, Arial, sans-serif"); x.fillText(k, cx, cy + 92);
  });
  x.direction = "ltr"; x.fillStyle = "#6B0F2F"; const code = `Follow-up code · ${r.code || "—"}`; fit(code, 30, 700, 860); x.fillText(code, 540, 1222);
}
async function shareCard(card, box) {
  box = box || (() => { const b = h("div", { class: "feedback", "aria-live": "polite" }); app.querySelector(".screen").append(b); return b; })();
  const canvas = drawCard(card);
  const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  const name = `prism-boost-g${card.grade}-${card.skill}${card.set ? `-${card.set.id}` : "-path"}.png`;
  box.className = "feedback info";
  try {
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Prism Boost", text: "Small steps. Brighter skills." });
      put(box, h("strong", {}, "✓ تمت المشاركة")); return;
    }
  } catch (e) { if (e && e.name === "AbortError") { box.className = "feedback"; put(box); return; } }
  const url = URL.createObjectURL(blob);
  put(box, h("strong", {}, "بطاقتك جاهزة"), h("img", { src: url, alt: "بطاقة إنجاز Prism Boost", class: "card-img" }),
    h("div", { class: "row center" }, h("a", { class: "primary", href: url, download: name }, "حفظ الصورة")),
    h("p", { class: "small" }, "تُنشأ الصورة على جهازك فقط ولا تُرسل إلى أي خادم. على الهاتف يمكنك الضغط مطولًا عليها لحفظها."));
}

const route = parseRoute(location.search);
(route.view === "path" ? path(route) : home(route));
