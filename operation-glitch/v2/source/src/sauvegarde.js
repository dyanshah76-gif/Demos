// Progression : dans ce navigateur seulement. Un code permet de la copier ailleurs.
import { LECONS } from './parcours.js';
export const CLE = 'operation-glitch-2', VIEILLE = 'operation-glitch-1';

export const vide = () => ({
  v: 2, posture: false, lecons: {}, cartes: {}, perles: 0, plus: {}, objets: [], defi: 1.25, rythme: 0, scores: [], ancien: null, vu: {},
  reglages: { son: true, secousses: true, calme: false, mains: '3d' }
});
const nb = (x, a, b, d = 0) => (Number.isFinite(+x) ? Math.min(b, Math.max(a, +x)) : d);
const RENOMMES = { meduse: 'balise', raie: 'planeur', nautile: 'helice', lune: 'ballon', calmar: 'capsule' };
const NIV = ['lanterne', 'filet', 'palmes'], idsL = LECONS.map(l => l.id), cars = LECONS.flatMap(l => l.touches);

// On ne garde que ce qu'on connaît : un code abîmé ou bricolé ne casse rien.
export function nettoie(o) {
  if (!o || typeof o !== 'object' || o.v !== 2) return null;
  const s = vide();
  s.posture = !!o.posture;
  for (const id of idsL) {
    const l = o.lecons?.[id]; if (!l) continue;
    s.lecons[id] = { fait: !!l.fait, le: nb(l.le, 0, 1e14), etape: nb(l.etape, 0, 40), fen: (Array.isArray(l.fen) ? l.fen : []).slice(-40).map(f => [f?.[0] ? 1 : 0, nb(f?.[1], 0, 60000)]) };
  }
  // une leçon n'est faite que si toutes les précédentes le sont
  let ok = true; for (const id of idsL) { ok &&= !!s.lecons[id]?.fait; if (s.lecons[id]) s.lecons[id].fait = ok; }
  for (const c of cars) { const k = o.cartes?.[c]; if (k?.c && Number.isFinite(k.du)) s.cartes[c] = { du: k.du, c: k.c }; }
  s.perles = Math.round(nb(o.perles, 0, 1e6)); s.defi = nb(o.defi, 0.8, 2, 1.25); s.rythme = nb(o.rythme, 0, 10000);
  for (const n of NIV) if (o.plus?.[n]) s.plus[n] = Math.round(nb(o.plus[n], 0, 3));
  const obj = Array.isArray(o.objets) ? o.objets : Array.isArray(o.betes) ? o.betes.map(b => (Object.hasOwn(RENOMMES, b) ? RENOMMES[b] : '')) : []; // premières parties : on garde les trouvailles sous leur nouveau nom
  s.objets = [...new Set(obj)].filter(b => typeof b === 'string' && /^[a-z]{2,12}$/.test(b)).slice(0, 40);
  s.scores = (Array.isArray(o.scores) ? o.scores : []).slice(-60).map(q => ({ le: nb(q?.le, 0, 1e14), mj: nb(q?.mj, 0, 300), p: nb(q?.p, 0, 1) }));
  for (const k in o.vu || {}) if (/^[a-z0-9]{1,20}$/.test(k)) s.vu[k] = true;
  if (o.ancien) s.ancien = { xp: nb(o.ancien.xp, 0, 1e7), etoiles: nb(o.ancien.etoiles, 0, 200), faibles: String(o.ancien.faibles || '').slice(0, 12) };
  const r = o.reglages || {};
  s.reglages = { son: r.son !== false, secousses: r.secousses !== false, calme: !!r.calme, mains: r.mains === '2d' ? '2d' : '3d' };
  return s;
}

// L'ancien jeu ouvrait tout avec une étoile : ses étoiles ne prouvent donc pas une leçon. On garde l'XP, le son et les touches difficiles.
export function depuisAncien(o) {
  if (!o || typeof o !== 'object' || !o.etoiles || typeof o.etoiles !== 'object') return null;
  const s = vide(), xp = Math.round(nb(o.xp, 0, 1e7));
  const faibles = Object.entries(o.touches || {}).filter(([k, v]) => k.length === 1 && Array.isArray(v) && +v[1] > 0 && +v[0] + +v[1] >= 4)
    .sort((a, b) => b[1][1] / (b[1][0] + b[1][1]) - a[1][1] / (a[1][0] + a[1][1])).slice(0, 6).map(e => e[0]).join('');
  s.ancien = { xp, etoiles: Object.values(o.etoiles).reduce((a, e) => a + nb(e, 0, 3), 0), faibles };
  s.perles = Math.min(120, Math.round(xp / 20));
  s.reglages.son = o.son !== false;
  return s;
}

const lis = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export function charge() {
  const s = nettoie(lis(CLE)); if (s) return s;
  return depuisAncien(lis(VIEILLE)) || vide();
}
export const garde = s => { try { localStorage.setItem(CLE, JSON.stringify(s)); return true; } catch { return false; } };

export const versCode = s => btoa(unescape(encodeURIComponent(JSON.stringify(s))));
export function depuisCode(txt) {
  try { const o = JSON.parse(decodeURIComponent(escape(atob(String(txt).replace(/\s/g, ''))))); return nettoie(o) || depuisAncien(o); } catch { return null; }
}

export const faites = s => LECONS.filter(l => s.lecons[l.id]?.fait);
export const acquis = s => faites(s).flatMap(l => l.touches);
export const prochaine = s => LECONS.find(l => !s.lecons[l.id]?.fait) || null;
export const ouverte = (s, id) => s.posture && LECONS.slice(0, LECONS.findIndex(l => l.id === id)).every(l => s.lecons[l.id]?.fait);
