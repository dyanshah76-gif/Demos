// Une plongée. On avance de lanterne en lanterne : la bonne touche envoie le bras du bon doigt.
import { DOIGTS, doigtDe, direction, nomTouche, PAR_CAR } from './clavier.js';
import { trajet } from './parcours.js';
import { mediane } from './regles.js';
import { octet, bete, algue, repere, lanterne, relais, halo, TEINTES, C, alea } from './dessin.js';
import { son } from './sons.js';

const H = 540, SOL = 486, borne = (v, a, b) => Math.max(a, Math.min(b, v)), doux = u => 1 - (1 - u) ** 3;
const POUVOIR = { d: 'filet', k: 'filet', e: 'eclair', i: 'eclair', s: 'elan', l: 'elan', ' ': 'jet', q: 'bulle', m: 'bulle', g: 'sonar', h: 'sonar' };

export function plongee(hote, { permis, nouveaux, zone = 0, rythme = 0, defi = 1.25, plus = {}, calme = false, secousses = true, betes = [], n = 40, signal, demande = () => {} }) {
  hote.innerHTML = `<div class="plongee"><canvas></canvas><div class="hud"><span class="pas"><i></i></span><b data-perles>0 perle</b><b data-serie></b><button class="btn mini" data-pause>Pause</button></div>
    <p class="aide" role="status" hidden></p><div class="pausep" hidden><div class="carte"><h2>Pause</h2><p>Respire. Le Silence attend aussi.</p><div class="rang"><button class="btn" data-suite>Reprendre</button><button class="btn b2" data-stop>Quitter la plongée</button></div></div></div></div>`;
  const $ = s => hote.querySelector(s), cv = $('canvas'), x = cv.getContext('2d'), ombre = document.createElement('canvas'), o = ombre.getContext('2d');
  // --- le chemin
  const noeuds = trajet(permis, nouveaux, n), pts = []; let px = 420;
  for (const k of noeuds) {
    if (k.genre === 'carrefour') { const haut = alea(px) < 0.5; k.p = k.voies.map((v, i) => ({ x: px, y: i ? 352 : 158, car: v, prime: (i === 0) === haut ? 'perles' : 'lueur' })); px += 190; }
    else if (k.genre === 'mot') { k.p = [...k.voies[0]].map((c, i) => ({ x: px + i * 92, y: 262 + Math.sin(i * 1.1 + px) * 58, car: c })); px += k.p.length * 92 + 96; }
    else { px += 110; k.p = [{ x: px, y: 220, car: ' ' }]; px += 230; }
    pts.push(...k.p);
  }
  const fin = px + 140, touches = noeuds.reduce((a, k) => a + (k.genre === 'carrefour' ? 1 : k.p.length), 0);
  const pasPx = (fin - 420) / touches, cible = borne((rythme || 1700) * defi, 380, 3200), vitesse = pasPx / (cible / 1000);
  const presentes = Object.keys({ meduse: 1, raie: 1, nautile: 1, lune: 1, calmar: 1 }).slice(0, Math.min(5, 2 + zone));
  const cachees = Array.from({ length: 3 }, (_, i) => ({ nom: presentes[Math.floor(alea(zone * 7 + i + n + Math.floor(Math.random() * 50)) * presentes.length)], x: 900 + (fin - 1200) * (i + 0.6) / 3, y: 120 + alea(i + 3) * 130, vu: 0 }));
  // --- l'état
  let i = 0, j = 0, pos = { x: 250, y: 262 }, de = { ...pos }, vers = { ...pos }, u = 1, duree = 0.26, noir = -330 - (plus.palmes || 0) * 90, cam = 0, t = 0, avant = 0, raf = 0;
  let serie = 0, perles = 0, faux = 0, attente = 0, dernier = 0, actif = 0, tremble = 0, eclair = 0, bulle = false, choc = 0, arrivee = 0, pris = 0, pause = false, fini = false, W = 960, ech = 1;
  const actifs = {}, evts = [], grains = [], ecrits = [], trouvees = new Set(), faites = new Set();
  const courant = () => { const k = noeuds[i]; return !k ? [] : k.genre === 'carrefour' ? k.p : [k.p[j]]; };
  const pousse = (nb, X, Y, coul, f = 150) => { if (calme) nb = Math.ceil(nb / 4); for (let q = 0; q < nb; q++) { const a = Math.random() * 6.3, v = f * (0.3 + Math.random()); grains.push({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, v: 0.7 + Math.random() * 0.4, c: coul, r: 2 + Math.random() * 3 }); } };
  const dis = (txt, X, Y, coul = C.os) => ecrits.push({ txt, x: X, y: Y, v: 1.1, c: coul });
  const secoue = f => { if (secousses && !calme) tremble = Math.max(tremble, f); };
  const annonce = () => { for (const c of courant()) demande(c.car); };
  annonce();

  let resout; const promesse = new Promise(r => (resout = r)), ab = new AbortController(), ecoute = { signal: ab.signal };
  const termine = gagne => { if (fini) return; fini = true; ab.abort(); cancelAnimationFrame(raf); obs.disconnect(); resout({ gagne, evts, perles: Math.round(perles), trouvees: [...trouvees], ms: actif, rythme: mediane(evts.map(e => e.dt).filter(Boolean)) }); };
  signal?.addEventListener('abort', () => termine(null), ecoute);

  function frappe(e) {
    if (e.key === 'Escape') { e.preventDefault(); return reglePause(!pause); }
    if (pause || fini || arrivee || pris || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key.length !== 1) return;
    e.preventDefault(); if (e.repeat) return;
    const c = courant().find(q => e.key.toLowerCase() === q.car || e.code === PAR_CAR[q.car].code), now = performance.now();
    if (!c) {
      faux++; serie = 0; attente = 0; son('faute');
      if (bulle) { bulle = false; faux = Math.min(faux, 1); dis('La bulle te protège', pos.x, pos.y - 90, '#d8fbff'); pousse(16, pos.x, pos.y, '#d8fbff'); } else { noir += 16; secoue(4); }
      evts.enCours = false; if (faux >= 2) montreAide(); return;
    }
    const dt = dernier ? now - dernier : 0; if (dt && dt < 8000) actif += dt; dernier = now;
    evts.push({ car: c.car, bon: evts.enCours !== false, dt: evts.length ? dt : 0 }); evts.enCours = true;
    faux = 0; attente = 0; $('.aide').hidden = true; serie++; faites.add(c);
    const d = doigtDe(c.car); if (d !== 'PD') actifs[d] = { x: c.x, y: c.y, v: 0.34 }; else { actifs.IG = { x: c.x - 30, y: c.y, v: 0.4 }; actifs.ID = { x: c.x + 30, y: c.y, v: 0.4 }; }
    de = { ...pos }; vers = { x: c.x - 6, y: c.y + 64 }; u = 0; duree = c.car === ' ' ? 0.42 : borne((dt || 500) / 1000 * 0.6, 0.13, 0.32);
    son('grappin'); son('juste'); pousse(7, c.x, c.y, DOIGTS[d].coul, 110);
    const pv = POUVOIR[c.car], filet = 1 + (plus.filet || 0) * 0.34;
    let gain = 0; if (c.prime === 'perles') gain = 3; else if (c.prime === 'lueur') { noir -= 45; dis('Lueur', c.x, c.y - 48, C.lampe); }
    if (pv === 'filet') gain = gain ? gain * 2 : 1; if (pv === 'elan') noir -= 34; if (pv === 'jet') { noir -= 80; pousse(18, pos.x, pos.y + 40, '#d8fbff', 190); son('vague'); }
    if (pv === 'eclair') eclair = 1; if (pv === 'bulle' && serie % 4 === 0) bulle = true; if (pv === 'sonar' && Math.random() < 0.22) { gain += 5; dis('La roche répond !', c.x, c.y - 66, C.menthe); choc = 1; }
    if (gain) { perles += gain * filet; dis(`+${Math.round(gain * filet)}`, c.x, c.y - 44, C.os); }
    if (serie && serie % 10 === 0) { choc = 1; noir -= 110; secoue(8); son('impact'); pousse(30, c.x, c.y, C.lampe, 260); dis(`Série de ${serie} !`, c.x, c.y - 84, C.lampe); perles += 2; }
    const k = noeuds[i]; if (k.genre === 'mot' && j < k.p.length - 1) j++;
    else { if (k.genre === 'mot') { son('impact'); secoue(5); choc = Math.max(choc, 0.7); noir -= 50; perles += 2 * filet; dis(k.voies[0], c.x, c.y - 74, C.menthe); pousse(20, c.x, c.y, C.menthe, 200); } i++; j = 0; }
    if (i >= noeuds.length) { arrivee = 0.001; vers = { x: fin - 70, y: 300 }; duree = 0.9; } else annonce();
    maj();
  }
  function montreAide() { const c = courant()[0]; if (!c) return; const d = DOIGTS[doigtDe(c.car)], a = $('.aide'); a.hidden = false; a.textContent = `${nomTouche(c.car)} : ${d.signe} ${d.nom}, ${direction(c.car)}.`; }
  function maj() { $('.pas i').style.width = Math.min(100, evts.length / touches * 100) + '%'; const p = Math.round(perles); $('[data-perles]').textContent = `${p} perle${p > 1 ? 's' : ''}`; $('[data-serie]').textContent = serie > 2 ? `Série ${serie}` : ''; }
  function reglePause(p) { pause = p; $('.pausep').hidden = !p; if (!p) dernier = 0; }
  window.addEventListener('keydown', frappe, ecoute); window.addEventListener('blur', () => reglePause(true), ecoute);
  $('[data-pause]').addEventListener('click', e => { e.currentTarget.blur(); reglePause(true); }, ecoute);
  $('[data-suite]').addEventListener('click', e => { e.currentTarget.blur(); reglePause(false); }, ecoute); $('[data-stop]').addEventListener('click', () => termine(null), ecoute);
  const taille = () => { const w = hote.clientWidth, h = hote.clientHeight, d = Math.min(1.5, devicePixelRatio || 1); if (!w || !h) return; cv.width = w * d; cv.height = h * d; ech = cv.height / H; W = cv.width / ech; ombre.width = Math.ceil(W / 3); ombre.height = H / 3; };
  const obs = new ResizeObserver(taille); obs.observe(hote); taille();

  function pas(dt) {
    t += dt; if (u < 1) u = Math.min(1, u + dt / duree); const k = doux(u); pos.x = de.x + (vers.x - de.x) * k; pos.y = de.y + (vers.y - de.y) * k + Math.sin(k * Math.PI) * (duree > 0.4 && !arrivee ? -70 : 26);
    for (const d in actifs) if ((actifs[d].v -= dt) <= 0) delete actifs[d];
    cam += (pos.x - W * 0.36 - cam) * Math.min(1, dt * 5); tremble *= Math.exp(-dt * 7); eclair = Math.max(0, eclair - dt * 0.9); choc = Math.max(0, choc - dt * 1.6);
    if (evts.length && !arrivee && !pris) { attente += dt; if (attente > 3) montreAide(); noir += vitesse * dt * (faux >= 2 || attente > 3 ? 0.3 : 1); noir = Math.max(noir, pos.x - 640); }
    if (noir > pos.x - 34 && !arrivee && !pris) { pris = 0.001; son('vague'); $('.aide').hidden = true; }
    if (pris && (pris += dt) > 1.7) return termine(false);
    if (arrivee && (arrivee += dt) > 0.9) { if (!relaisOn) { relaisOn = 1; son('lampe'); son('impact'); secoue(9); choc = 1; pousse(46, fin, SOL - 205, C.lampe, 320); } if (arrivee > 3) return termine(true); }
    for (const b of cachees) { const pres = Math.abs(b.x - pos.x) < 300 + (plus.lanterne || 0) * 50; if (!b.vu && pres && (eclair > 0.5 || serie >= 8)) { b.vu = 0.01; if (!betes.includes(b.nom)) trouvees.add(b.nom); perles += 3; dis('Tu as vu quelqu\'un !', b.x, b.y - 54, C.menthe); son('bulle'); maj(); } if (b.vu) b.vu = Math.min(1, b.vu + dt * 1.5); }
    for (const l of [grains, ecrits]) for (let q = l.length; q--;) if ((l[q].v -= dt) <= 0) l.splice(q, 1);
    for (const g of grains) { g.x += g.vx * dt; g.y += g.vy * dt; g.vx *= 0.97; g.vy = g.vy * 0.97 + 8 * dt; } for (const e of ecrits) e.y -= 26 * dt;
  }
  let relaisOn = 0;
  function peins() {
    const [haut, bas] = TEINTES[zone], sx = tremble ? (Math.random() - 0.5) * tremble : 0, sy = tremble ? (Math.random() - 0.5) * tremble : 0;
    x.setTransform(ech, 0, 0, ech, 0, 0); const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, haut); g.addColorStop(1, bas); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (const [par, pasx, coul, s] of [[0.25, 340, bas + 'aa', 0], [0.5, 410, '#071c22cc', 60]]) for (let q = Math.floor((cam * par - 200) / pasx); q * pasx < cam * par + W + 200; q++) repere(x, zone, q * pasx - cam * par + alea(q + s) * 90, SOL + 10, q + s, coul);
    x.translate(sx - cam, sy);
    x.fillStyle = '#04100f'; x.fillRect(cam - 20, SOL, W + 40, H - SOL + 20);
    for (let q = Math.floor(cam / 130) - 1; q * 130 < cam + W + 130; q++) if (alea(q) > 0.35) algue(x, q * 130 + alea(q + 9) * 60, SOL + 4, 40 + alea(q + 4) * (zone === 1 ? 170 : 76), calme ? 0 : t, q % 2 ? '#1f6156' : '#27533f', q);
    const lie = (coul, a, b, w) => { x.strokeStyle = coul; x.lineWidth = w; x.beginPath(); for (let X = a; X <= b; X += 40) x.lineTo(X, SOL - 10 + Math.sin(X / 90) * 5); x.stroke(); };
    lie('#0c2126', cam - 40, cam + W + 40, 15); lie('#3b6670', cam - 40, cam + W + 40, 7); if (pos.x > cam) lie(C.lampe, cam - 40, pos.x, 4);
    for (const b of cachees) if (b.vu) { x.globalAlpha = b.vu; halo(x, b.x, b.y, 90, '#9cf0d066'); bete(x, b.nom, b.x + Math.sin(t + b.x) * 14, b.y, 1.15, t); x.globalAlpha = 1; } else if (Math.abs(b.x - pos.x) < 520) { x.fillStyle = C.menthe; x.globalAlpha = 0.35 + 0.3 * Math.sin(t * 3 + b.x); x.beginPath(); x.arc(b.x - 6, b.y, 2.6, 0, 7); x.arc(b.x + 7, b.y, 2.6, 0, 7); x.fill(); x.globalAlpha = 1; }
    relais(x, fin, SOL, t, relaisOn && Math.min(1, (arrivee - 0.9) * 2));
    const cour = courant(); let prec = null;
    noeuds.forEach((k, a) => { if (k.genre === 'mot') { x.strokeStyle = '#fff6dc44'; x.lineWidth = 3; x.beginPath(); k.p.forEach(p => x.lineTo(p.x, p.y)); x.stroke(); } });
    for (const p of pts) { if (p.x < cam - 80 || p.x > cam + W + 80) continue; const d = DOIGTS[doigtDe(p.car)], suiv = cour.includes(p);
      lanterne(x, p.x, p.y, p.car === ' ' ? 36 : 27, p.car === ' ' ? 'ESPACE' : p.car.toUpperCase(), d.coul, { faite: faites.has(p), suivante: suiv, signe: suiv ? d.signe : '', t });
      if (p.prime && !faites.has(p)) { x.font = '700 14px "Atkinson Hyperlegible Next",sans-serif'; x.textAlign = 'center'; x.fillStyle = p.prime === 'perles' ? C.os : C.lampe; x.fillText(p.prime === 'perles' ? '●●● perles' : '✦ lueur', p.x, p.y - 42); } }
    octet(x, pos.x, pos.y, 0.86, calme ? 0 : t, { actifs, regard: 1, content: serie > 4 || arrivee > 0, bulle });
    for (const q of grains) { x.globalAlpha = Math.min(1, q.v * 1.6); x.fillStyle = q.c; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 7); x.fill(); } x.globalAlpha = 1;
    // l'obscurité : un voile percé par les lumières
    const e3 = 1 / 3; o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, ombre.width, ombre.height); o.fillStyle = `rgba(3,11,14,${0.8 - eclair * 0.5})`; o.fillRect(0, 0, ombre.width, ombre.height); o.globalCompositeOperation = 'destination-out';
    const perce = (X, Y, r, f) => { const q = o.createRadialGradient((X - cam) * e3, Y * e3, 0, (X - cam) * e3, Y * e3, r * e3); q.addColorStop(0, `rgba(0,0,0,${f})`); q.addColorStop(0.55, `rgba(0,0,0,${f * 0.75})`); q.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = q; o.fillRect(0, 0, ombre.width, ombre.height); };
    perce(pos.x, pos.y, 330 + (plus.lanterne || 0) * 70 + Math.min(serie, 20) * 7 + choc * 160, 1); for (const p of cour) perce(p.x, p.y, 130, 0.95); if (relaisOn) perce(fin, SOL - 205, 560, 1); else perce(fin, SOL - 205, 90, 0.5); if (eclair) for (const b of cachees) if (b.vu) perce(b.x, b.y, 150, 0.8);
    x.drawImage(ombre, cam - sx, 0, W, H);
    // le Silence : un bord noir et rongé
    if (noir > cam - 60) { x.fillStyle = '#010405'; x.beginPath(); x.moveTo(cam - 60, -20); for (let Y = -20; Y <= H + 20; Y += 18) x.lineTo(noir + Math.sin(Y / 31 + t * 2.4) * 13 + Math.sin(Y / 11 - t * 3.7) * 7, Y); x.lineTo(cam - 60, H + 20); x.fill(); x.fillStyle = '#7c959955'; for (let q = 0; q < 12; q++) x.fillRect(noir - 12 - alea(q + Math.floor(t * 6)) * 70, alea(q * 3 + Math.floor(t * 6)) * H, 10 + alea(q) * 22, 2); }
    if (choc && !calme) { x.strokeStyle = C.lampe; x.globalAlpha = choc * 0.7; x.lineWidth = 5; x.beginPath(); x.arc(pos.x, pos.y, (1 - choc) * 420, 0, 7); x.stroke(); x.globalAlpha = 1; }
    x.textAlign = 'center'; for (const e of ecrits) { x.globalAlpha = Math.min(1, e.v * 2); x.font = '700 22px "Atkinson Hyperlegible Next",sans-serif'; x.lineWidth = 5; x.strokeStyle = '#06151acc'; x.strokeText(e.txt, e.x, e.y); x.fillStyle = e.c; x.fillText(e.txt, e.x, e.y); } x.globalAlpha = 1;
    if (pris) { x.setTransform(ech, 0, 0, ech, 0, 0); x.fillStyle = `rgba(1,4,5,${Math.min(0.95, pris * 1.3)})`; x.fillRect(0, 0, W, H); }
  }
  const tic = a => { if (fini) return; raf = requestAnimationFrame(tic); const dt = Math.min(0.05, (a - avant) / 1000 || 0.016); avant = a; if (!pause) pas(dt); if (!fini) peins(); };
  raf = requestAnimationFrame(tic); maj();
  return promesse;
}
