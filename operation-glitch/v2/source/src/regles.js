// La règle d'ouverture : 95 % de réussite au PREMIER essai sur les 40 dernières frappes des nouvelles touches, avec un rythme régulier.
// La vitesse n'est jamais demandée.
export const FENETRE = 40, SEUIL = 0.95, REGULIER = 0.75;

export function ajoute(fen, bon, dt) {
  fen.push([bon ? 1 : 0, dt ? Math.round(dt) : 0]);
  if (fen.length > FENETRE) fen.splice(0, fen.length - FENETRE);
  return fen;
}
export const mediane = l => { if (!l.length) return 0; const s = [...l].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

// Régulier = trois frappes sur quatre proches du rythme des 8 frappes voisines.
// On compare aux voisines, pas à toute la série : ralentir entre l'exercice et le jeu est permis, taper par à-coups non.
export function regularite(temps) {
  if (temps.length < 12) return 0;
  return temps.filter((t, i) => { const m = mediane([...temps.slice(Math.max(0, i - 4), i), ...temps.slice(i + 1, i + 5)]); return t >= m * 0.4 && t <= m * 2.2; }).length / temps.length;
}
export function bilan(fen) {
  const n = fen.length, justes = fen.reduce((a, f) => a + f[0], 0), rythme = regularite(fen.map(f => f[1]).filter(Boolean));
  const plein = n >= FENETRE, precis = plein && justes / n >= SEUIL, regulier = rythme >= REGULIER;
  return { n, precision: n ? justes / n : 0, rythme, plein, precis, regulier, ouvre: precis && regulier };
}
// Mots justes par minute (1 mot = 5 touches réussies du premier coup) : une faute ne rapporte rien.
export const motsJustes = (justes, ms) => (ms > 0 ? Math.round(justes / 5 / (ms / 60000)) : 0);

// Le Silence suit SON rythme passé. On vise 85 à 90 % de réussite : c'est un guide, pas une loi.
export const nouveauDefi = (defi, gagne) => Math.min(2, Math.max(0.8, defi * (gagne ? 0.96 : 1.22)));
