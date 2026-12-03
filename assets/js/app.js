import { GRADES, SKILLS, SKILL_IDS, packPath, CONTENT_ROOT } from "./config.js";
import { parseRoute, pathLink } from "./router.js";
import { validatePack } from "./validate.js";
import { renderItem, speak, h, put } from "./activities.js";

const app = document.getElementById("app");
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode: progress is optional */ } },
};
const starsFor = (pct) => (pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1);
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
  const tts = "speechSynthesis" in window;
  const queue = pack.sets.slice().sort((a, b) => a.level - b.level).flatMap((s) => s.items.map((it, k) => ({ set: s, it, first: k === 0 })));
  let q = 0, points = 0, scored = 0, firstTry = 0;
  const play = () => {
    if (q >= queue.length) return shine();
    const { set, it, first } = queue[q];
    const next = h("button", { class: "primary", disabled: "", onclick: () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); q++; play(); window.scrollTo({ top: 0 }); } }, q + 1 < queue.length ? "التالي ←" : "النتيجة ←");
    const r = renderItem(it, ({ correct, score }) => {
      if (r.auto) { scored++; points += score ?? (correct ? 1 : 0); if (correct) firstTry++; }
      next.disabled = false; next.focus({ preventScroll: true }); if (transcript) transcript.hidden = false;
    });
    const P = set.passage;
    let passage = null, transcript = null;
    if (P) {
      const listenOnly = Boolean(P.audioText || P.audioSrc);
      transcript = P.audioText ? h("details", { class: "transcript" }, h("summary", {}, "📄 اعرض النص المكتوب للمراجعة"), h("p", { class: "en", dir: "ltr", lang: "en" }, P.audioText)) : null;
      passage = h("div", { class: "passage" },
        P.text && !listenOnly ? h("p", { class: "en", dir: "ltr", lang: "en" }, P.text) : null,
        P.audioSrc ? h("audio", { controls: "", src: `${CONTENT_ROOT}/${P.audioSrc}`, preload: "none" }) : null,
        P.audioText && tts ? h("div", { class: "row tight" },
          h("button", { class: "ghost", onclick: () => speak(P.audioText) }, "🔊 استمع"),
          h("button", { class: "ghost", onclick: () => speak(P.audioText, 0.7) }, "🐢 أبطأ")) : null,
        P.audioText && !tts ? h("p", { class: "small" }, "الصوت غير متاح في هذا المتصفح، فاقرأ النص بدلًا من الاستماع:") : null,
        transcript);
      if (transcript) { if (tts) transcript.hidden = true; else transcript.open = true; }
    }
    const newLevel = first && q > 0;
    put(app, head, h("div", { class: "stage" }, h("span", { class: "step done" }, "Learn"), h("span", { class: "step on" }, "Play · العب"), h("span", { class: "step" }, "Shine")),
      h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(queue.length), "aria-valuenow": String(q) }, h("span", { style: `width:${Math.round((q / queue.length) * 100)}%` })),
      h("p", { class: "small count-line" }, `النشاط ${q + 1} من ${queue.length}`),
      newLevel ? h("div", { class: "level-up" }, `🎉 مستوى جديد: ${set.title.ar} · `, h("span", { dir: "ltr" }, set.title.en)) : null,
      h("div", { class: "card" }, h("p", { class: "set-title" }, `${"⭐".repeat(set.level)}  ${set.title.ar} · `, h("span", { dir: "ltr" }, set.title.en)), passage, r.el, h("div", { class: "row end" }, next)));
    if (first && P && P.audioText && skill === "listening") speak(P.audioText);
  };
  // SHINE
  const shine = () => {
    const pct = scored ? points / scored : 1; const stars = starsFor(pct);
    const key = `pb:g${grade}:${skill}`; const best = Math.max(stars, (store.get(key) || {}).best || 0); store.set(key, { best });
    const msg = stars === 3 ? "رائع! مهارتك تتألق" : stars === 2 ? "أحسنت! خطوة أخرى نحو التألق" : "بداية جميلة! كل خطوة صغيرة تصنع فرقًا";
    const shareBox = h("div", { class: "feedback", "aria-live": "polite" });
    const card = { grade, skill, stars, done: queue.length };
    const shareBtn = h("button", { class: "primary", onclick: () => shareCard(card, shareBox) }, "📤 شارك بطاقة الإنجاز");
    put(app, head, h("div", { class: "stage" }, h("span", { class: "step done" }, "Learn"), h("span", { class: "step done" }, "Play"), h("span", { class: "step on" }, "Shine · تألّق")),
      h("div", { class: "card shine" }, h("div", { class: "stars", "aria-label": `${stars} من 3 نجوم` }, "★".repeat(stars) + "☆".repeat(3 - stars)),
        h("h2", {}, msg),
        scored ? h("p", {}, `من المحاولة الأولى: ${firstTry} من ${scored} · أنهيت ${queue.length} نشاطًا`) : h("p", {}, `أنهيت ${queue.length} نشاطًا تدريبيًا`),
        stars < 3 ? h("p", { class: "small" }, "أعد المسار لتجمع نجومًا أكثر — التدرّب المتكرر يصنع الفرق.") : null,
        h("p", { class: "small", dir: "ltr" }, "Small steps. Brighter skills."),
        h("div", { class: "row center" }, shareBtn, h("button", { class: "ghost", onclick: () => location.reload() }, "أعد المحاولة"), h("a", { class: "ghost", href: "./" }, "كل المسارات")),
        h("p", { class: "small" }, "البطاقة لا تحتوي على اسمك أو أي بيانات شخصية."), shareBox));
  };
  learn();
}

