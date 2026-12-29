// npm test — rapide (quelques secondes). Vérifie les promesses du jeu sans navigateur.
import test from 'node:test';
import assert from 'node:assert/strict';
import dico from 'an-array-of-french-words/index.json' with { type: 'json' };
import { LECONS, GESTES_POSTURE, etapes, renfort, trajet, rappel, revision, placement, acquisAvant, acquisAvec, TOUS_LES_MOTS } from '../src/parcours.js';
import { ajoute, bilan, FENETRE, motsJustes } from '../src/regles.js';
import { nettoie, vide, depuisAncien, versCode, depuisCode, ouverte, acquis } from '../src/sauvegarde.js';
import { nouvelleCarte, revoit, aRevoir, lendemain } from '../src/memoire.js';
import { doigtDe, PAR_CAR, direction } from '../src/clavier.js';

const graine = s => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// Parcourt une leçon dans l'ordre et rend la première demande non apprise, ou null.
export function premiereFaute(liste, sait, gestes) {
  sait = new Set(sait); const vu = new Set();
  for (const e of liste) {
    for (const g of e.gestes || []) if (!gestes.has(g)) return `geste ${g}`;
    for (const c of e.demandes || []) if (!sait.has(c)) return `touche ${JSON.stringify(c)} dans ${e.type}`;
    for (const t of e.textes || []) for (const c of t) if (!sait.has(c)) return `texte ${t}`;
    if (e.type === 'imagine' && !sait.has(e.car)) return `imagine ${e.car}`;
    if (e.type === 'joue') for (let g = 0; g < 6; g++) for (const a of trajet(e.permis, e.nouveaux, 40, graine(g))) for (const v of a.voies) for (const c of v) if (!sait.has(c)) return `jeu ${v}`;
    if (e.type === 'rencontre') vu.add(e.car);
    if (e.type === 'regarde' && (vu.has(e.car) || sait.has(e.car))) sait.add(e.car); // apprise = rencontrée PUIS montrée
  }
  return null;
}

