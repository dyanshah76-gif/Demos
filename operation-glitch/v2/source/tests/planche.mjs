// Planche de contrôle : chaque touche au moment de l'appui, plus la mesure de la pulpe du doigt dans three.js.
// node tests/planche.mjs <sortie.png> [vue] [touches]
import { createServer } from 'vite';
import { chromium } from 'playwright-core';
const [sortie, vue = 'joueur', liste = 'fjdkeislqmgh '] = process.argv.slice(2);
const s = await createServer({ server: { port: 0, strictPort: false }, logLevel: 'error' }); await s.listen();
const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 1500, height: 1200 } });
p.on('pageerror', e => console.log('ERREUR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text()));
await p.goto(`http://localhost:${s.httpServer.address().port}/tests/vide.html`);
const r = await p.evaluate(async ({ vue, liste }) => {
  const { creerMains3D } = await import('/src/mains3d.js');
  const h = document.createElement('div'); h.style.cssText = 'position:absolute;left:0;top:0;width:720px;height:340px'; document.body.append(h);
  const m = await creerMains3D(h, { reduit: true }); m.vue(vue); m.connues([...'fjdkeisl']);
  const f = document.createElement('div'); f.id = 'planche'; f.style.cssText = 'position:absolute;inset:0;background:#08191d;display:grid;grid-template-columns:repeat(' + (liste.length > 6 ? 4 : 2) + ',1fr);gap:4px;z-index:9;align-content:start'; document.body.append(f);
  const o = [];
  for (const c of liste) { o.push(m.mesure(c)); const i = new Image(); i.src = m.fige(c, 23); i.style.width = '100%'; await i.decode(); const d = document.createElement('div'); d.style.cssText = 'color:#fff;font:700 15px sans-serif'; d.append(c === ' ' ? 'Espace' : c.toUpperCase(), i); f.append(d); }
  return o;
}, { vue, liste });
let mauvais = 0;
for (const x of r) { const bon = x.ecart < 5 && x.hauteur > -3 && x.hauteur < 1 && x.autres < 0.5; mauvais += !bon; console.log(bon ? 'ok ' : 'NON', JSON.stringify(x.car), x.doigt, 'écart', x.ecart.toFixed(1), 'mm, hauteur', x.hauteur.toFixed(1), 'mm, autres doigts', x.autres.toFixed(2), 'mm'); }
await p.locator('#planche').screenshot({ path: sortie });
await b.close(); await s.close(); process.exit(mauvais ? 1 : 0);
