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

function feedback(box, ok, item) {
  box.className = `feedback ${ok ? "ok" : "no"}`;
  put(box, 
    h("strong", {}, ok ? "✓ أحسنت!" : "✗ ليست الإجابة الصحيحة"),
    item.feedback && (ok ? item.feedback.correct : item.feedback.wrong) ? en(ok ? item.feedback.correct : item.feedback.wrong) : null,
    item.explain ? en(item.explain, "explain") : null,
  );
}

function choice(item, done, options, correctIndex) {
  const box = h("div", { class: "feedback", "aria-live": "polite" });
  const btns = options.map((o, i) => h("button", { class: "opt", dir: "ltr", lang: "en", onclick: () => {
    btns.forEach((b) => (b.disabled = true));
    btns[correctIndex].classList.add("right");
    if (i !== correctIndex) btns[i].classList.add("wrong");
    feedback(box, i === correctIndex, item); done({ correct: i === correctIndex });
  } }, o));
  return h("div", {}, en(item.prompt, "prompt"), h("div", { class: "opts" }, btns), box);
}

const R = {
  mcq: (it, done) => ({ auto: true, el: choice(it, done, it.options, it.answer) }),
  gap_fill: (it, done) => ({ auto: true, el: choice(it, done, it.options, it.answer) }),
  true_false: (it, done) => ({ auto: true, el: choice(it, done, ["True", "False"], it.answer ? 0 : 1) }),
  order: (it, done) => {
    const pool = shuffle(it.tokens || it.answer); let used = [];
    const line = h("div", { class: "built", dir: "ltr" }); const bank = h("div", { class: "bank", dir: "ltr" });
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    let locked = false;
    const check = h("button", { class: "primary", onclick: () => {
      const ok = used.map((i) => pool[i]).join(" ") === it.answer.join(" ");
      locked = true; draw(); line.classList.add(ok ? "right" : "wrong");
      feedback(box, ok, { ...it, explain: ok ? it.explain : `Correct order: ${it.answer.join(" ")}` }); done({ correct: ok });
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
    const L = left.map((t, i) => h("button", { class: "chip", dir: "ltr", onclick: () => { L.forEach((b) => b.classList.remove("sel")); L[i].classList.add("sel"); pick = i; } }, t));
    const Rb = right.map((t) => h("button", { class: "chip", dir: "ltr", onclick: (ev) => {
      if (pick === null) return;
      if (it.pairs[pick][1] === t) {
        L[pick].disabled = true; ev.currentTarget.disabled = true; L[pick].classList.add("right"); ev.currentTarget.classList.add("right"); matched++; pick = null;
        if (matched === left.length) { const ok = mistakes === 0; feedback(box, ok, it); done({ correct: ok }); }
      } else { mistakes++; ev.currentTarget.classList.add("shake"); setTimeout(() => ev.currentTarget.classList.remove("shake"), 400); }
    } }, t));
    return { auto: true, el: h("div", {}, it.prompt ? en(it.prompt, "prompt") : null, h("div", { class: "match" }, h("div", {}, L), h("div", {}, Rb)), box) };
  },
  speak: (it, done) => {
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    const listen = h("button", { class: "ghost", onclick: () => speak(it.model) }, "🔊 استمع للنموذج");
    const parts = [en(it.prompt, "prompt"), en(`“${it.model}”`, "model"), h("div", { class: "row" }, listen)];
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      const mic = h("button", { class: "primary", onclick: () => {
        const r = new SR(); r.lang = "en-GB"; r.interimResults = false; mic.disabled = true; mic.textContent = "🎙️ أتحدث الآن…";
        r.onresult = (e) => {
          const said = e.results[0][0].transcript; const norm = (s) => s.toLowerCase().replace(/[^a-z' ]/g, "").split(/\s+/).filter(Boolean);
          const target = norm(it.model); const got = new Set(norm(said)); const hit = target.filter((w) => got.has(w)).length / target.length;
          box.className = "feedback info"; put(box, h("strong", {}, hit >= 0.8 ? "✓ نطق واضح!" : "حاول مرة أخرى بهدوء ووضوح"), en(`I heard: “${said}”`));
        };
        r.onend = () => { mic.disabled = false; mic.textContent = "🎙️ سجّل صوتك"; };
        r.start();
      } }, "🎙️ سجّل صوتك");
      parts[2].append(mic);
    }
    const self = h("button", { class: "primary", onclick: () => { self.disabled = true; done({ correct: null }); box.className = "feedback ok"; put(box, h("strong", {}, "✓ تدرّبت على الجملة")); } }, "قلتُها بثقة ✓");
    if (it.tips) parts.push(h("ul", { class: "tips", dir: "ltr" }, it.tips.map((t) => h("li", {}, t))));
    parts.push(h("div", { class: "row" }, self), box);
    return { auto: false, el: h("div", {}, parts) };
  },
  write: (it, done) => {
    const ta = h("textarea", { dir: "ltr", lang: "en", rows: "6", placeholder: "Write here…" });
    const count = h("span", { class: "count", dir: "ltr" }, "0 words");
    ta.addEventListener("input", () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; count.textContent = `${n} words${it.minWords ? ` / at least ${it.minWords}` : ""}`; });
    const checks = it.checklist.map((c) => h("label", { class: "check", dir: "ltr" }, h("input", { type: "checkbox" }), " ", c));
    const box = h("div", { class: "feedback", "aria-live": "polite" });
    const finish = h("button", { class: "primary", onclick: () => {
      const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
      if (it.minWords && n < it.minWords) { box.className = "feedback no"; put(box, h("strong", {}, `اكتب ${it.minWords} كلمة على الأقل`)); return; }
      finish.disabled = true; done({ correct: null });
      box.className = "feedback ok"; put(box, h("strong", {}, "✓ راجع قائمة التحقق ثم قارن بالنموذج"), it.model ? en(it.model, "model") : null);
    } }, "أنهيت الكتابة");
    return { auto: false, el: h("div", {}, en(it.prompt, "prompt"), ta, count, h("div", { class: "checks" }, checks), h("div", { class: "row" }, finish), box) };
  },
};

export function renderItem(item, done) {
  const r = R[item.type];
  if (!r) return { auto: false, el: h("p", {}, `Unsupported item type: ${item.type}`) };
  return r(item, done);
}
