// Activity renderers. renderItem(item, done, opts) returns { el, objective }.
// Objective items call done({ firstCorrect, correct, supported }) once; productive items call done({ reviewed }).
// Smart Error Recovery: wrong first try → hint linked to that error → one more try (counts as supported) → reveal + explanation.
const h = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false && k !== "") n.append(k.nodeType ? k : document.createTextNode(k));
  return n;
};
export { h };
export const put = (el, ...kids) => el.replaceChildren(...kids.flat().filter((k) => k != null && k !== false && k !== ""));
export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const en = (text, cls = "") => h("p", { class: `en ${cls}`, dir: "ltr", lang: "en" }, text);
export const hasTTS = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

export function speak(text, rate = 0.92) {
  if (!hasTTS() || !text) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-GB"; u.rate = rate;
    const v = window.speechSynthesis.getVoices().find((x) => /^en(-|_)GB/i.test(x.lang)) || window.speechSynthesis.getVoices().find((x) => /^en(-|_)/i.test(x.lang));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}
export const stopSpeech = () => { try { if (hasTTS()) window.speechSynthesis.cancel(); } catch { /* ignore */ } };

const MSG = {
  right: "✓ صحيح!", rightSecond: "✓ صحيح بعد المحاولة الثانية — أحسنت التصحيح",
  wrong: "✗ ليست الإجابة الصحيحة", hint: "💡 تلميح — فكّر مرة أخرى", reveal: "إليك الإجابة الصحيحة والسبب:",
};

function result(box, { ok, second, item, extra }) {
  box.className = `feedback ${ok ? "ok" : "no"}`;
  put(box,
    h("strong", {}, ok ? (second ? MSG.rightSecond : MSG.right) : MSG.wrong),
    !ok ? h("p", {}, MSG.reveal) : null,
    extra || null,
    item.explain ? en(item.explain, "explain") : null,
    !ok || second ? h("p", { class: "small" }, "الخطأ جزء من التعلّم؛ ستجد فرصة لتطبيق الفكرة من جديد.") : null);
}
function hint(box, text) {
  box.className = "feedback hint";
  put(box, h("strong", {}, MSG.hint), text ? h("p", {}, text) : null, h("p", { class: "small" }, "لديك محاولة أخرى."));
}

// ---------- choice (mcq, gap_fill, true_false) ----------
function choice(item, done, opts, labels, correctIndex, { retry, gap, icons }) {
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const order = item.type === "true_false" ? labels.map((_, i) => i) : shuffle(labels.map((_, i) => i));
  let tries = 0, finished = false;
  const sentence = gap ? h("p", { class: "en prompt gap", dir: "ltr", lang: "en" }, ...item.prompt.split("___").flatMap((part, i, arr) => i < arr.length - 1 ? [part, h("span", { class: "blank" }, "_____")] : [part])) : en(item.prompt, "prompt");
  const blank = sentence.querySelector && sentence.querySelector(".blank");
  const btns = order.map((oi) => h("button", { type: "button", class: `opt${icons ? " pic" : ""}`, dir: "ltr", lang: "en", "data-i": String(oi), onclick: (ev) => {
    if (finished) return;
    tries++; const btn = ev.currentTarget; const ok = oi === correctIndex;
    if (!ok && retry && tries === 1) {
      btn.disabled = true; btn.classList.add("wrong"); btn.setAttribute("aria-label", `${labels[oi]} — ليست صحيحة`);
      hint(box, (item.optionHints && item.optionHints[labels[oi]]) || item.hint);
      return;
    }
    finished = true;
    btns.forEach((b) => (b.disabled = true));
    btns[order.indexOf(correctIndex)].classList.add("right");
    if (!ok) btn.classList.add("wrong");
    if (blank) { blank.textContent = labels[correctIndex]; blank.classList.add("filled"); }
    result(box, { ok, second: ok && tries > 1, item, extra: !ok && !retry && item.hint ? h("p", {}, item.hint) : null });
    done({ firstCorrect: ok && tries === 1, correct: ok, supported: tries > 1 || !ok });
  } }, icons ? h("span", { class: "pic-ic", "aria-hidden": "true" }, icons[oi]) : null, h("span", {}, labels[oi])));
  return h("div", { class: "act" }, sentence, h("div", { class: `opts${icons ? " pics" : ""}`, role: "group", "aria-label": "الخيارات" }, btns), box);
}

