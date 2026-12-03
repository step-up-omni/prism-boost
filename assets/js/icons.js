// Inline SVG line icons (no external files, inherit currentColor).
const s = (body, vb = "0 0 48 48") => `<svg viewBox="${vb}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const ICONS = {
  listening: s('<path d="M10 28v-4a14 14 0 0 1 28 0v4"/><rect x="7" y="27" width="8" height="13" rx="3"/><rect x="33" y="27" width="8" height="13" rx="3"/><path d="M21 21c2-2 4-2 6 0M18 17c4-4 8-4 12 0" opacity=".55"/>'),
  speaking: s('<rect x="18" y="6" width="12" height="22" rx="6"/><path d="M11 23a13 13 0 0 0 26 0M24 36v6M17 42h14"/><path d="M40 14c2 2 2 6 0 8M8 14c-2 2-2 6 0 8" opacity=".55"/>'),
  comprehension: s('<path d="M6 11c6-3 12-3 18 1v27c-6-4-12-4-18-1z"/><path d="M42 11c-6-3-12-3-18 1"/><circle cx="35" cy="29" r="6"/><path d="M39.5 33.5 44 38"/>'),
  vocabulary: s('<path d="M8 38 17 10l9 28M11 29h12"/><rect x="29" y="22" width="13" height="16" rx="3"/><path d="M29 30h13" opacity=".55"/><path d="M33 14l4-4 4 4" opacity=".55"/>'),
  grammar: s('<path d="M19 6h10M21 6v12L10 38a3 3 0 0 0 3 4h22a3 3 0 0 0 3-4L27 18V6"/><path d="M14 30h20" opacity=".55"/><circle cx="21" cy="35" r="1.5"/><circle cx="28" cy="33" r="1.5"/>'),
  "writing-prompt": s('<path d="M30 8l10 10-20 20H10V28z"/><path d="M26 12l10 10" opacity=".55"/><path d="M8 44h32"/>'),
  prism: `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="pg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#F3D9B0" stop-opacity=".55"/></linearGradient></defs><path d="M32 6 58 54H6z" fill="url(#pg1)" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 6 40 54" stroke="#fff" stroke-opacity=".7" stroke-width="2"/></svg>`,
  ear: s('<path d="M14 20a10 10 0 0 1 20 0c0 8-8 9-8 16a5 5 0 0 1-10 0"/><path d="M20 20a4 4 0 0 1 8 0"/>'),
};
export function icon(name, cls = "ico") { const span = document.createElement("span"); span.className = cls; span.innerHTML = ICONS[name] || ""; return span; }
