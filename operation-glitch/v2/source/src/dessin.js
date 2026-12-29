// Tous les dessins du monde, tracés à la main sur canvas.
import { DOIGTS } from './clavier.js';
export const C = { nuit: '#06151a', fond: '#0a2329', eau: '#12414a', lampe: '#ffcf70', corail: '#ff7a59', os: '#fff6dc', menthe: '#9cf0d0', lilas: '#c9a8ff' };
const TAU = Math.PI * 2, ORDRE = ['AG', 'NG', 'MG', 'IG', 'ID', 'MD', 'ND', 'AD'];
export const alea = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

// Un bras souple : large au départ, fin au bout.
function bras(x, ax, ay, bx, by, l, ph, coul, bout) {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, N = 12, g = [], r = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, o = Math.sin(u * 4.4 + ph) * 9 * u * (1 - u * 0.4), px = ax + dx * u + nx * o, py = ay + dy * u + ny * o, w = l * (1 - u * 0.78);
    g.push([px + nx * w, py + ny * w]); r.unshift([px - nx * w, py - ny * w]);
  }
  x.fillStyle = coul; x.beginPath(); [...g, ...r].forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.fill();
  x.fillStyle = bout; x.beginPath(); x.arc(bx, by, l * 0.52, 0, TAU); x.fill();
}
// Octet : huit bras, un par doigt. actifs = { IG: {x, y} } en coordonnées monde.
export function octet(x, px, py, s, t, { actifs = {}, regard = 0, content = false, bulle = false } = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  ORDRE.forEach((d, i) => {
    const a = (i - 3.5) / 3.5, ax = a * 21, ay = 16, v = actifs[d];
    const bx = v ? (v.x - px) / s : a * 54 + Math.sin(t * 1.7 + i) * 7, by = v ? (v.y - py) / s : 62 - Math.abs(a) * 17 + Math.cos(t * 1.4 + i * 1.3) * 7;
    bras(x, ax, ay, bx, by, v ? 6.5 : 7.5, t * 2.2 + i, i % 2 ? '#d95f43' : '#e96c4d', DOIGTS[d].coul);
  });
  const g = x.createRadialGradient(-10, -26, 6, 0, -8, 52); g.addColorStop(0, '#ffb08f'); g.addColorStop(0.55, C.corail); g.addColorStop(1, '#b8452f');
  x.fillStyle = g; x.beginPath(); x.moveTo(-31, 14); x.bezierCurveTo(-46, -22, -30, -58, 0, -58); x.bezierCurveTo(30, -58, 46, -22, 31, 14); x.quadraticCurveTo(0, 32, -31, 14); x.fill();
  x.fillStyle = '#ffd6bd55'; for (const [a, b, r] of [[-20, -34, 4], [-11, -44, 3], [20, -36, 5], [27, -20, 3]]) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); }
  const cligne = Math.sin(t * 0.9) > 0.985 ? 0.12 : 1;
  for (const c of [-1, 1]) {
    x.fillStyle = C.os; x.beginPath(); x.ellipse(c * 13, -6, 9.5, 10.5 * cligne, 0, 0, TAU); x.fill();
    if (cligne === 1) { x.fillStyle = '#10232a'; x.beginPath(); x.roundRect(c * 13 - 6 + regard * 3, -9, 12, 6.5, 3); x.fill(); x.fillStyle = '#fff'; x.fillRect(c * 13 - 3 + regard * 3, -8, 3, 2.4); }
  }
  x.strokeStyle = '#7c2a1c'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); content ? x.arc(0, 7, 6, 0.15, Math.PI - 0.15) : x.arc(0, 9, 4, 0.3, Math.PI - 0.3); x.stroke();
  x.fillStyle = '#23474f'; x.beginPath(); x.roundRect(-19, -62, 38, 11, 5); x.fill(); x.fillStyle = C.lampe; x.beginPath(); x.arc(0, -58, 8, 0, TAU); x.fill(); x.fillStyle = '#fff8e2'; x.beginPath(); x.arc(-2, -60, 3, 0, TAU); x.fill();
  if (bulle) { x.strokeStyle = '#d8fbff'; x.lineWidth = 2.5; x.fillStyle = '#9ce9ff1c'; x.beginPath(); x.arc(0, 4, 78 + Math.sin(t * 3) * 2, 0, TAU); x.fill(); x.stroke(); x.beginPath(); x.arc(0, 4, 66, -2.4, -1.8); x.stroke(); }
  x.restore();
}

export function halo(x, px, py, r, coul, f = 1) { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, coul); g.addColorStop(1, coul.slice(0, 7) + '00'); x.globalAlpha = f; x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); x.globalAlpha = 1; }

