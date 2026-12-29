// Un robot joue dans Edge depuis une partie vide. node tests/jeu.mjs <largeur> <hauteur> <dossier captures> <leçons> <précision> [2d]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { vide } from '../src/sauvegarde.js';
import { nouvelleCarte } from '../src/memoire.js';
import { LECONS, etapes } from '../src/parcours.js';
const [L, H, dossier, nb = '3', prec = '1', mode = '3d', url = process.env.URL_JEU] = process.argv.slice(2);
mkdirSync(dossier, { recursive: true });
const b = await chromium.launch({ channel: 'msedge', args: ['--enable-gpu'] }), ctx = await b.newContext({ viewport: { width: +L, height: +H }, locale: 'fr-FR' }), p = await ctx.newPage();
const erreurs = []; p.on('pageerror', e => erreurs.push('page: ' + e.message)); p.on('console', m => m.type() === 'error' && erreurs.push('console: ' + m.text())); p.on('requestfailed', r => erreurs.push('réseau: ' + r.url()));
// DEJA=n : partie où les n premières leçons sont faites. HIER=1 : elles datent d'avant-hier. PORTE=1 : on arrive directement à la plongée. NIVEAU=1 : test de niveau.
const { DEJA, HIER, PORTE, NIVEAU } = process.env; let graine = null;
if (DEJA) {
  const t = Date.now() - (HIER ? 2 * 864e5 : 0); graine = vide(); graine.posture = true; graine.vu.calme = true; graine.reglages.mains = mode;
  for (const l of LECONS.slice(0, +DEJA)) { graine.lecons[l.id] = { fait: true, le: t, etape: 0, fen: [] }; for (const c of l.touches) graine.cartes[c] = await nouvelleCarte(t); }
  if (PORTE) { const l = LECONS[+DEJA]; graine.lecons[l.id] = { fait: false, le: 0, etape: etapes(l.id).length - 1, fen: [] }; }
}
await p.addInitScript(g => { window.__allure = 9; if (g && !localStorage.getItem('operation-glitch-2')) localStorage.setItem('operation-glitch-2', g); }, graine && JSON.stringify(graine));
await p.goto(url); await p.waitForSelector('.accueil');
if (process.env.GPU) console.log(await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g?.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'pas de WebGL'; }));
if (mode === '2d' && !DEJA) { await p.click('[data-d=reglages]'); await p.click('[data-r=mains]'); await p.click('[data-x]'); }
const photo = n => p.screenshot({ path: `${dossier}/${n}.png` }), vues = new Set();
const CODE = { f: 'KeyF', j: 'KeyJ', d: 'KeyD', k: 'KeyK', e: 'KeyE', i: 'KeyI', s: 'KeyS', l: 'KeyL', ' ': 'Space', q: 'KeyA', m: 'Semicolon', g: 'KeyG', h: 'KeyH' };
const tape = async c => p.evaluate(([key, code]) => { for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { key, code, bubbles: true, cancelable: true })); }, [c, CODE[c]]);
const etat = () => p.evaluate(() => {
  const v = s => { const e = document.querySelector(s); return e && !e.hidden && e.offsetParent !== null ? e : null; };
  const S = JSON.parse(localStorage.getItem('operation-glitch-2') || '{}'), base = { faites: Object.values(S.lecons || {}).filter(l => l.fait).length, refus: window.__og?.refus || [], titre: document.querySelector('.texte h2')?.textContent || '', etape: document.querySelector('.etapes .ici')?.textContent || '' };
  if (document.querySelector('.plongee')) return { ...base, ou: 'jeu' };
  if (v('.accueil')) return { ...base, ou: 'accueil' };
  if (v('.bulle')) return { ...base, ou: 'bulle' };
  if (document.querySelector('.anneau')) return { ...base, ou: 'place' };
  const c = document.querySelector('.cible .ici'); if (c) { const t = c.textContent; return { ...base, ou: 'frappe', car: t === 'Espace' || t === '␣' ? ' ' : t.toLowerCase() }; }
  if (v('[data-ok]')) return { ...base, ou: 'ok' };
  if (v('[data-choix]')) return { ...base, ou: 'choix', choix: [...document.querySelectorAll('[data-choix]')].map(x => x.dataset.choix) };
  return { ...base, ou: 'attente' };
});
const debut = Date.now(), limite = +(process.env.LIMITE || 100) * 1000; let e, rappelFait = false, plongees = 0, dansJeu = false, refusPorte = 0, dernierCar = '', images = [];
const demandees = () => p.evaluate(() => window.__og?.demandes.at(-1));
for (;;) {
  e = await etat(); if (Date.now() - debut > limite) { console.log('TEMPS DÉPASSÉ à', JSON.stringify(e)); break; }
  const cle = (e.ou + '-' + (e.etape || e.titre)).replace(/[^a-zà-ÿ0-9-]/gi, '').slice(0, 34); if (!vues.has(cle) && !['attente'].includes(e.ou)) { vues.add(cle); if (vues.size < 34) { await p.waitForTimeout(e.ou === 'jeu' ? 1500 : 350); await photo(String(vues.size).padStart(2, '0') + '-' + cle); } }
  if (e.ou !== 'jeu') dansJeu = false;
  if (e.ou === 'accueil') { if ((HIER && rappelFait) || e.faites >= +nb || (+prec < 1 && refusPorte >= 4)) break; if (HIER) rappelFait = true; await p.click(NIVEAU ? '[data-j=niveau]' : '.choixb.un, .choixb[data-j=lecon]'); }
  else if (e.ou === 'bulle') await p.click('.bulle');
  else if (e.ou === 'place') { await p.keyboard.down('f'); await p.keyboard.down('j'); await p.waitForTimeout(220); await p.keyboard.up('f'); await p.keyboard.up('j'); }
  else if (e.ou === 'ok') await p.click('[data-ok]', { timeout: 1500 }).catch(() => {}); // la pause finit aussi toute seule : le bouton peut disparaître
  else if (e.ou === 'choix') {
    if (e.choix.includes('calme')) { refusPorte++; if (e.faites > +(DEJA || 0) && +prec < 1) console.log('OUVERTE À TORT'); if (+prec === 1) console.log('REFUS A 100 %', await p.evaluate(() => { const S = JSON.parse(localStorage.getItem('operation-glitch-2')); return JSON.stringify(Object.values(S.lecons).filter(l => !l.fait).map(l => l.fen.map(f => f[1]).join(' '))); })); if (refusPorte >= 4) { await photo('porte-fermee'); await p.click('[data-choix=stop]'); } else await p.click(`[data-choix=${refusPorte % 2 ? 'calme' : 'joue'}]`); }
    else if (e.choix.includes('carte')) { await p.waitForTimeout(150); if (!vues.has('fin' + e.faites)) { vues.add('fin' + e.faites); await photo('fin-lecon-' + e.faites); } await p.click('[data-choix=carte]'); }
    else await p.click('[data-choix]', { timeout: 1500 }).catch(() => {});
  } else if (e.ou === 'frappe') { const faux = Math.random() > +prec; await tape(faux ? (e.car === 'f' ? 'k' : 'f') : e.car); await p.waitForTimeout(faux ? 15 : 45); }
  else if (e.ou === 'jeu') {
    if (!dansJeu) { dansJeu = true; plongees++; }
    const c = await demandees(); if (c) { if (Math.random() > +prec) await tape(c === 'f' ? 'k' : 'f'); else await tape(c); }
    await p.waitForTimeout(170); if (plongees <= 3 && Math.random() < 0.05 && images.length < 6) { const n = `jeu-${plongees}-${images.length}`; images.push(n); await photo(n); }
  } else await p.waitForTimeout(40);
}
await p.waitForTimeout(400); await photo('fin');
console.log(JSON.stringify({ taille: `${L}x${H}`, mode, precision: +prec, lecons: e.faites, plongees, portesFermees: refusPorte, demandesNonApprises: e.refus, erreurs: [...new Set(erreurs)].slice(0, 6), secondes: Math.round((Date.now() - debut) / 1000) }));
await b.close(); process.exit(erreurs.length || e.refus.length ? 1 : 0);