// ---------- order (words or lines) ----------
function order(it, done, retry) {
  const pool = shuffle(it.answer.map((t, i) => ({ t, i })));
  let used = [], tries = 0, locked = false;
  const lines = it.layout === "lines";
  const line = h("ol", { class: `built${lines ? " lines" : ""}`, dir: "ltr", "aria-label": "إجابتك" });
  const bank = h("div", { class: `bank${lines ? " lines" : ""}`, dir: "ltr" });
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const check = h("button", { type: "button", class: "primary", onclick: () => {
    tries++;
    const got = used.map((k) => pool[k].t);
    const ok = got.join("\u0001") === it.answer.join("\u0001");
    if (!ok && retry && tries === 1) {
      const firstWrong = got.findIndex((t, k) => t !== it.answer[k]);
      hint(box, `${it.hint || ""}${firstWrong >= 0 ? ` — أول موضع يحتاج مراجعة: رقم ${firstWrong + 1}.` : ""}`);
      line.classList.add("wrong"); setTimeout(() => line.classList.remove("wrong"), 600);
      return;
    }
    locked = true; draw(); line.classList.add(ok ? "right" : "wrong");
    result(box, { ok, second: ok && tries > 1, item: it, extra: ok ? null : h("ol", { class: "answer-key", dir: "ltr" }, it.answer.map((t) => h("li", { lang: "en" }, t))) });
    done({ firstCorrect: ok && tries === 1, correct: ok, supported: tries > 1 || !ok });
  } }, "تحقّق");
  const undo = h("button", { type: "button", class: "ghost", onclick: () => { used.pop(); draw(); } }, "تراجع");
  const reset = h("button", { type: "button", class: "ghost", onclick: () => { used = []; draw(); } }, "إعادة");
  const draw = () => {
    put(line, used.map((k) => h("li", { class: "chip on", lang: "en" }, pool[k].t)));
    if (!used.length) line.append(h("li", { class: "placeholder" }, lines ? "اضغط الجمل بالترتيب الصحيح" : "اضغط الكلمات بالترتيب"));
    put(bank, pool.map((p, k) => { const b = h("button", { type: "button", class: "chip", lang: "en", onclick: () => { used.push(k); draw(); } }, p.t); b.disabled = locked || used.includes(k); return b; }));
    check.disabled = locked || used.length !== pool.length; reset.disabled = locked || !used.length; undo.disabled = locked || !used.length;
  };
  draw();
  return h("div", { class: "act" }, en(it.prompt, "prompt"), line, bank, h("div", { class: "row" }, check, undo, reset), box);
}

