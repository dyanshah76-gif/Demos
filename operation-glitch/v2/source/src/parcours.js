// Le parcours : ce qui est appris, dans quel ordre, et les exercices. Aucune interface ici, donc tout est testable.
import { doigtDe, estMaison, MAISON } from './clavier.js';

// E et I viennent dès la leçon 3 : même doigt que D et K, et E est la lettre la plus fréquente du français.
// Résultat : de vrais mots très tôt, au lieu de cinq leçons de consonnes.
export const LECONS = [
  { id: 'l1', touches: ['f', 'j'] },
  { id: 'l2', touches: ['d', 'k'] },
  { id: 'l3', touches: ['e', 'i'] },
  { id: 'l4', touches: ['s', 'l'] },
  { id: 'l5', touches: [' '] },
  { id: 'l6', touches: ['q', 'm'] },
  { id: 'l7', touches: ['g', 'h'] }
];
// Gestes appris dans la leçon de posture, avant toute touche.
export const GESTES_POSTURE = ['placer'];

const MOTS = {
  l3: ['je', 'de', 'fief', 'kif'],
  l4: ['le', 'les', 'il', 'ils', 'elle', 'elles', 'des', 'se', 'si', 'sel', 'fil', 'fils', 'file', 'fille', 'filles', 'dis', 'lis', 'lie', 'ski', 'skis', 'selle', 'lisse', 'siffle'],
  l6: ['me', 'mes', 'mille', 'miel', 'film', 'films', 'mise', 'demi', 'demie', 'mime', 'semelle', 'missile', 'filme'],
  l7: ['gel', 'glisse', 'fige', 'sigle', 'seigle', 'gifle', 'gemme', 'gemmes', 'hisse', 'hisses']
};
const PHRASES = {
  l5: ['le fil', 'il file', 'je lis', 'elle lisse', 'le sel', 'il siffle', 'les skis', 'elle se lie', 'des fils', 'je file'],
  l6: ['le film', 'mille fils', 'il me lie', 'le miel', 'elle filme', 'je me fie', 'des semelles'],
  l7: ['le gel', 'je glisse', 'elle hisse le fil', 'il gifle le gel', 'mille gemmes', 'le gel fige le miel']
};
export const TOUS_LES_MOTS = [...new Set([...Object.values(MOTS).flat(), ...Object.values(PHRASES).flat().flatMap(p => p.split(' '))])];

const rang = id => LECONS.findIndex(l => l.id === id);
export const acquisAvant = id => LECONS.slice(0, rang(id)).flatMap(l => l.touches);
export const acquisAvec = id => LECONS.slice(0, rang(id) + 1).flatMap(l => l.touches);
export const motsPour = acquis => {
  const s = new Set(acquis), bon = m => [...m].every(c => s.has(c));
  return { mots: Object.values(MOTS).flat().filter(bon), phrases: Object.values(PHRASES).flat().filter(bon) };
};

