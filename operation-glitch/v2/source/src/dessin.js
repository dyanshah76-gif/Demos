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
// Octet : un petit engin de plongée à huit bras, un par doigt. Aucun visage : son humeur se lit dans ses lumières et ses mouvements.
// actifs = { IG: {x, y} } en coordonnées monde.
export function octet(x, px, py, s, t, { actifs = {}, content = false, bulle = false } = {}) {
  x.save(); x.translate(px, py); x.scale(s, s);
  ORDRE.forEach((d, i) => {
    const a = (i - 3.5) / 3.5, ax = a * 24, ay = 16, v = actifs[d];
    const bx = v ? (v.x - px) / s : a * 54 + Math.sin(t * 1.7 + i) * 7, by = v ? (v.y - py) / s : 62 - Math.abs(a) * 17 + Math.cos(t * 1.4 + i * 1.3) * 7;
    bras(x, ax, ay, bx, by, v ? 6 : 6.5, t * 2.2 + i, i % 2 ? '#7b8f96' : '#94a8ae', DOIGTS[d].coul);
  });
  x.rotate(content ? Math.sin(t * 5) * 0.07 : Math.sin(t * 1.1) * 0.02);
  x.fillStyle = '#5b2a1e'; x.beginPath(); x.roundRect(-41, -34, 82, 14, 5); x.roundRect(-41, -2, 82, 14, 5); x.fill(); // les attaches
  const g = x.createLinearGradient(-34, -50, 34, 22); g.addColorStop(0, '#ffa07f'); g.addColorStop(0.5, C.corail); g.addColorStop(1, '#a83d29');
  x.fillStyle = g; x.beginPath(); x.moveTo(-22, -50); x.lineTo(22, -50); x.lineTo(35, -36); x.lineTo(35, 10); x.lineTo(24, 23); x.lineTo(-24, 23); x.lineTo(-35, 10); x.lineTo(-35, -36); x.closePath(); x.fill(); // la coque
  x.fillStyle = '#10262d'; x.beginPath(); x.roundRect(-28, -38, 56, 50, 4); x.fill(); // l'écran : huit cases, une par doigt
  ORDRE.forEach((d, i) => { x.globalAlpha = actifs[d] ? 1 : content ? 0.55 + 0.45 * Math.sin(t * 6 - i * 0.8) : 0.45; x.fillStyle = DOIGTS[d].coul; x.fillRect(-24 + (i % 4) * 12.5, i < 4 ? -33 : -11, 10.5, 18); });
  x.globalAlpha = 1;
  x.fillStyle = '#23474f'; x.fillRect(-12, -57, 24, 8); x.fillStyle = content ? C.menthe : C.lampe; x.beginPath(); x.moveTo(-9, -57); x.lineTo(-6, -70); x.lineTo(6, -70); x.lineTo(9, -57); x.fill(); // le phare
  if (bulle) { x.strokeStyle = '#d8fbff'; x.lineWidth = 2.5; x.fillStyle = '#9ce9ff1c'; x.beginPath(); x.arc(0, 4, 78 + Math.sin(t * 3) * 2, 0, TAU); x.fill(); x.stroke(); x.beginPath(); x.arc(0, 4, 66, -2.4, -1.8); x.stroke(); }
  x.restore();
}

export function halo(x, px, py, r, coul, f = 1) { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, coul); g.addColorStop(1, coul.slice(0, 7) + '00'); x.globalAlpha = f; x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); x.globalAlpha = 1; }

// Les trouvailles : des objets perdus en mer, jamais des êtres vivants.
const forme = (x, coul, pts) => { x.fillStyle = coul; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.closePath(); x.fill(); };
const OBJET = {
  balise(x, t) { x.rotate(Math.sin(t * 1.3) * 0.12); forme(x, '#c9a8ff', [[-26, 24], [-11, -22], [11, -22], [26, 24]]); forme(x, '#fff6dc', [[-19, 4], [-15, -9], [15, -9], [19, 4]]); x.fillStyle = '#6b5a94'; x.fillRect(-30, 24, 60, 8); x.fillRect(-2, 32, 4, 20); x.fillStyle = Math.sin(t * 3) > 0 ? C.lampe : '#8c7a4b'; x.fillRect(-7, -36, 14, 14); },
  planeur(x, t) { x.rotate(Math.sin(t) * 0.08); forme(x, '#4b93c9', [[-6, -3], [-30, -34 - Math.sin(t * 1.8) * 4], [-14, -34 - Math.sin(t * 1.8) * 4], [16, -3]]); forme(x, '#7cc7ff', [[-44, -7], [30, -7], [48, 0], [30, 7], [-44, 7]]); forme(x, '#a9dcff', [[-6, 3], [-30, 32], [-14, 32], [16, 3]]); forme(x, '#4b93c9', [[-44, -7], [-56, -20], [-48, -20], [-32, -7]]); },
  helice(x, t) { x.save(); x.rotate(t * 1.4); for (let i = 0; i < 3; i++) { x.rotate(TAU / 3); forme(x, i ? '#ffe3b8' : '#ffb35c', [[-5, 0], [-15, -34], [4, -44], [9, -30], [5, 0]]); } x.restore(); x.fillStyle = '#a9553a'; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(Math.cos(k * TAU / 6) * 10, Math.sin(k * TAU / 6) * 10); x.fill(); },
  ballon(x, t) { x.translate(0, -8); x.fillStyle = '#b9d9d5'; x.beginPath(); x.arc(0, 0, 28, 0, TAU); x.fill(); x.strokeStyle = '#5f8f8c'; x.lineWidth = 2.6; for (const r of [10, 20]) { x.beginPath(); x.ellipse(0, 0, r, 28, 0, 0, TAU); x.stroke(); } x.beginPath(); x.moveTo(-28, 0); x.lineTo(28, 0); x.moveTo(-24, -14); x.lineTo(24, -14); x.moveTo(-24, 14); x.lineTo(24, 14); x.moveTo(0, 28); x.lineTo(Math.sin(t * 1.5) * 5, 44); x.stroke(); x.fillStyle = '#5f8f8c'; x.fillRect(Math.sin(t * 1.5) * 5 - 8, 44, 16, 11); },
  capsule(x, t) { x.rotate(Math.sin(t * 0.9) * 0.1); x.fillStyle = '#ff9fb0'; x.beginPath(); x.roundRect(-40, -15, 80, 30, 9); x.fill(); x.fillStyle = '#a34b5c'; x.fillRect(-30, -15, 7, 30); x.fillRect(23, -15, 7, 30); x.fillStyle = '#fff6dc'; x.fillRect(-15, -8, 30, 16); x.fillStyle = '#a34b5c'; for (let i = 0; i < 3; i++) x.fillRect(-11, -5 + i * 4.5, i === 2 ? 12 : 22, 2); }
};
export function objet(x, nom, px, py, s, t) { x.save(); x.translate(px, py); x.scale(s, s); OBJET[nom](x, t); x.restore(); }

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
  else { x.rect(px - 86, sol - h * 1.8, 172, 30); x.rect(px - 86, sol - h * 1.8, 26, h * 1.8); x.rect(px + 60, sol - h * 1.8, 26, h * 1.8); for (let k = 0; k < 4; k++) x.rect(px - 54, sol - h * 1.8 + 38 + k * 16, 108, 11); }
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