// ---------- match ----------
function match(it, done) {
  const left = it.pairs.map((p) => p[0]); const right = shuffle(it.pairs.map((p) => p[1]));
  let pick = null, mistakes = 0, matched = 0;
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const L = left.map((t, i) => h("button", { type: "button", class: "chip", dir: "ltr", lang: "en", "aria-pressed": "false", onclick: () => {
    L.forEach((b) => { b.classList.remove("sel"); b.setAttribute("aria-pressed", "false"); });
    L[i].classList.add("sel"); L[i].setAttribute("aria-pressed", "true"); pick = i;
  } }, t));
  const Rb = right.map((t) => h("button", { type: "button", class: "chip", dir: "ltr", lang: "en", onclick: (ev) => {
    const btn = ev.currentTarget;
    if (pick === null) { hint(box, "اختر كلمة من العمود الأول أولًا، ثم اختر معناها."); return; }
    if (it.pairs[pick][1] === t) {
      L[pick].disabled = true; btn.disabled = true; L[pick].classList.add("right"); L[pick].classList.remove("sel"); btn.classList.add("right"); matched++; pick = null;
      box.className = "feedback"; put(box);
      if (matched === left.length) {
        const ok = mistakes === 0;
        result(box, { ok: true, second: !ok, item: it, extra: ok ? null : h("p", {}, `أكملت المطابقة بعد ${mistakes} ${mistakes === 1 ? "محاولة خاطئة" : "محاولات خاطئة"}.`) });
        done({ firstCorrect: ok, correct: true, supported: !ok });
      }
    } else {
      mistakes++; btn.classList.add("shake"); setTimeout(() => btn.classList.remove("shake"), 400);
      hint(box, it.hint || "فكّر في معنى الكلمة.");
    }
  } }, t));
  return h("div", { class: "act" }, en(it.prompt, "prompt"), h("p", { class: "small" }, "اضغط عنصرًا من العمود الأول، ثم اضغط ما يناسبه."), h("div", { class: "match" }, h("div", { role: "group", "aria-label": "العمود الأول" }, L), h("div", { role: "group", "aria-label": "العمود الثاني" }, Rb)), box);
}

// ---------- categorize ----------
function categorize(it, done, retry) {
  const items = shuffle(it.items.map(([t, c], i) => ({ t, c, i })));
  const pick = new Map(); let tries = 0, locked = false;
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const rows = items.map((x) => {
    const btns = it.categories.map((cat, ci) => h("button", { type: "button", class: "chip small", "aria-pressed": "false", lang: "en", onclick: () => {
      if (locked) return; pick.set(x.i, ci); btns.forEach((b, bi) => { b.classList.toggle("sel", bi === ci); b.setAttribute("aria-pressed", String(bi === ci)); });
      row.classList.remove("wrong"); check.disabled = pick.size !== items.length;
    } }, cat));
    const row = h("div", { class: "cat-row", role: "group", "aria-label": x.t }, h("span", { class: "cat-item", dir: "ltr", lang: "en" }, x.t), h("div", { class: "cat-btns", dir: "ltr" }, btns));
    row._x = x; row._btns = btns; return row;
  });
  const check = h("button", { type: "button", class: "primary", disabled: true, onclick: () => {
    tries++;
    const wrong = rows.filter((r) => pick.get(r._x.i) !== r._x.c);
    if (wrong.length && retry && tries === 1) {
      wrong.forEach((r) => r.classList.add("wrong"));
      hint(box, `${it.hint || ""} — راجع ${wrong.length === 1 ? "العنصر المعلَّم" : `العناصر المعلَّمة (${wrong.length})`}.`);
      return;
    }
    locked = true; const ok = !wrong.length;
    rows.forEach((r) => { r.classList.remove("wrong"); r.classList.add(pick.get(r._x.i) === r._x.c ? "right" : "fixed"); r._btns.forEach((b, bi) => { b.disabled = true; if (bi === r._x.c) b.classList.add("right"); }); });
    check.disabled = true;
    result(box, { ok, second: ok && tries > 1, item: it });
    done({ firstCorrect: ok && tries === 1, correct: ok, supported: tries > 1 || !ok });
  } }, "تحقّق");
  return h("div", { class: "act" }, en(it.prompt, "prompt"), h("div", { class: "cats" }, rows), h("div", { class: "row" }, check), box);
}

// ---------- spot the mistake ----------
function spot(it, done, retry) {
  let tries = 0, finished = false;
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const toks = it.tokens.map((t, i) => h("button", { type: "button", class: "tok", lang: "en", onclick: (ev) => {
    if (finished) return; tries++;
    const ok = i === it.answer;
    if (!ok && retry && tries === 1) { ev.currentTarget.classList.add("wrong"); ev.currentTarget.disabled = true; hint(box, it.hint); return; }
    finished = true; toks.forEach((b) => (b.disabled = true));
    toks[it.answer].classList.add("right");
    if (!ok) ev.currentTarget.classList.add("wrong");
    result(box, { ok, second: ok && tries > 1, item: it, extra: h("p", {}, "التصحيح: ", h("bdi", { dir: "ltr", lang: "en", class: "fix" }, it.fix)) });
    done({ firstCorrect: ok && tries === 1, correct: ok, supported: tries > 1 || !ok });
  } }, t));
  return h("div", { class: "act" }, en(it.prompt, "prompt"), h("p", { class: "tokens", dir: "ltr" }, toks), box);
}

