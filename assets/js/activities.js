// Activity renderers. Each returns { el, auto } and calls done({correct}) once answered.
// auto=true → counts toward the score; speaking / writing are self-checked practice.
const h = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
  return n;
};
export { h };
export const put = (el, ...kids) => el.replaceChildren(...kids.flat().filter((k) => k != null && k !== false && k !== ""));
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const en = (text, cls = "") => h("p", { class: `en ${cls}`, dir: "ltr", lang: "en" }, text);

export function speak(text, rate = 0.92) {
  if (!("speechSynthesis" in window) || !text) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB"; u.rate = rate;
  const v = window.speechSynthesis.getVoices().find((x) => /^en(-|_)/i.test(x.lang));
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
  return true;
}

function feedback(box, ok, item, extra) {
  box.className = `feedback ${ok ? "ok" : "no"}`;
  const fb = item.feedback && (ok ? item.feedback.correct : item.feedback.wrong);
  put(box,
    h("strong", {}, ok ? "✓ أحسنت!" : "✗ ليست الإجابة الصحيحة"),
    extra ? h("p", {}, extra) : null,
    fb && ok ? en(fb) : null,
    item.explain ? en(item.explain, "explain") : null,
  );
}

// Choice items: options are shuffled; a wrong first try gives a hint and one more try.
// Score: 1 on the first try, 0.5 on the second, 0 otherwise.
function choice(item, done, options, correctIndex, { retry = true, shuffled = true } = {}) {
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const order = shuffled ? shuffle(options.map((_, i) => i)) : options.map((_, i) => i);
  let tries = 0;
  const btns = order.map((oi) => h("button", { class: "opt", dir: "ltr", lang: "en", "data-i": String(oi), onclick: (ev) => {
    tries++; const btn = ev.currentTarget; const ok = oi === correctIndex;
    if (!ok && retry && tries === 1) {
      btn.disabled = true; btn.classList.add("wrong");
      box.className = "feedback hint";
      put(box, h("strong", {}, "💡 قريب! حاول مرة أخرى"), item.feedback && item.feedback.wrong ? en(item.feedback.wrong) : null);
      return;
    }
    btns.forEach((b) => (b.disabled = true));
    btns[order.indexOf(correctIndex)].classList.add("right");
    if (!ok) btn.classList.add("wrong");
    feedback(box, ok, item, ok && tries > 1 ? "صحّحت إجابتك في المحاولة الثانية." : null);
    done({ correct: ok, score: ok ? (tries === 1 ? 1 : 0.5) : 0 });
  } }, options[oi]));
  return h("div", {}, en(item.prompt, "prompt"), h("div", { class: "opts" }, btns), box);
}

let micConsent = false; // asked once per page visit; never stored
const words = (s) => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);

