import '@fontsource/unbounded/latin-600.css';
import '@fontsource/atkinson-hyperlegible-next/latin-400.css';
import '@fontsource/atkinson-hyperlegible-next/latin-700.css';
import '@fontsource/atkinson-hyperlegible-mono/latin-700.css';
import './style.css';
import { LECONS } from './parcours.js';
import { nomTouche } from './clavier.js';
import { acquis, charge, depuisCode, faites, garde, ouverte, prochaine, versCode, vide } from './sauvegarde.js';
import { aRevoir } from './memoire.js';
import { creerEcran } from './lecon.js';
import { octet, bete, algue, halo, TEINTES, C, alea } from './dessin.js';
import { BETES, LIEUX, OUVERTURE, PLUS, PRIX, message } from './recit.js';
import { reglerSon, son } from './sons.js';

const app = document.querySelector('#app'), dlg = document.querySelector('#dlg');
let S = charge(), fini = () => {};
if (!S.vu.calme && matchMedia('(prefers-reduced-motion: reduce)').matches) S.reglages.calme = true;
S.vu.calme = true;
const applique = () => { reglerSon(S.reglages.son); document.documentElement.classList.toggle('calme', S.reglages.calme); };
applique();

// --- la mer : le câble descend, chaque relais allumé rend de la lumière et de la vie
const PTS = [[14, 20], [39, 30], [68, 22], [86, 44], [58, 55], [27, 66], [60, 86]];
function mer(cv) {
  const x = cv.getContext('2d'), n = faites(S).length, nx = prochaine(S), ici = nx ? LECONS.indexOf(nx) : LECONS.length - 1; let raf, W, Ht, d;
  const taille = () => { d = Math.min(1.5, devicePixelRatio || 1); W = cv.clientWidth; Ht = cv.clientHeight; cv.width = W * d; cv.height = Ht * d; };
  const obs = new ResizeObserver(taille); obs.observe(cv); taille();
  const P = i => [PTS[i][0] / 100 * W, PTS[i][1] / 100 * Ht];
  const cable = (k, coul, l) => { x.strokeStyle = coul; x.lineWidth = l; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, Ht * 0.06); let [ax, ay] = [-20, Ht * 0.06]; for (let i = 0; i < k; i++) { const [bx, by] = P(i); x.bezierCurveTo(ax + (bx - ax) * 0.5, ay + 50, bx - (bx - ax) * 0.45, by + 46, bx, by); ax = bx; ay = by; } x.stroke(); };
  const tic = a => {
    raf = requestAnimationFrame(tic); if (S.reglages.calme && a % 900 > 20 && tic.une) return; tic.une = 1; const t = S.reglages.calme ? 2 : a / 1000;
    x.setTransform(d, 0, 0, d, 0, 0); const g = x.createLinearGradient(0, 0, 0, Ht); g.addColorStop(0, n ? '#1b6670' : '#123f49'); g.addColorStop(0.55, '#0b2c34'); g.addColorStop(1, '#050f16'); x.fillStyle = g; x.fillRect(0, 0, W, Ht);
    if (n) { x.save(); x.globalAlpha = 0.05 + n * 0.012; const ray = x.createLinearGradient(0, 0, 0, Ht * 0.7); ray.addColorStop(0, '#fff6dc'); ray.addColorStop(1, '#fff6dc00'); x.fillStyle = ray; for (let i = 0; i < 5; i++) { x.beginPath(); const b = W * (0.08 + i * 0.2) + Math.sin(t * 0.2 + i) * 24; x.moveTo(b, 0); x.lineTo(b + 60, 0); x.lineTo(b + 220, Ht * 0.7); x.lineTo(b + 40, Ht * 0.7); x.fill(); } x.restore(); }
    for (let i = 0; i < 7; i++) { const [px, py] = P(i), on = i < n; x.fillStyle = on ? TEINTES[i][0] : '#0a2027'; x.beginPath(); x.ellipse(px, py + 60, 150, 42, 0, 0, 7); x.fill(); x.fillStyle = on ? TEINTES[i][1] : '#071a20'; x.beginPath(); x.ellipse(px + 10, py + 74, 136, 34, 0, 0, 7); x.fill(); if (on) { halo(x, px, py, 150 + Math.sin(t * 1.4 + i) * 6, '#ffcf70aa', 0.55); for (let q = 0; q < 6; q++) algue(x, px - 110 + q * 42 + alea(q + i) * 16, py + 66 + alea(q) * 12, 26 + alea(q + i * 5) * 34, t, ['#3f9a7c', '#d97b62', '#7f6cc0'][(q + i) % 3], q + i); } }
    cable(7, '#06161b', 13); cable(7, '#35606a', 6); if (n) cable(n, C.lampe, 4);
    S.betes.filter(b => BETES[b]).forEach((b, i) => { const v = 14 + i * 5, L = W + 240, px = ((t * v + i * 330) % L) - 120; bete(x, b, px, Ht * (0.12 + 0.17 * i) + Math.sin(t * 0.7 + i) * 18, 0.72, t); });
    for (let i = 0; i < 46; i++) { x.globalAlpha = 0.25 + 0.3 * alea(i); x.fillStyle = i % 5 ? '#cfe9e4' : C.lampe; x.beginPath(); x.arc((alea(i) * W + Math.sin(t * 0.3 + i) * 22), ((alea(i + 60) * Ht - t * (4 + alea(i) * 9)) % Ht + Ht) % Ht, 1 + alea(i + 9) * 1.8, 0, 7); x.fill(); } x.globalAlpha = 1;
    const [ox, oy] = P(ici); halo(x, ox + 78, oy - 14, 120, '#ffcf7088', 0.6); octet(x, ox + 78, oy - 16 + Math.sin(t * 1.3) * 5, 0.62, t, { regard: -1, content: n > 0 });
  };
  raf = requestAnimationFrame(tic); return () => { cancelAnimationFrame(raf); obs.disconnect(); };
}