// ---------- speaking ----------
let micConsent = false; // asked once per page visit; never stored
const words = (s) => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);

function checklist(points) {
  const boxes = points.map((c) => h("label", { class: "check", dir: "ltr" }, h("input", { type: "checkbox" }), " ", h("span", { lang: "en" }, c)));
  return { el: h("fieldset", { class: "checks" }, h("legend", {}, "قائمة التحقق الذاتي"), boxes), count: () => boxes.filter((b) => b.querySelector("input").checked).length, all: () => boxes.every((b) => b.querySelector("input").checked), lock: () => boxes.forEach((b) => (b.querySelector("input").disabled = true)) };
}

function speakItem(it, done) {
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const mbox = h("div", { class: "feedback", "aria-live": "polite" });
  const tts = hasTTS();
  let current = it.model;
  const modelLine = en(`“${it.model}”`, "model");
  const parts = [en(it.prompt, "prompt")];
  if (it.mode === "swap") {
    const shown = en(it.frame.replace("___", "_____"), "model");
    const chips = it.choices.map((c) => h("button", { type: "button", class: "chip", lang: "en", onclick: () => {
      chips.forEach((x) => x.classList.toggle("sel", x === chipsMap.get(c))); current = it.frame.replace("___", c); shown.textContent = current;
    } }, c));
    const chipsMap = new Map(it.choices.map((c, i) => [c, chips[i]]));
    parts.push(h("p", { class: "small" }, "اختر كلمات تناسبك لتكمل الجملة، ثم قلها بصوتك:"), h("div", { class: "bank", dir: "ltr" }, chips), shown);
  } else if (it.mode === "free") {
    const helpBox = h("div", { class: "help", hidden: true }, it.tips ? h("ul", { class: "tips", dir: "ltr" }, it.tips.map((t) => h("li", { lang: "en" }, t))) : null, h("p", { class: "small" }, "مثال واحد فقط، وليس الإجابة الوحيدة:"), modelLine);
    parts.push(h("button", { type: "button", class: "link", "aria-expanded": "false", onclick: (ev) => { helpBox.hidden = !helpBox.hidden; ev.currentTarget.setAttribute("aria-expanded", String(!helpBox.hidden)); ev.currentTarget.textContent = helpBox.hidden ? "💡 أظهر المساعدة" : "إخفاء المساعدة"; } }, "💡 أظهر المساعدة"), helpBox);
  } else {
    parts.push(modelLine);
    if (it.tips) parts.push(h("ul", { class: "tips", dir: "ltr" }, it.tips.map((t) => h("li", { lang: "en" }, t))));
  }
  if (it.mode !== "free") parts.push(h("div", { class: "row" },
    tts ? h("button", { type: "button", class: "ghost", onclick: () => speak(current) }, "🔊 استمع") : null,
    tts ? h("button", { type: "button", class: "ghost", onclick: () => speak(current, 0.7) }, "🐢 أبطأ") : null));
  if (!tts && it.mode !== "free") parts.push(h("p", { class: "small notice-inline" }, "الصوت غير متاح في هذا المتصفح؛ اقرأ النموذج بصوتك."));
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (SR) {
    const run = () => {
      let r;
      try { r = new SR(); } catch { mbox.className = "feedback info"; put(mbox, h("strong", {}, "أداة التعرف على الكلمات غير متاحة في هذا المتصفح.")); return; }
      r.lang = "en-GB"; r.interimResults = false; r.maxAlternatives = 1; mic.disabled = true; mic.textContent = "🎙️ أستمع الآن…";
      const target = words(it.mode === "free" ? "" : current);
      r.onresult = (e) => {
        const said = e.results[0][0].transcript; const got = new Set(words(said));
        mbox.className = "feedback info";
        put(mbox,
          target.length ? h("strong", {}, `تعرّف المتصفح على ${target.filter((w) => got.has(w)).length} من ${target.length} كلمات النموذج`) : h("strong", {}, "هذا ما تعرّف عليه المتصفح:"),
          en(`“${said}”`),
          h("p", { class: "small" }, "هذه مطابقة كلمات تقريبية وليست تقييمًا للنطق. قد يخطئ التعرف بسبب الضوضاء أو اللهجة أو الميكروفون. قيّم نفسك بقائمة التحقق."));
      };
      r.onerror = (e) => { mbox.className = "feedback info"; put(mbox, h("strong", {}, e.error === "not-allowed" ? "لم يُسمح باستخدام الميكروفون. تدرّب بصوتك دون الأداة." : "لم نتمكن من التعرف على الكلام. لا بأس — تدرّب بصوتك وقيّم نفسك.")); };
      const guard = setTimeout(() => { try { r.abort(); } catch { /* already stopped */ } }, 12000);
      r.onend = () => { clearTimeout(guard); mic.disabled = false; mic.textContent = "🎙️ جرّب التعرف على الكلمات (اختياري)"; };
      try { r.start(); } catch { r.onend(); }
    };
    const consent = h("div", { class: "consent", role: "group", "aria-label": "موافقة الميكروفون", hidden: true },
      h("strong", {}, "قبل استخدام الميكروفون"),
      h("ul", {},
        h("li", {}, "هذه الأداة اختيارية ومعطّلة افتراضيًا، ويمكنك التدرّب دونها."),
        h("li", {}, "قد يرسل المتصفح صوتك إلى خدمة التعرف على الكلام لدى مزوّد المتصفح (مثل Google أو Apple) لتحويله إلى نص."),
        h("li", {}, "Prism Boost لا يسجّل صوتك ولا يحفظه ولا يرسله إلى أي جهة."),
        h("li", {}, "النتيجة مطابقة كلمات تقريبية، وليست تقييمًا للنطق، ولا تؤثر في التقدم.")),
      h("div", { class: "row" },
        h("button", { type: "button", class: "primary", onclick: () => { micConsent = true; consent.hidden = true; run(); } }, "موافق، جرّب"),
        h("button", { type: "button", class: "ghost", onclick: () => { consent.hidden = true; mic.focus(); } }, "لا، شكرًا")));
    const mic = h("button", { type: "button", class: "ghost", onclick: () => { if (micConsent) run(); else { consent.hidden = false; consent.querySelector("button").focus(); } } }, "🎙️ جرّب التعرف على الكلمات (اختياري)");
    parts.push(h("div", { class: "row" }, mic), consent, mbox);
  } else {
    parts.push(h("p", { class: "small" }, "الميكروفون غير متاح في هذا المتصفح — لا بأس، تدرّب بصوتك وقيّم نفسك بقائمة التحقق."));
  }
  const cl = checklist(it.checklist);
  const fin = h("button", { type: "button", class: "primary", onclick: () => {
    fin.disabled = true; cl.lock(); const all = cl.all();
    box.className = "feedback ok";
    put(box, h("strong", {}, all ? "✓ أحسنت! راجعت كل بنود التحقق" : `✓ تدرّبت. راجعت ${cl.count()} من ${it.checklist.length} بنود`),
      h("p", { class: "small" }, "مهارة التحدث تعتمد على مراجعتك الذاتية أو مراجعة معلمك؛ لا يقيّم التطبيق نطقك آليًا."),
      it.mode !== "repeat" ? h("details", {}, h("summary", {}, "قارن بنموذج"), modelLine.cloneNode(true)) : null);
    done({ reviewed: all });
  } }, "أنهيت التدرّب");
  parts.push(cl.el, h("div", { class: "row" }, fin), box);
  return h("div", { class: "act" }, parts);
}