const BETE = {
  meduse(x, t) { const b = 1 + Math.sin(t * 2) * 0.07; x.fillStyle = '#c9a8ffcc'; x.beginPath(); x.ellipse(0, 0, 26 * b, 21 / b, 0, Math.PI, TAU); x.quadraticCurveTo(13, 7, 0, 3); x.quadraticCurveTo(-13, 7, -26 * b, 0); x.fill(); x.strokeStyle = '#e6d6ff99'; x.lineWidth = 2.4; for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(i * 8, 3); x.quadraticCurveTo(i * 8 + Math.sin(t * 2 + i) * 9, 24, i * 7, 44 + Math.sin(t + i) * 5); x.stroke(); } x.fillStyle = '#fff6dc'; x.beginPath(); x.arc(-5, -9, 4, 0, TAU); x.fill(); },
  raie(x, t) { const a = Math.sin(t * 1.8) * 9; x.fillStyle = '#7cc7ff'; x.beginPath(); x.moveTo(-32, 0); x.quadraticCurveTo(0, -30 - a, 30, -6); x.quadraticCurveTo(38, 0, 30, 6); x.quadraticCurveTo(0, 30 + a, -32, 0); x.fill(); x.strokeStyle = '#7cc7ff'; x.lineWidth = 3; x.beginPath(); x.moveTo(-30, 0); x.quadraticCurveTo(-52, Math.sin(t * 2) * 8, -72, 0); x.stroke(); x.fillStyle = '#0a2329'; for (const s of [-6, 6]) { x.beginPath(); x.arc(22, s, 2.6, 0, TAU); x.fill(); } },
  nautile(x, t) { x.rotate(Math.sin(t) * 0.12); x.fillStyle = '#ffe3b8'; x.beginPath(); x.arc(0, 0, 25, 0, TAU); x.fill(); x.fillStyle = '#d9784f'; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 25, 2.7 + i * 0.5, 2.92 + i * 0.5); x.fill(); } x.strokeStyle = '#a9553a'; x.lineWidth = 2.5; x.beginPath(); for (let a = 0; a < 11; a += 0.3) x.lineTo(Math.cos(a) * a * 1.7, Math.sin(a) * a * 1.7); x.stroke(); x.strokeStyle = '#ffd0ae'; x.lineWidth = 3.4; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(20, 9 + i * 2); x.quadraticCurveTo(36, 8 + i * 5, 41 + Math.sin(t * 2 + i) * 4, 5 + i * 8); x.stroke(); } x.fillStyle = '#10232a'; x.beginPath(); x.arc(18, 5, 3.6, 0, TAU); x.fill(); },
  lune(x, t) { x.fillStyle = '#b9d9d5'; x.beginPath(); x.ellipse(0, 0, 30, 26, 0, 0, TAU); x.fill(); x.beginPath(); x.moveTo(-8, -20); x.lineTo(-15 + Math.sin(t * 2) * 5, -50); x.lineTo(7, -24); x.moveTo(-8, 20); x.lineTo(-15 - Math.sin(t * 2) * 5, 50); x.lineTo(7, 24); x.fill(); x.fillStyle = '#8db6b3'; x.beginPath(); x.ellipse(-26, 0, 8, 22, 0, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(16, -5, 6, 0, TAU); x.fill(); x.fillStyle = '#10232a'; x.beginPath(); x.arc(18, -5, 3, 0, TAU); x.fill(); },
  calmar(x, t) { x.fillStyle = '#ff9fb0'; x.beginPath(); x.moveTo(-40, 0); x.quadraticCurveTo(-20, -17, 14, -11); x.lineTo(14, 11); x.quadraticCurveTo(-20, 17, -40, 0); x.moveTo(-40, 0); x.lineTo(-30, -18); x.lineTo(-18, 0); x.lineTo(-30, 18); x.fill(); x.strokeStyle = '#ff9fb0'; x.lineWidth = 3.6; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(13, -8 + i * 4); x.quadraticCurveTo(30, -12 + i * 6 + Math.sin(t * 3 + i) * 5, 46, -10 + i * 5); x.stroke(); } x.fillStyle = '#fff6dc'; x.fillRect(38, -9, 17, 12); x.strokeStyle = '#a34b5c'; x.lineWidth = 1.5; x.strokeRect(38, -9, 17, 12); x.fillStyle = '#10232a'; x.beginPath(); x.arc(7, -3, 3, 0, TAU); x.fill(); }
};
export function bete(x, nom, px, py, s, t, sens = 1) { x.save(); x.translate(px, py); x.scale(s * sens, s); BETE[nom](x, t); x.restore(); }

export function algue(x, px, py, h, t, coul, n) { x.strokeStyle = coul; x.lineCap = 'round'; for (let k = 0; k < 3; k++) { x.lineWidth = 7 - k * 1.6; x.beginPath(); x.moveTo(px + k * 9 - 9, py); const H = h * (0.65 + 0.35 * alea(n + k)); for (let u = 0.1; u <= 1; u += 0.1) x.lineTo(px + k * 9 - 9 + Math.sin(u * 5 + t + n + k) * 11 * u, py - H * u); x.stroke(); } }

