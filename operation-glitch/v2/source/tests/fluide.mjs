// Mesure la fluidité : images par seconde pendant le geste en 3D, pendant la mer d'accueil et pendant une plongée.
// node tests/fluide.mjs <largeur> <hauteur> <url>
import { chromium } from 'playwright-core';
import { vide } from '../src/sauvegarde.js';
import { etapes } from '../src/parcours.js';
const [L, H, url] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'msedge' });
const mesure = (p, ms = 2500) => p.evaluate(ms => new Promise(ok => { const t = []; let a = performance.now(), d = a; const f = n => { t.push(n - a); a = n; n - d < ms ? requestAnimationFrame(f) : ok({ ips: Math.round(1000 / (t.reduce((x, y) => x + y, 0) / t.length)), pire: Math.round(Math.max(...t.slice(2))) }); }; requestAnimationFrame(f); }), ms);
async function page(etape) {
  const s = vide(); s.posture = true; s.vu.calme = true; if (etape) s.lecons.l1 = { fait: false, le: 0, etape, fen: [] };
  const c = await b.newContext({ viewport: { width: +L, height: +H } }), p = await c.newPage(); await p.addInitScript(g => localStorage.setItem('operation-glitch-2', g), JSON.stringify(s)); await p.goto(url); await p.waitForSelector('.accueil'); return p;
}
const r = {};
let p = await page(0); await p.waitForTimeout(600); r.accueil = await mesure(p);
await p.click('[data-j=lecon]'); await p.click('[data-choix]'); const t0 = Date.now(); await p.waitForSelector('.vitre canvas'); await p.click('[data-choix]'); r.chargement3D_ms = Date.now() - t0;
await p.waitForTimeout(900); r.geste3D = await mesure(p); await p.click('[data-vue=cote]'); await p.click('[data-revoir]'); r.cote3D = await mesure(p, 1500); await p.close();
p = await page(etapes('l1').length - 1); await p.click('[data-j=lecon]'); await p.click('[data-choix]'); await p.waitForTimeout(800); r.plongee = await mesure(p); await p.close();
console.log(`${L}x${H}`, JSON.stringify(r)); await b.close();