// ---------- writing ----------
function writeItem(it, done) {
  const ta = h("textarea", { dir: "ltr", lang: "en", rows: "5", placeholder: "Write here…", "aria-label": "كتابتك", autocomplete: "off", spellcheck: "true" });
  const wc = () => ta.value.trim().split(/\s+/).filter(Boolean).length;
  const count = h("span", { class: "count", dir: "ltr", "aria-live": "off" }, "0 words");
  ta.addEventListener("input", () => { count.textContent = `${wc()} words`; });
  const helpBox = it.tips ? h("div", { class: "help", hidden: true }, h("p", { class: "small" }, "بدايات مقترحة (اضغط لإضافتها):"),
    h("div", { class: "bank", dir: "ltr" }, it.tips.map((t) => h("button", { type: "button", class: "chip", lang: "en", onclick: () => {
      const add = t.replace(/\s*…\s*[!?.]?$/, " ").replace(/^…\s*/, "");
      ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + " " : ta.value) + add; ta.focus(); ta.dispatchEvent(new Event("input"));
    } }, t)))) : null;
  const helpBtn = helpBox ? h("button", { type: "button", class: "link", "aria-expanded": "false", onclick: () => { helpBox.hidden = !helpBox.hidden; helpBtn.setAttribute("aria-expanded", String(!helpBox.hidden)); helpBtn.textContent = helpBox.hidden ? "💡 أظهر المساعدة" : "إخفاء المساعدة"; } }, "💡 أظهر المساعدة") : null;
  const cl = checklist(it.checklist);
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const finish = h("button", { type: "button", class: "primary", onclick: () => {
    if (!wc()) { hint(box, "اكتب محاولتك أولًا، ولو جملة واحدة."); return; }
    finish.disabled = true; cl.lock(); const all = cl.all();
    box.className = "feedback ok";
    put(box, h("strong", {}, all ? "✓ ممتاز! راجعت كل البنود" : `✓ أحسنت! راجعت ${cl.count()} من ${it.checklist.length} بنود — عُد إلى الباقي`),
      h("p", {}, "قارن كتابتك بهذا النموذج؛ هو مثال واحد وليس الإجابة الوحيدة:"), en(it.model, "model"),
      h("p", { class: "small" }, "عدد الكلمات لا يدل على جودة الكتابة؛ المهم وضوح الفكرة وصحة الجمل. لا تُحفظ كتابتك ولا تُرسل إلى أي مكان."));
    done({ reviewed: all });
  } }, "أنهيت الكتابة");
  return h("div", { class: "act" }, en(it.prompt, "prompt"), helpBtn, helpBox, ta, count, cl.el, h("div", { class: "row" }, finish), box);
}

export function renderItem(item, done, { mode = "practice" } = {}) {
  const retry = mode !== "diagnostic" && mode !== "recovery";
  switch (item.type) {
    case "mcq": return { objective: true, el: choice(item, done, null, item.options, item.answer, { retry, icons: item.icons, gap: !item.icons && item.prompt.includes("___") }) };
    case "gap_fill": return { objective: true, el: choice(item, done, null, item.options, item.answer, { retry, gap: item.prompt.includes("___") }) };
    case "true_false": return { objective: true, el: choice(item, done, null, ["True", "False"], item.answer ? 0 : 1, { retry: false }) };
    case "order": return { objective: true, el: order(item, done, retry) };
    case "match": return { objective: true, el: match(item, done) };
    case "categorize": return { objective: true, el: categorize(item, done, retry) };
    case "spot": return { objective: true, el: spot(item, done, retry) };
    case "speak": return { objective: false, el: speakItem(item, done) };
    case "write": return { objective: false, el: writeItem(item, done) };
    default: return { objective: false, el: h("p", {}, `Unsupported item type: ${item.type}`) };
  }
}