// Achievement card: drawn locally on a canvas; contains only grade, skill and stars.
function drawCard({ grade, skill, stars, done }) {
  const S = SKILLS[skill]; const c = document.createElement("canvas"); c.width = 1080; c.height = 1080;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, "#8E1E4A"); g.addColorStop(1, "#4A0A20");
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
  x.save(); x.beginPath(); x.roundRect(80, 200, 920, 700, 48); x.clip();
  x.fillStyle = "#ffffff"; x.fillRect(80, 200, 920, 700); x.fillStyle = S.color; x.fillRect(80, 200, 920, 18); x.restore();
  const fit = (t, px, weight, max) => { let s = px; do { x.font = `${weight} ${s}px 'Segoe UI', Arial, sans-serif`; s -= 2; } while (x.measureText(t).width > max && s > 20); };
  x.textAlign = "center"; x.direction = "ltr";
  x.fillStyle = "#F3D9B0"; x.font = "700 64px 'Segoe UI', Arial, sans-serif"; x.fillText("Prism Boost", 540, 120);
  x.font = "500 34px 'Segoe UI', Arial, sans-serif"; x.fillText("Learn · Play · Shine", 540, 170);
  x.font = "120px 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif"; x.fillStyle = "#000"; x.fillText(S.icon, 540, 360);
  x.fillStyle = S.color; fit(`${S.en} · Grade ${grade}`, 64, 800, 840); x.fillText(`${S.en} · Grade ${grade}`, 540, 470);
  x.direction = "rtl"; x.fillStyle = "#3E3036"; x.font = "700 48px Tahoma, Arial, sans-serif"; x.fillText(`${S.ar} · الصف ${grade}`, 540, 545);
  x.direction = "ltr"; x.fillStyle = "#E0A21B"; x.font = "140px Arial, sans-serif"; x.fillText("★".repeat(stars) + "☆".repeat(3 - stars), 540, 710);
  x.direction = "rtl"; x.fillStyle = "#3E3036"; x.font = "600 40px Tahoma, Arial, sans-serif"; x.fillText(`أكملت المسار · ${done} نشاطًا`, 540, 800);
  x.direction = "ltr"; x.fillStyle = "#6B0F2F"; x.font = "italic 600 36px 'Segoe UI', Arial, sans-serif"; x.fillText("Small steps. Brighter skills.", 540, 860);
  x.fillStyle = "#F3D9B0"; x.font = "500 30px 'Segoe UI', Arial, sans-serif"; x.fillText("Powered by Skill Prism · Step Up Omni", 540, 990);
  return c;
}
async function shareCard(card, box) {
  const canvas = drawCard(card);
  const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  const name = `prism-boost-g${card.grade}-${card.skill}.png`;
  box.className = "feedback info";
  try {
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: "Prism Boost", text: "Small steps. Brighter skills." });
      put(box, h("strong", {}, "✓ تمت المشاركة")); return;
    }
  } catch (e) { if (e && e.name === "AbortError") { box.className = "feedback"; put(box); return; } }
  const url = URL.createObjectURL(blob);
  put(box, h("strong", {}, "بطاقتك جاهزة"), h("img", { src: url, alt: "بطاقة الإنجاز", class: "card-img" }),
    h("div", { class: "row center" }, h("a", { class: "primary", href: url, download: name }, "حفظ الصورة")),
    h("p", { class: "small" }, "على الهاتف يمكنك أيضًا الضغط مطولًا على الصورة لحفظها أو مشاركتها."));
}

const route = parseRoute(location.search);
(route.view === "path" ? path(route) : home(route));