export const hasard = (a, r = Math.random) => a[Math.floor(r() * a.length)];
export const melange = (a, r = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// n demandes : une part de nouvelles touches, le reste déjà connu, jamais trois fois la même de suite.
export function suite(nouv, connus, n, part, r = Math.random) {
  const s = [], nb = connus.length ? Math.round(n * part) : n;
  const roue = (l, k) => { const o = []; while (o.length < k) o.push(...melange(l, r)); return o.slice(0, k); };
  let reste = melange([...roue(nouv, nb), ...roue(connus.length ? connus : nouv, n - nb)], r);
  while (reste.length) {
    let i = reste.findIndex(c => !(s.at(-1) === c && s.at(-2) === c));
    if (i < 0) i = 0;
    s.push(reste.splice(i, 1)[0]);
  }
  return s;
}

// Le chemin du retour : maison, touche, maison. Pour une touche de repos, on passe par une voisine déjà connue.
export function retour(car, acquis) {
  const VOISINE = { j: 'f', d: 'f', k: 'j', s: 'd', l: 'k', q: 's', m: 'l' };
  if (car === ' ') return Array(5).fill(['f', ' ', 'j']).flat();
  const h = estMaison(car) ? VOISINE[car] : MAISON[doigtDe(car)];
  return h && acquis.includes(h) ? Array(5).fill([h, car, h]).flat() : [];
}

// Un texte à taper devient des demandes lettre par lettre ; « mot » garde le mot affiché en entier.
export const enMots = liste => liste.map(m => ({ type: 'mot', texte: m }));

// Toute la leçon, sous forme de données. L'écran de jeu suit exactement cette liste.
export function etapes(id, r = Math.random) {
  const L = LECONS[rang(id)], avant = acquisAvant(id), tout = acquisAvec(id), e = [];
  const vus = [...avant];
  for (const c of L.touches) {
    e.push({ n: 1, type: 'rencontre', enseigne: [c], car: c });
    e.push({ n: 2, type: 'regarde', car: c });
    vus.push(c);
    e.push({ n: 3, type: 'place', gestes: ['placer'], car: c });
    e.push({ n: 4, type: 'imagine', car: c });
    e.push({ n: 5, type: 'fais', car: c, demandes: Array(5).fill(c), lent: true });
    const ret = retour(c, vus);
    if (ret.length) e.push({ n: 6, type: 'retour', car: c, demandes: ret });
  }
  const seul = L.touches.length === 1;
  e.push({ n: 7, type: 'yeux', demandes: suite(L.touches, seul ? avant : [], 14, 0.5, r), compte: true });
  e.push({ n: 8, type: 'melange', demandes: suite(L.touches, avant, 14, 0.6, r), compte: true });
  e.push({ n: 8, type: 'melange', demandes: suite(L.touches, avant, 14, 0.6, r), compte: true });
  if (seul) e.push({ n: 8, type: 'melange', demandes: suite(L.touches, avant, 16, 0.6, r), compte: true }); // une seule touche : un bloc de plus
  const { mots, phrases } = motsPour(tout), util = t => L.touches.some(c => t.includes(c));
  const choix = L.id === 'l5' ? phrases : [...mots, ...phrases];
  const neufs = melange(choix.filter(util), r);
  if (neufs.length) {
    const prend = []; let long = 0;
    while (long < 34) { const m = neufs[prend.length % neufs.length]; prend.push(m); long += m.length; }
    const mi = Math.ceil(prend.length / 2);
    for (const bloc of [prend.slice(0, mi), prend.slice(mi)]) e.push({ n: 9, type: 'utilise', textes: bloc, demandes: bloc.flatMap(m => [...m]), compte: true });
  } else {
    // Pas encore de voyelle : aucun mot français possible, donc de courts codes.
    const codes = Array.from({ length: 6 }, () => suite(L.touches, avant, 3, 0.67, r).join(''));
    e.push({ n: 9, type: 'codes', textes: codes, demandes: codes.flatMap(m => [...m]), compte: true });
  }
  e.push({ n: 10, type: 'joue', permis: tout, nouveaux: L.touches, compte: true });
  return e;
}

export const renfort = (id, r = Math.random) => ({ n: 8, type: 'renfort', demandes: suite(LECONS[rang(id)].touches, acquisAvant(id), 16, 0.75, r), compte: true });

// Une plongée : des ancres simples et, dès que possible, des mots entiers. Deux chemins par carrefour, jamais la même première lettre.
export function trajet(permis, nouveaux, n, r = Math.random) {
  const { mots } = motsPour(permis), seuls = permis.filter(c => c !== ' ');
  const neuf = nouveaux.filter(c => c !== ' '), cles = [], out = [];
  let faits = 0, derniere = '';
  const lettre = sauf => {
    const l = (r() < 0.62 && neuf.length ? neuf : seuls).filter(c => !sauf.includes(c));
    return hasard(l.length ? l : seuls.filter(c => c !== sauf[0]), r);
  };
  while (faits < n) {
    const k = out.length;
    if (permis.includes(' ') && k % 3 === 2) { out.push({ genre: 'saut', voies: [' '] }); faits++; derniere = ' '; continue; }
    if (mots.length > 3 && k % 3 === 1) {
      const util = mots.filter(m => m.length > 1 && m.length < 7 && !cles.includes(m));
      const m = hasard(util.filter(x => neuf.some(c => x.includes(c))).length && r() < 0.7 ? util.filter(x => neuf.some(c => x.includes(c))) : util.length ? util : mots, r);
      cles.push(m); if (cles.length > 6) cles.shift();
      out.push({ genre: 'mot', voies: [m] }); faits += m.length; derniere = m.at(-1); continue;
    }
    const a = lettre(seuls.length > 2 ? [derniere] : []), b = lettre([a]);
    out.push({ genre: 'carrefour', voies: r() < 0.5 ? [a, b] : [b, a] }); faits++; derniere = a;
  }
  return out;
}

// Rappel du lendemain : chaque touche à revoir passe 8 fois, mélangée aux autres.
export const RAPPEL_N = 8;
export function rappel(cars, acquis, r = Math.random) {
  const autres = acquis.filter(c => !cars.includes(c));
  return suite(cars, autres, Math.round(cars.length * RAPPEL_N / (autres.length ? 0.75 : 1)), autres.length ? 0.75 : 1, r);
}
export const revision = (car, acquis) => [
  { n: 2, type: 'regarde', car }, { n: 3, type: 'place', gestes: ['placer'], car }, { n: 5, type: 'fais', car, demandes: Array(5).fill(car), lent: true },
  { n: 7, type: 'yeux', demandes: suite([car], acquis.filter(c => c !== car), 12, 0.6) }
];

// Test de niveau : une leçon à la fois, volontaire. Il ne demande jamais une leçon avant d'avoir prouvé la précédente.
export const placement = (id, r = Math.random) => {
  const L = LECONS[rang(id)], avant = acquisAvant(id);
  return suite(L.touches, avant, avant.length ? 60 : 40, avant.length ? 40 / 60 : 1, r);
};
