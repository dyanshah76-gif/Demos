// Copie dist/ dans operation-glitch/v2/ (servi par GitHub Pages) et écrit le service worker pour le hors ligne.
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ici = path.dirname(fileURLToPath(import.meta.url)), dist = path.join(ici, '../dist'), v2 = path.join(ici, '../..');
const liste = readdirSync(dist, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => path.relative(dist, path.join(f.parentPath, f.name)).replaceAll('\\', '/')).filter(f => f !== 'sw.js').sort();
const h = createHash('sha256'); for (const f of liste) h.update(f).update(readFileSync(path.join(dist, f)));
const v = 'og2-' + h.digest('hex').slice(0, 12);
writeFileSync(path.join(dist, 'sw.js'), `const V=${JSON.stringify(v)},F=${JSON.stringify(['./', ...liste])};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('og2-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./',{ignoreSearch:true,ignoreVary:true})));
else e.respondWith(caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>r||fetch(e.request)))});
`);
for (const d of ['assets', 'mains']) rmSync(path.join(v2, d), { recursive: true, force: true }); // seulement nos propres fichiers générés
cpSync(dist, v2, { recursive: true });
console.log(v, liste.length + ' fichiers');
