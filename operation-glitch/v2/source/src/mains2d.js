// Version simple : le même clavier et les mêmes gestes, vus de dessus, en SVG. Pour les PC lents, ou par choix.
import { TOUCHES, PAR_CAR, PAR_CODE, DOIGTS, MAISON, TEMPS, cible, doigtDe, estMaison, nomTouche } from './clavier.js';
const E = 40, X = x => (x + 6.75) * E, Y = y => (3.2 - y) * E, lisse = x => x * x * (3 - 2 * x);
const RACINES = { AG: [-4.5, -2.2], NG: [-3.6, -1.75], MG: [-2.6, -1.65], IG: [-1.65, -1.85], ID: [1.65, -1.85], MD: [2.6, -1.65], ND: [3.6, -1.75], AD: [4.5, -2.2], PD: [2.1, -3] };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function creerMains2D(hote) {
  const cap = t => `<g data-t="${t.code}" class="cap2"><rect x="${X(t.x - t.l / 2) + 2}" y="${Y(t.y + t.h / 2) + 2}" width="${t.l * E - 4}" height="${t.h * E - 4}" rx="6"/>` +
    `<text x="${X(t.x)}" y="${Y(t.y) + (t.nom.length > 1 ? 4 : 6)}" font-size="${t.nom.length > 5 ? 9 : t.nom.length > 1 ? 11 : 18}">${esc(t.nom)}</text>` +
    (t.code === 'KeyF' || t.code === 'KeyJ' ? `<path d="M${X(t.x) - 6} ${Y(t.y) + 14}h12" stroke="#fff6dc" stroke-width="2.5"/>` : '') + '</g>';
  const maison = d => (d === 'PG' ? { x: -1.15, y: -2.2 } : cible(MAISON[d])), racine = d => RACINES[d];
  hote.innerHTML = `<svg class="mains2d" viewBox="-6 -6 612 322" role="img" aria-label="Deux mains posées sur un clavier AZERTY"><rect x="-4" y="-4" width="608" height="232" rx="12" fill="#0b2429"/>${TOUCHES.map(cap).join('')}
    <path class="paume" d="M${X(-4.7)} ${Y(-2)}Q${X(-3)} ${Y(-1.2)} ${X(-1.4)} ${Y(-1.8)}L${X(-1.6)} ${Y(-3.6)}L${X(-1.9)} ${Y(-5)}H${X(-4.4)}Z"/><path class="paume" d="M${X(4.7)} ${Y(-2)}Q${X(3)} ${Y(-1.2)} ${X(1.4)} ${Y(-1.8)}L${X(1.6)} ${Y(-3.6)}L${X(1.9)} ${Y(-5)}H${X(4.4)}Z"/>
    <path class="doigt2" d="M${X(-2.1)} ${Y(-3)}L${X(-1.15)} ${Y(-2.2)}"/>${Object.keys(RACINES).map(d => `<path class="doigt2" data-d="${d}"/>`).join('')}<g class="traj"></g></svg><div class="etiq" hidden></div>`;
  const svg = hote.firstElementChild, etiq = hote.lastElementChild, doigts = {}, caps = {};
  svg.querySelectorAll('[data-d]').forEach(p => (doigts[p.dataset.d] = p)); svg.querySelectorAll('[data-t]').forEach(p => (caps[p.dataset.t] = p));
  const pose = (d, p) => { const r = racine(d); doigts[d].setAttribute('d', `M${X(r[0])} ${Y(r[1])}L${X(p.x)} ${Y(p.y)}`); };
  for (const d in doigts) pose(d, maison(d));
  let connues = new Set(), active = null, jeu = null, raf = 0, avant = 0;
  const peins = () => {
    for (const t of TOUCHES) { const on = active && PAR_CAR[active] === t; caps[t.code].setAttribute('class', `cap2${on ? ' on' : ''}${t.n && connues.has(t.n) ? ' sait' : ''}`); caps[t.code].style.setProperty('--c', on ? DOIGTS[t.doigt].coul : ''); }
    for (const d in doigts) { const on = active && doigtDe(active) === d; doigts[d].classList.toggle('on', !!on); doigts[d].style.setProperty('--c', DOIGTS[d].coul); if (on) doigts[d].parentNode.insertBefore(doigts[d], svg.querySelector('.traj')); }
  };
  const fini = ok => { const j = jeu; if (!j) return; jeu = null; pose(j.d, maison(j.d)); caps[PAR_CAR[j.car].code].classList.remove('bas'); j.ok(ok); };
  const tic = t => {
    raf = 0; if (!jeu) return; const dt = Math.min(0.05, (t - avant) / 1000 || 0.016); avant = t;
    jeu.t += dt * 30 * jeu.v; const [a, b, c, d, e] = TEMPS, q = jeu.t, h = maison(jeu.d), k = cible(jeu.car);
    const x = q < a ? 0 : q < b ? lisse((q - a) / (b - a)) : q < d ? 1 : q < e ? 1 - lisse((q - d) / (e - d)) : 0;
    pose(jeu.d, { x: h.x + (k.x - h.x) * x, y: h.y + (k.y - h.y) * x });
    caps[PAR_CAR[jeu.car].code].classList.toggle('bas', q > b && q < d);
    if (q >= e) fini(true); else raf = requestAnimationFrame(tic);
  };
  return {
    mode: '2d',
    montre(car, { chemin = false } = {}) {
      active = car || null; svg.querySelectorAll('.non').forEach(n => n.classList.remove('non')); peins(); const g = svg.querySelector('.traj'); g.innerHTML = '';
      etiq.hidden = !car; if (!car) return;
      const d = doigtDe(car), k = cible(car), h = maison(d); etiq.textContent = `${nomTouche(car)}  ${DOIGTS[d].signe} ${DOIGTS[d].nom}`; etiq.style.background = DOIGTS[d].coul;
      etiq.style.left = (X(k.x) + 6) / 612 * 100 + '%'; etiq.style.top = (Y(k.y) - 24) / 322 * 100 + '%';
      if (chemin && !estMaison(car)) g.innerHTML = `<defs><marker id="pt" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fff6dc"/></marker></defs><path d="M${X(h.x)} ${Y(h.y)}L${X(k.x)} ${Y(k.y)}" stroke="#fff6dc" stroke-width="4" marker-end="url(#pt)"/>`;
    },
    joue(car, { vitesse = 1, depuis = 0 } = {}) { fini(false); return new Promise(ok => { jeu = { car, d: doigtDe(car), t: depuis, v: vitesse, ok }; avant = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tic); }); },
    faute(code) { svg.querySelectorAll('.non').forEach(n => n.classList.remove('non')); if (PAR_CODE[code]) caps[code].classList.add('non'); },
    connues(l) { connues = new Set(l); peins(); }, vue() {},
    detruit() { cancelAnimationFrame(raf); if (jeu) { jeu.ok(false); jeu = null; } hote.innerHTML = ''; }
  };
}