test('rien n’est demandé avant d’être appris', () => {
  const g = new Set(GESTES_POSTURE);
  for (const l of LECONS) for (let s = 0; s < 25; s++) {
    const r = graine(s * 97 + 5), av = acquisAvant(l.id), tout = acquisAvec(l.id);
    assert.equal(premiereFaute(etapes(l.id, r), av, g), null, l.id);
    assert.equal(premiereFaute([renfort(l.id, r)], tout, g), null);
    assert.equal(premiereFaute([{ type: 'rappel', demandes: rappel([l.touches[0]], tout, r) }], tout, g), null);
    for (const c of l.touches) assert.equal(premiereFaute(revision(c, tout), tout, g), null);
    assert.ok(placement(l.id, r).every(c => tout.includes(c)), 'le test de niveau ne dépasse jamais la leçon testée');
  }
});
test('le contrôle attrape bien une lettre glissée trop tôt', () => {
  const g = new Set(GESTES_POSTURE), e = etapes('l1', graine(1));
  e.find(x => x.type === 'yeux').demandes.push('g');
  assert.match(premiereFaute(e, [], g), /"g"/);
  assert.match(premiereFaute(etapes('l1', graine(1)), [], new Set()), /geste placer/);
});
test('chaque touche suit le chemin complet, et la leçon compte au moins 40 frappes nouvelles', () => {
  for (const l of LECONS) {
    const e = etapes(l.id, graine(3));
    for (const c of l.touches) {
      const t = e.filter(x => x.car === c).map(x => x.type);
      assert.deepEqual(t.slice(0, 5), ['rencontre', 'regarde', 'place', 'imagine', 'fais']);
      assert.ok(t.includes('retour') || c === 'f', `retour ${c}`);
      assert.equal(e.find(x => x.type === 'fais' && x.car === c).demandes.length, 5);
    }
    const neuves = e.filter(x => x.compte && x.demandes).flatMap(x => x.demandes).filter(c => l.touches.includes(c)).length;
    const jeu = Math.min(...[1, 2, 3, 4].map(s => trajet(acquisAvec(l.id), l.touches, 40, graine(s)).filter(a => a.voies.every(v => [...v].some(c => l.touches.includes(c)))).length));
    assert.ok(neuves + jeu >= 40, `${l.id} : ${neuves} + ${jeu}`);
    assert.equal(e.at(-1).type, 'joue');
  }
  const e = etapes('l3', graine(1)).find(x => x.type === 'retour' && x.car === 'e').demandes.join('');
  assert.equal(e, 'ded'.repeat(5));
});
test('tous les mots sont de vrais mots français', () => {
  const d = new Set(dico); assert.deepEqual(TOUS_LES_MOTS.filter(m => !d.has(m)), []);
});
test('un robot à 56 % n’ouvre jamais la leçon suivante', () => {
  for (let s = 0; s < 300; s++) {
    const r = graine(s), fen = [];
    for (let i = 0; i < 400; i++) { ajoute(fen, r() < 0.56, 600 + r() * 200); assert.equal(bilan(fen).ouvre, false); }
  }
});
test('la règle des 95 % : 38 sur 40 ouvre, 37 non, 39 frappes non, rythme cassé non', () => {
  const f = (n, faux, dt = i => 700 + (i % 5) * 60) => { const w = []; for (let i = 0; i < n; i++) ajoute(w, i >= faux, dt(i)); return bilan(w).ouvre; };
  assert.equal(f(40, 2), true); assert.equal(f(40, 3), false); assert.equal(f(39, 0), false);
  assert.equal(f(40, 0, i => (i % 2 ? 300 : 4000)), false);
  assert.equal(f(40, 0, () => 5200), true, 'lent mais régulier : ouvert');
  const w = []; for (let i = 0; i < 60; i++) ajoute(w, i >= 20, 700); assert.equal(w.length, FENETRE); assert.equal(bilan(w).ouvre, true, 'seules les 40 dernières comptent');
});
test('changer d’allure entre l’exercice et le jeu ne ferme pas la porte, taper par à-coups si', () => {
  const ouvre = dt => { const w = []; for (let i = 0; i < 40; i++) ajoute(w, true, dt(i)); return bilan(w).ouvre; };
  for (const [a, b] of [[600, 1900], [1900, 600], [500, 5000]]) for (const n of [10, 20, 30]) assert.equal(ouvre(i => (i < n ? a : b)), true, `${a} puis ${b}`);
  let humain = 0, casse = 0;
  for (let s = 0; s < 200; s++) {
    const r = graine(s), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
    if (ouvre(() => 900 * Math.exp(0.35 * g()))) humain++;
    if (ouvre(() => (r() < 0.5 ? 250 : 4000))) casse++;
  }
  assert.ok(humain >= 196, `débutant calme ouvert ${humain}/200`); assert.ok(casse <= 4, `à-coups ouverts ${casse}/200`);
});
test('le score compte les fautes', () => { assert.equal(motsJustes(100, 60000), 20); assert.equal(motsJustes(56, 60000), 11); });
test('rappel dès le lendemain, puis plus tard ; un oubli revient le lendemain', async () => {
  const t = +new Date(2026, 11, 29, 21), k = await nouvelleCarte(t);
  assert.deepEqual(aRevoir({ e: k }, t + 3600e3), []); assert.equal(k.du, lendemain(t));
  const j2 = +new Date(2026, 11, 30, 9); assert.deepEqual(aRevoir({ e: k }, j2), ['e']);
  const su = await revoit(JSON.parse(JSON.stringify(k)), true, j2), oubli = await revoit(k, false, j2);
  assert.ok(su.du > lendemain(j2)); assert.equal(oubli.du, lendemain(j2));
});
test('ancienne sauvegarde : importée, mais ses étoiles n’ouvrent rien', () => {
  const v = { etoiles: { repos: 1, haut: 1 }, xp: 640, touches: { e: [3, 9], f: [20, 1] }, son: false, mpm: 12 }, s = depuisAncien(v);
  assert.equal(s.ancien.xp, 640); assert.equal(s.ancien.faibles[0], 'e'); assert.equal(s.reglages.son, false); assert.deepEqual(acquis(s), []);
  assert.equal(depuisCode(btoa(unescape(encodeURIComponent(JSON.stringify(v))))).ancien.xp, 640);
});
test('code de sauvegarde : aller-retour, code abîmé refusé, triche sans effet', () => {
  const s = vide(); s.posture = true; s.lecons.l1 = { fait: true, le: 5, etape: 0, fen: [[1, 500]] }; s.objets = ['balise'];
  assert.deepEqual(depuisCode(versCode(s)), nettoie(s)); assert.equal(depuisCode('pas un code'), null);
  const t = vide(); t.posture = true; t.lecons.l5 = { fait: true }; assert.equal(ouverte(nettoie(t), 'l6'), false);
});
test('chaque touche a un doigt et une direction en mots', () => {
  for (const c of LECONS.flatMap(l => l.touches)) { assert.ok(doigtDe(c) && PAR_CAR[c]); assert.ok(direction(c).length > 5); }
  assert.equal(direction('e'), 'monte et va un peu à gauche');
});
// Les règles du jeu (voir operation-glitch/CLAUDE.md). Ce contrôle lit les mots et les symboles ; les dessins se vérifient à l'œil.
test('aucun visage en émoji, aucun symbole religieux, aucun mot interdit', async () => {
  const { readdirSync, readFileSync } = await import('node:fs'), dos = new URL('../src/', import.meta.url), fautes = [];
  const mots = /(?<!\p{L})(mag(ie|iques?|iciens?)|sorci\p{L}*|sortil\p{L}*|dieux?|déesses?|démons?|diables?|fantômes?|temples?|idoles?|oracles?|prophé\p{L}*|horoscopes?|voyante?s?|casino|loterie|jackpot|alcool|bières?|drogues?|kif\p{L}*|amoureu\p{L}*|visages?|sourires?)(?!\p{L})/iu;
  const signes = /[\u{1f300}-\u{1faff}\u2639-\u263b\u2660-\u2667\u2719-\u2721\u2625-\u262f\u2670\u2671\u5350\u534d]/u;
  for (const n of [...readdirSync(dos), '../index.html']) readFileSync(new URL(n, dos), 'utf8').split('\n').forEach((l, i) => {
    const texte = l.replace(/(^|\s)\/\/.*$/, ''), m = texte.match(mots) || texte.match(signes); if (m) fautes.push(`${n}:${i + 1} ${m[0]}`);
  });
  assert.deepEqual(fautes, []);
});
test('une première sauvegarde garde ses trouvailles sous leur nouveau nom', () => {
  const s = vide(); delete s.objets; s.betes = ['meduse', 'lune', 'constructor']; assert.deepEqual(depuisCode(versCode(s)).objets, ['balise', 'ballon']);
});