const R = {
  mcq: (it, done) => ({ auto: true, el: choice(it, done, it.options, it.answer) }),
  gap_fill: (it, done) => ({ auto: true, el: choice(it, done, it.options, it.answer) }),
  true_false: (it, done) => ({ auto: true, el: choice(it, done, ["True", "False"], it.answer ? 0 : 1, { retry: false, shuffled: false }) }),
  order: (it, done) => {
    const pool = shuffle(it.tokens || it.answer); let used = [];
    const line = h("div", { class: "built", dir: "ltr" }); const bank = h("div", { class: "bank", dir: "ltr" });
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    let locked = false;
    const check = h("button", { class: "primary", onclick: () => {
      const ok = used.map((i) => pool[i]).join(" ") === it.answer.join(" ");
      locked = true; draw(); line.classList.add(ok ? "right" : "wrong");
      feedback(box, ok, { ...it, explain: ok ? it.explain : `Correct order: ${it.answer.join(" ")}` }); done({ correct: ok, score: ok ? 1 : 0 });
    } }, "تحقّق");
    const reset = h("button", { class: "ghost", onclick: () => { used = []; draw(); } }, "إعادة");
    const draw = () => {
      put(line, ...used.map((i) => h("span", { class: "chip on" }, pool[i])));
      put(bank, ...pool.map((t, i) => { const b = h("button", { class: "chip", onclick: () => { used.push(i); draw(); } }, t); b.disabled = locked || used.includes(i); return b; }));
      check.disabled = locked || used.length !== pool.length; reset.disabled = locked;
    };
    draw();
    return { auto: true, el: h("div", {}, en(it.prompt, "prompt"), line, bank, h("div", { class: "row" }, check, reset), box) };
  },
  match: (it, done) => {
    const left = it.pairs.map((p) => p[0]); const right = shuffle(it.pairs.map((p) => p[1]));
    let pick = null, mistakes = 0, matched = 0;
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    const L = left.map((t, i) => h("button", { class: "chip", dir: "ltr", lang: "en", "aria-pressed": "false", onclick: () => {
      L.forEach((b) => { b.classList.remove("sel"); b.setAttribute("aria-pressed", "false"); });
      L[i].classList.add("sel"); L[i].setAttribute("aria-pressed", "true"); pick = i;
    } }, t));
    const Rb = right.map((t) => h("button", { class: "chip", dir: "ltr", lang: "en", onclick: (ev) => {
      const btn = ev.currentTarget;
      if (pick === null) { box.className = "feedback hint"; put(box, h("strong", {}, "اختر كلمة من العمود الأول أولًا")); return; }
      if (it.pairs[pick][1] === t) {
        L[pick].disabled = true; btn.disabled = true; L[pick].classList.add("right"); L[pick].classList.remove("sel"); btn.classList.add("right"); matched++; pick = null;
        box.className = "feedback"; put(box);
        if (matched === left.length) {
          const ok = mistakes === 0;
          feedback(box, true, it, ok ? "طابقت كل الكلمات من المحاولة الأولى." : `أكملت المطابقة بعد ${mistakes} ${mistakes === 1 ? "محاولة خاطئة" : "محاولات خاطئة"}.`);
          done({ correct: ok, score: Math.max(0, 1 - 0.25 * mistakes) });
        }
      } else {
        mistakes++; btn.classList.add("shake"); setTimeout(() => btn.classList.remove("shake"), 400);
        box.className = "feedback hint"; put(box, h("strong", {}, "💡 ليست هذه. فكّر في معنى الكلمة وحاول مرة أخرى"));
      }
    } }, t));
    return { auto: true, el: h("div", {}, it.prompt ? en(it.prompt, "prompt") : null, h("p", { class: "small" }, "اضغط كلمة، ثم اضغط معناها."), h("div", { class: "match" }, h("div", {}, L), h("div", {}, Rb)), box) };
  },
  speak: (it, done) => {
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    const mbox = h("div", { class: "feedback", "aria-live": "polite" });
    const tts = "speechSynthesis" in window;
    const row = h("div", { class: "row" },
      tts ? h("button", { class: "ghost", onclick: () => speak(it.model) }, "🔊 استمع للنموذج") : null,
      tts ? h("button", { class: "ghost", onclick: () => speak(it.model, 0.7) }, "🐢 أبطأ") : null);
    const parts = [en(it.prompt, "prompt"), en(`“${it.model}”`, "model"), row];
    if (it.tips) parts.push(h("ul", { class: "tips", dir: "ltr" }, it.tips.map((t) => h("li", { lang: "en" }, t))));
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const run = () => {
        let r;
        try { r = new SR(); } catch { put(mbox, h("strong", {}, "أداة التعرف على الكلمات غير متاحة في هذا المتصفح.")); mbox.className = "feedback info"; return; }
        r.lang = "en-GB"; r.interimResults = false; r.maxAlternatives = 1; mic.disabled = true; mic.textContent = "🎙️ أستمع الآن…";
        r.onresult = (e) => {
          const said = e.results[0][0].transcript; const target = words(it.model); const got = new Set(words(said));
          const hit = target.filter((w) => got.has(w)).length;
          mbox.className = "feedback info";
          put(mbox, h("strong", {}, `تعرّف المتصفح على ${hit} من ${target.length} كلمات النموذج`), en(`Recognised text: “${said}”`),
            h("p", { class: "small" }, "هذه مطابقة كلمات تقريبية وليست تقييمًا للنطق. قد يخطئ التعرف بسبب الضوضاء أو اللهجة أو الميكروفون، ويمكنك تغيير الكلمات لتتحدث عن نفسك."));
        };
        r.onerror = (e) => { mbox.className = "feedback info"; put(mbox, h("strong", {}, e.error === "not-allowed" ? "لم يُسمح باستخدام الميكروفون. يمكنك التدرّب بصوتك دون الأداة." : "لم نتمكن من التعرف على الكلام. لا بأس — تدرّب بصوتك وقيّم نفسك.")); };
        const guard = setTimeout(() => { try { r.abort(); } catch { /* already stopped */ } }, 12000);
        r.onend = () => { clearTimeout(guard); mic.disabled = false; mic.textContent = "🎙️ جرّب التعرف على الكلمات (اختياري)"; };
        r.start();
      };
      const consent = h("div", { class: "consent", role: "group", "aria-label": "موافقة الميكروفون", hidden: "" },
        h("strong", {}, "قبل استخدام الميكروفون"),
        h("ul", {},
          h("li", {}, "هذه الأداة اختيارية، ويمكنك التدرّب دونها."),
          h("li", {}, "يرسل المتصفح صوتك إلى خدمة التعرف على الكلام لدى مزوّد المتصفح (مثل Google أو Apple) لتحويله إلى نص."),
          h("li", {}, "Prism Boost لا يسجّل صوتك ولا يحفظه ولا يرسله إلى أي جهة أخرى."),
          h("li", {}, "النتيجة مطابقة كلمات تقريبية، وليست تقييمًا للنطق.")),
        h("div", { class: "row" },
          h("button", { class: "primary", onclick: () => { micConsent = true; consent.hidden = true; run(); } }, "موافق، جرّب"),
          h("button", { class: "ghost", onclick: () => { consent.hidden = true; } }, "لا، شكرًا")));
      const mic = h("button", { class: "ghost", onclick: () => { if (micConsent) run(); else consent.hidden = false; } }, "🎙️ جرّب التعرف على الكلمات (اختياري)");
      parts.push(h("div", { class: "row" }, mic), consent, mbox);
    }
    const self = h("button", { class: "primary", onclick: () => { self.disabled = true; done({ correct: null }); box.className = "feedback ok"; put(box, h("strong", {}, "✓ رائع! تدرّبت على الجملة"), h("p", {}, "قلها مرة أخرى بكلماتك عن نفسك لتثبت المهارة.")); } }, "قلتُها بصوت واضح ✓");
    parts.push(h("div", { class: "row" }, self), box);
    return { auto: false, el: h("div", {}, parts) };
  },
  write: (it, done) => {
    const ta = h("textarea", { dir: "ltr", lang: "en", rows: "6", placeholder: "Write here…", "aria-label": "Your writing", autocomplete: "off", spellcheck: "true" });
    const wc = () => ta.value.trim().split(/\s+/).filter(Boolean).length;
    const count = h("span", { class: "count", dir: "ltr" }, `0 words${it.minWords ? ` / at least ${it.minWords}` : ""}`);
    ta.addEventListener("input", () => { const n = wc(); count.textContent = `${n} words${it.minWords ? ` / at least ${it.minWords}` : ""}`; count.classList.toggle("met", !it.minWords || n >= it.minWords); });
    const starters = it.tips ? h("div", { class: "starters" }, h("span", { class: "small" }, "بدايات مقترحة (اضغط لإضافتها):"),
      h("div", { class: "bank", dir: "ltr" }, it.tips.map((t) => h("button", { class: "chip", lang: "en", onclick: () => {
        const add = t.replace(/\s*…\s*$/, " ").replace(/^…\s*/, "");
        ta.value = (ta.value && !/\s$/.test(ta.value) ? ta.value + " " : ta.value) + add; ta.focus(); ta.dispatchEvent(new Event("input"));
      } }, t)))) : null;
    const checks = it.checklist.map((c) => h("label", { class: "check", dir: "ltr" }, h("input", { type: "checkbox" }), " ", c));
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    const finish = h("button", { class: "primary", onclick: () => {
      const n = wc();
      if (it.minWords && n < it.minWords) { box.className = "feedback hint"; put(box, h("strong", {}, `أضف كلمات أكثر: ${n} من ${it.minWords} على الأقل`)); return; }
      const ticked = checks.filter((c) => c.querySelector("input").checked).length;
      finish.disabled = true; done({ correct: null });
      box.className = "feedback ok";
      put(box, h("strong", {}, ticked === checks.length ? "✓ ممتاز! راجعت كل البنود" : `✓ أحسنت! راجعت ${ticked} من ${checks.length} بنود — راجع الباقي`),
        h("p", {}, "قارن كتابتك بهذا النموذج، فهو مثال واحد وليس الإجابة الوحيدة:"), it.model ? en(it.model, "model") : null,
        h("p", { class: "small" }, "لا تُحفظ كتابتك ولا تُرسل إلى أي مكان."));
    } }, "أنهيت الكتابة");
    return { auto: false, el: h("div", {}, en(it.prompt, "prompt"), starters, ta, count, h("p", { class: "small" }, "قائمة التحقق:"), h("div", { class: "checks" }, checks), h("div", { class: "row" }, finish), box) };
  },
};

export function renderItem(item, done) {
  const r = R[item.type];
  if (!r) return { auto: false, el: h("p", {}, `Unsupported item type: ${item.type}`) };
  return r(item, done);
}
