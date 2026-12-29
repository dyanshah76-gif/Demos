// Photographie la leçon E et l'accueil, et vérifie que rien ne dépasse de l'écran.
// node tests/ecrans.mjs <largeur> <hauteur> <dossier> <url>
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { vide } from '../src/sauvegarde.js';
import { etapes, LECONS } from '../src/parcours.js';
const [L, H, dossier, url] = process.argv.slice(2); mkdirSync(dossier, { recursive: true });
const b = await chromium.launch({ channel: 'msedge' }), soucis = [], liste = etapes('l3');
const iE = t => liste.findIndex(e => e.type === t && (!e.car || e.car === 'e'));
async function ecran(nom, etape, faites, agit) {
  const s = vide(); s.posture = faites > 0; for (const l of LECONS.slice(0, faites)) s.lecons[l.id] = { fait: true, le: Date.now(), etape: 0, fen: [] };
  if (etape >= 0) s.lecons.l3 = { fait: false, le: 0, etape, fen: [] };
  const c = await b.newContext({ viewport: { width: +L, height: +H } }), p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', e => soucis.push(nom + ' : ' + e.message));
  await p.addInitScript(g => { localStorage.setItem('operation-glitch-2', g); window.__allure = 9; }, JSON.stringify(s)); await p.goto(url); await p.waitForSelector('.accueil');
  if (agit) await agit(p); await p.waitForTimeout(500); await p.screenshot({ path: `${dossier}/${nom}.png` });
  const hors = await p.evaluate(() => [...document.querySelectorAll('button,.texte p,.texte h2,.cible,h1,.accueil a,.etiq')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') return false; return r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || r.top < -1 || r.left < -1; }).map(e => e.className + ' ' + e.textContent.slice(0, 30)));
  if (hors.length) soucis.push(`${nom} dépasse : ${hors.join(' | ')}`); await c.close();
}
const entre = async p => { await p.click('.choixb.un'); await p.waitForSelector('.anneau'); await p.keyboard.down('f'); await p.keyboard.down('j'); await p.waitForTimeout(300); await p.keyboard.up('f'); await p.keyboard.up('j'); };
await Promise.all([
  ecran('accueil', -1, 0), ecran('accueil-suite', -1, 2),
  ecran('E-rencontre', iE('rencontre'), 2, async p => { await p.click('.choixb.un'); await p.click('[data-choix]'); await p.waitForSelector('.grand'); }),
  ecran('E-regarde', iE('regarde'), 2, async p => { await entre(p); await p.waitForSelector('[data-ok]:not([hidden])'); }),
  ecran('E-cote', iE('regarde'), 2, async p => { await entre(p); await p.waitForSelector('[data-ok]:not([hidden])'); await p.click('[data-vue=cote]'); })
]);
await Promise.all([
  ecran('E-faute', iE('fais'), 2, async p => { await entre(p); await p.waitForSelector('.cible .ici'); await p.waitForTimeout(500); await p.keyboard.press('f'); }),
  ecran('E-mots', liste.findIndex(e => e.type === 'utilise'), 2, async p => { await entre(p); await p.waitForSelector('.cible.mot'); })
]);
console.log(`${L}x${H}`, soucis.length ? soucis.join('\n') : 'rien ne dépasse, aucune erreur'); await b.close(); process.exit(soucis.length ? 1 : 0);
