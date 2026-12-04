// Prism Power — the glass prism, shared by the home hero, the path map and the Shine screen.
// One white beam enters, five spectrum bands leave; `lit` (0–5) says how many bands glow.
// Pure string builder (no DOM) so the same markup also produces assets/img/prism.svg.
export const SPECTRUM = ["#8E1E4A", "#1F5FD1", "#0E8C8C", "#7B3FE4", "#E0A21B"];

let uid = 0;
export function prismSVG(lit = 5, { id = `p${++uid}` } = {}) {
  const ex = 146, ey = 78; // where the light leaves the glass
  const bands = SPECTRUM.map((c, i) => {
    const y0 = 20 + i * 22, y1 = y0 + 21;
    return `<path class="band${i < lit ? " on" : ""}" style="--i:${i}" d="M${ex} ${ey - 4 + i * 2} L236 ${y0} L236 ${y1} L${ex} ${ey - 2 + i * 2}Z" fill="${c}"/>`;
  }).join("");
  return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".96"/><stop offset=".5" stop-color="#F3E3F0" stop-opacity=".82"/><stop offset="1" stop-color="#C9A6D6" stop-opacity=".78"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D8E6FF" stop-opacity=".9"/><stop offset="1" stop-color="#8C6AB0" stop-opacity=".75"/></linearGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".35" stop-color="#F7C6DC" stop-opacity=".9"/><stop offset=".7" stop-color="#A9C6FF" stop-opacity=".9"/><stop offset="1" stop-color="#FFE3A3" stop-opacity=".9"/></linearGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
    <radialGradient id="${id}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5A0C29" stop-opacity=".28"/><stop offset="1" stop-color="#5A0C29" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="112" cy="138" rx="58" ry="7" fill="url(#${id}h)"/>
  <path d="M4 70 L92 66" stroke="#E0A21B" stroke-opacity=".35" stroke-width="9" stroke-linecap="round"/>
  <path d="M4 70 L92 66" stroke="url(#${id}b)" stroke-width="4.5" stroke-linecap="round"/>
  <g class="bands">${bands}</g>
  <g class="glass">
    <path d="M66 130 L104 14 L146 130 Z" fill="none" stroke="#5A0C29" stroke-opacity=".28" stroke-width="5" stroke-linejoin="round"/>
    <path d="M104 14 L146 130 L166 118 L124 6 Z" fill="url(#${id}s)" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
    <path d="M66 130 L104 14 L146 130 Z" fill="url(#${id}f)" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M88 66 L128 74 L112 90 Z" fill="url(#${id}r)" opacity=".95"/>
    <path d="M66 130 L146 130 L166 118 L86 118" fill="#FFFFFF" fill-opacity=".45"/>
    <path d="M88 58 L99 26" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M130 30 L152 98" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
    <circle cx="104" cy="15" r="2.6" fill="#FFFFFF"/>
  </g>
</svg>`;
}
