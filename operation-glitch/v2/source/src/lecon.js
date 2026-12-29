// L'écran de leçon : il suit la liste d'étapes de parcours.js, sans jamais demander autre chose.
import { DOIGTS, PAR_CAR, PAR_CODE, TEMPS, doigtDe, direction, estMaison, MAISON, nomTouche } from './clavier.js';
import { LECONS, etapes, renfort, rappel, revision, placement, acquisAvant, hasard } from './parcours.js';
import { ajoute, bilan, motsJustes, mediane, nouveauDefi, SEUIL } from './regles.js';
import { acquis, garde, ouverte, prochaine } from './sauvegarde.js';
import { nouvelleCarte, revoit } from './memoire.js';
import { creerMains2D } from './mains2d.js';
import { plongee } from './manche.js';
import { algue, alea, bete, halo, octet, relais, repere, TEINTES } from './dessin.js';
import { LIEUX, PAUSES, USAGE, message } from './recit.js';
import { son } from './sons.js';

export class Quitte extends Error {}
const allure = () => window.__allure || 1; // les tests accélèrent les pauses, jamais les règles
const ETAPES = ['Rencontre', 'Regarde', 'Place', 'Imagine', 'Fais', 'Reviens', 'Yeux levés', 'Mélange', 'Utilise', 'Joue'];
const majus = s => s[0].toUpperCase() + s.slice(1);
const doigtHtml = c => { const d = DOIGTS[doigtDe(c)]; return `<b class="doigt" style="--c:${d.coul}">${d.signe} ${d.nom}</b>`; };
export const kbd = c => `<kbd>${nomTouche(c)}</kbd>`;

