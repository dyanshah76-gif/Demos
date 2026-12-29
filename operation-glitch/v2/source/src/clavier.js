// Le clavier AZERTY français : une seule table pour le dessin, les mains, les leçons et Blender.
// Unités : 1 u = une touche (19,05 mm). x = 0 entre G et H, y = 0 sur la rangée de repos.
export const PAS = 19.05;
// Repères d'un geste, en images (30/s) : départ, au-dessus de la touche, appui, relâche, retour à la maison.
export const TEMPS = [4, 20, 24, 28, 44];

export const DOIGTS = {
  AG: { nom: 'auriculaire gauche', le: "l'auriculaire gauche", main: 'gauche', os: 'pinky-finger', coul: '#ff8fa3', signe: '●' },
  NG: { nom: 'annulaire gauche', le: "l'annulaire gauche", main: 'gauche', os: 'ring-finger', coul: '#ffb35c', signe: '▲' },
  MG: { nom: 'majeur gauche', le: 'le majeur gauche', main: 'gauche', os: 'middle-finger', coul: '#8fe3a8', signe: '■' },
  IG: { nom: 'index gauche', le: "l'index gauche", main: 'gauche', os: 'index-finger', coul: '#7cc7ff', signe: '◆' },
  ID: { nom: 'index droit', le: "l'index droit", main: 'droite', os: 'index-finger', coul: '#c9a8ff', signe: '◆' },
  MD: { nom: 'majeur droit', le: 'le majeur droit', main: 'droite', os: 'middle-finger', coul: '#8fe3a8', signe: '■' },
  ND: { nom: 'annulaire droit', le: "l'annulaire droit", main: 'droite', os: 'ring-finger', coul: '#ffb35c', signe: '▲' },
  AD: { nom: 'auriculaire droit', le: "l'auriculaire droit", main: 'droite', os: 'pinky-finger', coul: '#ff8fa3', signe: '●' },
  PD: { nom: 'pouce droit', le: 'le pouce droit', main: 'droite', os: 'thumb', coul: '#f3dfa2', signe: '▬' }
};

// [code, normal, maj, altgr, doigt, largeur, nom affiché]
const R = [
  { y: 2.85, h: 0.6, t: [['Escape', '', '', '', 'AG', 1.5, 'Échap'], ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), '', '', '', '', 1, 'F' + (i + 1)]), ['Delete', '', '', '', 'AD', 1.5, 'Suppr']] },
  { y: 2, h: 1, t: [['Backquote', '²', '', '', 'AG'], ['Digit1', '&', '1', '', 'AG'], ['Digit2', 'é', '2', '~', 'NG'], ['Digit3', '"', '3', '#', 'MG'], ['Digit4', "'", '4', '{', 'IG'], ['Digit5', '(', '5', '[', 'IG'], ['Digit6', '-', '6', '|', 'ID'], ['Digit7', 'è', '7', '`', 'ID'], ['Digit8', '_', '8', '\\', 'MD'], ['Digit9', 'ç', '9', '^', 'ND'], ['Digit0', 'à', '0', '@', 'AD'], ['Minus', ')', '°', ']', 'AD'], ['Equal', '=', '+', '}', 'AD'], ['Backspace', '', '', '', 'AD', 2, '⌫']] },
  { y: 1, h: 1, t: [['Tab', '', '', '', 'AG', 1.5, 'Tab'], ['KeyQ', 'a', 'A', '', 'AG'], ['KeyW', 'z', 'Z', '', 'NG'], ['KeyE', 'e', 'E', '€', 'MG'], ['KeyR', 'r', 'R', '', 'IG'], ['KeyT', 't', 'T', '', 'IG'], ['KeyY', 'y', 'Y', '', 'ID'], ['KeyU', 'u', 'U', '', 'ID'], ['KeyI', 'i', 'I', '', 'MD'], ['KeyO', 'o', 'O', '', 'ND'], ['KeyP', 'p', 'P', '', 'AD'], ['BracketLeft', '^', '¨', '', 'AD'], ['BracketRight', '$', '£', '¤', 'AD'], ['Enter', '', '', '', 'AD', 1.5, 'Entrée']] },
  { y: 0, h: 1, t: [['CapsLock', '', '', '', 'AG', 1.75, 'Verr. Maj'], ['KeyA', 'q', 'Q', '', 'AG'], ['KeyS', 's', 'S', '', 'NG'], ['KeyD', 'd', 'D', '', 'MG'], ['KeyF', 'f', 'F', '', 'IG'], ['KeyG', 'g', 'G', '', 'IG'], ['KeyH', 'h', 'H', '', 'ID'], ['KeyJ', 'j', 'J', '', 'ID'], ['KeyK', 'k', 'K', '', 'MD'], ['KeyL', 'l', 'L', '', 'ND'], ['Semicolon', 'm', 'M', '', 'AD'], ['Quote', 'ù', '%', '', 'AD'], ['Backslash', '*', 'µ', '', 'AD'], ['', '', '', '', '', 1.25, '']] },
  { y: -1, h: 1, t: [['ShiftLeft', '', '', '', 'AG', 1.25, 'Maj'], ['IntlBackslash', '<', '>', '', 'AG'], ['KeyZ', 'w', 'W', '', 'AG'], ['KeyX', 'x', 'X', '', 'NG'], ['KeyC', 'c', 'C', '', 'MG'], ['KeyV', 'v', 'V', '', 'IG'], ['KeyB', 'b', 'B', '', 'IG'], ['KeyN', 'n', 'N', '', 'ID'], ['KeyM', ',', '?', '', 'ID'], ['Comma', ';', '.', '', 'MD'], ['Period', ':', '/', '', 'ND'], ['Slash', '!', '§', '', 'AD'], ['ShiftRight', '', '', '', 'AD', 2.75, 'Maj']] },
  { y: -2, h: 1, t: [['ControlLeft', '', '', '', 'AG', 1.25, 'Ctrl'], ['Fn', '', '', '', 'AG', 1, 'Fn'], ['MetaLeft', '', '', '', 'AG', 1, 'Win'], ['AltLeft', '', '', '', '', 1, 'Alt'], ['Space', ' ', '', '', 'PD', 5, 'Espace'], ['AltRight', '', '', '', 'PD', 1.25, 'AltGr'], ['ControlRight', '', '', '', 'AD', 1.5, 'Ctrl'], ['ArrowLeft', '', '', '', 'AD', 1, '←'], ['ArrowUp', '', '', '', 'AD', 1, '↑'], ['ArrowRight', '', '', '', 'AD', 1, '→']] }
];

