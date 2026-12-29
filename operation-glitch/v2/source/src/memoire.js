// Révision espacée (ts-fsrs). Règle du jeu : une touche apprise revient toujours dès le lendemain, puis l'algorithme choisit.
import { DefaultScheduler, Rating } from 'ts-fsrs';
let plan;
const pret = async () => (plan ??= await DefaultScheduler({ enableShortTerm: false, enableFuzz: false, desiredRetention: 0.95, maximumInterval: 30 }));
const JOUR = /^\d{4}-\d\d-\d\dT/;
const vivant = c => Object.fromEntries(Object.entries(c).map(([k, v]) => [k, typeof v === 'string' && JOUR.test(v) ? new Date(v) : v]));
const fige = c => JSON.parse(JSON.stringify(c));

export function lendemain(t) { const d = new Date(t); d.setDate(d.getDate() + 1); d.setHours(4, 0, 0, 0); return +d; }
export async function nouvelleCarte(t = Date.now()) {
  const p = await pret(), now = new Date(t);
  return { du: lendemain(t), c: fige(p.review({ card: p.newCard({ now }), grade: Rating.Good, now }).card) };
}
export async function revoit(carte, su, t = Date.now()) {
  try {
    const p = await pret(), c = p.review({ card: vivant(carte.c), grade: su ? Rating.Good : Rating.Again, now: new Date(t) }).card;
    return { du: su ? Math.max(lendemain(t), +new Date(c.dueAt)) : lendemain(t), c: fige(c) };
  } catch { return nouvelleCarte(t); } // carte illisible : on repart proprement
}
export const aRevoir = (cartes, t = Date.now()) => Object.keys(cartes).filter(c => cartes[c].du <= t);
