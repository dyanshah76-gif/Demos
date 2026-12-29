// Bruitages seulement (ZzFX, MIT) : touches, eau, chocs. Aucune musique.
import { zzfx, ZZFX } from 'zzfx';
ZZFX.volume = 0.22;
let actif = true;
const S = {
  touche: [0.7, 0.1, 160, 0, 0.004, 0.018, 4, 2],
  juste: [0.8, 0.08, 90, 0, 0.01, 0.05, 4, 1.2, 8],
  faute: [0.6, 0.02, 60, 0.01, 0.03, 0.09, 4, 0.6],
  bulle: [0.5, 0.15, 260, 0.01, 0.01, 0.06, 0, 1.5, 26],
  grappin: [0.7, 0.1, 110, 0, 0.02, 0.07, 4, 1.6, 14],
  vague: [1, 0.05, 42, 0.05, 0.12, 0.34, 4, 0.8, 2],
  impact: [1.3, 0.05, 50, 0, 0.05, 0.28, 4, 2.2, -1],
  lampe: [0.8, 0.02, 70, 0.02, 0.05, 0.22, 4, 0.5, 5],
  clic: [0.5, 0.05, 240, 0, 0.003, 0.012, 4, 2]
};
export const reglerSon = b => (actif = b);
export const son = n => { if (actif) try { zzfx(...S[n]); } catch { /* pas de son : le jeu continue */ } };
