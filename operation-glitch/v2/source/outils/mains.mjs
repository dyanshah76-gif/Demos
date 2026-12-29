// node outils/mains.mjs <blender.exe> : calcule les cibles depuis clavier.js, lance Blender pour les deux mains, contrôle le résultat.
import { writeFileSync, mkdtempSync, statSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { PAS, TEMPS, DOIGTS, MAISON, cible, doigtDe, estMaison } from '../src/clavier.js';
import { LECONS } from '../src/parcours.js';

const ici = path.dirname(fileURLToPath(import.meta.url)), sortie = path.join(ici, '../public/mains');
const mm = (c, z = 0) => { const p = cible(c); return [p.x * PAS, p.y * PAS, z]; };
const maisons = { gauche: {}, droite: {} };
for (const [d, c] of Object.entries(MAISON)) maisons[DOIGTS[d].main][DOIGTS[d].os] = mm(c, d === 'PD' ? 3 : 0);
maisons.gauche.thumb = [-maisons.droite.thumb[0], maisons.droite.thumb[1], 3];
const touches = LECONS.flatMap(l => l.touches).map(c => ({ id: c === ' ' ? 'espace' : c, main: DOIGTS[doigtDe(c)].main, os: DOIGTS[doigtDe(c)].os, pos: mm(c), maison: estMaison(c) }));
const pose = { yaw: 13, pitch: 5, roll: 12, dx: 4, recul: 56, haut: 48 };
const tmp = mkdtempSync(path.join(tmpdir(), 'mains-')), json = path.join(tmp, 'cibles.json');
writeFileSync(json, JSON.stringify({ maisons, touches, temps: TEMPS, course: 1.6, pose }));

const lance = main => new Promise((ok, non) => {
  let txt = '';
  const p = spawn(process.argv[2], ['-b', '--factory-startup', '--python', path.join(ici, 'mains.py'), '--', json, ici, sortie, main]);
  p.stdout.on('data', d => (txt += d)); p.stderr.on('data', d => (txt += d));
  p.on('close', () => { const l = txt.split(/\r?\n/).find(x => x.startsWith('RAPPORT')); l ? ok(JSON.parse(l.slice(l.indexOf('{')))) : non(new Error(txt.slice(-2500))); });
});
const [g, d] = await Promise.all([lance('gauche'), lance('droite')]);
let mauvais = 0;
for (const [m, r] of [['gauche', g], ['droite', d]]) {
  console.log(m, 'repos (mm) :', JSON.stringify(r.maison), 'angles', JSON.stringify(r.angles), 'poignet', r.poignet_bas_mm, Math.round(statSync(path.join(sortie, m + '.glb')).size / 1024) + ' Ko');
  for (const [k, v] of Object.entries(r.touches)) { const bon = v.ecart_mm < 2 && v.pire_ik_mm < 3 && v.autres_doigts_mm < 0.5; mauvais += !bon; console.log(bon ? '  ok ' : '  NON', k, JSON.stringify(v)); }
}
process.exit(mauvais ? 1 : 0);