export function creerEcran(hote, S, { titre, quitter, zone = 0 }) {
  const ab = new AbortController(), sig = ab.signal, appris = new Set(acquis(S)), gestes = new Set(S.posture ? ['cliquer', 'placer'] : []);
  hote.innerHTML = `<div class="lecon"><header><button class="btn mini b2" data-quitte>Carte</button><h1>${titre}</h1><ol class="etapes" aria-label="Étapes de la leçon"></ol></header>
    <p class="alerte">Windows est réglé sur un autre clavier que le français. Tu peux continuer : le jeu regarde la place de la touche.</p>
    <main><section class="consigne"><canvas class="guide" width="180" height="190" aria-hidden="true"></canvas><div class="texte" aria-live="polite"></div></section><canvas class="hublot" aria-hidden="true"></canvas><section class="scene"></section></main></div>`;
  const $ = s => hote.querySelector(s), texte = $('.texte'), scene = $('.scene');
  let mains = null, vue = 'joueur', humeur = false, raf;
  const g = $('.guide').getContext('2d');
  const anime = t => { raf = requestAnimationFrame(anime); if (S.reglages.calme && t % 600 > 20) return; g.clearRect(0, 0, 180, 190); octet(g, 90, 96, 1.12, S.reglages.calme ? 0 : t / 1000, { content: humeur }); };
  raf = requestAnimationFrame(anime);
  const hublot = creeHublot($('.hublot'), S, zone);

  const stop = () => { ab.abort(); cancelAnimationFrame(raf); hublot(); mains?.detruit(); mains = null; };
  $('[data-quitte]').onclick = () => { stop(); quitter(); };
  const vit = p => new Promise((ok, non) => { if (sig.aborted) return non(new Quitte()); const f = () => non(new Quitte()); sig.addEventListener('abort', f, { once: true }); p.then(v => { sig.removeEventListener('abort', f); ok(v); }, non); });
  const attends = ms => vit(new Promise(r => setTimeout(r, ms / allure())));
  const dis = (h, extra = '') => { texte.innerHTML = h + extra; };
  const clic = sel => vit(new Promise(ok => hote.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => { son('clic'); b.blur(); ok(b); }, { signal: sig }))));
  const choix = async (html, boutons) => { dis(html, `<div class="rang">${boutons.map((b, i) => `<button class="btn${i ? ' b2' : ''}" data-choix="${b[0]}">${b[1]}</button>`).join('')}</div>`); return (await clic('[data-choix]')).dataset.choix; };
  const suivant = n => { $('.etapes').innerHTML = ETAPES.map((e, i) => `<li class="${i + 1 < n ? 'fait' : i + 1 === n ? 'ici' : ''}"${i + 1 === n ? ' aria-current="step"' : ''}><span>${i + 1 < n ? '✓' : i + 1}</span>${i + 1 === n ? e : ''}</li>`).join(''); };

  // Le garde-fou : une demande non apprise est refusée et notée. Les tests exigent zéro refus.
  const journal = (window.__og ??= { demandes: [], refus: [] });
  const permis = (c, quoi = 'touche') => { const ok = quoi === 'geste' ? gestes.has(c) : appris.has(c); if (journal.demandes.length < 5000) journal.demandes.push(c); if (!ok) { journal.refus.push(c); console.error('Demande non apprise :', quoi, JSON.stringify(c)); } return ok; };

  async function poseMains() {
    if (mains) return mains;
    scene.innerHTML = '<div class="vitre"></div><div class="vues" hidden></div>'; const v = $('.vitre');
    if (S.reglages.mains === '3d') {
      dis('<p>Octet prépare les mains…</p>');
      try {
        mains = await vit(import('./mains3d.js').then(async k => { await document.fonts.load('700 40px "Atkinson Hyperlegible Next"').catch(() => {}); return k.creerMains3D(v, { reduit: S.reglages.calme }); }));
      } catch (e) { if (e instanceof Quitte) throw e; console.warn('3D indisponible, version simple :', e.message); v.innerHTML = ''; }
    }
    mains ??= creerMains2D(v); mains.connues([...appris]);
    if (mains.mode === '3d') {
      const b = $('.vues'); b.hidden = false; mains.vue(vue);
      b.innerHTML = [['joueur', 'Ma vue'], ['dessus', 'Du dessus'], ['cote', 'De côté']].map(([k, n]) => `<button data-vue="${k}" aria-pressed="${k === vue}">${n}</button>`).join('');
      b.onclick = e => { const k = e.target.dataset.vue; if (!k) return; e.target.blur(); vue = k; mains?.vue(k); b.querySelectorAll('button').forEach(q => q.setAttribute('aria-pressed', q.dataset.vue === k)); };
    }
    return mains;
  }
  const voile = v => scene.classList.toggle('cache', v);

  // --- la frappe : une touche demandée après l'autre
  function frappe({ demandes, textes = null, fondu = false, guide = false, consigne = '' }) {
    demandes = demandes.filter(c => permis(c));
    let i = 0, fautes = 0, dernier = 0, aide = 0, libre = true; const evts = [];
    const bornes = textes && textes.reduce((a, t) => { a.push((a.at(-1) || 0) + t.length); return a; }, []);
    dis(`${consigne}<div class="cible"></div><p class="retourne" role="status"></p><div class="fil"><i></i></div>`);
    const cible = $('.cible'), ret = $('.retourne'), fil = $('.fil i');
    const montreAide = () => { voile(false); mains.montre(demandes[i], { chemin: true }); };
    const affiche = () => {
      const c = demandes[i]; fil.style.width = i / demandes.length * 100 + '%';
      if (textes) { const m = bornes.findIndex(b => b > i), deb = m ? bornes[m - 1] : 0, t = textes[m]; cible.className = 'cible mot'; cible.innerHTML = [...t].map((l, k) => `<span class="${k < i - deb ? 'ok' : k === i - deb ? 'ici' : ''}">${l === ' ' ? '␣' : l}</span>`).join(''); }
      else { cible.className = 'cible' + (c === ' ' ? ' large' : ''); cible.innerHTML = `<span class="ici">${nomTouche(c)}</span>`; }
      clearTimeout(aide);
      if (fondu) { voile(true); mains.montre(null); aide = setTimeout(() => { montreAide(); ret.innerHTML = `Pas de souci. ${majus(DOIGTS[doigtDe(c)].le)} : ${direction(c)}.`; }, 3000); }
      else { voile(false); mains.montre(c, { chemin: true }); if (guide) mains.joue(c, { vitesse: 0.7 }); }
    };
    return vit(new Promise(ok => {
      const k = new AbortController(), fini = () => { clearTimeout(aide); k.abort(); fil.style.width = '100%'; ok(evts); };
      sig.addEventListener('abort', () => { clearTimeout(aide); k.abort(); }, { once: true });
      if (!demandes.length) return fini();
      affiche();
      window.addEventListener('keydown', e => {
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        if (e.key === 'CapsLock') { ret.textContent = 'Verr. Maj : pas de problème, continue.'; return; }
        if (e.key.length !== 1 && !['Backspace', 'Enter', 'Tab'].includes(e.key)) return;
        e.preventDefault(); if (e.repeat || !libre) return;
        const c = demandes[i], place = e.code === PAR_CAR[c].code, lettre = e.key.toLowerCase() === c, now = performance.now();
        if (place || lettre) {
          if (place && !lettre && /^[a-z]$/i.test(e.key)) $('.lecon').classList.add('disposition');
          son('touche'); son('juste'); humeur = true; evts.push({ car: c, bon: fautes === 0, dt: evts.length ? now - dernier : 0 }); dernier = now; fautes = 0; ret.textContent = '';
          clearTimeout(aide);
          const geste = mains.joue(c, { vitesse: 1.5, depuis: TEMPS[1] - 3 });
          if (++i >= demandes.length) { libre = false; geste.then(fini); return; }
          if (guide) { libre = false; geste.then(() => { if (sig.aborted) return; libre = true; affiche(); }); } else affiche();
        } else {
          son('faute'); humeur = false; fautes++; clearTimeout(aide);
          const t = PAR_CODE[e.code], d = DOIGTS[doigtDe(c)];
          ret.innerHTML = `Tu as appuyé sur ${t ? `<kbd>${t.nom.replace('<', '&lt;')}</kbd>` : 'une autre touche'}. Ici, c'est ${kbd(c)} : ${d.le} ${direction(c)}.`;
          if (!fondu || fautes >= 2) { montreAide(); mains.faute(e.code); mains.joue(c, { vitesse: 0.55 }); } else aide = setTimeout(montreAide, 3000);
        }
      }, { signal: k.signal });
    }));
  }

  async function souffle(ligne = hasard(PAUSES)) {
    voile(true); mains?.montre(null);
    dis(`<h2>Petite pause</h2><p class="ligne">${ligne}</p><div class="souffle" aria-hidden="true"><i></i></div><div class="rang"><button class="btn b2" data-ok hidden>Continuer</button></div>`);
    const b = $('[data-ok]'), fin = clic('[data-ok]'); setTimeout(() => (b.hidden = false), 4000 / allure());
    fin.catch(() => {}); await Promise.race([fin, attends(10000)]);
  }

  // --- les étapes
  async function place() {
    if (!permis('placer', 'geste')) return;
    const m = await poseMains(); voile(false); m.montre(null);
    dis(`<h2>Place tes mains</h2><p>Index sur ${kbd('f')} et ${kbd('j')}. Sens les petites bosses.</p><p>Garde les deux touches appuyées.</p><div class="anneau"><i></i></div><div class="rang"><button class="btn b2" data-saute hidden>Mes doigts sont posés</button></div>`);
    const anneau = $('.anneau'), bas = new Set();
    await vit(new Promise(ok => {
      const k = new AbortController(), o = { signal: k.signal }; let t = 0;
      const propre = () => { clearTimeout(t); clearTimeout(sec); k.abort(); }, fin = () => { propre(); ok(); };
      const sec = setTimeout(() => { const b = $('[data-saute]'); if (b) { b.hidden = false; b.onclick = fin; } }, 12000 / allure()); // au cas où le clavier lit mal deux touches
      sig.addEventListener('abort', propre, { once: true });
      const maj = () => { const n = bas.has('KeyF') + bas.has('KeyJ'); anneau.className = `anneau n${n}`; clearTimeout(t); if (n === 2) t = setTimeout(() => { son('lampe'); fin(); }, 900 / allure()); };
      window.addEventListener('keydown', e => { if (e.code === 'KeyF' || e.code === 'KeyJ') { e.preventDefault(); if (!e.repeat) { bas.add(e.code); maj(); } } }, o);
      window.addEventListener('keyup', e => { if (bas.delete(e.code)) maj(); }, o); window.addEventListener('blur', () => { bas.clear(); maj(); }, o);
    }));
  }
  const bloc = (h, p) => async e => { await poseMains(); const r = await frappe({ ...e, fondu: true, consigne: `<h2>${h}</h2><p>${p}</p>` }); await souffle(); return r; };
  const ACT = {
    async rencontre({ car }) {
      const m = await poseMains(); voile(false); m.montre(car);
      await choix(`<p class="sur">Nouvelle touche</p><h2 class="grand">Voici ${kbd(car)}</h2><p>${USAGE[car]}</p>`, [['ok', 'Regarder le geste']]);
    },
    async regarde({ car }) {
      const m = await poseMains(); voile(false); m.montre(car, { chemin: true });
      let v = 0.42, nb = 0; const chemin = car === ' ' ? 'Puis il remonte.' : estMaison(car) ? 'Puis il se repose.' : `Il part de ${kbd(MAISON[doigtDe(car)])}, il tape, puis il rentre.`;
      dis(`<h2>Regarde</h2><p>${doigtHtml(car)}</p><p>${majus(direction(car))}. ${chemin}</p><p>Les autres doigts ne bougent pas.</p><div class="rang"><button class="btn" data-ok hidden>J'ai vu</button><button class="btn b2" data-revoir>Revoir</button><button class="btn b2" data-lent>Plus lentement</button></div>`);
      const joue = async () => { const fini = await m.joue(car, { vitesse: v * allure() }); if (fini && ++nb >= 1) { const b = $('[data-ok]'); if (b) b.hidden = false; } return fini; };
      const vu = clic('[data-ok]'); $('[data-revoir]').onclick = e => { e.target.blur(); joue(); }; $('[data-lent]').onclick = e => { e.target.blur(); v = Math.max(0.12, v * 0.6); joue(); };
      attends(500).then(joue).then(f => f && attends(600).then(joue)).catch(() => {});
      await vu; appris.add(car); m.connues([...appris]);
    },
    place,
    async imagine({ car }) {
      const m = await poseMains(); m.montre(car, { chemin: true });
      dis(`<h2>Imagine</h2><p>Sans appuyer. Sens ${DOIGTS[doigtDe(car)].le} faire le geste vers ${kbd(car)}.</p><div class="compte" style="--d:${3 / allure()}s"><i></i></div>`); await attends(3000);
    },
    async fais({ car, demandes }) { await poseMains(); await frappe({ demandes, guide: true, consigne: `<h2>À toi, doucement</h2><p>5 fois ${kbd(car)}. Rien ne presse.</p>` }); await souffle(); },
    async retour({ car, demandes }) { await poseMains(); await frappe({ demandes, consigne: `<h2>Le chemin du retour</h2><p>${kbd(demandes[0])} ${kbd(car)} ${kbd(demandes[2])}, cinq fois. Le doigt rentre toujours à la maison.</p>` }); await souffle(); },
    yeux: bloc('Lève les yeux', "Le dessin s'efface. Il revient si tu en as besoin."),
    melange: bloc('On mélange', "L'ordre change. C'est plus dur, et tu retiens mieux."),
    renfort: bloc('Encore un petit tour', 'Va lentement. Garde le même rythme.'),
    utilise: bloc('De vrais mots', 'Lettre après lettre, sans courir.'),
    codes: bloc('Les codes du port', 'Pas encore de mots : il faut des voyelles. Voici des codes de trois lettres.')
  };

  // --- la plongée, dans tout l'écran
  async function joue({ permis: sus, nouveaux }, id) {
    const L = LIEUX[id], zone = LECONS.findIndex(l => l.id === id); mains?.detruit(); mains = null; scene.innerHTML = ''; voile(false);
    await choix(`<p class="sur">${L.lieu}</p><h2>Ton pouvoir : ${L.pouvoir}</h2><p>${L.effet}</p><p>Au carrefour, choisis : des <b>perles</b>, ou une <b>lueur</b> qui repousse le Silence.</p><p>Une erreur ? Rien de grave, essaie encore.</p>`, [['ok', 'Plonger']]);
    const plein = document.createElement('div'); plein.className = 'plein'; hote.append(plein);
    const r = await vit(plongee(plein, { permis: sus.filter(c => permis(c)), nouveaux, zone, rythme: S.rythme, defi: S.defi, plus: S.plus, calme: S.reglages.calme, secousses: S.reglages.secousses, betes: S.betes, signal: sig, demande: c => permis(c) })).finally(() => plein.remove());
    if (r.gagne === null) { stop(); quitter(); throw new Quitte(); }
    S.perles += r.perles; S.betes = [...new Set([...S.betes, ...r.trouvees])]; S.defi = nouveauDefi(S.defi, r.gagne); if (r.rythme) S.rythme = Math.round(S.rythme ? S.rythme * 0.6 + r.rythme * 0.4 : r.rythme);
    const justes = r.evts.filter(e => e.bon).length, p = r.evts.length ? justes / r.evts.length : 0, mj = motsJustes(justes, r.ms);
    if (r.evts.length > 9) S.scores.push({ le: Date.now(), mj, p }); garde(S);
    return { ...r, resume: `<p class="score"><b>${mj}</b> mots justes par minute <span>·</span> <b>${Math.round(p * 100)} %</b> du premier coup</p><p>+${r.perles} perle${r.perles > 1 ? 's' : ''}${r.trouvees.length ? ' · une créature de plus dans ton carnet' : ''}</p>` };
  }

  async function lecon(id) {
    if (!ouverte(S, id)) return quitter();
    const L = LECONS.find(l => l.id === id), P = (S.lecons[id] ??= { fait: false, le: 0, etape: 0, fen: [] });
    for (const c of acquisAvant(id)) appris.add(c);
    const liste = etapes(id), note = evts => { for (const e of evts || []) if (L.touches.includes(e.car)) ajoute(P.fen, e.bon, e.dt); garde(S); };
    if (P.fait) P.etape = 0;
    const debut = Math.min(P.etape, liste.length - 1); for (const e of liste.slice(0, debut)) if (e.type === 'regarde') appris.add(e.car);
    if (!debut) { suivant(1); await choix(`<p class="sur">${LIEUX[id].lieu}</p><h2>${L.touches.map(kbd).join(' et ')}</h2><p>${LIEUX[id].avant}</p>`, [['ok', 'Commencer']]); }
    else if (liste[debut].type !== 'joue') { suivant(3); await place(); }
    let fin = null;
    for (let k = debut; k < liste.length; k++) {
      const e = liste[k]; P.etape = k; garde(S); suivant(e.n);
      if (e.type === 'joue') { fin = await joue(e, id); note(fin.evts); } else { const r = await ACT[e.type](e); if (e.compte) note(r); }
    }
    // la porte : 95 % au premier essai, rythme régulier
    for (;;) {
      const b = bilan(P.fen); if (P.fait || b.ouvre) break;
      humeur = false;
      const pourquoi = !b.plein ? `Il manque ${40 - b.n} frappes pour être sûr.` : !b.precis ? `Tu as ${Math.floor(b.precision * 100)} % du premier coup. Il faut ${SEUIL * 100} %. Ralentis, tu y es presque.` : "Tu sais où sont les touches. Il manque un rythme régulier : comme des pas, ni courir ni t'arrêter.";
      const q = await choix(`${fin.gagne ? '<h2>Relais atteint</h2>' : "<h2>Le Silence t'a rattrapé</h2><p>Pas grave. Il ira moins vite.</p>"}${fin.resume}<p><b>La porte est encore fermée.</b> ${pourquoi}</p>`, [['calme', "M'entraîner au calme"], ['joue', 'Replonger'], ['stop', "Arrêter pour aujourd'hui"]]);
      if (q === 'stop') { stop(); quitter(); throw new Quitte(); }
      if (q === 'calme') { suivant(8); for (let k = 0; k < 2; k++) note(await ACT.renfort(renfort(id))); fin = { gagne: true, resume: '' }; }
      else { suivant(10); fin = await joue(liste.at(-1), id); note(fin.evts); }
    }
    const neuf = !P.fait; P.fait = true; P.le = Date.now(); P.etape = 0;
    if (neuf) for (const c of L.touches) S.cartes[c] = await nouvelleCarte();
    garde(S); humeur = true; son('lampe'); suivant(11);
    const nx = prochaine(S);
    const q = await choix(`<p class="sur">${LIEUX[id].lieu}</p><h2>Le relais est allumé</h2>${fin.resume}<p>${LIEUX[id].apres}</p><p class="cable" aria-label="Message du câble">${message(acquis(S))}</p><p>Demain, on vérifiera ${L.touches.map(kbd).join(' et ')} en une minute. Une pause maintenant aide ta mémoire.</p>`, [['carte', 'Voir la mer'], ...(nx ? [['suite', `Continuer : ${nx.touches.map(nomTouche).join(' et ')}`]] : [])]);
    stop(); quitter(q === 'suite' ? nx.id : null);
  }

  async function faisRappel(cars) {
    await choix(`<p class="sur">Rappel</p><h2>On vérifie ${cars.map(kbd).join(' ')}</h2><p>Une petite minute. Si une touche s'est échappée, on la rattrape ensemble.</p>`, [['ok', 'Vérifier']]);
    suivant(3); await place(); suivant(8); const r = await ACT.melange({ demandes: rappel(cars, acquis(S)) }), perdues = [];
    for (const c of cars) { const l = r.filter(e => e.car === c), su = l.filter(e => e.bon).length / l.length >= 0.85; S.cartes[c] = await revoit(S.cartes[c], su); if (!su) perdues.push(c); }
    garde(S);
    for (const c of perdues) { await choix(`<h2>${kbd(c)} s'est un peu échappée</h2><p>C'est normal : oublier un peu, puis retrouver, ça rend solide.</p>`, [['ok', 'La retrouver']]); for (const e of revision(c, acquis(S))) { suivant(e.n); await ACT[e.type](e); } }
    humeur = true; S.perles += 10; garde(S); await choix(`<h2>${perdues.length ? 'Retrouvée' : 'Tout est là'}</h2><p>${perdues.length ? 'On la reverra demain.' : 'Tes doigts se souviennent. Ces touches reviendront plus tard.'}</p><p>+10 perles</p>`, [['ok', 'Voir la mer']]);
    stop(); quitter();
  }

  // Test de niveau : volontaire, une leçon à la fois. Même règle que pour ouvrir une leçon.
  async function niveau() {
    for (let L; (L = prochaine(S)); ) {
      const q = await choix(`<p class="sur">Test de niveau</p><h2>Tu connais déjà ${L.touches.map(kbd).join(' et ')} ?</h2><p>Tape sans regarder tes mains, avec le bon doigt : ${L.touches.map(doigtHtml).join(' ')}</p><p>On passe la leçon à 95 % du premier coup.</p>`, [['oui', 'Oui, teste-moi'], ['non', "Non, je veux l'apprendre"]]);
      if (q === 'non') break;
      for (const c of L.touches) appris.add(c); // il vient de dire qu'il les connaît
      suivant(8); const fen = [], r = await ACT.yeux({ demandes: placement(L.id) }); for (const e of r) if (L.touches.includes(e.car)) ajoute(fen, e.bon, e.dt);
      const b = bilan(fen);
      if (!b.ouvre) { for (const c of L.touches) appris.delete(c); await choix(`<h2>On va l'apprendre ensemble</h2><p>${Math.floor(b.precision * 100)} % du premier coup${b.precis ? ', mais le rythme hésite encore' : ''}. C'est ici que ta descente commence.</p>`, [['ok', "D'accord"]]); break; }
      S.lecons[L.id] = { fait: true, le: Date.now(), etape: 0, fen }; for (const c of L.touches) S.cartes[c] = await nouvelleCarte();
      if (!S.rythme) S.rythme = Math.round(mediane(fen.map(f => f[1]).filter(Boolean))); garde(S); son('lampe');
    }
    stop(); quitter();
  }
  async function libre() {
    const id = LECONS.filter(l => S.lecons[l.id]?.fait).at(-1).id, tout = acquis(S);
    for (;;) { suivant(10); const f = await joue({ permis: tout, nouveaux: tout }, id); const q = await choix(`<h2>${f.gagne ? 'Relais atteint' : "Le Silence t'a rattrapé"}</h2>${f.resume}`, [['carte', 'Voir la mer'], ['encore', 'Replonger']]); if (q === 'carte') break; }
    stop(); quitter();
  }

  // --- posture : le clic, l'assise, puis F et J. Aucune frappe avant.
  async function posture() {
    dis("<h2>D'abord, le clic</h2><p>Glisse un doigt sur le pavé tactile : la flèche bouge.</p><p>Mets-la sur la bulle, puis appuie une fois en bas à gauche du pavé. Avec une souris : bouton gauche.</p><p class=\"retourne\">Il reste 3 bulles.</p>");
    scene.innerHTML = '<div class="bulles"></div>'; const z = $('.bulles');
    for (const [k, [l, t]] of [[50, 45], [22, 28], [76, 64]].entries()) { z.innerHTML = `<button class="bulle" style="left:${l}%;top:${t}%">Ici</button>`; await clic('.bulle'); son('bulle'); $('.retourne').textContent = k < 2 ? `Encore ${2 - k}.` : 'Parfait.'; }
    gestes.add('cliquer');
    const F = [['Assieds-toi bien', 'Le dos contre la chaise. Les deux pieds au sol. Le PC en face de toi.', 'dos'], ['Relâche les épaules', 'Laisse-les tomber. Tes coudes restent près du corps, pliés comme un angle droit.', 'epaules'], ['Poignets droits', "Ta main continue ton bras, tout droit. Elle flotte : le poignet ne s'appuie pas quand tu tapes.", 'poignet']];
    for (const [h, p, i] of F) { scene.innerHTML = `<div class="posture">${POSTURE[i]}</div>`; await choix(`<h2>${h}</h2><p>${p}</p>`, [['ok', "C'est fait"]]); }
    const m = await poseMains(); m.montre(null); m.connues(['f', 'j']);
    await choix(`<h2>Trouve les deux bosses</h2><p>Passe tes index sur le clavier. Deux touches ont une petite bosse : ${kbd('f')} et ${kbd('j')}.</p><p>Index gauche sur ${kbd('f')}. Index droit sur ${kbd('j')}. Les autres doigts se posent à côté. Les pouces attendent sur la grande touche.</p>`, [['ok', 'Je les sens']]);
    gestes.add('placer'); await place();
    S.posture = true; garde(S); humeur = true;
    await choix("<h2>Tes mains sont à la maison</h2><p>À chaque leçon, tu repartiras d'ici. Quand tu es perdu, cherche les bosses.</p>", [['ok', 'Voir la mer']]);
    stop(); quitter();
  }
  const lance = f => (...a) => f(...a).catch(e => { if (!(e instanceof Quitte)) throw e; });
  return { lecon: lance(lecon), rappel: lance(faisRappel), niveau: lance(niveau), libre: lance(libre), posture: lance(posture), stop };
}