export const TOUCHES = [];
for (const r of R) {
  let u = 0;
  for (const [code, n, maj, gr, doigt, l = 1, nom] of r.t) {
    if (r.y === 0 && code === '') { u += l; continue; }
    if (code === 'ArrowUp') { // flèches haut et bas : deux demi-touches
      TOUCHES.push({ code, n: '', maj: '', gr: '', doigt, l, h: 0.48, x: u + 0.5 - 6.75, y: r.y + 0.25, nom: '↑' });
      TOUCHES.push({ code: 'ArrowDown', n: '', maj: '', gr: '', doigt, l, h: 0.48, x: u + 0.5 - 6.75, y: r.y - 0.25, nom: '↓' });
    } else {
      const entree = code === 'Enter';
      TOUCHES.push({ code, n, maj, gr, doigt, l: entree ? 1.35 : l, h: entree ? 2 : r.h, x: u + l / 2 - 6.75 + (entree ? 0.075 : 0), y: entree ? 0.5 : r.y, nom: nom || (/[a-z]/.test(n) ? n.toUpperCase() : n) });
    }
    u += l;
  }
}

export const PAR_CODE = Object.fromEntries(TOUCHES.map(t => [t.code, t]));
export const PAR_CAR = {};
for (const t of TOUCHES) if (t.n) PAR_CAR[t.n] = t;

// Maison de chaque doigt (rangée de repos ; le pouce attend au-dessus d'Espace).
export const MAISON = { AG: 'q', NG: 's', MG: 'd', IG: 'f', ID: 'j', MD: 'k', ND: 'l', AD: 'm', PD: ' ' };
export const POUCE_X = 1.15;

export const cible = car => {
  const t = PAR_CAR[car];
  return car === ' ' ? { x: POUCE_X, y: t.y - 0.22 } : { x: t.x, y: t.y };
};
export const doigtDe = car => PAR_CAR[car].doigt;
export const estMaison = car => MAISON[doigtDe(car)] === car;
export const nomTouche = car => (car === ' ' ? 'Espace' : car.toUpperCase());

// Le chemin du doigt, dit en mots simples.
export function direction(car) {
  if (car === ' ') return 'appuie tout droit vers le bas';
  if (estMaison(car)) return 'appuie sur place, sans voyager';
  const a = cible(MAISON[doigtDe(car)]), b = cible(car), dx = b.x - a.x, dy = b.y - a.y;
  const cote = dx < 0 ? 'à gauche' : 'à droite';
  if (!dy) return `glisse d'une touche ${cote}`;
  const peu = Math.abs(dx) < 0.6 ? 'un peu ' : '';
  return `${dy > 0 ? 'monte' : 'descend'} et va ${peu}${cote}`;
}
