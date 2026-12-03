import { GRADES, SKILLS, SKILL_IDS, packPath, CONTENT_ROOT } from "./config.js";
import { parseRoute, pathLink } from "./router.js";
import { validatePack } from "./validate.js";
import { renderItem, speak, h, put } from "./activities.js";

const app = document.getElementById("app");
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: progress is optional */ } },
};
const starsFor = (pct) => (pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : 1);
const theme = (skill) => { const s = SKILLS[skill]; document.documentElement.style.setProperty("--skill", s.color); document.documentElement.style.setProperty("--tint", s.tint); };

async function loadManifest() {
  try { const r = await fetch(`${CONTENT_ROOT}/manifest.json`, { cache: "no-store" }); return r.ok ? await r.json() : { packs: {} }; } catch { return { packs: {} }; }
}

async function home(route) {
  document.documentElement.style.removeProperty("--skill");
  const manifest = await loadManifest();
  const avail = (g, s) => (manifest.packs || {})[`g${g}/${s}`];
  put(app, 
    route.errors.length ? h("div", { class: "notice" }, "الرابط غير مكتمل أو غير صحيح. اختر مسارك من القائمة أدناه.") : null,
    h("p", { class: "lead" }, "اختر الصف والمهارة لتبدأ مسارك: تعلّم · العب · تألّق"),
    h("div", { class: "grid" }, SKILL_IDS.map((s) => h("section", { class: "skill", style: `--skill:${SKILLS[s].color};--tint:${SKILLS[s].tint}` },
      h("h2", {}, h("span", { class: "ic" }, SKILLS[s].icon), h("span", { dir: "ltr" }, SKILLS[s].en), h("small", {}, SKILLS[s].ar)),
      h("div", { class: "grades" }, GRADES.map((g) => h("a", { class: `grade ${avail(g, s) ? "" : "soon"}`, href: pathLink(g, s) }, `G${g}`, h("small", {}, avail(g, s) ? "ابدأ" : "قريبًا"))))))),
  );
}

async function path(route) {
  const { grade, skill } = route; theme(skill);
  const S = SKILLS[skill];
  put(app, h("p", { class: "lead" }, "…جارٍ التحميل"));
  let pack = null, problems = [];
  const manifest = await loadManifest();
  const listed = Boolean((manifest.packs || {})[`g${grade}/${skill}`]);
  try {
    const r = listed ? await fetch(packPath(grade, skill), { cache: "no-store" }) : { ok: false };
    if (r.ok) { pack = await r.json(); problems = validatePack(pack, { grade, skill }); }
  } catch { pack = null; }
  const head = h("header", { class: "path-head" }, h("span", { class: "ic big" }, S.icon),
    h("div", {}, h("h1", { dir: "ltr" }, `${S.en} · Grade ${grade}`), h("p", {}, `${S.ar} · الصف ${grade}`)));
  if (!pack || problems.length) {
    put(app, head, h("div", { class: "card soon-card" }, h("h2", {}, "✨ قريبًا"),
      h("p", {}, "هذا المسار قيد الإعداد والمراجعة التربوية. احتفظ بالرابط، وسيعمل تلقائيًا عند إضافة التدريبات."),
      problems.length && new URLSearchParams(location.search).has("debug") ? h("pre", { dir: "ltr" }, problems.join("\n")) : null,
      h("a", { class: "ghost", href: "./" }, "كل المسارات")));
    return;
  }
  // LEARN
  let i = 0;
  const learn = () => {
    const card = pack.learn[i];
    put(app, head, h("div", { class: "stage" }, h("span", { class: "step on" }, "Learn · تعلّم"), h("span", { class: "step" }, "Play · العب"), h("span", { class: "step" }, "Shine · تألّق")),
      h("div", { class: "card learn" }, h("p", { class: "en big", dir: "ltr", lang: "en" }, card.en), h("p", {}, card.ar),
        h("div", { class: "row" }, h("button", { class: "ghost", onclick: () => speak(card.en) }, "🔊 استمع"),
          h("button", { class: "primary", onclick: () => { if (++i < pack.learn.length) learn(); else play(); } }, i + 1 < pack.learn.length ? "التالي" : "هيا نلعب ←"))));
  };
  // PLAY
  const queue = pack.sets.slice().sort((a, b) => a.level - b.level).flatMap((s) => s.items.map((it, k) => ({ set: s, it, first: k === 0 })));
  let q = 0, right = 0, scored = 0;
  const play = () => {
    if (q >= queue.length) return shine();
    const { set, it, first } = queue[q];
    const next = h("button", { class: "primary", disabled: "", onclick: () => { q++; play(); } }, q + 1 < queue.length ? "التالي ←" : "النتيجة ←");
    const r = renderItem(it, ({ correct }) => { if (r.auto) { scored++; if (correct) right++; } next.disabled = false; });
    const passage = set.passage ? h("div", { class: "passage" },
      set.passage.text && !set.passage.audioText ? h("p", { class: "en", dir: "ltr", lang: "en" }, set.passage.text) : null,
      set.passage.audioSrc ? h("audio", { controls: "", src: `${CONTENT_ROOT}/${set.passage.audioSrc}`, preload: "none" }) : null,
      set.passage.audioText ? h("button", { class: "ghost", onclick: () => speak(set.passage.audioText) }, "🔊 استمع للنص") : null) : null;
    put(app, head, h("div", { class: "stage" }, h("span", { class: "step done" }, "Learn"), h("span", { class: "step on" }, "Play · العب"), h("span", { class: "step" }, "Shine")),
      h("div", { class: "bar" }, h("span", { style: `width:${Math.round((q / queue.length) * 100)}%` })),
      h("div", { class: "card" }, h("p", { class: "set-title" }, `${"⭐".repeat(set.level)}  ${set.title.ar} · `, h("span", { dir: "ltr" }, set.title.en)), passage, r.el, h("div", { class: "row end" }, next)));
    if (first && set.passage && set.passage.audioText) speak(set.passage.audioText);
  };
  // SHINE
  const shine = () => {
    const pct = scored ? right / scored : 1; const stars = starsFor(pct);
    const key = `pb:g${grade}:${skill}`; const best = Math.max(stars, (store.get(key) || {}).best || 0); store.set(key, { best });
    put(app, head, h("div", { class: "stage" }, h("span", { class: "step done" }, "Learn"), h("span", { class: "step done" }, "Play"), h("span", { class: "step on" }, "Shine · تألّق")),
      h("div", { class: "card shine" }, h("div", { class: "stars" }, "★".repeat(stars) + "☆".repeat(3 - stars)),
        h("h2", {}, stars === 3 ? "رائع! مهارتك تتألق" : stars === 2 ? "أحسنت! خطوة أخرى نحو التألق" : "بداية جميلة! كل خطوة صغيرة تصنع فرقًا"),
        scored ? h("p", {}, `إجابات صحيحة: ${right} من ${scored}`) : h("p", {}, "أنهيت التدريب العملي"),
        h("p", { class: "small" }, "Small steps. Brighter skills."),
        h("div", { class: "row" }, h("button", { class: "primary", onclick: () => location.reload() }, "أعد المحاولة"), h("a", { class: "ghost", href: "./" }, "كل المسارات"))));
  };
  learn();
}

const route = parseRoute(location.search);
(route.view === "path" ? path(route) : home(route));