// Le hublot : on voit la mer pendant les pauses et quand le clavier s'efface. Il ne dessine que s'il est visible.
function creeHublot(cv, S, zone) {
  const x = cv.getContext('2d'), scene = cv.nextElementSibling; let raf, der = -1;
  const tic = a => {
    raf = requestAnimationFrame(tic); if (scene.firstChild && !scene.classList.contains('cache')) return; if (S.reglages.calme && der > 0 && a - der < 900) return; der = a;
    const d = Math.min(1.5, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight, t = S.reglages.calme ? 2 : a / 1000; if (!W || !H) return;
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const r = Math.min(W * 0.42, H * 0.43), cx = W / 2, cy = H / 2, sol = cy + r * 0.62, e = r / 270;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip(); const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, TEINTES[zone][0]); g.addColorStop(1, TEINTES[zone][1]); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    x.translate(cx, sol); x.scale(e, e); repere(x, zone, -150, 20, 3, TEINTES[zone][1]); repere(x, zone, 190, 20, 8, '#071c22'); x.fillStyle = '#04100f'; x.fillRect(-300, 0, 600, 200);
    for (let i = 0; i < 6; i++) algue(x, -240 + i * 92 + alea(i) * 30, 6, 46 + alea(i + 3) * 70, t, i % 2 ? '#2b7a66' : '#3a6b4c', i);
    relais(x, 60, 4, t, Object.values(S.lecons).some(l => l.fait) ? 0.9 : 0);
    S.betes.slice(0, 3).forEach((b, i) => { const bx = Math.sin(t * 0.25 + i * 2) * 190, by = -260 - i * 60 + Math.sin(t + i) * 14; halo(x, bx, by, 80, '#9cf0d055'); bete(x, b, bx, by, 1, t, Math.cos(t * 0.25 + i * 2) > 0 ? 1 : -1); });
    x.fillStyle = '#d8fbff'; x.globalAlpha = 0.5; for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(-220 + alea(i) * 440 + Math.sin(t + i) * 8, -((t * (18 + alea(i) * 26) + i * 60) % 470), 2 + alea(i + 5) * 4, 0, 7); x.fill(); }
    x.restore(); x.globalAlpha = 1; x.strokeStyle = '#2b5a64'; x.lineWidth = 16; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.fillStyle = '#5d8a90'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(cx + Math.cos(i * 0.5236) * r, cy + Math.sin(i * 0.5236) * r, 4, 0, 7); x.fill(); }
  };
  raf = requestAnimationFrame(tic); return () => cancelAnimationFrame(raf);
}