function ecran(titre, f, zone = Math.max(0, LECONS.indexOf(prochaine(S)))) {
  fini(); son('clic'); app.innerHTML = ''; const e = creerEcran(app, S, { titre, zone, quitter: suite => { if (suite) return joue.lecon(suite); accueil(); } }); fini = e.stop; f(e);
}
const joue = {
  posture: () => ecran('Avant de plonger', e => e.posture()), lecon: id => ecran(LIEUX[id].lieu, e => e.lecon(id), LECONS.findIndex(l => l.id === id)), rappel: c => ecran('Rappel', e => e.rappel(c)),
  niveau: () => ecran('Test de niveau', e => e.niveau()), libre: () => ecran('Plongée libre', e => e.libre())
};

function accueil() {
  fini(); const nx = prochaine(S), du = aRevoir(S.cartes), n = faites(S).length, C3 = [];
  if (!S.posture) C3.push(['posture', 'Commencer', 'Tes mains, ta chaise, deux petites bosses. Environ 3 minutes.']);
  else {
    if (du.length) C3.push(['rappel', `Vérifier ${du.map(nomTouche).join(' ')}`, 'Une minute pour garder ces touches.']);
    if (nx) { const e = S.lecons[nx.id]?.etape; C3.push(['lecon', `${e ? 'Reprendre' : 'Apprendre'} ${nx.touches.map(nomTouche).join(' et ')}`, `${LIEUX[nx.id].lieu}. Pouvoir : ${LIEUX[nx.id].pouvoir}.`]); }
    if (n) C3.push(['libre', 'Plonger librement', 'Avec toutes tes touches, pour les perles.']);
    if (nx && C3.length < 3) C3.push(['niveau', 'Je sais déjà taper', 'Un test. Tu passes seulement ce que tu prouves.']);
  }
  const der = S.scores.at(-1);
  app.innerHTML = `<div class="accueil"><div class="carte-mer"><canvas aria-hidden="true"></canvas>${LECONS.map((l, i) => { const f = S.lecons[l.id]?.fait, o = ouverte(S, l.id); return `<button class="relais ${f ? 'fait' : o ? 'ici' : ''}" style="left:${PTS[i][0]}%;top:${PTS[i][1]}%" data-l="${l.id}" ${o ? '' : 'disabled'}><b>${l.touches.map(nomTouche).join(' ')}</b><span>${f ? '✓ Allumé' : o ? 'À allumer' : 'Éteint'}</span></button>`; }).join('')}</div>
    <aside><p class="sur">Opération Glitch</p><h1>${n ? (nx ? `${n} relais sur ${LECONS.length}` : 'Le câble parle') : 'Le câble s\'est tu'}</h1>
      ${!S.posture ? `<div class="recit">${OUVERTURE.map(([q, p]) => `<p><b>${q}</b>${p}</p>`).join('')}</div>` : n ? `<p class="cable" aria-label="Message reçu par le câble">${message(acquis(S))}</p><p class="petit">Un message arrive. Chaque lettre apprise le rend plus clair.</p>` : '<p>Octet t\'attend au premier relais. Deux touches, deux lanternes.</p>'}
      ${S.ancien && !n ? `<p class="petit">Ton ancienne partie est là : ${S.ancien.xp} XP, changés en ${S.perles} perles. Ici, une leçon s'ouvre quand tes doigts sont prêts. Tu tapes déjà ? Fais le test.</p>` : ''}
      <div class="choix3">${C3.map(([k, t, p], i) => `<button class="choixb${i ? '' : ' un'}" data-j="${k}"><b>${t}</b><span>${p}</span></button>`).join('')}</div>
      ${!S.posture ? '<p class="petit">Pour cliquer : glisse un doigt sur le pavé tactile, amène la flèche sur le bouton, puis appuie une fois en bas à gauche.</p>' : ''}
      ${der ? `<p class="score">Dernière plongée : <b>${der.mj}</b> mots justes par minute · <b>${Math.round(der.p * 100)} %</b></p>` : ''}
      <nav><button data-d="atelier">Atelier · ${S.perles} perle${S.perles > 1 ? 's' : ''}</button><button data-d="carnet">Carnet</button><button data-d="reglages">Réglages</button></nav></aside></div>`;
  const a = mer(app.querySelector('canvas')); fini = a;
  app.querySelector('.accueil').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; b.blur();
    if (b.dataset.l) return joue.lecon(b.dataset.l);
    if (b.dataset.j) return b.dataset.j === 'lecon' ? joue.lecon(nx.id) : b.dataset.j === 'rappel' ? joue.rappel(du) : joue[b.dataset.j]();
    if (b.dataset.d) { son('clic'); D[b.dataset.d](); }
  };
}

const ouvreD = h => { dlg.innerHTML = `<div class="carte">${h}<div class="rang"><button class="btn" data-x>Fermer</button></div></div>`; if (!dlg.open) dlg.showModal(); };
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });
dlg.addEventListener('close', accueil);
const D = {
  atelier() {
    ouvreD(`<h2>Atelier d'Octet</h2><p>Tu as <b>${S.perles}</b> perles.</p><ul class="plus">${Object.entries(PLUS).map(([k, [nom, eff]]) => { const v = S.plus[k] || 0, prix = PRIX[v]; return `<li><div><b>${nom}</b> <span aria-label="niveau ${v} sur 3">${'◆'.repeat(v)}${'◇'.repeat(3 - v)}</span><p>${eff}</p></div>${prix ? `<button class="btn mini" data-a="${k}" ${S.perles < prix ? 'disabled' : ''}>${prix} perles</button>` : '<b>Au maximum</b>'}</li>`; }).join('')}</ul>`);
    dlg.querySelectorAll('[data-a]').forEach(b => (b.onclick = () => { const k = b.dataset.a, v = S.plus[k] || 0; if (S.perles < PRIX[v]) return; S.perles -= PRIX[v]; S.plus[k] = v + 1; garde(S); son('lampe'); D.atelier(); }));
  },
  carnet() {
    ouvreD(`<h2>Carnet</h2><div class="betes">${Object.entries(BETES).map(([k, [nom, p]]) => { const v = S.betes.includes(k); return `<figure><canvas width="150" height="110" data-b="${k}"></canvas><figcaption><b>${v ? nom : '???'}</b>${v ? p : 'Quelque chose t\'a regardé passer.'}</figcaption></figure>`; }).join('')}</div><h3>Tes plongées</h3>${S.scores.length ? `<ol class="scores">${S.scores.slice(-8).reverse().map(s => `<li>${new Date(s.le).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} : <b>${s.mj}</b> mots justes/min, <b>${Math.round(s.p * 100)} %</b></li>`).join('')}</ol>` : '<p>Aucune plongée pour le moment.</p>'}`);
    dlg.querySelectorAll('[data-b]').forEach(c => { const x = c.getContext('2d'); bete(x, c.dataset.b, 75, 52, 1, 1); if (!S.betes.includes(c.dataset.b)) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0c2a31'; x.fillRect(0, 0, 150, 110); } });
  },
  reglages() {
    const r = S.reglages, sw = (k, nom, p) => `<label class="bascule"><input type="checkbox" data-r="${k}" ${(k === 'mains' ? r.mains === '2d' : r[k]) ? 'checked' : ''}><span><b>${nom}</b>${p}</span></label>`;
    ouvreD(`<h2>Réglages</h2>${sw('son', 'Bruitages', 'Touches, eau et chocs. Pas de musique.')}${sw('secousses', 'Secousses de l\'écran', 'Légères, pendant les plongées.')}${sw('calme', 'Moins de mouvement', 'Animations réduites.')}${sw('mains', 'Mains simples (2D)', 'Si le PC est lent.')}
      <h3>Garder ta partie</h3><p>Elle est dans ce navigateur. Ce code la copie ailleurs.</p><label>Ton code<input readonly data-code value="${versCode(S)}"></label><button class="btn mini b2" data-copie>Copier le code</button>
      <label>Reprendre avec un code (ancien ou nouveau)<input data-entre autocomplete="off" spellcheck="false"></label><div class="rang"><button class="btn mini b2" data-charge>Charger ce code</button><button class="btn mini b2" data-zero>Tout recommencer</button></div><p role="status" data-dit></p>`);
    const q = s => dlg.querySelector(s), dit = m => (q('[data-dit]').textContent = m);
    dlg.querySelectorAll('[data-r]').forEach(i => (i.onchange = () => { const k = i.dataset.r; r[k] = k === 'mains' ? (i.checked ? '2d' : '3d') : i.checked; garde(S); applique(); son('clic'); }));
    q('[data-copie]').onclick = () => { q('[data-code]').select(); navigator.clipboard?.writeText(q('[data-code]').value).then(() => dit('Code copié.'), () => dit('Le code est sélectionné. Fais un clic droit dessus, puis Copier.')); };
    q('[data-charge]').onclick = () => { const n = depuisCode(q('[data-entre]').value); if (!n) return dit("Ce code n'est pas complet. Copie-le en entier."); S = n; garde(S); applique(); D.reglages(); q('[data-dit]').textContent = 'Partie chargée.'; };
    let sur = false; q('[data-zero]').onclick = e => { if (!sur) { sur = true; e.target.textContent = 'Sûr ? Clique encore'; return; } const g = S.reglages; S = vide(); S.reglages = g; S.vu.calme = true; garde(S); D.reglages(); q('[data-dit]').textContent = 'Nouvelle partie.'; };
  }
};

accueil();
if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js').catch(() => {});