// Le décor de chaque zone, en silhouettes : on reconnaît le lieu sans texte.
export function repere(x, zone, px, sol, n, coul) {
  x.fillStyle = coul; const r = alea(n), h = 80 + r * 120; x.beginPath();
  if (zone === 0) { const q = sol - h * 1.25; x.roundRect(px - 150, q, 300, 22, 6); for (const p of [-128, -44, 40, 118]) x.rect(px + p, q, 15, sol - q); x.roundRect(px - 96, q - 46, 74, 46, 5); x.roundRect(px - 14, q - 30, 52, 30, 5); }
  else if (zone === 1) { for (let i = 0; i < 4; i++) x.ellipse(px + i * 26 - 40, sol - h * 0.7, 9 + r * 5, h * 0.85, (i - 1.5) * 0.1, 0, TAU); }
  else if (zone === 2) { x.moveTo(px - 130, sol); x.quadraticCurveTo(px - 30, sol - h * 1.2, px + 20, sol - h * 0.8); x.quadraticCurveTo(px + 60, sol - h * 0.4, px + 150, sol); }
  else if (zone === 3) { x.moveTo(px - 110, sol); x.lineTo(px - 134, sol - 62); x.lineTo(px + 104, sol - 100); x.lineTo(px + 122, sol); x.rect(px - 24, sol - 170, 78, 84); x.rect(px + 4, sol - 212, 24, 44); for (const k of [-86, -56, 78]) x.rect(px + k, sol - 112, 6, 34); }
  else if (zone === 4) { x.moveTo(px - 60, sol); x.lineTo(px - 32, sol - h * 1.7); x.lineTo(px + 6, sol - h); x.lineTo(px + 30, sol - h * 1.2); x.lineTo(px + 52, sol); }
  else if (zone === 5) { x.moveTo(px - 34, sol); x.lineTo(px - 14, sol - h * 1.5); x.lineTo(px + 14, sol - h * 1.5); x.lineTo(px + 34, sol); x.moveTo(px + 44, sol); x.lineTo(px + 54, sol - h * 0.9); x.lineTo(px + 72, sol - h * 0.9); x.lineTo(px + 84, sol); }
  else { x.rect(px - 74, sol - h * 1.7, 24, h * 1.7); x.rect(px + 50, sol - h * 1.7, 24, h * 1.7); x.moveTo(px - 92, sol - h * 1.7); x.lineTo(px, sol - h * 2.1); x.lineTo(px + 92, sol - h * 1.7); }
  x.fill();
}
export const TEINTES = [['#16505a', '#0a2a31'], ['#17574e', '#0a2c2a'], ['#34406f', '#141c38'], ['#2c4a58', '#0e2029'], ['#1c3a63', '#08142b'], ['#5a3a3c', '#23151c'], ['#2f2a5c', '#0e0b26']];

export function lanterne(x, px, py, r, lettre, coul, { faite = false, suivante = false, signe = '', t = 0 } = {}) {
  x.save(); x.translate(px, py + Math.sin(t * 1.6 + px) * 2);
  if (suivante || faite) halo(x, 0, 0, r * 2.7, (faite ? '#ffcf70' : coul) + '99', faite ? 0.35 : 0.75);
  x.fillStyle = faite ? '#5d5236' : suivante ? coul : '#21464e'; x.beginPath(); x.roundRect(-r, -r, r * 2, r * 2, r * 0.42); x.fill();
  x.fillStyle = faite ? '#8c7a4b' : suivante ? '#ffffff55' : '#2f5b64'; x.beginPath(); x.roundRect(-r + 4, -r + 3, r * 2 - 8, r * 0.7, r * 0.3); x.fill();
  if (suivante) { x.strokeStyle = C.os; x.lineWidth = 2.5; x.beginPath(); x.roundRect(-r, -r, r * 2, r * 2, r * 0.42); x.stroke(); }
  x.fillStyle = faite ? '#d9c892' : suivante ? '#08191d' : '#c5d8d6'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const large = lettre.length > 1; x.font = `700 ${large ? r * 0.55 : r * 1.25}px "Atkinson Hyperlegible Next", sans-serif`; x.fillText(lettre, 0, r * 0.08);
  if (signe) { x.font = `700 ${r * 0.45}px sans-serif`; x.fillStyle = coul; x.fillText(signe, 0, r * 1.45); }
  x.restore();
}
export function relais(x, px, sol, t, allume) {
  x.fillStyle = '#1b3b43'; x.fillRect(px - 9, sol - 190, 18, 190); x.beginPath(); x.moveTo(px - 60, sol); x.lineTo(px - 26, sol - 62); x.lineTo(px + 26, sol - 62); x.lineTo(px + 60, sol); x.fill();
  if (allume) halo(x, px, sol - 205, 230 + Math.sin(t * 2) * 8, '#ffcf70cc', allume);
  x.fillStyle = allume ? C.lampe : '#2e5159'; x.beginPath(); x.arc(px, sol - 205, 27, 0, TAU); x.fill(); x.strokeStyle = '#41707a'; x.lineWidth = 5; x.beginPath(); x.arc(px, sol - 205, 32, 0, TAU); x.moveTo(px - 32, sol - 205); x.lineTo(px + 32, sol - 205); x.stroke();
}