const corps = '#ff7a59', trait = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
const POSTURE = {
  dos: `<svg viewBox="0 0 420 300" role="img" aria-label="Une personne assise, dos droit, pieds au sol"><path d="M20 284H400" stroke="#2f5b64" stroke-width="6"/><path d="M96 92V200H176M112 200V282M170 200V282" stroke="#5d8a90" stroke-width="12" ${trait}/><path d="M250 170H392M372 170V282" stroke="#5d8a90" stroke-width="10" ${trait}/><path d="M290 164H346L366 106" stroke="#fff6dc" stroke-width="7" ${trait}/><circle cx="146" cy="58" r="26" fill="${corps}"/><path d="M140 96V186H222V276H246" stroke="${corps}" stroke-width="25" ${trait}/><path d="M144 112L170 160L288 158" stroke="#ffb08f" stroke-width="15" ${trait}/><path d="M118 88V190" stroke="#9cf0d0" stroke-width="4" stroke-dasharray="2 11" ${trait}/></svg>`,
  epaules: `<svg viewBox="0 0 420 300" role="img" aria-label="Épaules basses, coudes près du corps"><circle cx="210" cy="72" r="36" fill="${corps}"/><path d="M148 146Q210 116 272 146L264 262H156Z" fill="${corps}"/><path d="M148 152L138 216L176 252M272 152L282 216L244 252" stroke="#ffb08f" stroke-width="20" ${trait}/><path d="M92 92V142M80 130L92 144L104 130M328 92V142M316 130L328 144L340 130" stroke="#9cf0d0" stroke-width="6" ${trait}/><path d="M130 270H290" stroke="#fff6dc" stroke-width="9" ${trait}/></svg>`,
  poignet: `<svg viewBox="0 0 420 300" role="img" aria-label="Poignet droit qui flotte : oui. Poignet cassé et appuyé : non"><g><path d="M30 78H222" stroke="${corps}" stroke-width="30" ${trait}/><path d="M222 78Q262 74 286 106" stroke="${corps}" stroke-width="17" ${trait}/><path d="M176 120H392" stroke="#fff6dc" stroke-width="9" ${trait}/><path d="M30 78H222" stroke="#9cf0d0" stroke-width="3" stroke-dasharray="2 11" ${trait}/><text x="318" y="66" fill="#9cf0d0" font-size="30" font-weight="700">✓ Oui</text></g><g opacity=".8"><path d="M30 226L176 262" stroke="#8a6a62" stroke-width="30" ${trait}/><path d="M176 262L232 216Q268 214 286 250" stroke="#8a6a62" stroke-width="17" ${trait}/><path d="M176 274H392" stroke="#8fb0b3" stroke-width="9" ${trait}/><text x="318" y="216" fill="#ffb35c" font-size="30" font-weight="700">✗ Non</text></g></svg>`
};
