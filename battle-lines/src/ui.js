/* ================= GAME =================
   Screens, placing troops, orders, battle controls, adviser, result. */
{
  const $ = id => document.getElementById(id);
  const save = Save.data, keep = Save.keep; // see save.js: where the progress is kept
  if (Save.where === 'app') { // is the page under the clock bar ("full"), or below it? Upright the inset at the top tells; lying down an iPhone has no clock bar. It settles late
    const R = document.documentElement, p = document.createElement('i'); p.style.cssText = 'position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top,0px)'; document.body.append(p);
    const fit = () => { R.classList.toggle('full', Save.ios && (p.offsetHeight > 0 || innerWidth > innerHeight)); if (!/^(INPUT|TEXTAREA)$/.test((document.activeElement || p).tagName)) scrollTo(0, 0); }; R.classList.add('app'); fit();
    for (const e of ['resize', 'orientationchange', 'pageshow', 'scroll']) addEventListener(e, () => { fit(); setTimeout(fit, 350); }); setTimeout(fit, 120); setTimeout(fit, 900);
  }
  /* the keyboard pushes the page up, and iPhones sometimes forget to let it down again */
  addEventListener('focusout', () => { for (const t of [60, 400]) setTimeout(() => { if (!/^(INPUT|TEXTAREA)$/.test((document.activeElement || document.body).tagName)) scrollTo(0, 0); }, t); });
  snd.on = !!save.snd;

  const G = { scr: 'menu', mode: 'demo', lv: 1, turn: 0, plan: [[], []], gold: 0, land: {}, look: 'meadow', roster: SHOP, cmds: CMDS, B: null, acc: 0, al: 1, speed: 1, paused: false, slow: 0, pick: null, sel: -1, foe: -1, drag: null, hov: null, aim: -1, uid: 1, notes: [], note: 0, hint: 0, t: 0, over: 0, cur: null, see: 0, seed: 1 };
  let S; try { S = new Scene($('gl'), $('ov')); } catch (e) { document.body.innerHTML = '<p style="padding:24px;background:#fff;height:100%;margin:0">This game draws its battlefield with WebGL 2, and this browser does not offer it. An up-to-date Safari, Chrome or Firefox will run it.</p>'; throw e; }
  const SITE = 'https://dyanshah76-gif.github.io/Demos/battle-lines/';
  const BACK = 8; // from this battle on you can fall back
  const ME = () => G.mode === 'online' ? G.me : 0, ours = s => G.mode === 'duel' || s.side === ME(); // the side of the player in front of this screen
  const cname = (t, sd) => sd ? U[t].title : U[t].name, count = u => u.men + ' ' + tr(u.many || 'men'), name = t => U[t].name, coin = '<span class="coin"></span>';
  const landName = { hill: 'Hill', wood: 'Woods', marsh: 'Mud' };
  const LANDS = [null, { n: TX`Open field`, l: {}, k: 'meadow' }, { n: TX`Hill in the middle`, l: { hill: [{ x: 0, z: 0, r: 15, h: 3.6 }] }, k: 'meadow' }, { n: TX`Woods on the wings`, l: { wood: [{ x: -17, z: 0, r: 9 }, { x: 17, z: 0, r: 9 }] }, k: 'autumn' }, { n: TX`Mud in the middle`, l: { marsh: [{ x: 0, z: 0, r: 15, rz: 6 }] }, k: 'steppe' }, { n: TX`Snow`, l: {}, k: 'snow' }];

  const sndIcon = blocked => { for (const i of ['snd1', 'snd2']) { $(i).innerHTML = ic(save.snd ? 'sound' : 'mute') + (i === 'snd1' ? `<span>${!save.snd ? TX`Sound off` : blocked ? TX`Sound blocked` : TX`Sound on`}</span>` : ''); $(i).classList.toggle('off', !save.snd); $(i).setAttribute('aria-label', save.snd ? TX`Sound is on` : TX`Sound is off`); $(i).setAttribute('aria-pressed', !!save.snd); } }; sndIcon();
  // an iPhone only wakes the sound at the end of a touch, so every tap anywhere helps
  for (const t of ['touchend', 'click']) document.addEventListener(t, () => { if (save.snd) snd.wake(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) snd.sleep(); else if (save.snd) snd.wake(); });
  for (const i of ['snd1', 'snd2']) $(i).onclick = () => { save.snd = save.snd ? 0 : 1; snd.on = !!save.snd; snd.wake(); snd.play('ready', 1); sndIcon(); keep(); if (save.snd) setTimeout(() => { if (save.snd) sndIcon(!snd.x || snd.x.state !== 'running'); }, 1200); };
  /* ---------- pictures of troops ---------- */
  const pics = {}; const pic = (t, s) => pics[t + s] || (pics[t + s] = S.thumb(t, s, 160));
  const cv = (t, s = 0, dark) => `<canvas data-t="${t}" data-s="${s}" ${dark ? 'data-dark' : ''} width="160" height="160"></canvas>`;
  const shade = (x, w, h) => { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#171326'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; };
  const paint = root => { for (const c of root.querySelectorAll('canvas[data-t]:not([data-ok])')) { const x = c.getContext('2d'); x.drawImage(pic(c.dataset.t, +c.dataset.s), 0, 0); if (c.dataset.dark !== undefined) shade(x, 160, 160); c.dataset.ok = 1; } };

  /* ---------- what the player knows. Nothing is given away before its time ---------- */
  const reached = () => Math.max(save.seen, ...Object.keys(save.stars).map(Number)); // the furthest battle he has been in
  const mine = () => troopsUpTo(reached()), mineC = () => cmdsUpTo(reached());
  const PALS = 24; // against a friend both have everything that the campaign gives up to this battle, however far they are themselves
  const openNote = () => `<p class="fact"><b>${TX`All ${troopsUpTo(PALS).length} troops are open here`}</b>${TX`For both of you, even those that you have not unlocked in the campaign yet.`}</p>`;
  const knows = t => U[t].hidden || (G.mode === 'online' || G.mode === 'duel') && (G.roster.includes(t) || G.cmds.includes(t)) || mine().includes(t) || mineC().includes(t) || LEVELS.slice(0, reached()).some(l => foesOf(l).includes(t)); // his own, or met on the field
  /* own: he has it. shade: one of the next three (or the next commander), only its shadow. else a question mark */
  const look = t => { const Q = U[t].cmd ? CQUEUE : QUEUE, have = U[t].cmd ? mineC() : mine(), i = Q.indexOf(t) - have.length; return i < 0 ? 'own' : i < (U[t].cmd ? 1 : 3) ? 'shade' : 'dark'; };
  const whenText = t => { const n = comesAt(t), nx = nextLevel(); return nx && nx.n >= n ? TX`Waiting for you in battle ${n}` : TX`Win battle ${n - 1} to find out`; };
  const html = (el, h) => { el.innerHTML = h; paint(el); };
  const stars = (n, big) => `<div class="stars" aria-label="${TX`${n} of 3 stars`}">${[1, 2, 3].map(i => `<span class="${i <= n ? 'got' : ''}">${ic('star', 1)}</span>`).join('')}</div>`;

  /* ---------- the dragon's secret: hold the title for two seconds and say the word. Only its seal stands here, not the word ---------- */
  const SEAL = '9b7a053ac5d4f2011774dd5b17b0cceaec120973347db6051c79237df51dcd26', hx = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), drg = t => !!U[t].drg, wyrm = a => a.some(q => drg(q.t));
  const sealed = async k => typeof k === 'string' && k.length === 64 && hx(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k))) === SEAL;
  const spell = async w => { const E = new TextEncoder(), k = await crypto.subtle.importKey('raw', E.encode(w.toLowerCase().replace(/[^a-z0-9]/g, '')), 'PBKDF2', false, ['deriveBits']); return hx(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: E.encode('battle-lines dragon'), iterations: 200000 }, k, 256)); };
  const awake = () => { G.dev = 0; if (save.dev) sealed(save.dev).then(ok => { G.dev = ok ? 1 : 0; }).catch(() => { }); };

  /* ---------- sheets and pages ---------- */
  let shut = null;
  const sheet = (h, o = {}) => { const s = $('sheet'); html(s, h); s.className = o.cls || ''; s.hidden = false; s.scrollTop = 0; $('veil').hidden = false; shut = o.shut === undefined ? closeSheet : o.shut; const b = s.querySelector('[data-first]') || s.querySelector('button'); if (b) b.focus({ preventScroll: true }); return s; };
  const closeSheet = () => { $('sheet').hidden = true; $('veil').hidden = true; G.prev = null; };
  $('veil').onclick = () => { if (shut) shut(); };
  const page = (title, h, back) => { if ($('sheet').hidden || !$('sheet').querySelector('#ofn')) closeSheet(); const p = $('page'); html(p,  // a page takes the place of what was on the screen. Only the question "do you want this progress?" waits for its answer
 `<header><button class="sq" id="pgb" aria-label="${TX`Back`}">${ic('back')}</button><h2>${title}</h2></header><div class="wrap">${h}</div>`); p.hidden = false; p.scrollTop = 0; $('pgb').onclick = () => { snd.play('tap'); (back || toMenu)(); }; return p; };
  const closePage = () => { $('page').hidden = true; G.prev = null; };
  const show = id => { for (const k of ['menu', 'hud']) $(k).hidden = k !== id; closePage(); closeSheet(); };
  const say = t => { t = tr(t); $('say').innerHTML = `<span class="out" data-t="${t}">${t}</span>`; };

  /* ---------- title screen: a real battle runs behind it ---------- */
  const DEMO = [[['.pshsp.', '..aaa..', 'L..1..L'], ['L.sks.L', '.xa.ax.', '...3...']], [['e.shs.e', '.aa.aa.', '...2...'], ['.ppppp.', '.cs.sc.', 'r..4..r']], [['.hkkkh.', '..aba..', 'r.x1x.r'], ['q.hsh.q', '.xaaax.', '...3...']], [['m.shs.m', '.iigii.', '..a4a..'], ['e.sjs.e', '.f.h.f.', '...2...']], [['j.w.w.j', '.sgsgs.', '..u1u..'], ['.lllll.', 'L.sks.L', '.o.3.o.']]];
  const cave = () => {
    snd.wake(); if (G.dev) { snd.play('drg_roar'); sheet(`<h2>${TX`They listen to you`}</h2>${['dragon', 'solo'].map(t => `<div class="det"><canvas data-t="${t}" data-s="0" width="160" height="160"></canvas><div><h3 style="margin:0">${U[t].name}</h3><p style="margin:4px 0 0">${U[t].line}</p></div></div>`).join('')}<p>${TX`You find them first in the row of troops: in quick battles, online, and with two players on one phone if you are Blue. Not in the campaign, there you have to win yourself.`}</p><div class="foot"><button class="btn y" id="oo" data-first><b>${TX`All right`}</b></button></div>`); $('oo').onclick = () => { snd.play('tap'); closeSheet(); }; return; }
    snd.play('thunder'); sheet(`<h2>${TX`Who goes there?`}</h2><p>${TX`Say the word.`}</p><div class="join"><input id="dw" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${TX`Say the word.`}" style="text-transform:none;letter-spacing:.04em;font-size:20px"><button class="btn y" id="dg"><b>OK</b></button></div><p class="bad" id="de" role="alert"></p>`); const i = $('dw'); setTimeout(() => i.focus(), 60);
    const go = async () => { const w = i.value; if (!w.trim() || !(window.crypto && crypto.subtle)) return; $('dg').disabled = true; let k = '', ok = false; try { k = await spell(w); ok = await sealed(k); } catch { } if (!$('dg')) return; $('dg').disabled = false; if (!ok) { snd.play('no'); $('de').textContent = TX`Nobody answers.`; return; } save.dev = k; keep(); G.dev = 1; cave(); }; $('dg').onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); };
  };
  { const h = document.querySelector('h1'); let t = 0; h.addEventListener('pointerdown', () => { clearTimeout(t); t = setTimeout(cave, 2000); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) h.addEventListener(e, () => clearTimeout(t)); h.addEventListener('contextmenu', e => e.preventDefault()); }
  /* ---------- language: the player's choice, and before that the phone's. Who already plays in English stays in English ---------- */
  const lang = () => { const g = save.lang || (!Object.keys(save.stars).length && /^fr/i.test(navigator.language || '') ? 'fr' : 'en'); if (g !== LNG) { setLang(g); sndIcon(); } $('lng').textContent = LNG === 'fr' ? 'English' : 'Français'; $('lng').setAttribute('aria-label', LNG === 'fr' ? 'Switch to English' : 'Passer en français'); };
  $('lng').onclick = () => { save.lang = LNG === 'fr' ? 'en' : 'fr'; lang(); keep(); snd.wake(); snd.play('place'); names(); };
  const toMenu = () => { G.scr = 'menu'; G.mode = 'demo'; show('menu'); names(); demo(); };
  const won1 = () => Object.keys(save.stars).length > 0, names = () => { const o = nextLevel(); $('nextName').textContent = Save.state === 'load' && !won1() ? TX`Looking for your progress…` : o ? TX`Battle ${o.n}: ${o.name}` : TX`All ${LEVELS.length} battles won`; };
  const demo = () => { const T = SHOP.filter(knows), K = CMDS.filter(knows), N = DEMO.slice(0, 3).concat(DEMO.slice(3).filter(d => d.flat(2).join('').match(/[jimgwfuo]/g).filter(c => T.includes(LET[c])).length > 2)); G.dn = ((G.dn === undefined ? -1 : G.dn) + 1) % N.length; const a = N[G.dn], lk = ['meadow', 'steppe', 'autumn', 'steppe', 'dusk'][DEMO.indexOf(a)]; G.land = {}; G.look = lk; S.look(lk, {}); start([tame(readArmy(a[0]), T, K), tame(readArmy(a[1]), T, K)], [true, true]); G.speed = 1; G.demoT = 0; menuCam(0); };
  const menuCam = sp => { const c = { T: [0, 3, 2], yaw: wide() ? .5 : .24, pitch: wide() ? .2 : .25, d: wide() ? 46 : 66, fov: .62, ox: 0, oy: wide() ? -.12 : .04 }; S.to(c, sp); };
  const nextLevel = () => LEVELS.find(l => !save.stars[l.n]);
  const wide = () => S.w > S.h * 1.1;

  /* ---------- campaign ---------- */
  const openList = () => {
    const lost = `<button class="btn lost" id="rst">${TX`Lost your progress?`}</button>`, none = !won1() && Save.state !== 'load', nx = nextLevel(); let shut = 0; const rest = [];
    const rows = LEVELS.map(l => {
      const st = save.stars[l.n] || 0, ok = l.n === 1 || save.stars[l.n - 1] || st; if (!ok && ++shut > 3) { rest.push(l.n); return ''; }
      const foes = l.hide || l.mirror ? [] : foesOf(l).filter(t => !U[t].cmd).sort((a, b) => U[b].cost - U[a].cost).slice(0, 3);
      return `<button class="lv ${st ? 'done' : nx === l ? 'now' : ''}" data-lv="${l.n}" ${ok ? '' : 'disabled'}><b>${ok ? l.n : ic('lock')}</b><div><strong>${l.name}</strong>${st ? stars(st) : `<span>${ok ? (nx === l ? TX`Next battle` : TX`Not won yet`) : TX`Win battle ${l.n - 1} first`}</span>`}</div><div class="foe">${foes.length ? foes.map(t => cv(t, 1, !ok || !knows(t))).join('') : '<i class="qm">?</i>'}</div></button>`;
    }).join('');
    G.scr = 'list'; page(TX`Campaign`, (none ? lost : '') + rows + (rest.length ? `<div class="qs" role="img" aria-label="${TX`${rest.length} more battles, still secret`}">${rest.map(() => '<i>?</i>').join('')}</div>` : '') + (nx && !none ? `<div class="foot">${lost}</div>` : ''));
    if ($('rst')) $('rst').onclick = () => { snd.play('tap'); restore(); };
    for (const b of $('page').querySelectorAll('[data-lv]')) b.onclick = () => { snd.play('tap'); level(+b.dataset.lv); };
  };
  /* puts a player back where he was, if his progress is gone */
  const restore = () => {
    const now = nextLevel(); sheet(`<h2>${TX`Which battle had you reached?`}</h2><p>${TX`The battles before it count as won with one star, and their troops join you. Only use this if you really got that far. It spoils the surprises.`}</p><div class="rs">${LEVELS.filter(l => l.n > now.n).map(l => `<button data-r="${l.n}">${l.n}</button>`).join('')}<button data-r="${LEVELS.length + 1}" class="all">${TX`I had won them all`}</button></div>`);
    for (const b of $('sheet').querySelectorAll('[data-r]')) b.onclick = () => { for (let i = 1; i < +b.dataset.r; i++) if (!save.stars[i]) save.stars[i] = 1; keep(); snd.play('place'); closeSheet(); openList(); };
  };
  const level = n => {
    const L = LEVELS[n - 1]; Object.assign(G, { mode: 'camp', lv: n, gold: L.own ? armyCost(readArmy(L.own.rows)) : L.gold, land: L.land || {}, look: L.look, roster: rosterOf(L), cmds: cmdsUpTo(n), turn: 0, see: 0, hint: 0, seed: 1 + Math.random() * 1e6 | 0, fp: L.hide ? Math.random() * L.plans.length | 0 : 0, mir: 0 });
    const foe = L.mirror ? mirror(L) : redPlan(L, G.fp); if (G.mir) G.gold = Math.max(900, Math.round(armyCost({ squads: foe }) * L.mirror / 10) * 10);
    G.plan = [L.own ? given(L) : fitGold(save.forms[n] || []), foe]; deploy(0);
    const news = n > reached() ? arrivals(n) : []; if (n > reached()) { save.seen = n; keep(); } news.length ? reveal(news, () => brief(1)) : brief();
  };
  const arrivals = n => [...LEVELS[n - 1].give, ...CMDS.filter(k => CMDAT[k] === n)];
  /* a new troop steps out of its shadow */
  const reveal = (list, then) => {
    let i = 0; const el = $('rev'); const next = () => {
      if (i >= list.length) { el.hidden = true; el.innerHTML = ''; G.prev = null; then(); return; } const t = list[i++], u = U[t]; let lit = 0; const tm = [];
      el.className = ''; el.innerHTML = `<b class="tag">${u.cmd ? TX`New commander` : TX`New troop`}</b><canvas id="pv" width="600" height="680" data-t="${t}" data-dark data-ok></canvas><h2>???</h2><p>${TEASE[t]}</p><button class="btn y" id="rvb"><b>${TX`Show me`}</b></button><i class="fl"></i>`; el.hidden = false; G.prev = { t, sd: 0, k: 0, dark: 1 }; drawPrev(0); $('rvb').focus({ preventScroll: true });
      const show = () => { tm.forEach(clearTimeout); const c = $('pv'); if (lit || el.hidden || !c) return; lit = 1; c.removeAttribute('data-dark'); if (G.prev) { G.prev.dark = 0; drawPrev(0); } el.classList.add('lit'); el.querySelector('h2').textContent = u.cmd ? `${u.name}, ${u.title}` : u.name; el.querySelector('p').textContent = u.line; $('rvb').innerHTML = `<b>${i < list.length ? TX`Next` : TX`To the battle`}</b>`; snd.play('shout'); snd.play('win'); };
      if (STILL) show(); else { for (const at of [0, 800, 1600]) tm.push(setTimeout(() => snd.play('steps'), at)); tm.push(setTimeout(show, 2500)); }
      $('rvb').onclick = e => { e.stopPropagation(); snd.wake(); if (!lit) { show(); return; } snd.play('tap'); next(); }; el.onclick = show;
    }; next();
  };
  const brief = shown => { // shown: the new troops were just introduced
    const L = LEVELS[G.lv - 1], newC = shown ? [] : CMDS.filter(k => CMDAT[k] === G.lv && G.lv > 1);
    sheet(`<h2>${L.n}. ${L.name}</h2><p>${L.lesson}</p>${(shown ? [] : L.give).map(t => `<div class="new">${cv(t)}<span><b>${TX`New: ${name(t)}.`}</b> ${U[t].line}</span></div>`).join('')}${newC.map(t => `<div class="new">${cv(t)}<span><b>${TX`New commander: ${name(t)}.`}</b> ${U[t].line}</span></div>`).join('')}${L.n === 2 || L.n === BACK ? `<div class="new"><i class="tool">${ic('redo')}</i><span><b>${TX`New: change an order during the battle.`}</b> ${TX`Tap one of your squads while they fight. Time slows down, and you choose a new order.`}</span></div>` : ''}${L.n === BACK ? `<div class="new"><i class="tool">${ic('fallb')}</i><span><b>${TX`New button: Fall back.`}</b>${TX` Once per battle your line pretends to run. Red comes after it and loses its order, then your men turn round. Use it with archers or riders waiting.`}</span></div><p class="fact">${TX`Going back is not always losing. At Mu'tah, in year 8 of the Hijrah, Khalid ibn al-Walid (may Allah be pleased with him) took the flag when three commanders had fallen (Sahih al-Bukhari 4262). The historians say he moved his wings around in the night, so that the enemy thought help had come, and then brought his army home.`}</p>` : ''}${L.rt ? `<div class="new rl"><i class="tool">${ic(L.ri)}</i><span><b>${L.rt}</b> ${L.rx}</span></div>` : ''}<p class="fact"><b>${L.mirror ? TX`The hardest fight` : TX`It really happened`}</b>${L.fact}</p><div class="foot"><button class="btn y" id="bgo" data-first><b>${TX`Place your troops`}</b></button></div>`);
    $('bgo').onclick = () => { snd.wake(); snd.play('tap'); closeSheet(); };
  };

  /* a saved formation may cost more than this battle allows: the last squads stay home */
  const fitGold = a => { let g = G.gold; const k = {}; return a.filter(q => { const u = U[q.t]; if (!u || u.hidden || !okCell(q.c, q.r)) return false; const c = u.cmd ? 0 : priceOf(q.t, k[q.t] || 0); if (c > g || !u.cmd && !G.roster.includes(q.t)) return false; g -= c; k[q.t] = (k[q.t] || 0) + 1; return u.cmd ? G.cmds.includes(q.t) : G.roster.includes(q.t); }).map(q => Object.assign({}, q, { i: G.uid++ })); };

  /* ---------- quick battle and two players ---------- */
  const seg = (id, list, val) => `<div class="seg" id="${id}">${list.map((x, i) => x ? `<button data-v="${i}" class="${i === val ? 'on' : ''}" aria-pressed="${i === val}">${x}</button>` : '').join('')}</div>`;
  const segOn = (id, f) => { $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; snd.play('tap'); for (const q of $(id).children) { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); } f(+b.dataset.v); keep(); }; };
  const GOLD = [800, 1200, 1600, 2000], lands = () => [TX`Surprise`, TX`Open field`, TX`Hill`, TX`Woods`, TX`Mud`, TX`Snow`];
  const armyNote = t => { const n = mine().length; return n < SHOP.length ? `<p class="fact"><b>${TX`Your army so far: ${n} of ${SHOP.length} troops`}</b>${t} ${TX`Win battles in the campaign to unlock the next one.`}</p>` : ''; };
  const openQuick = () => {
    G.scr = 'quick'; const q = save.quick; page(TX`Quick battle`, `${armyNote(TX`Red uses the same troops.`)}<h3>${TX`Gold for each army`}</h3>${seg('qg', GOLD, GOLD.indexOf(q.gold))}<h3>${TX`Red general`}</h3>${seg('qf', [TX`Beginner`, TX`Officer`, TX`Master`], q.foe)}<p id="qfn"></p><h3>${TX`What you see of their army`}</h3>${seg('qs', [TX`Every red squad`, TX`Only their front line`, TX`Nothing`], q.see)}<h3>${TX`Battlefield`}</h3>${seg('ql', lands(), q.land)}<div class="foot"><button class="btn y" id="qgo"><b>${TX`Place your troops`}</b></button></div>`);
    const fn = () => { $('qfn').textContent = [TX`Has less gold than you and makes mistakes when placing troops.`, TX`Same gold. Uses classic battle plans.`, TX`Same gold. Uses plans bred in thousands of test battles.`][q.foe]; }; fn();
    segOn('qg', v => q.gold = GOLD[v]); segOn('qf', v => { q.foe = v; fn(); }); segOn('qs', v => q.see = v); segOn('ql', v => q.land = v);
    $('qgo').onclick = () => { snd.wake(); const s = Math.random() * 1e6 | 0, r = rng(s); setLand(q.land, r); Object.assign(G, { mode: 'quick', gold: q.gold, roster: mine(), cmds: mineC(), turn: 0, see: q.see, seed: s }); G.plan = [fitGold(save.forms['q' + q.gold] || []), foeArmy(q.gold, q.foe, r, mine(), mineC()).squads.map(a => Object.assign(a, { i: G.uid++ }))]; deploy(0); };
  };
  const setLand = (v, r) => { const L = LANDS[v || 1 + (r() * 5 | 0)]; G.land = L.l; G.look = v || r() < .5 ? L.k : ['meadow', 'autumn', 'steppe', 'dusk'][r() * 4 | 0]; };
  const openDuel = () => {
    G.scr = 'duel'; const q = save.duel; page(TX`Two players, one phone`, `<p>${TX`Blue places troops first, then hands the phone to Red. Nobody sees the other army until the fight starts. Play for fun, never for money. During the battle each player has a button for his own commander: Blue at the bottom, Red at the top.`}</p>${openNote()}<h3>${TX`Gold for each army`}</h3>${seg('qg', GOLD, GOLD.indexOf(q.gold))}<h3>${TX`Battlefield`}</h3>${seg('ql', lands(), q.land)}<div class="foot"><button class="btn y" id="qgo"><b>${TX`Start with Blue`}</b></button></div>`, openTwo);
    segOn('qg', v => q.gold = GOLD[v]); segOn('ql', v => q.land = v);
    $('qgo').onclick = () => { snd.wake(); const s = Math.random() * 1e6 | 0; setLand(q.land, rng(s)); Object.assign(G, { mode: 'duel', gold: q.gold, roster: troopsUpTo(PALS), cmds: cmdsUpTo(PALS), see: 2, seed: s }); G.plan = [[], []]; curtain(0); };
  };
  const curtain = side => { deploy(side, true); sheet(`<h2>${side ? TX`Red, your turn` : TX`Blue goes first`}</h2><p>${side ? TX`Blue, hand over the phone and look away.` : TX`Red, look away. You will place your army next.`}</p><div class="foot"><button class="btn y" id="cgo"><b>${side ? TX`I am Red` : TX`I am Blue`}</b></button></div>`, { shut: null }); $('cgo').onclick = () => { snd.wake(); closeSheet(); deploy(side); }; };

  /* ---------- online with a friend (net.js carries the messages) ----------
     Both phones work out the same battle. Only the armies and the orders travel. The one who makes the room is Blue and chooses gold and field. */
  const VER = '__VER__', TURN = 10, LAG = 2; // an order travels for two turns of a third of a second, then both phones carry it out at the same moment
  const CALL = /[#&]play=([a-z0-9]{6})/i.exec(location.hash), WANT = /[#&]online\b/.test(location.hash); // the link of an invitation, or somebody who comes from the Claude version
  let O = null; // the room: code, host, me (my side), peer (his number), p (what I am doing), g (number of the battle), set (the rules), th (what he said last), at (when), score
  const now = () => performance.now(), pal = () => O && O.th && O.th.p !== 'bye' && now() - O.at < 11000;
  const both = () => O.th && O.th.g === O.g && (O.th.p === 'ready' || O.th.p === 'fight') && (O.p === 'ready' || O.p === 'fight');
  const tell = () => { if (!O) return; const m = { k: 's', v: VER, h: O.host ? 1 : 0, to: O.peer || '', g: O.g, p: O.p, r: reached() }; if (O.host) { m.set = O.set; m.sc = O.score; } if (both()) { m.a = G.plan[O.me].map(q => [q.t, q.c, q.r, q.o || '']); if (wyrm(G.plan[O.me])) m.x = save.dev; } Net.send(m); };
  const note = () => { try { O ? sessionStorage.setItem('bl-room', JSON.stringify({ c: O.code, h: O.host, m: O.id, s: O.score, g: O.g, set: O.set, t: Date.now() })) : sessionStorage.removeItem('bl-room'); } catch { } };
  const phase = p => { O.p = p; note(); tell(); };
  const enter = (code, host, old) => {
    if (O) leave(1); O = { code, host, me: host ? 0 : 1, id: old ? old.m : undefined, peer: null, p: host ? 'wait' : 'look', g: old ? old.g : 0, set: old && old.set || null, th: null, at: 0, last: 0, score: old ? old.s : [0, 0], beat: 0 }; const o = O;
    Net.open(code, hear, () => status(), O.id).then(() => { if (O !== o) return; O.id = Net.me; note(); tell(); }); clearInterval(G.beat); G.beat = setInterval(() => { if (!O) return; O.beat++; if (O.p !== 'fight' || O.beat % 2) tell(); look2(); }, 1200);
  };
  const leave = quiet => { if (!O) return; O.p = 'bye'; tell(); const c = O.code; O = null; note(); clearInterval(G.beat); setTimeout(() => { if (!O) Net.close(); }, 500); if (/play=/.test(location.hash)) try { history.replaceState(history.state, '', location.pathname + location.search); } catch { } if (!quiet) toMenu(); return c; };
  const over1 = (h, p, btn, f) => { sheet(`<h2>${h}</h2><p>${p}</p><div class="foot"><button class="btn y" id="oo"><b>${btn}</b></button></div>`, { shut: null }); $('oo').onclick = () => { snd.play('tap'); closeSheet(); f(); }; };

  /* something arrived from the other phone. Never trust it: everything is checked before it is used */
  const hear = m => {
    if (!O) return; if (m.k === 'full') { if (!O.host && m.to === O.id && !O.peer) { leave(); over1(TX`The room is full`, TX`Two people are already playing in this room. Ask your friend for a new link.`, TX`All right`, () => { }); } return; }
    if (m.k === 't') { if (m.f === O.peer) turnIn(m); return; } if (m.k !== 's' || !!m.h === O.host) return;
    if (O.peer !== m.f) { if (m.to && m.to !== O.id && !O.host) return; if (O.peer && pal() && now() - O.at < 8000) { if (O.host) Net.send({ k: 'full', to: m.f }); return; } O.peer = m.f; O.last = 0; O.th = null; if (O.host) { snd.play('roar'); } }
    if (m.n <= O.last) return; O.last = m.n; O.at = now(); const was = O.th ? O.th.p : ''; O.th = { p: String(m.p), g: m.g | 0, r: clamp(m.r | 0, 1, LEVELS.length), set: m.set && typeof m.set === 'object' ? m.set : null, a: Array.isArray(m.a) ? m.a : null, v: m.v }; if (m.x && !O.drg) { O.drg = 1; const o = O; sealed(m.x).catch(() => false).then(ok => { if (O !== o) return; O.drg = ok ? 2 : 3; look2(); }); }
    if (!O.host && Array.isArray(m.sc) && O.p !== 'fight' && O.p !== 'end') O.score = [m.sc[0] | 0, m.sc[1] | 0];
    if (m.v !== VER && O.p !== 'old') { O.p = 'old'; over1(TX`Not the same version`, TX`One of you has an older version of the game. Both of you: load the page again, then open the link again.`, TX`Load again`, () => location.reload()); return; }
    if (O.th.p !== was) { if (O.th.p === 'bye') { gone(); return; } if (O.th.p === 'ready' && O.p === 'place') snd.play('ready'); tell(); }
    look2();
  };
  const gone = () => { const p = O.p; O.th = null; O.peer = null; if (p === 'fight' && G.B && G.B.over) return; if (p === 'end') { status(); return; } closeSheet(); over1(TX`Your friend has left`, O.host ? TX`The room stays open. He can come back with the same link.` : TX`The room is closed for now.`, O.host ? TX`Back to the room` : TX`All right`, () => { if (O && O.host) openRoom(); else leave(); }); };

  /* what follows from what he said last */
  const look2 = () => {
    if (!O || O.p === 'old') return; const t = O.th; status(); if (G.scr === 'deploy') twist();
    if (!O.host && t && t.set && t.g > O.g && (t.p === 'place' || t.p === 'ready') && (O.p === 'wait' || O.p === 'end' && G.scr === 'result' && O.go)) { meet(t); return; }
    if (O.p === 'ready' && both() && t.a) { const a = army(t.a); if (a === 1) return; if (!a) { O.p = 'wait'; over1(TX`This army is not allowed`, TX`Your friend's army does not fit the rules of this battle, so it cannot start.`, TX`Back`, () => O.host ? openRoom() : hall()); return; } fight(a); return; }
    if (O.p === 'fight' && G.B && !G.B.over && t && O.stall && now() - O.stall > 3000 && t.p !== 'fight' && t.p !== 'ready' && pal()) { phase('wait'); over1(TX`This battle does not count`, TX`Your friend's game started again in the middle of it.`, TX`Once more`, () => O.host ? openRoom() : hall()); }
  };
  const army = L => { // his troops, only if they follow the rules
    const R = troopsUpTo(O.set.lv), C = cmdsUpTo(O.set.lv), used = new Set(), A = []; let cm = 0; if (L.length > 28) return null;
    for (const q of L) { if (!Array.isArray(q)) return null; const [t, c, r, o] = q; if (t === 'dragon' || t === 'solo') { if (O.drg === 1) return 1; if (O.drg !== 2 || !Number.isInteger(c) || !Number.isInteger(r) || c < 0 || c > 6 || r < 0 || r > 3 || used.has(c + ',' + r) || A.some(k => k.t === t)) return null; used.add(c + ',' + r); A.push({ t, c, r, o: 'advance', i: G.uid++ }); continue; } if (typeof t !== 'string' || !Object.prototype.hasOwnProperty.call(U, t) || U[t].hidden || !Number.isInteger(c) || !Number.isInteger(r) || c < 0 || c > 6 || r < 0 || r > 3 || used.has(c + ',' + r)) return null; used.add(c + ',' + r); if (U[t].cmd ? !C.includes(t) || cm++ : !R.includes(t)) return null; A.push({ t, c, r, o: ordersFor(t).includes(o) ? o : U[t].order || 'advance', i: G.uid++ }); }
    return cm === 1 && A.length > 1 && billOf(A) <= O.set.gold ? A : null;
  };

  /* ---- the screens ---- */
  const openTwo = () => {
    G.scr = 'two'; page(TX`Two players`, `<button class="pick" id="t1">${ic('phone')}<span><b>${TX`Each on his own screen`}</b>${TX`Online, on a phone or a computer. Send a friend a link, it does not matter where he is.`}</span></button><button class="pick" id="t2">${ic('two')}<span><b>${TX`Both on this phone`}</b>${TX`Blue places his troops, then he hands the phone to Red.`}</span></button>`);
    $('t1').onclick = () => { snd.wake(); snd.play('tap'); openOnline(); }; $('t2').onclick = () => { snd.wake(); snd.play('tap'); openDuel(); };
  };
  const openOnline = () => {
    G.scr = 'online'; const here = Save.where !== 'claude', ok = here && Net.CAN;
    page(TX`Play online`, `<p>${TX`You and a friend, each on his own phone or computer. Both place their troops at the same time, and nobody sees the other army until the fight starts. Play for fun, never for money.`}</p>` + (ok ? `<button class="btn y wide" id="omk"><b>${TX`Make a room`}</b></button><h3>${TX`Your friend made one?`}</h3><div class="join"><input id="oc" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC234" aria-label="${TX`Code of the room`}"><button class="btn" id="oj">${TX`Go in`}</button></div><p class="bad" id="oe" role="alert"></p>`
      : here ? `<p>${TX`This browser cannot do it. An up-to-date Safari or Chrome can.`}</p>` : `<p>${TX`A page inside Claude cannot reach another player. The website can, and it is the same game. Your progress comes along.`}</p><a class="btn y wide" href="${SITE}#online&${Save.code()}" target="_blank" rel="noopener"><b>${TX`Open the website`}</b></a>`), openTwo);
    if (!ok) return; $('omk').onclick = () => { snd.wake(); snd.play('tap'); enter(Net.code(), true); openRoom(); };
    const go = () => { const c = Net.tidy($('oc').value); if (!c) { $('oe').textContent = TX`A code has six letters or digits.`; snd.play('no'); return; } snd.wake(); snd.play('tap'); enter(c, false); invite(1); }; $('oj').onclick = go; $('oc').onkeydown = e => { if (e.key === 'Enter') go(); };
  };
  const sure = () => { sheet(`<h2>${TX`Leave your friend?`}</h2><p>${TX`The room closes when you go.`}</p><div class="foot"><button class="btn" id="lq">${TX`Leave`}</button><button class="btn y" id="ls" data-first><b>${TX`Stay`}</b></button></div>`); $('ls').onclick = () => { snd.play('tap'); closeSheet(); }; $('lq').onclick = () => { closeSheet(); leave(); }; };
  const score = () => O && O.score[0] + O.score[1] ? `<p class="score">${TX`You ${O.score[O.me]} : ${O.score[1 - O.me]} Your friend`}</p>` : '';
  /* Blue waits here for his friend and chooses the rules */
  const openRoom = () => {
    G.scr = 'room'; if (O.p !== 'wait') phase('wait'); const q = save.duel; page(TX`Your room`, `<div class="code" aria-label="${TX`Code of the room`}">${O.code}</div><button class="btn y wide" id="osh"><b>${TX`Send the link`}</b></button><p class="stat" id="ost" role="status"></p>${score()}${openNote()}<h3>${TX`Gold for each army`}</h3>${seg('qg', GOLD, GOLD.indexOf(q.gold))}<h3>${TX`Battlefield`}</h3>${seg('ql', lands(), q.land)}<div class="foot"><button class="btn y" id="ogo" disabled><b>${TX`Place your troops`}</b></button></div>`, () => pal() ? sure() : (leave(1), openOnline()));
    segOn('qg', v => q.gold = GOLD[v]); segOn('ql', v => q.land = v); $('osh').onclick = share;
    $('ogo').onclick = () => { if (!pal() || !O.th || O.th.p === 'look') return; snd.wake(); O.g = Math.max(O.g, O.th.g) + 1; O.set = { gold: q.gold, land: q.land, seed: (Math.random() * 1e9 | 0) + 1, lv: PALS, fb: 1 }; place(); }; status();
  };
  const share = async () => {
    snd.wake(); snd.play('tap'); const url = location.origin + location.pathname + '#play=' + O.code, text = TX`Come and fight against me in Battle Lines!`;
    if (navigator.share) try { await navigator.share({ title: 'Battle Lines', text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); if (O) { O.msg = [TX`Link copied. Paste it in a message to your friend.`, now()]; status(); } } catch { sheet(`<h2>${TX`Send this link`}</h2><p class="url">${url}</p><div class="foot"><button class="btn y" id="oo"><b>${TX`All right`}</b></button></div>`); $('oo').onclick = closeSheet; }
  };
  const status = () => { // one line about the connection, wherever it is shown
    const el = $('ost'), b = $('ogo'); if (!O || !el && !b) return; const t = O.th, here = pal(), up = Net.up();
    if (el) { const [c, x] = O.msg && now() - O.msg[1] < 5000 ? ['ok', O.msg[0]] : here ? O.host ? t.p === 'look' ? ['wait', TX`Your friend has opened the link…`] : t.p === 'end' || t.p === 'fight' ? ['wait', TX`Your friend is still looking at the last battle…`] : ['ok', TX`Your friend is here!`] : ['ok', O.p === 'look' ? TX`Your friend is waiting for you.` : t.p === 'end' ? TX`Your friend is still looking at the last battle…` : TX`Your friend is choosing the gold and the field…`] : O.peer ? ['wait', TX`Your friend does not answer. Is the game still open on his side?`] : up ? ['wait', O.host ? TX`Waiting for your friend…` : TX`Looking for your friend… Is the game open on his side?`] : ['wait', TX`Connecting…`]; if (el.dataset.x !== x) { el.dataset.x = x; el.className = 'stat ' + c; el.innerHTML = (c === 'ok' ? ic('ok') : '<i class="spin"></i>') + `<span>${x}</span>`; } }
    if (b) b.disabled = !(here && t && (t.p === 'wait' || t.p === 'end' && t.g === O.g && 0));
  };
  /* Red comes in through the link */
  const invite = typed => {
    const first = reached() < 3; G.scr = 'online'; sheet(`<h2>${TX`A friend wants to fight you`}</h2><p class="stat" id="ost" role="status"></p><p>${TX`You are Red. Both of you place your troops at the same time, and nobody sees the other army until the fight starts.`}</p>${first ? `<ol class="how"><li>${TX`Tap a troop, then a square.`}</li><li>${TX`Strong men in front, archers behind them.`}</li><li>${TX`Press Ready, then watch your men fight.`}</li></ol>` : ''}<div class="foot"><button class="btn" id="ono">${TX`Not now`}</button><button class="btn y" id="oin" data-first><b>${TX`I am in`}</b></button></div>`, { shut: null });
    $('ono').onclick = () => { closeSheet(); leave(); }; $('oin').onclick = () => { snd.wake(); snd.play('tap'); closeSheet(); phase('wait'); hall(); look2(); }; status();
  };
  /* Red waits here while Blue chooses the rules */
  const hall = () => { G.scr = 'hall'; O.go = 1; if (O.p !== 'wait') phase('wait'); page(TX`Online`, `<p class="stat" id="ost" role="status"></p>${score()}${openNote()}`, sure); status(); };
  const okSet = s => s && GOLD.includes(s.gold) && Number.isInteger(s.land) && s.land >= 0 && s.land < 6 && Number.isInteger(s.seed) && Number.isInteger(s.lv) && s.lv >= 1 && s.lv <= LEVELS.length;
  const meet = t => { if (!okSet(t.set)) return; O.go = 0; O.g = t.g; O.set = { gold: t.set.gold, land: t.set.land, seed: t.set.seed, lv: t.set.lv, fb: t.set.fb ? 1 : 0 }; snd.play('ready'); place(); };
  const place = () => {
    const s = O.set; Object.assign(G, { mode: 'online', gold: s.gold, roster: troopsUpTo(s.lv), cmds: cmdsUpTo(s.lv), see: 2, me: O.me }); setLand(s.land, rng(s.seed)); G.plan = [[], []]; G.plan[O.me] = fitGold(save.forms['f' + s.gold] || save.forms['q' + s.gold] || []); phase('place'); deploy(O.me);
  };
  const ready = () => {
    remember(); snd.play('ready'); phase('ready'); sheet(`<h2>${TX`You are ready`}</h2><p class="stat"><i class="spin"></i><span>${TX`Waiting for your friend…`}</span></p><div class="foot"><button class="btn" id="ono">${TX`Change something`}</button></div>`, { shut: null }); $('ono').onclick = () => { if (!O || O.p !== 'ready') return; snd.play('tap'); closeSheet(); phase('place'); }; look2();
  };
  const fight = a => { closeSheet(); G.plan[1 - O.me] = a; Object.assign(O, { acts: [], mine: new Map(), theirs: new Map(), to: LAG - 1, ack: LAG - 1, turn: -1, stall: 0, sent: 0, sums: {}, sum: null, far: null, bad: 0, waited: 0 }); phase('fight'); battle(); };

  /* ---- the battle goes forward in turns of ten steps. A turn can only start when the orders of both sides for it are here ---- */
  const sumUp = B => { let h = 2166136261; for (const m of B.men) { h = Math.imul(h ^ Math.round(m.x * 1e5), 16777619); h = Math.imul(h ^ Math.round(m.z * 1e5), 16777619); h = Math.imul(h ^ Math.round(m.hp * 1e3), 16777619); } return h >>> 0; };
  const turnOut = () => { O.sent = now(); Net.send({ k: 't', g: O.g, u: O.turn + LAG, a: O.to, i: [...O.mine].filter(([n]) => n > O.ack), h: O.sum }); };
  const turnIn = m => {
    if (O.p !== 'fight' || m.g !== O.g || !Array.isArray(m.i) || !Number.isInteger(m.u) || !Number.isInteger(m.a) || m.u > O.turn + 3 * LAG + 2) return; O.at = now();
    for (const q of m.i.slice(0, 60)) if (Array.isArray(q) && Number.isInteger(q[0]) && q[0] > O.to && q[0] <= m.u && Array.isArray(q[1])) O.theirs.set(q[0], q[1].slice(0, 12)); O.to = Math.max(O.to, m.u); O.ack = Math.max(O.ack, Math.min(m.a, O.turn + LAG)); if (Array.isArray(m.h)) { O.far = m.h; agree(); }
  };
  const agree = () => { const h = O.far; if (h && O.sums[h[0]] !== undefined && O.sums[h[0]] !== h[1] && !O.bad) { O.bad = 1; console.warn('battle differs at turn', h[0], O.sums[h[0]], h[1]); phase('wait'); over1(TX`This battle does not count`, TX`The two games did not work out the same battle. Sorry about that.`, TX`Once more`, () => O.host ? openRoom() : hall()); } };
  const turn = B => { // asked before every step: may it be done?
    if (B.over) return true; if (!O || O.p !== 'fight' || O.bad) return false; if (B.tick % TURN) return true; const n = B.tick / TURN;
    if (O.turn < n) { O.turn = n; if (O.acts.length) O.mine.set(n + LAG, O.acts); O.acts = []; if (n % 4 === 0) { O.sum = [n, O.sums[n] = sumUp(B)]; agree(); } turnOut(); }
    if (O.to < n) { O.stall = O.stall || now(); if (now() - O.sent > 450) turnOut(); return false; } if (O.stall) { O.waited = (O.waited || 0) + now() - O.stall; O.stall = 0; }
    for (const sd of [0, 1]) for (const a of (sd === O.me ? O.mine : O.theirs).get(n) || []) if (Array.isArray(a)) carry(sd, a); return !O.bad;
  };

  /* ---------- battles with a rule of their own (from 25 on) ---------- */
  const LV = () => G.mode === 'camp' ? LEVELS[G.lv - 1] : null, has = k => { const l = LV(); return !!l && l[k] !== undefined && l[k]; };
  const okCell = (c, r) => { const C = has('cols'); return !C || c >= C[0] && c <= C[1]; };
  const redPlan = (L, v) => redOf(L, v).squads.map(q => Object.assign(q, { i: G.uid++ }));
  /* a given army: the same men in the places where the player left them */
  const given = L => { const A = readArmy(L.own.rows, L.own.ord).squads, f = save.forms[L.n] || [], bag = a => a.filter(q => !U[q.t].cmd).map(q => q.t).sort().join(); return (bag(f) === bag(A) ? f : A).map(q => Object.assign({}, q, { t: U[q.t].cmd && !G.cmds.includes(q.t) ? 'leon' : q.t, i: G.uid++ })); };
  /* the army that the player used last, now on the other side */
  const mirror = L => { for (let k = L.n - 1; k > 0; k--) { const f = save.forms[k], l = LEVELS[k - 1]; if (!f || l.own || l.cols || l.over || armyCost({ squads: f }) < 800 || !f.some(q => U[q.t].cmd)) continue; G.mir = k; return f.map(q => ({ t: q.t, c: q.c, r: q.r, o: q.o, i: G.uid++ })); } G.mir = 0; return redPlan(L, 0); };
  const spies = () => G.plan[0].filter(q => q.t === 'scout').length;
  const again = () => { const L = LV(); if (L && L.hide) { G.fp = Math.random() * L.plans.length | 0; G.plan[1] = redPlan(L, G.fp); } deploy(0); };
  /* the line under the title. In the battle it counts down to what is coming */
  const twist = () => {
    const L = LV(), el = $('tw'), B = G.B, net = G.mode === 'online' && O; if (!net && (!L || !L.tw)) { el.hidden = true; G.twh = ''; return; } let h = '';
    if (net) h = G.scr === 'deploy' ? `<span>${ic(!pal() ? 'warn' : O.th.p === 'ready' && O.th.g === O.g ? 'ok' : 'reserve')}${!pal() ? TX`Your friend does not answer…` : O.th.p === 'ready' && O.th.g === O.g ? TX`Your friend is ready!` : TX`Your friend is placing his troops`}</span>` : G.scr === 'battle' && !B.over && O.stall && now() - O.stall > 700 ? `<span>${ic('reserve')}${TX`Waiting for your friend…`}</span>` : '';
    else if (G.scr === 'deploy') h = L.plans && !L.hide ? `<span>${ic(L.ri)}${L.tw}</span>` + L.plans.map((_, v) => `<button data-v="${v}" class="${v === G.fp ? 'on' : ''}" aria-pressed="${v === G.fp}" aria-label="${TX`Plan ${v + 1}`}">${v + 1}</button>`).join('') : `<span>${ic(L.ri)}${L.mirror && G.mir ? TX`Red has your army from battle ${G.mir}.` : L.tw}</span>`;
    else if (G.scr === 'battle' && !B.over) {
      const g = B.later.find(q => !q.hush), w = B.mod.wind && B.mod.wind[B.gust + 1], s = t => Math.max(0, Math.ceil(t - B.t)), T = [];
      if (g) T.push(['reserve', g.side ? TX`Red's next army: ${s(g.t)} s` : g.at === 'far' ? TX`Over the hill: ${s(g.t)} s` : TX`Help: ${s(g.t)} s`]); if (w) T.push(['wind', TX`The wind turns: ${s(w[0])} s`]); else if (B.wind > 0) T.push(['wind', TX`The wind is behind you`]);
      if (B.cart && B.cart.n) { const a = B.mod.road.from, b = B.mod.road.to; T.push(['cart', TX`On the road: ${Math.min(99, Math.round((1 - Math.hypot(B.cart.cx - b[0], B.cart.cz - b[1]) / Math.hypot(a[0] - b[0], a[1] - b[1])) * 100))}%`]); } if (B.mod.king && !B.side[1].fallen) T.push([L.ri, L.tw]);
      h = T.map(([i, t]) => `<span>${ic(i)}${t}</span>`).join('');
    }
    if (h !== G.twh) { G.twh = h; el.innerHTML = h; for (const b of el.querySelectorAll('[data-v]')) b.onclick = e => { e.stopPropagation(); snd.play('tap'); G.fp = +b.dataset.v; G.plan[1] = redPlan(L, G.fp); G.foe = -1; refresh(); }; } const was = el.hidden; el.hidden = !h; el.classList.toggle('in', G.scr === 'battle'); if (was !== el.hidden && G.scr === 'deploy') cam(G.camSet ? 6 : 0);
  };
  $('tw').onclick = () => { if (G.scr === 'deploy' && G.mode === 'camp') brief(); };
  /* Red has several plans and looks at the army before he takes one */
  const ponder = go => {
    const L = LV(), me = { squads: G.plan[0].map(({ t, c, r, o }) => ({ t, c, r, o })) }; let v = 0, b = 0, bq = -9; G.busy = 1; sheet(`<h2>${TX`Red looks at your army…`}</h2><div class="dots">${L.plans.map(() => '<i></i>').join('')}</div>`, { shut: null });
    const next = () => { if (G.scr !== 'deploy') { G.busy = 0; return; } if (v < L.plans.length) { const q = judge(L, me, v); if (q > bq) { bq = q; b = v; } const d = $('sheet').querySelectorAll('.dots i')[v]; if (d) d.className = 'on'; v++; setTimeout(next, 60); return; } G.busy = 0; G.fp = b; G.plan[1] = redPlan(L, b); closeSheet(); go(); }; setTimeout(next, 120);
  };

  /* ---------- placing troops ---------- */
  const spent = side => billOf(G.plan[side]), left = () => G.gold - spent(G.turn), many1 = t => G.plan[G.turn].filter(q => q.t === t).length, price = t => priceOf(t, many1(t)); // price: what the next squad of this kind costs
  const at = (side, c, r) => G.plan[side].findIndex(q => q.c === c && q.r === r);
  const seen = side => side === G.turn ? G.plan[side] : side && has('hide') ? G.plan[1].filter(q => spies() > 1 || spies() && q.r === 0) : G.mode === 'duel' || G.see === 2 ? [] : G.see === 1 ? G.plan[side].filter(q => { const f = Math.min(...G.plan[side].filter(p => p.c === q.c).map(p => p.r)); return q.r === f && q.r < 2; }) : G.plan[side];
  const deploy = (side, dark) => {
    G.scr = 'deploy'; G.turn = side; G.pick = G.undo = null; G.sel = G.foe = -1; G.drag = null; G.aim = -1; G.cur = null; show('hud'); S.look(G.look, G.land); S.stuck.length = S.parts.length = S.texts.length = S.rings.length = S.gh.length = S.sk.length = 0; $('tray').hidden = false; $('ctl').hidden = $('bar').hidden = $('rskill').hidden = true; $('tip').hidden = false; $('gold').hidden = false; $('ttl').hidden = false; $('snd2').hidden = $('fol').hidden = $('fbk').hidden = true; $('tray').classList.toggle('t1', side === 1);
    if (!G.plan[side].some(q => U[q.t].cmd)) G.plan[side].push({ t: G.cmds.includes(save.cmd) ? save.cmd : 'leon', c: 3, r: 2, o: 'lead', i: G.uid++ });
    $('ttl').textContent = G.mode === 'camp' ? `${G.lv}. ${LEVELS[G.lv - 1].name}` : G.mode === 'duel' ? (side ? TX`Red army` : TX`Blue army`) : G.mode === 'online' ? (side ? TX`You are Red` : TX`You are Blue`) : TX`Quick battle`;
    $('bk').innerHTML = ic('back'); $('clr').innerHTML = ic(has('own') ? 'redo' : 'trash'); $('clr').setAttribute('aria-label', has('own') ? TX`Everyone back to his first place` : TX`Send everyone home`);
    if (has('own')) html($('cards'), `<p class="own">${TX`No gold today. These men are all you have: drag them where you need them, and tap a squad to give it an order.`}</p>`); else html($('cards'), (G.dev && G.mode !== 'camp' && !(G.mode === 'duel' && G.turn) ? ['dragon', 'solo'].map(t => `<button class="card drg" data-t="${t}" aria-label="${U[t].name}">${cv(t, side)}<i>★</i>${U[t].short}</button>`).join('') : '') + G.roster.map(t => `<button class="card" data-t="${t}" aria-label="${TX`${name(t)}, ${price(t)} gold`}">${cv(t, side)}<i>${price(t)}</i>${U[t].short}</button>`).join('')); $('cards').scrollLeft = 0;
    refresh(); cam(G.camSet ? 4 : 0); G.camSet = 1;
  };
  const rules = () => { const L = LV(); return L ? modOf(L) : undefined; };
  const refresh = () => {
    const old = {}; if (G.B) for (const s of G.B.sq) if (s.uid) old[s.uid] = s;
    const A = [0, 1].map(sd => ({ squads: seen(sd).filter(q => !drg(q.t)).concat(seen(sd).filter(q => drg(q.t))) })); G.B = new Battle({ armies: A, land: G.land, seed: 7, auto: [false, false], mod: rules() });
    for (const d of G.B.drgs) d.uid = A[d.side].squads.find(q => drg(q.t) && !U[q.t].solo === !d.solo).i;
    G.B.sq.forEach(s => { const q = A[s.side].squads[s.nr]; if (!q) return; s.uid = q.i; s.q = q; const o = old[q.i]; s.pop = o ? o.pop : 0; s.men.forEach((m, k) => { m.px = m.x; m.pz = m.z; m.pyaw = m.yaw; if (o && o.men[k]) m.ph = o.men[k].ph; }); });
    hudDeploy();
  };
  const hudDeploy = () => {
    const l = left(), n = G.plan[G.turn].filter(q => !U[q.t].cmd).length; $('gold').innerHTML = coin + l; $('gold').hidden = !!has('own'); for (const b of $('cards').querySelectorAll('.card')) { b.classList.toggle('on', b.dataset.t === G.pick); const c = price(b.dataset.t), k = many1(b.dataset.t), tag = b.querySelector('i'); b.classList.toggle('no', c > l); b.setAttribute('aria-pressed', b.dataset.t === G.pick); if (!drg(b.dataset.t) && tag.textContent !== '' + c) { tag.textContent = c; tag.classList.toggle('up', c > U[b.dataset.t].cost); b.setAttribute('aria-label', TX`${name(b.dataset.t)}, ${c} gold`); } let e = b.querySelector('em'); if (k && !e) { e = document.createElement('em'); b.append(e); } if (e) { if (k) e.textContent = k; else e.remove(); } }
    const c = G.plan[G.turn].find(q => U[q.t].cmd); if ($('cmd').dataset.k !== c.t + G.turn) { $('cmd').dataset.k = c.t + G.turn; html($('cmd'), `${cv(c.t, G.turn)}<span>${cname(c.t, G.turn)}<br>${SKILL[U[c.t].skill].name}</span>`); }
    $('fight').disabled = !n || l < 0; $('fight').innerHTML = `<b>${G.mode === 'online' ? TX`Ready` : G.mode === 'duel' && !G.turn ? TX`Done` : TX`Fight!`}</b>`; panel(); advise(); twist(); const th = $('tray').offsetHeight; if (th !== G.th) { G.th = th; cam(7); }
  };
  const panel = () => { // the squad you tapped, yours or theirs
    const mine = G.sel >= 0 ? G.plan[G.turn][G.sel] : null, foe = G.foe >= 0 ? G.plan[1 - G.turn][G.foe] : null, q = mine || foe; $('cards').hidden = !!q; $('squad').hidden = !q; if (!q) { G.path = null; return; }
    const u = U[q.t], o = q.o || u.order || 'advance', sd = mine ? G.turn : 1 - G.turn;
    if (u.drg) { G.path = null; html($('squad'), `<div class="sqh">${cv(q.t, sd)}<div><b>${u.name}</b><span>${TX`Not for sale`}</span></div>${mine ? `<button class="sq" id="sqx" aria-label="${TX`Send home`}">${ic('trash')}</button>` : ''}<button class="sq" id="sqc" aria-label="${TX`Close`}">${ic('close')}</button></div><p class="ordt">${u.line}</p>`); $('sqc').onclick = () => { snd.play('tap'); G.sel = G.foe = -1; hudDeploy(); }; if ($('sqx')) $('sqx').onclick = () => drop(G.sel); return; }
    html($('squad'), `<div class="sqh">${cv(q.t, sd)}<div><b>${u.cmd ? cname(q.t, sd) : u.name}</b><span>${mine ? (u.cmd ? TX`Your commander` : `${u.men > 1 ? count(u) + ', ' : ''}${TX`${priceOf(q.t, Math.max(0, many1(q.t) - 1))} gold`}`) : u.cmd ? TX`Red commander` : u.bad.some(knows) ? TX`Weak against ${u.bad.filter(knows).map(t => U[t].short.toLowerCase()).join(', ')}` : u.men > 1 ? count(u) : TX`One of a kind`}</span></div><button class="sq" id="sqi" aria-label="${TX`About ${u.name}`}">${ic('info')}</button>${mine && !u.cmd && !has('own') ? `<button class="sq" id="sqx" aria-label="${TX`Send home`}">${ic('trash')}</button>` : ''}<button class="sq" id="sqc" aria-label="${TX`Close`}">${ic('close')}</button></div>${mine && u.fort ? `<p class="ordt">${TX`They stay where you put them and shoot at whoever comes close.`}</p>` : mine ? `${orderRows(q, o)}<p class="ordt">${orderTip(o)}${q.t === 'spear' && o === 'hold' ? ' ' + TX`Their spears are ready for horses.` : ''}</p>` : `<p class="ordt">${u.line} ${{ hold: TX`Ordered to hold its place.`, guard: TX`Waits, and helps its neighbours when they are attacked.`, flank: TX`Ordered to go around your wing.`, reserve: TX`Kept in reserve.`, mflank: TX`Waits until the lines meet, then goes around.`, madvance: TX`Waits until the lines meet.`, tflank: TX`Kept in reserve.` }[o] || ''}</p>`}`);
    $('sqc').onclick = () => { snd.play('tap'); G.sel = G.foe = -1; hudDeploy(); }; $('sqi').onclick = () => { snd.play('tap'); troop(q.t, sd); }; if ($('sqx')) $('sqx').onclick = () => drop(G.sel);
    for (const b of $('squad').querySelectorAll('[data-o]')) b.onclick = () => { q.o = b.dataset.o; snd.play('place'); refresh(); };
    preview(q, sd);
  };
  /* two small questions: what do they do, and when do they start? */
  const orderId = (o, w) => w === 't' && o === 'advance' ? 'reserve' : w + o;
  const side = (q, r) => r.way || (q.c < 3 ? 'l' : q.c > 3 ? 'r' : '');
  const orderRows = (q, o) => {
    const L = ordersFor(q.t); if (has('cols') && L.includes('reserve')) return `<div class="ord">${['advance', 'hold', 'reserve', 'madvance'].map(k => `<button data-o="${k}" class="${k === o ? 'on' : ''}" aria-pressed="${k === o}">${ic(k === 'madvance' ? 'meet' : k)}${k === 'reserve' ? TX`When I tap` : k === 'madvance' ? TX`Lines meet` : ORDERS[k].name}</button>`).join('')}</div>`; if (!L.includes('reserve')) return `<div class="ord">${L.map(k => `<button data-o="${k}" class="${k === o ? 'on' : ''}" aria-pressed="${k === o}">${ic(k)}${ORDERS[k].name}</button>`).join('')}</div>`;
    const r = readOrder(o), w = side(q, r), what = r.o === 'flank' ? 'flank' + w : r.o, full = r.o + r.way, b = (id, on, i, t, dis) => `<button data-o="${id}" class="${on ? 'on' : ''}" aria-pressed="${!!on}" ${dis ? 'disabled' : ''}>${ic(i)}${t}</button>`;
    return `<div class="ord">${['advance', 'hold', 'flankl', 'flankr'].map(k => b(k === 'hold' ? k : orderId(k, r.w), k === what, k, ORDERS[k].name)).join('')}</div><div class="ord w" role="group" aria-label="${TX`When`}">${[['', 'now', TX`Now`], ['t', 'reserve', TX`When I tap`], ['m', 'meet', TX`Lines meet`]].map(([k, i, t]) => b(orderId(full, k), r.w === k, i, t, r.o === 'hold' && k)).join('')}</div>`;
  };
  const orderTip = o => { if (ORDERS[o] && o !== 'reserve') return ORDERS[o].tip; const r = readOrder(o), f = r.o === 'flank', w = r.way === 'l' ? TX`the left edge` : r.way === 'r' ? TX`the right edge` : TX`the outside edge`; return r.w === 't' ? (f ? TX`Waits. Tap the squad during the battle, then it goes around ${w}.` : TX`Waits. Tap the squad during the battle, then it attacks.`) : f ? TX`Waits until your lines have met, then goes around ${w} by itself.` : TX`Waits until your lines have met, then attacks by itself.`; };
  const drop = i => { if (i < 0 || U[G.plan[G.turn][i].t].cmd || has('own')) return; G.plan[G.turn].splice(i, 1); G.sel = -1; snd.play('tap'); refresh(); };
  /* where will this squad go first? ask the real rules */
  const preview = (q, sd) => {
    const plain = sq => sq.map(x => { if (x.c !== q.c || x.r !== q.r || !x.o) return x; const r = readOrder(x.o); return r.w ? Object.assign({}, x, { o: r.o + r.way }) : x; }); // show the way it will take later
    const P = new Battle({ armies: [0, 1].map(k => ({ squads: k === sd ? plain(seen(k)) : seen(k) })), land: G.land, seed: 7, auto: [false, false], mod: rules() }); P.step(); const s = P.sq.find(x => x.side === sd && x.c === q.c && x.r === q.r); G.path = null; if (!s) return; const o = s.o;
    if (o === 'flank' && s.wp) G.path = [[s.x0, s.z0], ...s.wp.map(w => [w.x, w.z])]; else if (o === 'reserve' || o === 'hold' || o === 'lead' || o === 'guard') G.path = null; else if (s.tgt && !s.shoot) G.path = [[s.x0, s.z0], [s.tgt.cx, s.tgt.cz]]; else if (s.goal && !s.shoot) G.path = [[s.x0, s.z0], [s.goal.x * .6 + s.x0 * .4, s.goal.z * .6 + s.z0 * .4]];
  };
  const put = (t, c, r) => {
    const i = at(G.turn, c, r); if (i >= 0 || !okCell(c, r)) return false; if (drg(t)) { G.plan[G.turn] = G.plan[G.turn].filter(q => q.t !== t); G.plan[G.turn].push({ t, c, r, o: 'advance', i: G.uid++ }); G.pick = null; snd.play(U[t].solo ? 'solo_draw' : 'drg_roar'); const [x, z] = cellXZ(G.turn, c, r); refresh(); S.dust(x, z, 16, 2.2); S.shake = .8; return true; } const k = many1(t), cost = priceOf(t, k); if (cost > left()) { $('gold').classList.remove('low'); void $('gold').offsetWidth; $('gold').classList.add('low'); snd.play('no'); return false; }
    if (k === F.same) G.dear = [t, cost, priceOf(t, k + 1)]; G.plan[G.turn].push({ t, c, r, o: U[t].order || 'advance', i: G.uid++ }); snd.play('place'); const [x, z] = cellXZ(G.turn, c, r); refresh(); G.dear = null; S.dust(x, z, 7, 1.2); if (price(t) > left()) { G.pick = null; hudDeploy(); } return true;
  };
  const move = (i, c, r) => { const q = G.plan[G.turn][i], j = at(G.turn, c, r); if (j >= 0 && j !== i) { const w = G.plan[G.turn][j]; w.c = q.c; w.r = q.r; } q.c = c; q.r = r; snd.play('place'); const [x, z] = cellXZ(G.turn, c, r); refresh(); S.dust(x, z, 5, 1.1); };

  /* ---------- the adviser looks for weak spots ---------- */
  const advise = () => {
    if (wyrm(G.plan[G.turn])) { G.notes = []; G.flag = []; $('tip').className = 'ok'; $('tip').innerHTML = ic('ok') + `<span>${TX`With him you need no advice.`}</span>`; return; }
    const far = q => has('over') && q.r === 3, ru = rules() || {}, P = G.plan[G.turn].filter(q => !far(q)), F = seen(1 - G.turn), A = P.filter(q => !U[q.t].cmd), N = []; const u = q => U[q.t], solid = q => !u(q).soft && !u(q).cmd && q.t !== 'banner', one = t => U[t].men === 1;
    const add = (w, text, ids) => N.push({ w, text, ids: ids || [] });
    const ahead = q => P.some(p => p !== q && solid(p) && p.r < q.r && Math.abs(p.c - q.c) <= 1), col = (a, b) => a.c === 6 - b.c;
    const horses = F.filter(q => u(q).horse && !u(q).kite), shooters = F.filter(q => u(q).range > 15 && !u(q).siege), spears = A.filter(q => q.t === 'spear' || q.t === 'pike' || q.t === 'camel');
    const bare = A.filter(q => ['archer', 'catapult', 'fire', 'surgeon', 'rocket'].includes(q.t) && !ahead(q)); if (bare.length) add(9, one(bare[0].t) ? TX`Your ${name(bare[0].t)} has nobody in front. They will be cut down.` : TX`Your ${name(bare[0].t)} have nobody in front. They will be cut down.`, bare);
    const blind = A.filter(q => u(q).direct && P.some(p => p !== q && p.c === q.c && p.r < q.r && readOrder(p.o).o !== 'flank')); if (blind.length) add(8, TX`${U[blind[0].t].short} shoot straight. A friend stands in their way.`, blind);
    if (horses.length && !spears.length && G.roster.includes('spear')) add(7, TX`They have heavy riders and you have no spears.`, []);
    const facing = horses.map(h => A.filter(q => Math.abs(q.c - (6 - h.c)) <= 1).sort((a, b) => a.r - b.r)[0]).filter(q => q && !['spear', 'shield', 'elephant', 'knight', 'pike', 'camel', 'wagon'].includes(q.t)); if (facing.length && spears.length) add(5, TX`Red riders will hit your ${name(facing[0].t)} first. Spears belong there.`, facing);
    const stuck = A.filter(q => u(q).horse && !u(q).kite && (q.o || 'advance') === 'advance' && P.some(p => p !== q && p.c === q.c && p.r < q.r)); if (stuck.length) add(6, TX`Your ${name(stuck[0].t)} are stuck behind your own men. No free ground, no charge.`, stuck);
    const late = A.filter(q => q.t === 'shield' && q.r > 0 && A.some(p => p.c === q.c && p.r < q.r && u(p).soft && !u(p).direct)); if (late.length) add(6, TX`Shields protect the squad behind them, not the one in front.`, late);
    const park = A.filter(q => u(q).fort && P.some(p => p !== q && p.c === q.c && p.r < q.r)); if (park.length) add(7, TX`Wagons never move. Behind your own men they only stand in the way.`, park);
    const lone = A.filter(q => q.t === 'pike' && q.r === 0 && ![-1, 1].every(d => A.some(p => p.c === q.c + d && p.r <= 1))); if (lone.length) add(5, TX`Pikemen turn slowly. Give them a friend on both sides, or put them in line 2.`, lone);
    const trap = A.filter(q => u(q).horse && readOrder(q.o).o === 'advance' && A.some(p => u(p).stakes && Math.abs(p.c - q.c) <= 1)); if (trap.length) add(6, TX`Your ${name(trap[0].t)} will run into your own stakes. Send them around, or through another column.`, trap);
    const only = A.length > 4 && A.every(q => q.t === 'shield' || q.t === 'archer'); if (only) add(6, TX`Only shields and arrows: who is going to beat them in a hand fight?`);
    const shy = A.filter(q => u(q).horse && !u(q).camel && F.some(f => f.t === 'camel' && Math.abs(q.c - (6 - f.c)) <= 1 && readOrder(q.o).o !== 'flank')); if (shy.length) add(5, TX`Red camels stand opposite your ${name(shy[0].t)}. Horses will not go near them.`, shy);
    if (F.some(q => u(q).roll) && A.filter(q => ['archer', 'crossbow', 'harcher'].includes(q.t)).length > 2 && !A.some(q => ['axe', 'catapult', 'elephant'].includes(q.t))) add(5, TX`Their rolling walls will catch your arrows. Axes and stones break them.`);
    if (F.some(q => u(q).fort) && !A.some(q => ['catapult', 'axe', 'shield'].includes(q.t))) add(4, TX`Their wagons never move. Break them with stones or axes, or go around them.`);
    if (shooters.length > 2 && A.length > 3 && !A.some(q => q.t === 'shield') && G.roster.includes('shield')) add(4, TX`${shooters.length} red squads can shoot and you have no big shields.`);
    if (F.some(q => ['catapult', 'elephant', 'rocket', 'fire'].includes(q.t)) && A.length > 5) { let k = 0; for (const a of A) for (const b of A) if (a.i < b.i && Math.abs(a.c - b.c) + Math.abs(a.r - b.r) === 1) k++; if (k > A.length * .95) add(5, TX`Your squads stand close together.` + ' ' + (F.some(q => q.t === 'catapult') ? TX`One stone can hit two or three of them.` : F.some(q => q.t === 'rocket') ? TX`That is what their rockets are waiting for.` : F.some(q => q.t === 'elephant') ? TX`That is what elephants like.` : TX`Smoke spreads from one to the next.`)); }
    const beast = A.find(q => q.t === 'elephant' && A.some(p => p.c === q.c && p.r === q.r + 1)); if (beast) add(5, TX`If the elephant panics it runs back over the men behind it.`, [beast]);
    const cm = P.find(q => u(q).cmd); if (cm.r === 0 && cm.o !== 'hold' && A.length > 2) add(4, TX`${cname(cm.t, G.turn)} stands in the first line. If he falls, everyone loses courage.`, [cm]);
    if (ru.rain) { const b = A.filter(q => u(q).sk === 'arrow' || u(q).sk === 'bolt'); if (b.length > 1) add(7, TX`Wet strings: your ${name(b[0].t)} will hardly hurt anybody today.`, b); }
    if (ru.road && A.length > 3 && ![0, 1].every(k => A.some(q => solid(q) && q.r > 1 && (k ? q.c > 3 : q.c < 3)))) add(8, TX`Nobody stands near the road of the caravan. They will ride around your line.`);
    if (has('over') && A.length > 3 && !G.plan[0].some(q => far(q) && !U[q.t].cmd)) add(7, TX`Nobody takes the long way: line 4 is still empty.`);
    if (has('cols')) { const h = A.filter(q => u(q).horse); if (h.length) add(6, TX`There is no room for horses here: your ${name(h[0].t)} cannot go around anybody.`, h); }
    if (has('wake') && A.length > 4 && !A.some(q => u(q).speed > 4)) add(6, TX`Nobody here is fast. When you arrive, they will be ready.`);
    if (has('rear') && A.length > 4 && ![0, 1].every(k => A.some(q => solid(q) && (k ? q.c > 4 : q.c < 2)))) add(7, TX`One side of your army is open.`);
    if (has('hide') && A.length && !spies()) add(3, TX`You see nobody. Scouts would show you who is there.`);
    if (ru.wind && ru.wind[0][1] < 0 && shooters.length > 1 && A.length > 3 && !A.some(q => q.t === 'shield' || u(q).roll)) add(6, TX`The wind carries their arrows, and you have no cover.`);
    if (A.length > 2 && !A.some(solid)) add(8, TX`You have nobody who can hold a line.`);
    if (A.length && !has('own') && left() >= Math.min(...G.roster.map(price))) add(2, TX`You still have ${left()} gold.`);
    N.sort((a, b) => b.w - a.w); const tip = $('tip'), old = G.notes[G.note] && G.notes[G.note].text; G.notes = N; G.note = Math.max(0, N.findIndex(n => n.text === old)); if (N[0] && N[0].w > 6) G.note = 0; tip.className = '';
    if (A.length) G.undo = null; if (G.undo) { tip.className = 'hint'; tip.innerHTML = ic('redo') + `<span>${TX`Everyone went home. Tap here to bring them back.`}</span>`; return; }
    if (G.mode === 'camp' && G.lv === 1 && !save.stars[1] && !N.some(n => n.w > 7)) { const s = A.filter(q => q.t === 'sword').length, a = A.filter(q => q.t === 'archer').length; tip.className = 'hint'; tip.innerHTML = ic('bulb') + `<span>${!s && !G.pick ? TX`Tap Swords below, then tap squares in the line closest to the enemy.` : G.pick === 'sword' && s < 3 ? TX`Put them in the first line. You can place several.` : !a && G.pick !== 'archer' ? TX`Now take Archers and put them behind the swords.` : a < 2 && left() >= 90 ? TX`Second line, behind the swordsmen.` : TX`Good. Tap a squad to give it an order, or press Fight!`}</span>`; return; }
    if (G.dear) { const [t, c, d] = G.dear; tip.className = 'hint'; tip.innerHTML = ic('bag') + `<span>${TX`${U[t].short}: three squads for ${U[t].cost} gold each. This one cost ${c}, and the next one costs ${d}. Mix your troops.`}</span>`; return; }
    if (G.hint && G.mode === 'camp') { tip.className = 'hint'; tip.innerHTML = ic('bulb') + `<span>${LEVELS[G.lv - 1].hint}</span>`; return; }
    if (!A.length) { tip.className = 'hint'; tip.innerHTML = ic('bulb') + `<span>${G.mode === 'camp' ? TX`Tap a troop, then a blue square. Tap here for a hint.` : G.see === 2 && G.mode === 'quick' ? TX`You know nothing about them. Build something that can handle everything.` : TX`Tap a troop, then a square. Drag a squad to move it.`}</span>`; return; }
    if (!N.length) { tip.className = 'ok'; tip.innerHTML = ic('ok') + `<span>${TX`No weak spot that I can see.`}</span>`; return; }
    tip.innerHTML = ic('warn') + `<span>${N[G.note].text}${N.length > 1 ? ` (${G.note + 1}/${N.length})` : ''}</span>`;
  };
  $('tip').onclick = () => { snd.play('tap'); if (G.undo) { G.plan[G.turn] = G.undo; G.undo = null; refresh(); return; } if (G.mode === 'camp' && (!G.plan[0].some(q => !U[q.t].cmd) || G.hint)) G.hint = G.hint ? 0 : 1; else if (G.notes.length) { if (G.note === G.notes.length - 1 && G.mode === 'camp') { G.note = 0; G.hint = 1; } else G.note = (G.note + 1) % G.notes.length; } const n = G.notes[G.note]; G.flag = n && !G.hint ? n.ids.map(q => q.i) : []; G.flagT = 2.2; advise(); };

  /* ---------- cards: tap to choose, or pull one up onto the field ---------- */
  $('cards').addEventListener('pointerdown', e => { const b = e.target.closest('.card'); if (b) G.card = { t: b.dataset.t, x: e.clientX, y: e.clientY, id: e.pointerId }; });
  addEventListener('pointermove', e => { const c = G.card; if (!c || c.id !== e.pointerId) return; if (!G.drag && c.y - e.clientY > 16 && c.y - e.clientY > Math.abs(e.clientX - c.x) * .8) { if (price(c.t) > left()) { snd.play('no'); G.card = null; return; } G.drag = { t: c.t, x: 0, y: 0 }; G.pick = null; G.sel = -1; } if (G.drag) { const [x, y] = pos(e); G.drag.x = x; G.drag.y = y - (e.pointerType === 'touch' ? 34 : 0); hover(G.drag.x, G.drag.y); } }); // a finger hides what is under it, a mouse does not
  const cardUp = e => { const c = G.card; if (!c || c.id !== e.pointerId) return; G.card = null; if (G.drag) { const t = G.drag.t; G.drag = null; G.nocl = performance.now(); if (G.hov && e.type === 'pointerup') { const i = at(G.turn, ...G.hov); if (i < 0) put(t, ...G.hov); } G.hov = null; hudDeploy(); } };
  addEventListener('pointerup', cardUp); addEventListener('pointercancel', cardUp);
  $('cards').addEventListener('wheel', e => { const c = $('cards'); if (c.scrollWidth > c.clientWidth + 2 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { c.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false }); // a mouse wheel only knows up and down
  $('cards').addEventListener('click', e => { const b = e.target.closest('.card'); if (!b || performance.now() - (G.nocl || 0) < 350) return; snd.wake(); const t = b.dataset.t; if (price(t) > left()) { snd.play('no'); $('gold').classList.remove('low'); void $('gold').offsetWidth; $('gold').classList.add('low'); return; } snd.play('tap'); G.pick = G.pick === t ? null : t; G.sel = G.foe = -1; hudDeploy(); });
  $('clr').onclick = () => { snd.play('tap'); if (has('own')) { delete save.forms[G.lv]; G.plan[0] = given(LV()); G.sel = -1; refresh(); return; } if (G.plan[G.turn].length > 1) G.undo = G.plan[G.turn].slice(); G.plan[G.turn] = G.plan[G.turn].filter(q => U[q.t].cmd); G.sel = -1; G.pick = null; refresh(); };
  $('bk').onclick = () => { snd.play('tap'); remember(); if (G.mode === 'camp') openList(); else if (G.mode === 'quick') openQuick(); else if (G.mode === 'online') sure(); else openDuel(); };
  $('ttl').onclick = () => { if (G.mode === 'camp' && G.scr === 'deploy') brief(); };
  $('cmd').onclick = () => {
    snd.play('tap'); const q = G.plan[G.turn].find(p => U[p.t].cmd); sheet(`<h2>${TX`Choose your commander`}</h2>${CQUEUE.map(k => { const ok = G.cmds.includes(k), s = SKILL[U[k].skill], v = look(k); return `<button class="lv ${k === q.t ? 'now' : ''}" ${ok ? `data-c="${k}"` : 'disabled'} style="grid-template-columns:76px minmax(0,1fr);padding-left:4px"><span>${ok || v !== 'dark' ? cv(k, G.turn, !ok) : '<i class="qm">?</i>'}</span><div><strong>${ok ? G.turn ? U[k].title : `${name(k)}, ${U[k].title}` : '???'}</strong><span>${ok ? `<b>${s.name}:</b> ${s.desc}` : v === 'dark' ? TX`Nobody knows him yet.` : TEASE[k] + ' ' + whenText(k) + '.'}</span>${ok ? `<span>${U[k].passive}</span>` : ''}</div></button>`; }).join('')}`); for (const c of $('sheet').querySelectorAll('.lv canvas')) c.style.cssText = 'width:72px;height:72px;display:block'; for (const b of $('sheet').querySelectorAll('[data-c]')) b.onclick = () => { q.t = b.dataset.c; save.cmd = q.t; keep(); snd.play('place'); closeSheet(); refresh(); };
  };
  const remember = () => { if (G.mode === 'camp' || G.mode === 'quick' || G.mode === 'online') { save.forms[G.mode === 'camp' ? G.lv : (G.mode === 'online' ? 'f' : 'q') + G.gold] = G.plan[ME()].filter(q => !drg(q.t)).map(({ t, c, r, o }) => ({ t, c, r, o })); keep(); } };
  $('fight').onclick = () => { snd.wake(); if (G.mode === 'duel' && !G.turn) { snd.play('tap'); curtain(1); return; } if (G.mode === 'online') { ready(); return; } remember(); if (G.busy) return; if (has('plans') && !has('hide')) ponder(battle); else battle(); };

  /* ---------- fingers on the battlefield ---------- */
  const ov = $('ov'), pts = new Map(); const pos = e => { const r = ov.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const cellAt = (px, py) => { const g = S.ground(px, py); if (!g) return null; const s = G.turn ? -1 : 1, c = Math.round(g[0] * s / F.cw) + 3, r = Math.floor((g[1] * s - F.gap) / F.cd); return c >= 0 && c < 7 && r >= 0 && r < 4 && okCell(c, r) ? [c, r] : null; };
  const hover = (x, y) => { G.hov = cellAt(x, y); };
  const squadAt = (side, px, py, rad) => { let b = -1, bd = rad; G.plan[side].forEach((q, i) => { if (!seen(side).includes(q)) return; const [x, z] = cellXZ(side, q.c, q.r), p = S.px(x, landH(G.land, x, z) + 1, z), d = Math.hypot(p[0] - px, (p[1] - py) * 1.15); if (d < bd) { bd = d; b = i; } }); return b; };
  const cellPx = () => { const a = S.px(0, 0, G.turn ? -20 : 20), b = S.px(F.cw, 0, G.turn ? -20 : 20); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  ov.addEventListener('pointerdown', e => {
    if (e.button > 0) return; ov.setPointerCapture(e.pointerId); const [x, y] = pos(e); pts.set(e.pointerId, { x, y, x0: x, y0: y, t: performance.now(), moved: false }); snd.wake();
    if (G.scr === 'deploy' && pts.size === 1) { const i = squadAt(G.turn, x, y, cellPx() * .6); G.down = { i, x, y }; if (G.pick && i < 0) hover(x, y); }
    if (pts.size === 2) { G.drag = null; G.hov = null; G.down = null; }
  });
  ov.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p && !G.drag && e.pointerType === 'mouse') { // nothing pressed: show which square or squad a click would take
      const [x, y] = pos(e); let on = false; if (G.scr === 'deploy') { const i = squadAt(G.turn, x, y, cellPx() * .6); G.hov = G.pick && i < 0 ? cellAt(x, y) : null; on = i >= 0 || !!G.hov || squadAt(1 - G.turn, x, y, cellPx() * .6) >= 0; } else if (G.scr === 'battle' && G.mode !== 'demo' && G.B) on = G.aim >= 0 || G.B.sq.some(s => { if (!canTell(s)) return false; const q = S.px(s.cx, 1.2, s.cz); return Math.hypot(q[0] - x, q[1] - y) < 40; }); ov.style.cursor = on ? 'pointer' : ''; return;
    }
    if (!p) return; const [x, y] = pos(e), dx = x - p.x, dy = y - p.y; if (Math.hypot(x - p.x0, y - p.y0) > 9) p.moved = true;
    if (G.scr === 'deploy' && pts.size === 1) { const d = G.down; if (d && d.i >= 0 && p.moved && !G.drag) { G.drag = { i: d.i, t: G.plan[G.turn][d.i].t }; G.pick = null; } if (G.drag) { G.drag.x = x; G.drag.y = y - (e.pointerType === 'touch' ? 26 : 0); hover(G.drag.x, G.drag.y); } else if (G.pick) hover(x, y); }
    if (G.scr === 'battle' && G.mode !== 'demo' && p.moved) { if (pts.size === 1 && G.aim < 0) pan(dx, dy); else if (pts.size === 2) { const o = [...pts.entries()].find(q => q[0] !== e.pointerId)[1], d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(x - o.x, y - o.y); zoom(d0 / Math.max(20, d1)); pan(dx / 2, dy / 2); } }
    p.x = x; p.y = y;
  });
  const up = e => {
    const p = pts.get(e.pointerId); if (!p) return; pts.delete(e.pointerId); const tap = !p.moved && e.type === 'pointerup' && performance.now() - p.t < 700;
    if (G.scr === 'deploy') {
      if (G.drag) { const d = G.drag; G.drag = null; if (e.type === 'pointerup') { if (G.hov) move(d.i, ...G.hov); else if (document.elementFromPoint(e.clientX, e.clientY) && $('tray').contains(document.elementFromPoint(e.clientX, e.clientY)) && !U[d.t].cmd) drop(d.i); } G.sel = -1; G.hov = null; hudDeploy(); return; }
      if (tap) { const c = cellAt(p.x, p.y), i = G.down ? G.down.i : -1; if (i >= 0) { snd.play('tap'); G.sel = G.sel === i ? -1 : i; G.foe = -1; G.pick = null; hudDeploy(); } else if (G.pick && c) put(G.pick, ...c); else { const f = squadAt(1 - G.turn, p.x, p.y, cellPx() * .6); if (f >= 0) { snd.play('tap'); G.foe = f; G.sel = -1; G.pick = null; } else { G.sel = G.foe = -1; if (c && !G.pick) { $('cards').animate && !STILL && $('cards').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' }], 260); } } hudDeploy(); } }
      G.hov = null; return;
    }
    if (G.scr === 'battle' && tap) {
      if (G.aim >= 0) { const g = S.ground(p.x, p.y); if (g) { act(G.aim, 's', Math.round(clamp(g[0], -28, 28) * 100) / 100, Math.round(clamp(g[1], -40, 40) * 100) / 100); G.aim = -1; } return; }
      let b = null, bd = 46; for (const s of G.B.sq) if (s.o === 'reserve' && s.n && s.state === 'ok' && ours(s)) { const q = S.px(s.cx, 1.4, s.cz), d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd) { bd = d; b = s; } } if (b) { choose(null); act(b.side, 'r', b.id); snd.play('shout'); return; }
      b = null; bd = 40; for (const s of G.B.sq) if (canTell(s)) { const q = S.px(s.cx, 1.2, s.cz), d = Math.hypot(q[0] - p.x, q[1] - p.y); if (d < bd) { bd = d; b = s; } } if (b || G.ord) { snd.play('tap'); choose(b === G.ord ? null : b); return; }
      if (performance.now() - (G.tapT || 0) < 320) { G.free = false; } G.tapT = performance.now();
    }
  };
  ov.addEventListener('pointerup', up); ov.addEventListener('pointercancel', up); ov.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pts.size) G.hov = null; }); ov.addEventListener('contextmenu', e => e.preventDefault());
  ov.addEventListener('wheel', e => { e.preventDefault(); if (G.scr === 'battle' && G.mode !== 'demo') zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
  const pan = (dx, dy) => { const c = S.goal, k = c.d * Math.tan(c.fov / 2) * 2 / S.h; G.free = true; const X = -dx * k, Y = -dy * k / Math.sin(c.pitch); S.to(Object.assign({}, c, { T: [clamp(c.T[0] + Math.cos(c.yaw) * X + Math.sin(c.yaw) * Y, -32, 32), 0, clamp(c.T[2] - Math.sin(c.yaw) * X + Math.cos(c.yaw) * Y, -46, 46)] }), 14); };
  const zoom = k => { G.free = true; S.to(Object.assign({}, S.goal, { d: clamp(S.goal.d * k, 22, 150) }), 12); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('sheet').hidden && shut) shut(); else if (G.aim >= 0) G.aim = -1; return; } if (!$('sheet').hidden || !$('page').hidden) return;
    if (G.scr === 'battle' && G.mode !== 'demo') { if (e.key === ' ') { e.preventDefault(); $('pau').click(); } return; } if (G.scr !== 'deploy' || document.activeElement !== ov) return;
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], w = wide(); if (d) { e.preventDefault(); const c = G.cur || [3, 0], v = w ? [d[1], d[0] * -1] : d; G.cur = [clamp(c[0] + v[0], 0, 6), clamp(c[1] + v[1], 0, 3)]; } else if (G.cur && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const i = at(G.turn, ...G.cur); if (i >= 0) { G.sel = i; hudDeploy(); } else if (G.pick) put(G.pick, ...G.cur); } else if (G.cur && (e.key === 'Delete' || e.key === 'Backspace')) drop(at(G.turn, ...G.cur));
  });

  /* ---------- camera ---------- */
  /* With a dragon on the field the camera tells his story once: the roar, the first wall of fire, the first dive, the end. In between you see the whole field, as always */
  const film = B => {
    S.near = 0; S.lone = null; if (G.scr !== 'film') S.see = null; if (STILL || G.free || G.wait > 0 || G.paused) return 0; for (const d of B.drgs.slice().sort((a, b) => a.solo - b.solo || (b.side !== ME()) - (a.side !== ME()))) if (shot(B, d)) return 1; return 0;
  };
  const shot = (B, d) => {
    const w = wide(), own = d.side === ME(), F = G.film, go = (T, yaw, pitch, dist, sp, oy = .05, cut) => { S.to({ T, yaw, pitch, d: dist * (w ? .74 : 1), fov: .7, ox: 0, oy: w ? 0 : oy }, cut && F.cut !== cut ? 0 : sp); F.cut = cut || F.cut; return 1; }, D = Math.hypot(d.wx - d.x, d.wz - d.z);
    if (d.solo) {
      const fy = d.side ? 0 : Math.PI, f = d.side ? 1 : -1, sd = own ? .5 : .32;
      if (d.m === 'calm' || d.m === 'draw' && d.t < .7) { S.near = .86; return go([d.x, 2.5, d.z], fy + sd, .07, 17 - Math.min(6, (d.m === 'calm' ? d.t : 1 + d.t) * 3.6), 5, .03); } // he looks at you, and nobody stands in the way
      if (d.m === 'draw' || d.n === 1 && d.m === 'duel' && d.t < .3) { F.p = F.p || [d.x, d.z]; return go([F.p[0], w ? 2.8 : 2.2, F.p[1] + f * (w ? 5 : 10)], fy + Math.PI + (w ? .3 : .2), w ? .24 : .2, w ? 34 : 29, 8, .04, 'behind'); } // from behind him: one man, and a whole army in front of him
      if (d.m === 'duel') { F.x = F.x === undefined || d.t < .05 ? d.x : F.x + (d.x - F.x) * .12; F.z = F.z === undefined || d.t < .05 ? d.z : F.z + (d.z - F.z) * .12; return go([F.x, 1.8, F.z], (w ? Math.PI / 2 : 0) + (ME() ? Math.PI : 0) + .35 + Math.sin(d.t * .35) * .3, .4, w ? 40 : 36, 4.5, .02); } // close by, and with him from man to man
      if (d.n === 2 && (d.m === 'coil' || d.m === 'leap' || d.m === 'drop' || d.m === 'hold')) { if (d.m === 'coil' || F.ly === undefined) F.ly = d.yaw + Math.PI - .7; S.see = [d.x, d.z]; return go([d.x, 1.8 + d.h * .95, d.z], F.ly || 0, .1 + (d.m === 'hold' ? .12 : 0), d.m === 'hold' ? 21 : d.m === 'coil' ? 17 : w ? 24 : 19, w ? 13 : 10, .02); }
      if (d.m === 'back' || d.m === 'end' && d.k) { S.lone = d; const e = d.m === 'back' && d.t < 2.62; return go([d.x, e ? 2.3 : 2.9, d.z], d.yaw + .34 - (e ? d.t * .1 : .26), e ? .05 : .2, e ? 17 - Math.min(6.5, d.t * 3.4) : 27, e ? 6 : 3.2, .02, 'back' + d.n); } // he turns his back on them, and they fall behind him
      return 0;
    }
    if (d.m === 'sit' || d.m === 'wake' || d.m === 'rise' && !d.n) return go([d.x, 4.6 + d.h * .75, d.z + (d.side ? 3 : -3)], (d.side ? 0 : Math.PI) + (own ? .95 : .45), .17 - d.h * .012, 41 + d.h, 4.2);
    if (B.over && d.m === 'lord') { F.yaw = F.yaw === undefined ? d.yaw + (own ? .5 : -.4) : F.yaw; return go([d.x, 5, d.z], F.yaw, .13, 50 - Math.min(14, d.t * 5), 2.6); }
    if (d.n === 1 && (d.m === 'burn' || d.m === 'near' && D < 17)) return go([clamp(d.x + d.ux * 3, -27, 27), w ? 6.6 : 4.6, d.az], d.ux * Math.PI / 2 - d.ux * (ME() ? -1 : 1) * .5, .16, w ? 47 : 37, 4.5, .02); // in front of him, going backwards, the fire behind him
    if (d.n === 2 && (d.m === 'dive' && D < 30 || d.m === 'stand')) { if (d.m === 'dive' && D > 5) F.in = Math.atan2(d.wx - d.x, d.wz - d.z); return go([d.wx, 3 + d.h * .45, d.wz], (F.in || 0) + .3, .2, 40, 4.5, .02); } // he comes down towards you
    return 0;
  };
  const cam = sp => {
    if (G.scr === 'deploy') { const s = G.turn ? -1 : 1, w = wide(), yaw = w ? s * Math.PI / 2 : G.turn ? Math.PI : 0, blind = G.mode === 'duel' || G.see === 2, far = blind ? -13 : -34, P = []; for (const z of [far, (rules() || {}).road ? 40 : 34.5]) for (const x of [-21.5, 21.5]) P.push([x * s, 0, z * s], [x * s, z === far && !blind ? 3.4 : .4, z * s]); const tr = $('tray'), side = tr.offsetWidth < S.w * .9, it = $('hud').offsetTop, il = $('hud').offsetLeft; S.to(S.best(P, yaw, .74, 1.08, .6, side ? [60 + it, tr.offsetWidth + 8, 10, 8 + il] : [(w ? 62 : 104) + it + ($('tw').hidden ? 0 : $('tw').offsetHeight + 8), w ? 30 : 5, tr.offsetHeight + 8, w ? 30 : 5]), sp); }
    if (G.scr === 'battle' && G.mode !== 'demo' && !G.free) { const A = G.B.sq.filter(s => s.n && s.state !== 'rout'); for (const d of G.B.drgs) A.push({ cx: clamp(d.x, -19, 19), cz: clamp(d.z, -30, 30) }); if (!A.length) return; let x0 = 99, x1 = -99, z0 = 99, z1 = -99; for (const s of A) { x0 = Math.min(x0, s.cx - 4); x1 = Math.max(x1, s.cx + 4); z0 = Math.min(z0, s.cz - 4); z1 = Math.max(z1, s.cz + 4); } const w = wide(), mx = w ? 17 : 13.5, mz = w ? 20 : 15, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (x1 - x0 < mx * 2) { x0 = cx - mx; x1 = cx + mx; } if (z1 - z0 < mz * 2) { z0 = cz - mz; z1 = cz + mz; } const P = []; for (const z of [z0, z1]) for (const x of [x0, x1]) P.push([x, 0, z], [x, 2.6, z]); const h = $('hud'), il = h.offsetLeft; S.to(S.best(P, (w ? Math.PI / 2 : 0) + (ME() ? Math.PI : 0), .62, .86, .6, [58 + h.offsetTop, 4 + S.w - il - h.offsetWidth, Math.max(100, $('ctl').offsetHeight + 8), 4 + il]), sp); }
  };
  const resize = () => { const r = $('app').getBoundingClientRect(); if (!r.width || !r.height) return; S.size(r.width, r.height); if (G.scr === 'menu' || G.mode === 'demo') menuCam(0); else cam(0); };
  new ResizeObserver(resize).observe($('app'));
  $('gl').addEventListener('webglcontextlost', e => { e.preventDefault(); S.lost = true; }); $('gl').addEventListener('webglcontextrestored', () => { S.boot(); S.lost = false; resize(); });

  /* ---------- the battle ---------- */
  /* every order of a player goes through here. Online it waits for its turn, so that both phones carry it out at the same moment */
  const act = (sd, ...a) => { if (G.mode !== 'online') return carry(sd, a); if (!O || O.p !== 'fight' || O.acts.length > 10) return false; O.acts.push(a); return true; };
  const carry = (sd, [k, x, y]) => {
    if (G.rec && G.scr === 'battle') G.rec.acts.push([G.B.tick, sd, [k, x, y]]); // for the film
    const B = G.B, s = k === 'o' || k === 'r' ? B.sq[x] : null; if ((k === 'o' || k === 'r') && (!s || s.side !== sd)) return false;
    if (k === 's') return typeof x === 'number' && typeof y === 'number' && isFinite(x) && isFinite(y) ? B.skill(sd, clamp(x, -28, 28), clamp(y, -40, 40)) : B.skill(sd); if (k === 'r') { B.release(s); return true; } if (k === 'R') { for (const q of B.sq) if (q.side === sd && q.n && !q.meet) B.release(q); return true; }
    if (k === 'o') return (ordersFor(s.t).includes(y) || ordersFor(s.t).includes('flankl') && y === 'hold') && B.order(s, y); if (k === 'f') { const ok = B.fallBack(sd); if (ok && sd === ME()) say('Fall back!'); return ok; }
    if (k === 'q' && !B.over) { for (const q of B.sq) if (q.side === sd && q.n && q.state !== 'rout') { q.state = 'rout'; q.routT = 0; q.shoot = false; q.rallied = 9; } B.end(1 - sd); return true; } return false;
  };
  /* tap one of your squads in the middle of the fight to change its order. Time nearly stands still while you choose */
  const canTell = s => s.n && s.state === 'ok' && !(s.flee > 0) && !s.u.fort && !s.u.cargo && s.o !== 'reserve' && ours(s) && !G.over && !(G.wait > 0);
  const choose = s => {
    G.ord = s; const el = $('cho'); el.hidden = !s; if (!s) return; const cur = s.held ? 'hold' : s.o + (s.o === 'flank' ? s.way : ''), can = ordersFor(s.t).includes('flankl') ? has('cols') ? ['advance', 'hold'] : ['advance', 'hold', 'flankl', 'flankr'] : ordersFor(s.t);
    html(el, `<p><span>${TX`${s.u.cmd ? cname(s.t, s.side) : name(s.t)}: new order?`}</span><button class="sq" id="chx" aria-label="${TX`Close`}">${ic('close')}</button></p><div class="ord">${can.map(k => `<button data-n="${k}" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}">${ic(k)}${ORDERS[k].name}</button>`).join('')}</div>`);
    $('chx').onclick = () => { snd.play('tap'); choose(null); }; for (const b of el.querySelectorAll('[data-n]')) b.onclick = () => { if (act(s.side, 'o', s.id, b.dataset.n)) snd.play('shout'); choose(null); };
  };
  const start = (armies, auto, seed, keepRec) => { if (!keepRec) { G.rec = { acts: [], log: [], args: null }; VID = null; } const L = LV(), sd = G.seed = seed || (Math.random() * 1e6 | 0) + 1; if (!keepRec) { G.rec.args = JSON.stringify([armies, auto, sd]); G.rec.land = G.land; } G.B = new Battle(L ? Object.assign(setup(L, armies[0], 0, { seed: sd, auto }), { armies: [setup(L, armies[0], 0).armies[0], armies[1]] }) : { armies, land: G.land, seed: sd, auto }); for (const m of G.B.men) { m.px = m.x; m.pz = m.z; m.pyaw = m.yaw; } G.acc = 0; G.al = 1; G.over = 0; G.slow = 0; G.paused = false; };
  const battle = () => {
    G.scr = 'battle'; choose(null); G.free = false; G.aim = -1; G.drag = null; G.path = null; show('hud'); $('tray').hidden = true; $('tip').hidden = $('gold').hidden = true; $('ttl').hidden = false; $('ttl').textContent = ''; $('snd2').hidden = false; $('fol').innerHTML = ic('aim') + `<span>${TX`Back to the fight`}</span>`; $('fbk').innerHTML = ic('fallb') + `<span>${TX`Fall back`}</span>`; const net = G.mode === 'online'; G.fbk = net ? O.set.fb : G.mode !== 'duel' && (reached() >= BACK || G.mode === 'camp' && G.lv >= BACK); $('spd').hidden = $('pau').hidden = net; $('ctl').classList.toggle('net', net); $('ctl').hidden = $('bar').hidden = false; S.texts.length = 0;
    net ? start(G.plan.map(a => ({ squads: a.slice().sort((p, q) => p.r - q.r || p.c - q.c).map(({ t, c, r, o }) => ({ t, c, r, o })) })), [false, false], O.set.seed) : start([{ squads: G.plan[0] }, { squads: G.plan[1] }], [false, G.mode !== 'duel']); G.wait = STILL ? .2 : 1.5; const c = S.goal, s = wide(); twist();
    if (!STILL) { S.to({ T: [0, 1.5, ME() ? -14 : 14], yaw: (s ? 1.15 : .32) + (ME() ? Math.PI : 0), pitch: .26, d: s ? 46 : 44, fov: .66, ox: 0, oy: -.05 }, 3.4); } G.intro = G.wait; G.film = {}; snd.play('ready'); if (G.B.drgs.some(d => !d.solo)) setTimeout(() => { if (G.scr === 'battle') snd.hit('drg_call', { g: .4, r: .68, ui: 1 }); }, 900); // something growls
    setTimeout(() => say('Fight!'), STILL ? 0 : 900);
    const B = G.B; $('bk').innerHTML = ic('close'); skillBtn($('bskill'), ME()); $('bskill').classList.toggle('r', ME() === 1); $('rskill').hidden = G.mode !== 'duel'; if (G.mode === 'duel') skillBtn($('rskill'), 1); $('pau').innerHTML = ic('pause'); $('spd').textContent = G.speed + 'x'; G.hT = 0;
  };
  const skillBtn = (b, sd) => { const p = G.B.side[sd], k = SKILL[p.skill]; html(b, `${cv(p.cmd.t, sd)}<span>${k.name}<small></small></span><i></i>`); b.onclick = () => { if (G.B.side[sd].fallen || G.paused) return; if (G.aim === sd) { G.aim = -1; return; } if (!G.B.ready(sd)) { snd.play('no'); return; } if (k.aim) { G.aim = sd; snd.play('tap'); } else { act(sd, 's'); if (G.mode === 'online') snd.play('tap'); } }; };
  $('fol').onclick = () => { G.free = false; snd.play('tap'); cam(3); $('fol').hidden = true; };
  const news = e => { if (e.k === 'arrive') { say(e.side ? e.at === 'back' ? 'Another army!' : 'An ambush!' : e.at === 'far' ? 'Over the hill!' : 'Help is here!'); snd.play('roar'); } else if (e.k === 'wind') { say('The wind turns!'); } else if (e.k === 'cartlost') say('The caravan is lost!'); else if (e.k === 'through') say('The caravan is through!'); };
  const hudBattle = () => {
    if (G.ord && !canTell(G.ord)) choose(null); twist(); $('fol').hidden = !G.free; const B = G.B, a = B.power(0) / B.start[0], b = B.power(1) / B.start[1]; $('bar').querySelector('.b i').style.width = clamp(a, 0, 1) * 100 + '%'; $('bar').querySelector('.r i').style.width = clamp(b, 0, 1) * 100 + '%'; const t = B.t | 0; $('bar').querySelector('time').textContent = `${t / 60 | 0}:${String(t % 60).padStart(2, '0')}`;
    for (const [id, sd] of G.mode === 'duel' ? [['bskill', 0], ['rskill', 1]] : [['bskill', ME()]]) { const p = B.side[sd], el = $(id), cd = Math.max(0, p.cd), ok = B.ready(sd); el.classList.toggle('rdy', ok && G.aim !== sd); el.classList.toggle('aim', G.aim === sd); el.querySelector('i').style.transform = `scaleX(${p.fallen ? 1 : ok ? 0 : clamp(cd / SKILL[p.skill].cd, 0, 1)})`; el.querySelector('small').textContent = p.fallen ? TX`has fallen` : G.aim === sd ? TX`Tap the field` : ok ? TX`Ready` : Math.ceil(cd) + ' s'; }
    const n = B.sq.filter(s => s.side === ME() && s.n && s.o === 'reserve' && !s.meet).length; $('fbk').hidden = !G.fbk || B.side[ME()].backed || !!B.over; $('fbk').disabled = !B.canBack(ME()); $('res').hidden = !n; if (n) $('res').textContent = n > 1 ? TX`Send ${n} reserves` : TX`Send the reserve`;
  };
  $('res').onclick = () => { act(ME(), 'R'); snd.play('shout'); };
  $('fbk').onclick = () => { if (!G.paused && G.B.canBack(ME()) && act(ME(), 'f')) $('fbk').hidden = true; };
  $('spd').onclick = () => { G.speed = G.speed === 1 ? 2 : G.speed === 2 ? 4 : 1; $('spd').textContent = G.speed + 'x'; snd.play('tap'); };
  $('pau').onclick = () => { if (G.over) return; G.paused = !G.paused; $('pau').innerHTML = ic(G.paused ? 'play' : 'pause', G.paused); snd.play('tap'); };
  const cutIn = (sd, k) => { snd.play('roar'); if (STILL) { say(SKILL[k].name); return; } $('cut').innerHTML = `<div class="ln"></div><div class="ci ${sd ? 'r' : ''}"><div class="eyes">${orderSVG(k, sd)}</div><b class="out" data-t="${SKILL[k].shout}">${SKILL[k].shout}</b></div>`; G.slow = 1.05; clearTimeout(G.ct); G.ct = setTimeout(() => { $('cut').innerHTML = ''; }, 1270); };
  /* he shows himself */
  const terror = d => { if (navigator.vibrate) try { navigator.vibrate([60, 40, 260, 60, 120]); } catch { } const w = d.solo ? TX`ONE MAN!` : TX`DRAGON!`; if (STILL) { say(w); return; } if (G.ct && $('cut').querySelector('.dw')) return; clearTimeout(G.ct); G.ct = setTimeout(() => { if (G.B.over || G.scr !== 'battle') return; $('cut').innerHTML = `<div class="ln"></div><b class="dw ${d.solo ? 's' : ''}" style="--n:${w.length}">${w}</b>`; G.ct = setTimeout(() => { $('cut').innerHTML = ''; }, 1800); }, d.solo ? 120 : 320); };
  // leaving a battle
  const bkBattle = () => {
    if (G.over) return; if (G.mode === 'online') { const dead = !pal() || O.stall && now() - O.stall > 4000; sheet(`<h2>${dead ? TX`Your friend does not answer` : TX`Give up this battle?`}</h2><p>${dead ? TX`Maybe he left the game for a moment.` : TX`Then your friend wins it.`}</p><div class="foot"><button class="btn" id="lq">${dead ? TX`Leave` : TX`Give up`}</button><button class="btn y" id="ls" data-first><b>${dead ? TX`Keep waiting` : TX`Keep fighting`}</b></button></div>`); $('ls').onclick = closeSheet; $('lq').onclick = () => { closeSheet(); if (dead) leave(); else act(ME(), 'q'); }; return; }
    G.paused = true; sheet(`<h2>${TX`Leave this battle?`}</h2><div class="foot"><button class="btn" id="lq">${TX`Change formation`}</button><button class="btn y" id="ls" data-first><b>${TX`Keep fighting`}</b></button></div>`, { shut: () => { closeSheet(); G.paused = false; } }); $('ls').onclick = () => shut(); $('lq').onclick = () => { closeSheet(); again(); };
  };
  $('bk').addEventListener('click', e => { if (G.scr === 'battle') { e.stopImmediatePropagation(); bkBattle(); } }, true);

  /* ---------- after the battle: what decided it ---------- */
  const why = (B, me) => {
    const he = B.drgs.find(d => d.side === B.over.win); if (he) return [B.over.win === me ? { good: 1, text: he.solo ? TX`One man did it. Your army only had to watch.` : TX`The dragon did it. Your men only had to watch.` } : { good: 0, text: he.solo ? TX`One man. No army in this game can stop him. Ask your friend for a fair battle.` : TX`A dragon. No army in this game can stop him. Ask your friend for a fair battle.` }];
    const mine = B.sq.filter(s => s.side === me && !s.u.cargo), foes = B.sq.filter(s => s.side !== me), won = B.over.win === me, out = [], T = o => Object.values(o).reduce((a, b) => a + b, 0), nm = s => U[s.t].name;
    const add = (w, good, text) => out.push({ w, good, text }); const tot = mine.reduce((a, s) => a + T(s.st.took), 0) || 1, dealt = foes.reduce((a, s) => a + T(s.st.took), 0) || 1; const part = (L, f) => L.reduce((a, s) => a + f(s), 0);
    for (const s of mine) if (U[s.t].soft && !U[s.t].kite && (s.st.lost / s.n0 > .5 || s.st.routAt)) { const t = s.st.took, hand = (t.cut || 0) + (t.pierce || 0) + (t.crush || 0); if (hand / (T(t) || 1) > .55) { const by = Object.entries(s.st.from).sort((a, b) => b[1] - a[1])[0], front = mine.some(p => p !== s && !U[p.t].soft && !U[p.t].cmd && p.r < s.r && Math.abs(p.c - s.c) <= 1), who = by ? nm(B.sq[by[0]]) : TX`The enemy`; add(front ? 5 : 10, 0, front ? TX`${who} broke through to your ${nm(s)}. The line in front was too thin, or left a gap.` : TX`${who} reached your ${nm(s)}, and nobody stood in front of them.`); break; } }
    if (B.cart) { if (B.cart.n < 2) { const by = Object.entries(B.cart.st.from).sort((a, b) => b[1] - a[1])[0]; add(20, 0, by ? TX`${nm(B.sq[by[0]])} reached the caravan, and nobody was there to stop them.` : TX`The caravan was lost.`); } else if (won && B.cart.n) add(9, 1, TX`The caravan is through, with ${B.cart.n} of ${B.cart.n0} camels.`); }
    if (B.mod.king && won && B.side[1].fallen) add(20, 1, TX`Their commander fell after ${Math.round(B.side[1].fallen)} seconds, and the whole army ran.`); if (me === 0 && B.mod.rain && !won && part(mine, s => U[s.t].sk === 'arrow' || U[s.t].sk === 'bolt' ? 1 : 0) > 2) add(8, 0, TX`Your bows were wet. In the rain you need men who fight with their hands.`);
    const late = foes.filter(s => s.came && s.st.dealt > 0); if (late.length && !won && me === 0) { const d = part(late, s => s.st.dealt) / tot; if (d > .35) add(8, 0, TX`${Math.round(d * 100)}% of the damage to you came from men who were not there at the start.`); }
    const ms = mine.find(s => s.st.messed); if (ms) add(9, 0, TX`Your ${nm({ t: ms.st.messed })} ran back through your ${nm(ms)} and threw them into disorder.` + (U[ms.st.messed].direct ? ' ' + TX`Give them someone solid on both sides.` : U[ms.st.messed].soft ? ' ' + TX`Shooters belong behind the line.` : ''));
    const br = part(mine, s => s.st.braced); if (br >= 3) { const h = mine.filter(s => s.st.braced).sort((a, b) => b.st.braced - a.st.braced)[0]; add(8, 0, TX`Your ${nm(h)} rode straight into spears. Send swords at spearmen, and riders anywhere else.`); }
    const rear = part(mine, s => s.st.rear) / tot; if (rear > .2) { const h = mine.slice().sort((a, b) => b.st.rear - a.st.rear)[0]; add(6 + rear * 8, 0, TX`${Math.round(rear * 100)}% of the damage you took came from behind, most of it on this squad: ${nm(h)}. Guard that side, or keep a reserve.`); }
    const arr = part(mine, s => (s.st.took.arrow || 0) + (s.st.took.bolt || 0)) / tot; if (arr > .34) add(4 + arr * 6, 0, (knows('crossbow') ? TX`Arrows and bolts did ${Math.round(arr * 100)}% of the damage to you.` : TX`Arrows did ${Math.round(arr * 100)}% of the damage to you.`) + ' ' + (G.roster.includes('shield') ? TX`Shields in front, or riders at the shooters.` : TX`Give them less time to shoot.`));
    const stone = part(mine, s => s.st.stone); if (stone > 7) add(6, 0, TX`Stones hit ${stone} of your men. Leave empty squares between squads.`);
    if (B.side[me].fallen) { const t = Math.round(B.side[me].fallen); add(7, 0, TX`${cname(B.side[me].cmd.t, me)} fell after ${t} seconds, and every squad lost courage.`); }
    const bl = mine.find(s => s.u.direct && s.st.blind > 25 && s.ammo > s.u.ammo * .6); if (bl) add(6, 0, TX`Your ${nm(bl)} hardly shot: friends stood in the way.`);
    const idle = mine.filter(s => s.t !== 'banner' && !U[s.t].heal && !U[s.t].cmd && s.st.dealt < 60 && s.n === s.n0); if (idle.length && !won) add(4, 0, TX`Your ${nm(idle[0])} never really fought. Too far back, or held too long.`);
    const armor = mine.filter(s => s.t === 'archer').reduce((a, s) => a + s.st.dealt, 0), kn = foes.filter(s => U[s.t].arm === 'heavy' && !U[s.t].cmd).length; if (kn >= 2 && mine.filter(s => s.t === 'archer').length >= 2 && armor < dealt * .16 && !won) add(5, 0, TX`Arrows bounce off plate armour. Crossbows and axes open it.`);
    const fb = part(foes, s => s.st.braced); if (fb >= 3) add(8, 1, TX`Your spears stopped ${fb} charging horses.`);
    const fr = part(foes, s => s.st.rear) / dealt; if (fr > .2) add(5 + fr * 8, 1, TX`${Math.round(fr * 100)}% of the damage you did came from behind. That is how battles are won.`);
    const sh = part(mine, s => U[s.t].range ? s.st.dealt : 0) / dealt; if (sh > .3) add(4 + sh * 5, 1, TX`Your shooters did ${Math.round(sh * 100)}% of the damage, because somebody kept the enemy away from them.`);
    const fs = part(foes, s => s.st.stone); if (fs > 7) add(6, 1, TX`Your stones hit ${fs} men. They stood too close together.`);
    const sp = part(mine, s => s.t === 'shield' ? s.st.stopped : 0); if (sp > 1500) add(4.5, 1, TX`Your shield-bearers caught most of what was thrown at them.`);
    if (B.side[1 - me].fallen) add(6, 1, TX`The commander of the other army fell, and his men lost heart.`);
    const ch = mine.filter(s => U[s.t].charge > 60).sort((a, b) => b.st.dealt - a.st.dealt)[0]; if (ch && ch.st.dealt > dealt * .2) add(5, 1, TX`Your ${nm(ch)} alone did ${Math.round(ch.st.dealt / dealt * 100)}% of the damage.`);
    const pct = v => Math.round(v * 100) + '%', sum = (L, k) => part(L, s => s.st[k] || 0), ball = part(mine, s => s.st.took.ball || 0) / tot; if (ball > .22) add(4 + ball * 8, 0, TX`Their guns did ${pct(ball)} of the damage to you. Reach them while they are loading.`);
    if (sum(foes, 'pinned') >= 9) add(6, 0, TX`Their javelins stuck in ${sum(foes, 'pinned')} of your shields. Those shields were useless after that.`); if (sum(mine, 'pinned') >= 9) add(6, 1, TX`Your javelins stuck in ${sum(mine, 'pinned')} of their shields. Those men had to fight without.`);
    if (sum(foes, 'spoiled') >= 14) add(7, 0, TX`Your horses did not want to go near the red camels, so they never really charged.`); if (sum(mine, 'spoiled') >= 14) add(6.5, 1, TX`Their horses smelled your camels, lost their courage and never really charged.`);
    const bn = sum(mine, 'burnt') / dealt, bf = sum(foes, 'burnt') / tot, ow = sum(mine, 'own'); if (bn > .14) add(4 + bn * 8, 1, TX`Your smoke did ${pct(bn)} of the damage to them.`); if (bf > .14) add(4 + bf * 8, 0, TX`Their smoke did ${pct(bf)} of the damage to you. Leave empty squares between squads, and do not stand still in it.`); if (ow > 330 && ow > tot * .07) add(6, 0, TX`Your own smoke hit your own men. It belongs behind a line that holds, not behind one that runs forward.`);
    if (sum(mine, 'shy') >= 3) add(6.5, 1, TX`The noise of your guns frightened their animals.`); if (sum(foes, 'shy') >= 3) add(6, 0, TX`The noise of their guns frightened your animals. Keep riders away from guns, or send them in from behind.`);
    if (sum(mine, 'saved') >= 5) add(6, 1, TX`Your surgeons put ${sum(mine, 'saved')} wounded men back on their feet.`); if (sum(foes, 'saved') >= 7) add(4.5, 0, TX`Their surgeons put ${sum(foes, 'saved')} wounded men back on their feet. Riders can reach them.`);
    if (sum(mine, 'over') > dealt * .16) add(6, 1, TX`Your pikemen fought over the shoulders of the men in front of them.`); if (sum(foes, 'over') > tot * .2) add(6, 0, TX`Their pikes hit your men before your men could hit back. Go at pikes from the side, or shoot them.`);
    const rk = sum(mine, 'rkt') / dealt, rf = sum(foes, 'rkt') / tot; if (rk > .14) add(5 + rk * 6, 1, TX`Your rockets did ${pct(rk)} of the damage in a few seconds.`); if (rf > .14) add(5 + rf * 6, 0, TX`Their rockets did ${pct(rf)} of the damage to you in a few seconds. Do not walk in one thick crowd.`);
    const hk = sum(mine, 'hooked'), hf = sum(foes, 'hooked'), sk = B.stakes.filter(k => k.side === me).reduce((a, k) => a + (k.hits || 0), 0), kf = B.stakes.filter(k => k.side !== me).reduce((a, k) => a + (k.hits || 0), 0); if (hk >= 6) add(6, 1, TX`Your hook men pulled down ${hk} shields.`); if (hf >= 6) add(6, 0, TX`Their hook men pulled down ${hf} of your shields. Swordsmen get past the long poles.`); if (sk >= 3) add(7, 1, TX`${sk} horses ran into your stakes.`); if (kf >= 3) add(8, 0, TX`${kf} of your horses ran into their stakes. Leave that way to men on foot.`);
    const dry = mine.filter(s => s.t === 'archer' && s.ammo < 1); if (dry.length > 1 && !won) add(5, 0, TX`Your archers ran out of arrows. Somebody else has to finish the fight.`);
    const g = out.filter(x => x.good).sort((a, b) => b.w - a.w), bad = out.filter(x => !x.good).sort((a, b) => b.w - a.w), r = won ? [...g.slice(0, 2), ...bad.slice(0, 1)] : [...bad.slice(0, 2), ...g.slice(0, 1)]; if (!r.length) r.push({ good: won, text: won ? TX`A fair fight, and your men held longer.` : TX`No single mistake: their mix of troops fitted yours better. Look at what each of their squads is weak against.` }); return r;
  };
  const finish = () => {
    const B = G.B, win = B.over.win, duel = G.mode === 'duel', net = G.mode === 'online' && O, won = win === ME(), far = reached(), lf = B.power(0) / B.start[0], L = G.mode === 'camp' ? LEVELS[G.lv - 1] : null, st = won ? 1 + (lf >= (L && L.st ? L.st[0] : .35)) + (lf >= (L && L.st ? L.st[1] : .6)) : 0; if (L && st > (save.stars[L.n] || 0)) { save.stars[L.n] = st; keep(); }
    if (net) { O.score[win]++; phase('end'); O.go = 0; } const me = duel ? win : ME(), lost = sd => B.men.filter(m => m.side === sd && !m.u.cargo && (m.dead || m.fled || m.s.state === 'rout')).length, best = B.sq.filter(s => s.side === me && !U[s.t].cmd && !s.u.cargo).sort((a, b) => b.st.dealt / (U[b.t].cost + 60) - a.st.dealt / (U[a.t].cost + 60))[0], nx = L && won && LEVELS[L.n], soon = nx && nx.n > far ? arrivals(nx.n) : []; G.scr = 'result'; $('ctl').hidden = true; $('say').innerHTML = '';
    const brk = G.t - (G.rest || 0) > 1800; if (brk) G.rest = G.t;
    sheet(`${brk ? `<p class="fact"><b>${TX`Half an hour of play`}</b>${TX`Rest your eyes for a moment, and look at the time. Prayer comes first.`}</p>` : ''}<div class="res ${duel ? (win ? 'lose' : 'win') : won ? 'win' : 'lose'}"><h2>${duel ? (win ? TX`Red wins` : TX`Blue wins`) : won ? TX`Victory` : TX`Defeat`}</h2>${L && won ? stars(st) : ''}</div>${net ? score() : ''}${L && won ? '<p class="sv" id="svd" role="status"></p>' : ''}${L && won && st < 3 ? `<p>${st === 1 ? TX`Save more of your army for more stars.` : TX`One more star if you lose even fewer men.`}</p>` : ''}<div class="num"><div><b>${lost(0)}</b>${TX`Blue men out of the fight`}</div><div><b>${lost(1)}</b>${TX`Red men out of the fight`}</div><div><b>${Math.round(B.over.t)} s</b>${TX`battle time`}</div></div><h3>${TX`What decided it`}</h3><ul class="why">${why(B, me).map(w => `<li class="${w.good ? 'g' : ''}">${ic(w.good ? 'ok' : 'warn')}<span>${w.text}</span></li>`).join('')}</ul>${soon.length ? `<div class="new soon">${cv(soon[0], 0, 1)}<span><b>${TX`Something new is waiting in battle ${nx.n}.`}</b> ${TEASE[soon[0]]}</span></div>` : B.drgs.some(d => d.side === win) ? (t => `<div class="new">${cv(t, win)}<span><b>${U[t].name}.</b> ${U[t].line}</span></div>`)(B.drgs.find(d => d.side === win).solo ? 'solo' : 'dragon') : best ? `<div class="new">${cv(best.t, me)}<span><b>${TX`Best squad: ${name(best.t)}.`}</b>${TX` ${best.st.kills} enemies beaten, ${best.st.lost} men lost.`}</span></div>` : ''}${G.rec && G.rec.args ? `<button class="btn wide" id="rf">${ic('play', 1)}${TX`Watch the film`}</button>` : ''}<div class="foot"><button class="btn ${nx ? '' : 'y'}" id="ra" ${nx ? '' : 'data-first'}>${nx ? TX`Play again` : `<b>${TX`Change formation`}</b>`}</button>${nx ? `<button class="btn y" id="rn" data-first><b>${TX`Next battle`}</b></button>` : `<button class="btn" id="rm">${L ? TX`All battles` : TX`New battle`}</button>`}</div>`, { shut: null });
    if ($('rf')) $('rf').onclick = () => { snd.wake(); snd.play('tap'); filmGo(); };
    $('ra').onclick = () => { snd.play('tap'); if (duel) curtain(0); else again(); }; if ($('rn')) $('rn').onclick = () => { snd.play('tap'); level(L.n + 1); }; if ($('rm')) $('rm').onclick = () => { snd.play('tap'); L ? openList() : duel ? openDuel() : openQuick(); };
    if (net) { $('ra').innerHTML = `<b>${TX`Next battle`}</b>`; $('ra').onclick = () => { snd.play('tap'); closeSheet(); if (!O) toMenu(); else if (O.host) openRoom(); else { hall(); look2(); } }; $('rm').textContent = TX`Leave`; $('rm').onclick = () => { snd.play('tap'); closeSheet(); if (O) leave(); else toMenu(); }; return; }
    if (duel) $('ra').innerHTML = `<b>${TX`Rematch`}</b>`; saved(Save.state);
  };

  /* ---------- the film of the battle (film.js is the director) ---------- */
  let FM = null, REC = null, VID = null;
  const filmGo = video => {
    const R0 = G.rec, old = FM ? FM.old : G.B, end = Math.round(old.over.t * 30), [armies, auto, seed] = JSON.parse(R0.args); $('sheet').hidden = $('veil').hidden = true; $('hud').hidden = true; $('fnd').hidden = true; $('cut').innerHTML = $('say').innerHTML = ''; clearTimeout(G.ct);
    FM = { old, acts: R0.acts, a: 0, shots: Film.plan(R0.log, end, ME(), seed, G.B.sq.filter(s => s.u.cmd).length > 1), P: Film.peaks(R0.log), rate: 1, q: FM ? FM.q : [S.q, S.lite], i: 0, m: {}, acc: 0, black: 1, end, view: [G.free, G.film] }; start(armies, auto, seed, 1); G.scr = 'film'; STILL = false; G.free = false; G.film = {}; G.wait = 0; if (G.B.drgs.length) FM.shots = [{ k: 'all', a: 0, b: end + 130, me: ME(), sd: 1 }]; // with a guest on the field the camera tells his story by itself
    S.stuck.length = S.parts.length = S.rings.length = S.texts.length = S.gh.length = S.sk.length = 0; S.shake = 0; S.sum = 0; S.rich = true; S.q = 1; S.lite = false; S.size(S.w, S.h); const L = LV(), t = $('ftx'); FM.title = L ? TX`Battle ${L.n}` + '\n' + tr(L.name) : 'Battle Lines'; t.innerText = t.dataset.t = FM.title; t.classList.add('on'); FM.tt = 2.4; $('fsk').innerHTML = ic('close'); $('film').hidden = false; $('frc').hidden = !video; $('frc').textContent = TX`Filming`; snd.play('ready'); if (video) roll();
  };
  const filmEnd = () => { if (!FM) return; cutRec(1); G.B = FM.old; [G.free, G.film] = FM.view; [S.q, S.lite] = FM.q; S.size(S.w, S.h); FM = null; STILL = CALM; S.rich = false; S.see = null; S.speed = 0; S.R.cine = null; S.R.focus = null; S.near = 0; S.lone = null; $('film').hidden = true; if (G.scr === 'film') { G.scr = 'result'; $('hud').hidden = false; $('sheet').hidden = $('veil').hidden = false; S.texts.length = S.parts.length = 0; const c = G.B.sq.find(s => s.n && s.side === G.B.over.win); S.to({ T: [c ? c.cx : 0, 2, c ? c.cz : 0], yaw: (ME() ? Math.PI : 0) + .3, pitch: .4, d: 48, fov: .62, ox: 0, oy: .3 }, 0); } };
  $('fsk').onclick = () => { snd.play('tap'); filmEnd(); };
  const canFilm = () => Save.where !== 'claude' && typeof MediaRecorder === 'function' && !!HTMLCanvasElement.prototype.captureStream;
  /* the end of the film: again, or a video of it to send to a friend */
  const filmMenu = note => {
    const el = $('fnd'); html(el, `${note ? `<p>${note}</p>` : ''}${VID ? `<button class="btn y" id="fsh"><b>${TX`Share the video`}</b></button>` : ''}<div class="two"><button class="btn" id="fag">${TX`Watch again`}</button>${canFilm() && !VID ? `<button class="btn" id="fvd">${TX`Make a video`}</button>` : `<button class="btn" id="fcl">${TX`Close`}</button>`}</div>`); el.hidden = false; $('frc').hidden = true;
    $('fag').onclick = () => { snd.play('tap'); filmGo(); }; if ($('fcl')) $('fcl').onclick = () => { snd.play('tap'); filmEnd(); }; if ($('fvd')) $('fvd').onclick = () => { snd.wake(); snd.play('tap'); filmGo(1); };
    if ($('fsh')) $('fsh').onclick = async () => { const f = VID; if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); };
  };
  /* both canvases, the bars and the title are drawn on a third one, and that one is recorded */
  const roll = () => {
    VID = null; try {
      const p = S.w / S.h, W = p < 1 ? 720 : 1280, H = Math.min(1280, Math.round(W / p / 2) * 2), c = document.createElement('canvas'); c.width = W; c.height = H; const st = c.captureStream(30); for (const t of snd.tap()) st.addTrack(t); const type = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) || '', r = new MediaRecorder(st, type ? { mimeType: type, videoBitsPerSecond: 8e6 } : {}), bits = [];
      REC = { c, x: c.getContext('2d', { alpha: false }), r, W, H }; r.ondataavailable = e => { if (e.data && e.data.size) bits.push(e.data); }; r.onstop = () => { const drop = REC && REC.r === r ? REC.drop : r.drop; if (REC && REC.r === r) REC = null; st.getVideoTracks().forEach(t => t.stop()); if (drop) return; const m = (r.mimeType || type).split(';')[0] || 'video/mp4', b = new Blob(bits, { type: m }); if (b.size > 2e4) VID = new File([b], 'battle-lines.' + (m.includes('webm') ? 'webm' : 'mp4'), { type: m }); if (FM) filmMenu(VID ? TX`The video is ready.` : TX`The video did not work on this device. You can record your screen instead.`); }; r.onerror = () => cutRec(); r.start(1000);
    } catch { REC = null; FM.noRec = 1; $('frc').hidden = true; }
  };
  const cutRec = drop => { if (!REC) return; REC.drop = REC.r.drop = drop; try { if (REC.r.state !== 'inactive') REC.r.stop(); } catch { REC = null; } };
  const print = () => {
    if (!REC || !FM || FM.done) return; const { x, W, H } = REC, b = Math.round(H * .095), f = Math.min(W * .09, 66); x.drawImage($('gl'), 0, 0, W, H); x.drawImage($('ov'), 0, 0, W, H); wipe(x, W, H); x.fillStyle = '#0b0912'; x.fillRect(0, 0, W, b); x.fillRect(0, H - b, W, b); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.fillStyle = '#fff'; x.font = `400 ${b * .3}px "Dela Gothic One",sans-serif`; x.fillText('Battle Lines', W / 2, H - b / 2);
    if (FM.tt > 0 && FM.title) { x.globalAlpha = Math.min(1, FM.tt * 3); x.font = `400 ${f}px "Dela Gothic One",sans-serif`; FM.title.split('\n').forEach((q, i) => { const y = H * .23 + i * f * 1.1, k = Math.min(1, W * .9 / (x.measureText(q).width + f * .3)); x.save(); x.translate(W / 2, y); x.scale(k, k); x.lineWidth = f * .26; x.strokeStyle = '#171326'; x.strokeText(q, 0, 0); x.fillStyle = '#fff'; x.fillText(q, 0, 0); x.restore(); }); x.globalAlpha = 1; }
  };
  /* between two shots a slanting panel sweeps across the picture, with stripes in the colour of one army */
  const wipe = (x, W, H) => { const F = FM, v = clamp(F.black, 0, 1); if (v <= 0) return; const s = H * .32, L = W + s * 2.6, a = F.in ? -s * 1.3 : -s * 1.3 + L * (1 - ease(v)), b = F.in ? -s * 1.3 + L * ease(v) : W + s * 1.3, P = (l, r, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(l + s, 0); x.lineTo(r + s, 0); x.lineTo(r, H); x.lineTo(l, H); x.fill(); }, k = W * .05, c = F.i & 1 ? '#ee2f38' : '#2f6bff'; P(a - s, b, '#0b0912'); const e = F.in ? b : a - s, d = F.in ? 1 : -1; P(...(d > 0 ? [e, e + k] : [e - k, e]), c); P(...(d > 0 ? [e + k, e + k * 1.4] : [e - k * 1.4, e - k]), '#fff'); };
  /* one picture of the film: move time and the camera. Between two shots the battle runs on in the dark */
  const roller = dt => {
    const F = FM, B = G.B, one = quiet => { while (F.a < F.acts.length && F.acts[F.a][0] <= B.tick) { const [, sd, a] = F.acts[F.a++]; carry(sd, a); } for (const m of B.men) { m.px = m.x; m.pz = m.z; m.pyaw = m.yaw; } B.step(DT); if (B.ev.length) { if (!quiet) { S.events(B.ev); snd.hear(B.ev); } B.ev.length = 0; } };
    if (F.tt > 0 && (F.tt -= dt) <= 0) $('ftx').classList.remove('on'); let s = F.shots[F.i]; if (!s) return;
    if (B.tick < s.a) { F.in = 1; F.black = Math.min(1, F.black + dt * 7); if (F.black >= 1 || F.i === 0) { const t = performance.now(); while (B.tick < s.a && performance.now() - t < 11) one(1); if (B.tick >= s.a) { S.parts.length = S.rings.length = S.texts.length = 0; S.shake = 0; } } if (B.tick < s.a) return; }
    F.in = 0; F.black = Math.max(0, F.black - dt * 6); const now = B.tick + G.al - 1; F.rate = Film.pace(s, now, F.P); { const d = B.drgs.find(d => d.solo && d.m === 'back'); if (d) F.rate = Math.min(F.rate, .72); } F.acc += dt * .86 * F.rate; let n = 0; while (F.acc >= DT && n++ < 4) { one(); F.acc -= DT; } if (n >= 4) F.acc = 0; G.al = clamp(F.acc / DT, 0, 1);
    if (B.over) for (const m of B.men) if (m.side === B.over.win && !m.dead && m.s.state !== 'rout') m.ch = Math.min(1, (m.ch || 0) + dt * 1.5);
    const tk = B.tick + G.al - 1, u = clamp((tk + 1 - s.a) / (s.b - s.a), 0, 1), w = wide(), nr = Film.near(s, tk, F.P), rush = clamp((F.rate - .95) / .8, 0, 1); let sharp = .8; F.lean = (F.lean || 0) + ((s.sd || 1) * (.03 + .13 * nr) - (F.lean || 0)) * (1 - Math.exp(-dt * 7));
    // the moment itself: two pictures in ink and paper, once
    const hit = s.k === 'all' ? F.P.find(t => t % 1 === 0 && tk >= t && tk < t + 2) : s.k !== 'thick' && s.t !== undefined && tk >= s.t && tk < s.t + 3 ? s.t : undefined; if (hit !== undefined && F.last !== hit) { F.last = hit; F.imp = .11; } if (F.imp > 0) F.imp -= dt;
    const place = c => { const y0 = landH(G.land, c.x, c.z), D = c.d * (s.k === 'fly' || s.k === 'hero' ? 1 : 1 - .36 * ease(nr) * (s.k === 'all' ? .7 : 1)), ex = c.x + Math.sin(c.yaw) * Math.cos(c.pitch) * D, ez = c.z + Math.cos(c.yaw) * Math.cos(c.pitch) * D, lift = Math.max(0, landH(G.land, ex, ez) + 1.2 - (y0 + c.y + Math.sin(c.pitch) * D)); S.to({ T: [c.x, y0 + c.y, c.z], yaw: c.yaw, pitch: Math.min(1, c.pitch + lift / D), d: D, fov: .7, ox: 0, oy: 0 }, 0); };
    if (s.k === 'all') {
      const d = B.drgs.find(d => d.solo && (d.m === 'duel' || d.m === 'hold' && d.n !== 2)); S.near = 0; S.lone = null; S.see = null; const air = B.drgs.find(d => d.solo && (d.m === 'coil' || d.m === 'leap' || d.m === 'drop' || d.m === 'hold' && d.n === 2));
      if (air) { // up with him, seen from below, and down again
        const al = G.al, x = air._x + (air.x - air._x) * al, z = air._z + (air.z - air._z) * al, h = air._h + (air.h - air._h) * al, m = F.m; if (m.ay === undefined) m.ay = air.yaw + Math.PI - .75; m.ay += dt * .22; S.near = .4; S.see = [x, z]; sharp = .7; place({ x, y: 1.9 + h, z, yaw: m.ay, pitch: h > .3 ? -.24 * Math.min(1, h / 7) : .13, d: (w ? 11 : 14) + (h > .3 ? 0 : air.m === 'coil' ? -1 : 4) }); m.x = undefined;
      } else if (d) { // close to him, always moving, and right beside him when time stops
        const al = G.al, x = d._x + (d.x - d._x) * al, z = d._z + (d.z - d._z) * al, m = F.m, k = 1 - Math.exp(-dt * (4 + 10 * nr)); if (m.x === undefined || Math.hypot(m.x - x, m.z - z) > 26) { m.x = x; m.z = z; m.y = d.yaw + 2.4; } m.x += (x - m.x) * k; m.z += (z - m.z) * k; m.y += dt * (.55 - .3 * nr); S.near = .42; S.see = [m.x, m.z]; sharp = .85; place({ x: m.x, y: 1.9, z: m.z, yaw: m.y, pitch: .17 - .08 * nr, d: (w ? 13.5 : 16) - 1.5 * nr });
      } else if (!film(B)) { const L = B.sq.filter(q => q.n), x = L.reduce((a, q) => a + q.cx, 0) / (L.length || 1), z = L.reduce((a, q) => a + q.cz, 0) / (L.length || 1); S.to({ T: [x, 1.6, z], yaw: (ME() ? Math.PI : 0) + .5 + Math.sin(u * 5) * .35, pitch: .34, d: w ? 44 : 54, fov: .7, ox: 0, oy: 0 }, 2.5); F.m.x = undefined; sharp = .5; } else { F.m.x = undefined; sharp = .7; }
    } else { S.near = s.k === 'line' ? .3 : s.k === 'win' ? .4 : s.k === 'fly' ? .55 : s.k === 'hero' ? .6 : .5; if (s.k === 'hero') sharp = 1.25; const c = Film.look(s, u, B, F.m, w, dt, G.al); place(c); S.see = s.k === 'hero' || s.k === 'fly' || s.k === 'fallen' ? [c.x, c.z] : null; }
    S.cam.roll = F.lean; S.speed = CALM ? 0 : Math.max(rush * .55, (nr - .5) * 1.5); const zd = S.cam.d; S.R.focus = [.45, .16, .9]; S.R.cine = { dof: [zd, sharp, Math.max(1, zd * .05), 700], fx: [rush * .017, CALM ? 0 : .002 + .011 * nr, CALM || !(F.imp > 0) ? 0 : F.imp > .055 ? 1 : 2, 1] };
    if (s.k === 'win' && !F.won && u > .16 || s.k === 'all' && !F.won && B.over) { F.won = 1; const t = $('ftx'); F.title = G.mode === 'duel' ? B.over.win ? TX`Red wins` : TX`Blue wins` : B.over.win === ME() ? TX`Victory` : TX`Defeat`; t.innerText = t.dataset.t = F.title; t.classList.add('on'); F.tt = 9; snd.play(G.mode === 'duel' || B.over.win === ME() ? 'win' : 'lose'); }
    if (u >= 1) { if (F.i < F.shots.length - 1) { F.i++; F.m = {}; if (F.shots[F.i].a <= B.tick + 1) F.black = 0; } else if (!F.done) { F.hold = (F.hold || 0) + dt; if (F.hold > .5) { F.done = 1; if (REC) cutRec(); else filmMenu(F.noRec ? TX`The video did not work on this device. You can record your screen instead.` : ''); } } }
  };

  /* ---------- troop book ---------- */
  const bar = (n, v) => `<span>${n}</span><u><i style="width:${Math.round(clamp(v, .04, 1) * 100)}%"></i></u>`;
  const foesText = l => [...l.filter(knows).map(k => U[k].name), ...l.filter(k => !knows(k)).map(() => '???')].join('<br>');
  const secret = t => { // one of the next ones: its shadow moves, that is all
    sheet(`<div class="det"><canvas id="pv" class="sh" width="300" height="340" data-t="${t}" data-dark data-ok></canvas><div><h2>???</h2><p style="margin:8px 0 0;font-weight:700">${whenText(t)}.</p></div></div><p>${TEASE[t]}</p><div class="foot"><button class="btn y" id="tcl" data-first><b>${TX`Close`}</b></button></div>`); $('tcl').onclick = () => { snd.play('tap'); closeSheet(); }; G.prev = { t, sd: 0, k: 0, dark: 1 }; drawPrev(0);
  };
  const troop = (t, sd = 0) => {
    const u = U[t], f = { none: 1, light: 1.12, medium: 1.45, heavy: 2.3, beast: 1.4, wood: 1 }[u.arm], pw = u.might ? u.might * 235 : u.range ? u.shot * (u.siege ? 5 : u.men) / u.load * .55 : u.dmg * (u.area ? 4 : u.men) / u.every * (u.charge > 60 ? 1.5 : 1);
    sheet(`<div class="det"><canvas id="pv" width="300" height="340"></canvas><div><h2>${u.cmd ? cname(t, sd) : u.name}</h2><p style="margin:4px 0 8px;font-weight:700">${u.cmd ? (sd ? TX`Red commander` : u.title) : TX`${u.cost} gold` + (u.men > 1 ? ', ' + count(u) : '')}</p><div class="st">${bar(TX`Attack`, pw / 235)}${bar(TX`Toughness`, u.hp * (u.cmd ? 1 : u.men) * f * (1 + u.block[0] * .7) / 3300)}${bar(TX`Speed`, u.speed / 7.6)}${bar(TX`Courage`, Math.min(u.cour, 100) / 100)}${u.range ? bar(TX`Reach`, Math.min(1, u.range / 58)) : ''}</div></div></div><p>${u.line}</p>${u.cmd ? `<p><b>${SKILL[u.skill].name}:</b> ${SKILL[u.skill].desc}</p><p>${u.passive}</p>` : `<p><b>${TX`Where to put them:`}</b> ${u.place}</p><div class="vs"><div><b>${TX`Strong against`}</b>${u.goodT || foesText(u.good)}</div><div><b>${TX`Weak against`}</b>${u.badT || foesText(u.bad)}</div></div>`}<div class="foot"><button class="btn y" id="tcl" data-first><b>${TX`Close`}</b></button></div>`); $('tcl').onclick = () => { snd.play('tap'); closeSheet(); }; G.prev = { t, sd, k: 0 }; drawPrev(0);
  };
  const drawPrev = dt => { const p = G.prev, c = $('pv'); if (!p || !c) return; p.k += dt; const u = U[p.t], cyc = p.k % 3.2, run = cyc < 1.5 ? 1 : 0, at = cyc > 1.9 && cyc < 2.5 ? (cyc - 1.9) / .6 : 0, x = c.getContext('2d'), z = c.width / 300; x.clearRect(0, 0, c.width, c.height); x.drawImage(S.thumb(p.t, p.sd, 160 * z, { yaw: .55 + Math.sin(p.k * .5) * .5, ph: p.k * (u.horse || u.beast ? 9 : 10), wa: STILL || u.siege ? 0 : run * .9, at: STILL ? 0 : at, aim: u.range && !u.siege ? (run ? 0 : 1) : run ? 0 : 1, t: p.k + 1 }), 0, 24 * z, 300 * z, 300 * z); if (p.dark) shade(x, c.width, c.height); };
  const B2 = (cap, good, rows) => `<figure class="${good ? 'g' : ''}"><table><tbody>${rows.map(r => `<tr>${[...r].map(ch => `<td>${LET[ch] ? cv(LET[ch], ch === ch.toUpperCase() && !'L'.includes(ch) ? 1 : 0) : ''}</td>`).join('')}</tr>`).join('')}</tbody></table><figcaption>${tr(cap)}</figcaption></figure>`;
  /* [battle from which it is shown, title, text, pictures] */
  const RULES = [
    [1, 'One army does not win every battle', () => knows('shield') ? TX`Archers shoot only half as well at an enemy who is already fighting your men, because they have to aim over friends. From the side or from behind they can shoot freely. Arrows run out, iron hardly notices them, and shield-bearers stop a lot but kill little. Look at what stands opposite you, then choose.` : TX`Archers shoot only half as well at an enemy who is already fighting your men, because they have to aim over friends. From the side or from behind they can shoot freely. And every archer has only so many arrows. Look at what stands opposite you, then choose.`, () => ''],
    [1, 'A mixed army is cheaper', 'Three squads of one kind cost the normal price. The fourth costs a quarter more, the fifth half as much again, and so on. Good men of one craft are hard to find. So an army of many different troops is bigger than an army of one or two.', () => ''],
    [1, 'The front line protects everyone else', 'Enemies fight whoever they meet first. Put men who can take a beating in line 1, and shooters behind them. Archers in front die, and when they run they crash into your own line and throw it into disorder.', () => B2('Archers in front', 0, ['aaa', 'sss']) + B2('Archers behind', 1, ['sss', 'aaa'])],
    [1, 'It is only a game', 'Play a little, not for hours. Stop when it is time to pray, and never play for money. Blue and Red are two teams, not two peoples. And real victory comes only from Allah, not from a clever plan.', () => ''],
    [2, 'Spears stop horses', 'A rider who charges into the front of spearmen is finished. It works best when the spearmen stand still, so order them to hold. From the side or from behind, spears do nothing special.', () => B2('Wings open', 0, ['ppp', 's.s']) + B2('Wings closed', 1, ['psp', '.s.'])],
    [2, 'You can change your mind', 'Tap one of your squads during the battle to give it a new order. Time slows down while you choose. Squads on Hold also think for themselves: when the squad beside them is losing, and nobody is coming for them, they go and help.', () => ''],
    [3, 'Use the ground', 'On a hill men hit harder and archers shoot further. Mud slows everyone and stops charges. In the woods, half of all arrows hit a tree.', () => ''],
    [4, 'Arrows fly over, bolts do not', 'Archers shoot high over their friends. Crossbowmen shoot straight and need an open lane, but their bolts go through plate armour.', () => B2('Blocked', 0, ['sss', 'ccc']) + B2('Open lanes', 1, ['csc', 'hsh'])],
    [4, 'Iron makes a man tired', 'Men in plate are the strongest fighters, but not for long. After a few seconds of hard fighting their blows come slower and slower. Hold them with shields until they are tired, then send fresh men. And do not send your own iron men too early.', () => ''],
    [4, 'Friends stand in the way', 'A squad cannot walk through the squad in front of it. A second line is a reserve: it steps in when the first line breaks. Slow troops in front hold up fast troops behind.', () => B2('Fast behind slow', 0, ['hhh', 'xxx']) + B2('Side by side', 1, ['xhx', '.x.'])],
    [5, 'Hit them from behind', 'A blow from behind does 65% more damage and scares twice as much. Riders with the order "Around left" or "Around right" ride along the edge and come back behind the enemy.', () => B2('Head on', 0, ['rsr', '.s.']) + B2('Around the edge', 1, ['r.r', 'sss'])],
    [5, 'Horses need free ground', 'A charge needs about two squares of free ground to reach full force. Behind your own men, in mud or in the woods there is no charge, only a big target.', () => B2('Stuck', 0, ['sss', 'r.r']) + B2('Free', 1, ['rss', '..s'])],
    [5, 'Spread out, or pack together?', () => knows('elephant') ? TX`Close together, your squads guard each other's sides. But catapults and elephants hit everything in a circle. Against those, leave empty squares.` : TX`Close together, your squads guard each other's sides. But a catapult hits everything in a circle. Against that, leave empty squares.`, () => B2('Against stones', 0, ['sss', 'sss']) + B2('Against stones', 1, ['s.s', '.s.'])],
    [6, 'Courage runs out before men do', 'Every squad runs when it has lost too much courage. Losses, blows from behind, big charges and friends who run all cost courage. Near the commander or a banner guard it lasts longer, and squads that ran can come back.', () => B2('Alone', 0, ['lll', '...']) + B2('With a banner', 1, ['lsl', '.b.'])],
    [8, 'Keep something back', 'A fresh squad that arrives when everyone else is tired can turn a battle. Choose "When I tap" for one or two squads, and tap them during the battle when you see where they are needed.', () => B2('All in', 0, ['rsr', 'sss']) + B2('With a reserve', 1, ['sss', '.r.'])],
    [8, 'An order has two parts', 'What they do, and when they start. "Around left" together with "When I tap" keeps riders out of sight until you send them. "Lines meet" does it for you, at the moment when Red is busy.', () => B2('All at once', 0, ['rsr', 'sss']) + B2('Riders wait', 1, ['sss', 'r.r'])],
    [8, 'Pretend to run', 'Fall back works once per battle. Your foot soldiers run back, Red follows and loses its order, then your men turn round and hold. Red squads with the order Hold do not fall for it. Without archers or riders behind you it only costs you men.', () => B2('Nobody behind', 0, ['sss', '...']) + B2('A trap', 1, ['sss', 'aaa', 'r.r'])],
    [9, 'Give them something to shoot at', 'Slingers are cheap and hard to hit, and every archer on the other side wants to hit them. While they draw the arrows, the rest of your army walks up in peace. Scouts catch them quickly.', () => B2('Arrows hit your line', 0, ['s.s', 'aaa']) + B2('Arrows hit nothing', 1, ['dsd', 'aaa'])],
    [11, 'Take the shield away first', 'Hook men pull shields down, and a shield that is down protects nobody any more. Then your archers can do their work. Hooks also pull riders out of the saddle, but swordsmen get past the long poles.', () => B2('Arrows at shields', 0, ['sss', 'aaa']) + B2('Hooks first', 1, ['vsv', 'aaa'])],
    [21, 'Walk behind a wall', 'A rolling wall stops nearly every arrow and bolt for the squads behind it. It is slow and cannot fight, so it only helps men who have to cross open ground. Stones and axes break it.', () => B2('In the open', 0, ['kxk', '...']) + B2('Behind walls', 1, ['n.n', 'xkx'])],
    [13, 'Horses cannot stand camels', 'Within about two squares of a camel every horse slows down, loses courage and never reaches full speed. Put camels where their riders will come, and keep your own riders away from red ones.', () => B2('Alone', 0, ['s.s', '...']) + B2('Camels nearby', 1, ['sms', '...'])],
    [14, 'A shield can be taken away', 'A javelin that hits a shield stays in it, and that shield is useless for the rest of the battle. Throw first, then attack. It also takes away the cover of everyone behind.', () => B2('Arrows at shields', 0, ['sss', 'aaa']) + B2('Javelins first', 1, ['jjj', 'sss'])],
    [15, 'Two lines can fight at once', 'Pikes are so long that the second line fights over the shoulders of the first. But pikemen turn slowly. From the side or from behind they are helpless.', () => B2('Sides open', 0, ['.i.', '...']) + B2('Behind a line', 1, ['shs', '.i.'])],
    [16, 'Smoke has no friends', 'Smoke takes strength and courage from everyone who stands in it, also your own men. Animals fear it most. Throw it behind their first line, while your own line holds.', () => B2('Too close', 0, ['fff', 'sss']) + B2('Over a line that holds', 1, ['hhh', 'f.f'])],
    [17, 'Noise is a weapon', 'A volley of guns kills a few and frightens many. Horses and elephants near the target stop their charge. After that the guns are silent for a long time, so somebody has to protect them.', () => B2('No cover', 0, ['ggg', '...']) + B2('Covered', 1, ['hgh', '.s.'])],
    [17, 'You decide where the fight happens', 'War wagons stand where you put them and never move. Riders cannot break them, and they stop arrows. Use them to close one part of your line, so that the enemy comes where you want him.', () => B2('Behind the line', 0, ['sss', '.w.']) + B2('Part of the line', 1, ['wsw', '.a.'])],
    [24, 'Close a road to horses', 'Stakes stand in front of your first line, in the column of the men who set them. Horses that run into them stop and get hurt. Leave a gap where you want the riders to come. Your own horses cannot get through either.', () => B2('Open everywhere', 0, ['aaa', '...']) + B2('One way in', 1, ['z.z', 'apa'])],
    [25, 'Every battle has its own rule', 'From here on the weather, the ground or the clock fights with you. Look at the sign under the name of the battle first, and ask two questions: what does it take away from me, and what does it take away from them?', () => ''],
    [28, 'Let them come to you', 'Whoever has to walk through water or mud arrives slowly and in pieces. Stand still on your side and wait for him. The one who has to come has the harder day.', () => ''],
    [29, 'Time is a weapon', 'Sometimes you win because you are still there. Men on Hold, shields, water and surgeons buy time. Send nobody forward before it is worth it.', () => ''],
    [33, 'Think of your back', 'Riders do not attack where you are strong. Put spears or camels on Hold in the last lines, at both ends.', () => B2('Open at the back', 0, ['hhh', 'aaa', '...']) + B2('Guarded', 1, ['hhh', 'aaa', 'p.p'])],
    [34, 'Deep, not wide', 'Where nobody can go around, the second and the third line decide. Fresh men, water and stones beat a thin line of heroes.', () => B2('Thin', 0, ['kkk', '...', '...']) + B2('Deep', 1, ['hhh', 'xix', 'ayt'])],
    [18, 'Men get thirsty', 'After a long time in a fight every squad loses courage, and men in iron get slow much sooner. Water carriers nearby stop both, and everyone close to them hits faster. Put them behind the place that has to hold the longest.', () => B2('Alone', 0, ['kkk', '...']) + B2('With water', 1, ['kkk', '.y.'])],
    [18, 'The wounded can come back', 'Surgeons heal everyone close to them, and some of the wounded can fight again. The longer a fight lasts, the more that is worth. Keep them one line behind the hardest place.', () => B2('Too far', 0, ['kkk', '...', '.u.']) + B2('Close enough', 1, ['kkk', '.u.'])],
    [19, 'Wait for the crowd', 'A rocket cart waits until enough men stand close together, then fires everything at once. Hold the line in front of it and let them crowd. Against a thin line or heavy armour it is wasted.', () => B2('Thin line in front', 0, ['s.s', '.o.']) + B2('They pile up', 1, ['hhh', 'sss', '.o.'])]
  ];
  const openBook = tab => {
    const R = RULES.filter(r => r[0] <= reached()), more = RULES.length - R.length, card = t => { const v = look(t); return v === 'own' ? `<button class="tc" data-k="${t}">${cv(t)}${U[t].cmd ? '' : `<i>${U[t].cost}</i>`}${name(t)}</button>` : v === 'shade' ? `<button class="tc sh" data-x="${t}" aria-label="${TX`Unknown. ${whenText(t)}`}">${cv(t, 0, 1)}${ic('lock')}${TX`Battle ${comesAt(t)}`}</button>` : '<div class="tc qm" role="img" aria-label="' + TX`Unknown` + '">?</div>'; };
    G.scr = 'book'; page(TX`Troop book`, `<div class="tabs"><button id="tb0" class="${tab ? '' : 'on'}">${TX`Troops`}</button><button id="tb1" class="${tab ? 'on' : ''}">${TX`How to win`}</button></div>${tab ? R.map(([, h, p, b]) => `<div class="rule"><div><h3>${tr(h)}</h3><p>${typeof p === 'function' ? p() : tr(p)}</p></div><div class="bd">${b()}</div></div>`).join('') + (more ? `<p class="fact wait"><b>${more === 1 ? TX`One more lesson` : TX`${more} more lessons`}</b>${TX`You learn the rest in the campaign.`}</p>` : '') + `<p class="cred">${TX`Sounds: real recordings from the free game <a href="http://www.wildfiregames.com/" target="_blank" rel="noopener">0 A.D. by Wildfire Games</a>, cut and layered for this game. Licence: <a href="http://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>.`}</p>` : `<div class="grid">${QUEUE.map(card).join('')}</div><h3>${TX`Commanders`}</h3><div class="grid">${CQUEUE.map(card).join('')}</div>`}`);
    $('tb0').onclick = () => { snd.play('tap'); openBook(0); }; $('tb1').onclick = () => { snd.play('tap'); openBook(1); }; for (const b of $('page').querySelectorAll('[data-k]')) b.onclick = () => { snd.play('tap'); troop(b.dataset.k); }; for (const b of $('page').querySelectorAll('[data-x]')) b.onclick = () => { snd.play('no'); secret(b.dataset.x); };
  };
  /* wait for the saved progress before choosing the next battle, but not forever */
  const goNext = async () => {
    if (Save.state === 'load') { await Promise.race([Save.ready, new Promise(r => setTimeout(r, won1() ? 2500 : 9000))]); names(); if (G.scr !== 'menu') return; } const n = nextLevel(); n ? level(n.n) : openList();
  };
  /* tells the player where his progress is, in the menu and after a win */
  /* where the progress is kept, how to keep it safe and how to take it along */
  const sumup = s => { const v = Object.values(s.stars); return [v.length, v.reduce((a, b) => a + b, 0)]; }, many = (n, t) => n + ' ' + tr(t) + (n === 1 || n < 1 && LNG === 'fr' ? '' : 's');
  const KEPT = () => ({
    claude: [TX`Saved to your Claude account`, TX`Closing the app or changing phones does not touch it.`],
    app: [TX`Saved on this phone`, TX`It stays for as long as you keep the game's icon. Deleting the icon deletes it too.`],
    safari: [TX`Saved in this browser only`, TX`Safari can delete it when you don't play for a week. On your Home Screen the game keeps it.`],
    web: [TX`Saved in this browser`, TX`Clearing the browser's website data deletes it too.`]
  });
  const openSave = note => {
    const w = Save.where, [won, st] = sumup(save), bad = Save.state === 'off' || Save.state === 'slow', warn = bad || w === 'safari', [a, b] = !bad ? KEPT()[w] : [Save.state === 'slow' ? TX`Not saved yet. Still trying…` : TX`Progress can't be saved here`, w === 'claude' ? TX`This view has no connection to your account. Copy your save before you close the game.` : TX`This browser does not let the game store anything. Copy your save before you close it.`];
    sheet(`<h2>${TX`Your progress`}</h2>${note ? `<p class="fact">${note}</p>` : ''}<div class="num duo"><div><b>${TX`${won} of ${LEVELS.length}`}</b>${TX`battles won`}</div><div><b>${TX`${st} of ${LEVELS.length * 3}`}</b>${TX`stars`}</div></div><p class="sv ${warn ? 'bad' : ''}">${ic(warn ? 'warn' : 'ok')}<span>${a}</span></p><p>${b}</p>${w === 'safari' || prompt1 ? `<button class="btn y lost" id="ins"><b>${w === 'safari' ? TX`Put it on my Home Screen` : TX`Install the game`}</b></button>` : ''}<div class="foot"><button class="btn" id="cps" ${won ? '' : 'disabled'}>${TX`Copy my save`}</button><button class="btn" id="pst">${TX`Load a save`}</button></div>`);
    if ($('ins')) $('ins').onclick = () => { snd.play('tap'); if (prompt1) { prompt1.prompt(); prompt1 = null; closeSheet(); } else openHome(); };
    $('cps').onclick = async () => { snd.play('tap'); const t = Save.code(), k = Save.where === 'claude' ? 'code' : 'link'; (await copyText(t)) ? openSave(`<b>${TX`Copied`}</b>${k === 'link' ? TX`Paste the link in your notes or send it to yourself.` : TX`Paste the code in your notes or send it to yourself.`} ${k === 'link' ? TX`Opened on any phone, it brings your progress back.` : TX`“Load a save” brings your progress back, also in the game on the web.`}`) : openLoad(t); };
    $('pst').onclick = () => { snd.play('tap'); openLoad(); };
  };
  let prompt1 = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt1 = e; });
  const copyText = async t => {
    try { await navigator.clipboard.writeText(t); return true; } catch { } const a = document.createElement('textarea'); a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text'; document.body.append(a); a.select(); a.setSelectionRange(0, t.length); let ok = false; try { ok = document.execCommand('copy'); } catch { } a.remove(); return ok;
  };
  const openHome = () => { sheet(`<h2>${TX`Put it on your Home Screen`}</h2><ol class="steps"><li>${ic('share')}<span>${TX`Tap <b>Share</b>. On newer iPhones it is behind the ••• button.`}</span></li><li>${ic('add')}<span>${TX`Tap <b>Add to Home Screen</b>.`}</span></li><li>${ic('play')}<span>${TX`From then on, play from the new icon.`}${won1() ? ' ' + TX`Your progress comes along.` : ''}</span></li></ol><p>${TX`Can't find it? Open this page in Safari first.`}</p><div class="foot">${won1() ? '' : `<button class="btn" id="pst">${TX`Load a save`}</button>`}<button class="btn y" id="hok"><b>${TX`Got it`}</b></button></div>`); $('hok').onclick = () => { snd.play('tap'); closeSheet(); }; if ($('pst')) $('pst').onclick = () => { snd.play('tap'); openLoad(); }; };
  const openLoad = t => { // with t: nothing could be copied, so the player copies it himself
    sheet(`<h2>${t ? TX`Copy your save` : TX`Load a save`}</h2><p>${t ? TX`Hold your finger on the text, select all of it and copy it.` : TX`Paste the link or the code that you copied earlier.`}</p><textarea id="sin" aria-label="${TX`Your save`}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" ${t ? 'readonly' : ''}></textarea><p id="serr" role="alert"></p><div class="foot"><button class="btn" id="sbk">${TX`Back`}</button>${t ? '' : `<button class="btn y" id="sgo"><b>${TX`Load it`}</b></button>`}</div>`);
    const i = $('sin'); i.value = t || ''; i.onblur = () => scrollTo(0, 0); $('sbk').onclick = () => { snd.play('tap'); openSave(); }; if (t) { i.onfocus = () => i.select(); return; }
    $('sgo').onclick = () => { const s = Save.read(i.value); if (!s) { snd.play('no'); $('serr').textContent = i.value.trim() ? TX`This is not a complete Battle Lines save. Copy it again, from the first to the last letter.` : TX`Paste your save in the box first.`; return; } Save.add(s); snd.play('place'); openSave(`<b>${TX`Loaded`}</b>${TX`${many(sumup(s)[0], 'battle')} won in that save. Nothing you had won here is lost.`}`); };
  };
  /* the game was opened with a link that holds a save */
  const offered = s => {
    const [n, st] = sumup(s), mine = won1(); sheet(`<h2>${TX`This link holds a saved game`}</h2><p>${TX`${many(n, 'battle')} won, ${many(st, 'star')}.`} ${mine ? TX`Add it to your own progress?` : TX`Do you want to play on from there?`}</p><div class="foot"><button class="btn" id="ofn">${mine ? TX`No, keep mine` : TX`No, start new`}</button><button class="btn y" id="ofy" data-first><b>${mine ? TX`Add it` : TX`Yes, load it`}</b></button></div>`);
    $('ofn').onclick = () => { snd.play('tap'); closeSheet(); }; $('ofy').onclick = () => { Save.add(s); snd.wake(); snd.play('place'); closeSheet(); if (G.scr === 'list') openList(); names(); };
  };
  $('cloud').onclick = () => { snd.wake(); snd.play('tap'); Save.where === 'safari' && Save.state === 'ok' && !won1() ? openHome() : openSave(); };
  let was = 'load';
  const saved = (st, changed) => {
    const w = Save.where, acc = w === 'claude', bad = st === 'slow' || st === 'off', here = w === 'app' ? TX`Saved on this phone` : TX`Saved in this browser`, tip = w === 'safari' && st === 'ok', risk = bad || tip && won1();
    const put = (el, t, warn, i, end) => { if (!el) return; el.classList.toggle('bad', warn); el.innerHTML = (st === 'load' || st === 'busy' ? '' : ic(i || (warn ? 'warn' : 'ok'))) + `<span>${t}</span>` + (end || ''); };
    put($('cloud'), tip ? (won1() ? TX`Keep your progress safe` : TX`Put the game on your Home Screen`) : { load: TX`Looking for your progress…`, busy: TX`Saving…`, ok: acc ? TX`Saved ✓` : here + ' ✓', slow: TX`Can't reach your saved progress. Still trying…`, off: acc ? TX`Progress can't be saved to your account here` : TX`Progress can't be saved here` }[st], risk, tip && !won1() ? 'add' : st === 'ok' && !risk && 'cloud', ic('more'));
    put($('svd'), { load: TX`Saving…`, busy: TX`Saving…`, ok: acc ? TX`Saved to your Claude account` : here, slow: TX`Not saved yet. Still trying…`, off: acc ? TX`Can't be saved to your account here` : TX`Can't be saved here` }[st], bad);
    lang(); if (changed) { snd.on = !!save.snd; sndIcon(); } if (G.scr === 'list' && $('sheet').hidden && (changed || was === 'load' && st !== 'load')) openList(); was = st; if (G.scr === 'menu') names();
  };
  $('menu').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) return; snd.wake(); snd.play('tap'); ({ next: goNext, quick: openQuick, duel: openTwo, list: openList, book: () => openBook(0) })[b.dataset.go](); });

  /* ---------- marks on the field and badges above squads ---------- */
  const marks = () => {
    const M = []; if (G.scr === 'deploy') {
      const s = G.turn, sn = S.ln === 'snow', col = s ? (sn ? [1, .4, .4] : [1, .72, .7]) : sn ? [.25, .48, 1] : [.8, .9, 1]; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { if (!okCell(c, r)) continue; const [x, z] = cellXZ(s, c, r), i = at(s, c, r), q = G.plan[s][i], hv = G.hov && G.hov[0] === c && G.hov[1] === r || G.cur && document.activeElement === ov && G.cur[0] === c && G.cur[1] === r, bad = q && G.flag && G.flagT > 0 && G.flag.includes(q.i); M.push({ k: 0, x, z, s: 2.85, asp: .825, c: hv || G.sel >= 0 && i === G.sel ? [1, .83, 0] : bad ? [1, .2, .2] : col, a: hv ? .6 : G.sel >= 0 && i === G.sel ? .5 : bad ? .25 + .3 * Math.abs(Math.sin(G.t * 6)) : G.pick && !q ? .3 : .17, t: .12 }); }
      const f = G.foe >= 0 ? G.plan[1 - s][G.foe] : null; if (f) { const [x, z] = cellXZ(1 - s, f.c, f.r); M.push({ k: 0, x, z, s: 2.85, asp: .825, c: [1, .83, 0], a: .45, t: .2 }); }
      const q = G.sel >= 0 ? G.plan[s][G.sel] : f, t = q ? q.t : G.drag ? G.drag.t : null; if (t && U[t].range) { let [x, z] = q ? cellXZ(q === f ? 1 - s : s, q.c, q.r) : G.hov ? cellXZ(s, ...G.hov) : [null]; if (x !== null) { const cm = G.plan[q === f && f ? 1 - s : s].find(p => U[p.t].cmd), R0 = U[t].range + (cm && cm.t === 'haru' && (t === 'archer' || t === 'crossbow') ? 4 : 0) + landH(G.land, x, z) * 1.6, ru = rules() || {}, R = ru.rain && (U[t].sk === 'arrow' || U[t].sk === 'bolt') ? R0 - U[t].range * (1 - F.rain[0]) : R0, wd = ru.wind ? ru.wind[0][1] * (F.wind[U[t].sk] || 0) * R : 0; M.push({ k: 1, x, z: z - wd, s: R, t: .5, c: [1, 1, 1], a: .8 }); if (U[t].minr) M.push({ k: 1, x, z, s: U[t].minr, t: .35, c: [1, .3, .3], a: .8 }); } }
    } else if (G.scr === 'battle') { if (G.ord) M.push({ k: 5, x: G.ord.cx, z: G.ord.cz, s: 4.4, c: [1, .83, 0], a: .95 }); if (G.aim >= 0) { const c = G.B.cluster(G.aim); M.push({ k: 5, x: c.x, z: c.z, s: 7, c: [1, .9, .2], a: .9 }); } for (const r of G.B.rains) M.push({ k: 5, x: r.x, z: r.z, s: 7, c: r.side ? [1, .35, .35] : [.5, .75, 1], a: .7 }); for (const s of G.B.sq) if (s.n && s.wall > 0) M.push({ k: 2, x: s.cx, z: s.cz, s: 3.6, c: s.side ? [1, .6, .5] : [.55, .8, 1], a: .35 * Math.min(1, s.wall) }); } return M;
  };
  const arrow = (cx, P, c) => { // a curved arrow lying on the ground
    const Q = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < 14; k++) { const t = k / 14, f = j => .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t), x = f(0), z = f(1); Q.push(S.px(x, landH(G.land, x, z) + .4, z)); } } const l = P[P.length - 1]; Q.push(S.px(l[0], landH(G.land, l[0], l[1]) + .4, l[1]));
    const n = Q.length, e = Q[n - 1], b = Q[Math.max(0, n - 5)], an = Math.atan2(e[1] - b[1], e[0] - b[0]); for (const [w, s] of [[11, '#171326'], [5.5, c]]) { cx.beginPath(); cx.lineCap = cx.lineJoin = 'round'; cx.lineWidth = w; cx.strokeStyle = s; cx.setLineDash(w < 8 ? [13, 10] : []); cx.lineDashOffset = STILL ? 0 : -G.t * 34; for (let i = 2; i < n - 2; i++) i === 2 ? cx.moveTo(Q[i][0], Q[i][1]) : cx.lineTo(Q[i][0], Q[i][1]); cx.stroke(); cx.setLineDash([]); cx.beginPath(); for (const q of [-.5, .5]) { cx.moveTo(e[0], e[1]); cx.lineTo(e[0] - Math.cos(an + q) * 19, e[1] - Math.sin(an + q) * 19); } cx.stroke(); }
  };
  const IP = {}; const badge = (cx, x, y, k, bg, fg, r = 11) => { cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = bg; cx.fill(); cx.lineWidth = 2.5; cx.strokeStyle = '#171326'; cx.stroke(); const p = IP[k] || (IP[k] = [...IC[k].matchAll(/ d="([^"]+)"/g)].map(m => new Path2D(m[1]))), s = r * 1.25 / 24; cx.save(); cx.translate(x - 12 * s, y - 12 * s); cx.scale(s, s); cx.lineWidth = 3.4; cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = fg; for (const q of p) cx.stroke(q); cx.restore(); };
  const clock = (cx, x, y, t) => { cx.font = '800 12px "M PLUS 1p",system-ui,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; const T = Math.ceil(t) + ' s', w = cx.measureText(T).width + 10; cx.fillStyle = '#171326'; cx.beginPath(); cx.roundRect ? cx.roundRect(x - w / 2, y - 9, w, 18, 8) : cx.rect(x - w / 2, y - 9, w, 18); cx.fill(); cx.fillStyle = '#ffd400'; cx.fillText(T, x, y + 1); };
  const over = cx => {
    const B = G.B; if (G.scr === 'deploy') {
      if (G.path) arrow(cx, G.path, G.sel >= 0 ? '#ffd400' : '#ff9a90'); const s = G.turn; cx.font = '800 13px "M PLUS 1p",system-ui,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; if (!wide()) for (let r = 0; r < 4; r++) { const [x, z] = cellXZ(s, has('cols') ? has('cols')[0] : 0, r), p = S.px(x + (s ? 2.4 : -2.4), .1, z + (s ? 1.6 : -1.6)); cx.lineWidth = 4; cx.strokeStyle = 'rgba(23,19,38,.75)'; cx.strokeText(r + 1, p[0], p[1]); cx.fillStyle = '#fff'; cx.fillText(r + 1, p[0], p[1]); }
      const rd = (rules() || {}).road; if (rd) arrow(cx, [[-18, rd.from[1]], [0, rd.from[1]], [18, rd.to[1]]], '#fff');
      if (has('hide') && spies() < 2) for (let r = spies() ? 1 : 0; r < 3; r++) for (const c of [1, 3, 5]) { const [x, z] = cellXZ(1, c, r), p = S.px(x, 1.6, z); cx.font = `${22 - r * 3}px "Dela Gothic One",sans-serif`; cx.lineWidth = 6; cx.strokeStyle = '#171326'; cx.strokeText('?', p[0], p[1]); cx.fillStyle = '#ff9a90'; cx.fillText('?', p[0], p[1]); }
      if (has('over') && !s) for (const q of G.plan[0]) if (q.r === 3 && !U[q.t].cmd) { const [x, z] = cellXZ(0, q.c, q.r), p = S.px(x, 4.6, z); badge(cx, p[0], p[1], 'over', '#ffd400', '#171326', 12); } if (has('wake')) for (const q of G.plan[1]) if (q.w) { const [x, z] = cellXZ(1, q.c, q.r), p = S.px(x, 4.4, z); clock(cx, p[0], p[1], q.w); }
      for (const q of G.plan[s]) { const o = q.o || 'advance'; if (o === 'advance' || o === 'lead' || G.drag && G.plan[s][G.drag.i] === q) continue; const [x, z] = cellXZ(s, q.c, q.r), p = S.px(x + (s ? -2.3 : 2.3), landH(G.land, x, z) + 2.4, z), r = readOrder(o), k = r.o === 'flank' ? 'flank' + (side(q, r) || 'r') : r.o; if (r.w) badge(cx, p[0], p[1], r.w === 't' ? 'reserve' : 'meet', '#ffd400', '#171326'); if (!r.w || r.o !== 'advance') badge(cx, p[0], p[1] + (r.w ? 22 : 0), k, '#fff', '#171326'); } return;
    }
    if (G.scr !== 'battle' || G.mode === 'demo') return;
    for (const s of B.sq) {
      if (!s.n || s.state === 'dead') continue; const h = s.u.beast ? 6.6 : s.u.camel ? 5.6 : s.u.horse ? 4.6 : s.t === 'banner' ? 6.4 : s.u.fort ? 4.6 : 3.4, p = S.px(s.cx, landH(G.land, s.cx, s.cz) + h, s.cz); if (p[2] < 1) continue; const c = s.side ? '#ee2f38' : '#2f6bff';
      if (s.state === 'rout') { badge(cx, p[0], p[1], 'flag', '#fff', c, 10); continue; } if (s.w && s.side) { clock(cx, p[0], p[1], Math.max(1, s.w - B.t)); continue; } if (s.side && s.u.cmd && B.mod.king) badge(cx, p[0], p[1] - 16, 'crown', '#ffd400', '#171326', 13); if (s.o === 'reserve' && ours(s)) { const k = 1 + .12 * Math.sin(G.t * 6); s.meet ? badge(cx, p[0], p[1] - 4, 'meet', '#fff', '#171326', 12) : badge(cx, p[0], p[1] - 4, 'reserve', '#ffd400', '#171326', 14 * k); continue; }
      let hp = 0, h0 = 0; for (const m of s.men) { h0 += m.hp0; if (!m.dead && !m.out) hp += m.hp; } const v = hp / h0, cr = s.u.cmd || s.u.siege ? 1 : clamp(s.cour / (s.cour0 || 1), 0, 1); if (v > .995 && cr > .97) continue; const w = U[s.t].cmd ? 40 : 26, x = p[0] - w / 2, y = p[1]; cx.fillStyle = '#171326'; cx.fillRect(x - 2, y - 2, w + 4, 11); cx.fillStyle = c; cx.fillRect(x, y, w * v, 4); cx.fillStyle = cr < .35 ? (G.t * 5 % 1 < .5 ? '#fff' : '#ffd400') : '#ffd400'; cx.fillRect(x, y + 5, w * cr, 2.5);
    }
  };

  /* ---------- main loop ---------- */
  let last = 0, fr = 0, ft = 0; const DT = 1 / 30;
  const loop = now => {
    requestAnimationFrame(loop); if (FM && G.scr !== 'film') filmEnd(); /* somebody called us away */ let dt = Math.min(.06, (now - last) / 1000 || .016); last = now; if (document.hidden || !S.w) return; G.t += dt; if (G.flagT > 0) G.flagT -= dt;
    if (G.prev) { G.pk = (G.pk || 0) + dt; if (G.pk > .045) { drawPrev(G.pk); G.pk = 0; } }
    const full = !$('page').hidden || !$('rev').hidden; if (full) { snd.rest(); return; } if (!G.B || S.lost) return; if (G.scr === 'film') roller(dt); const B = G.B; let extra = null;
    if (G.scr === 'deploy') { for (const s of B.sq) s.pop = Math.min(1, (s.pop || 0) + dt * 4.2); if (G.drag) { const g = S.ground(G.drag.x, G.drag.y); if (g) { const u = U[G.drag.t], yaw = G.turn ? 0 : Math.PI, n = u.men, sl = u.slots; extra = []; for (let i = 0; i < n; i++) { let a, b; if (sl) [a, b] = sl[i]; else { const [nc, sx, sz] = u.form, rows = Math.ceil(n / nc), row = i / nc | 0, ir = Math.min(nc, n - row * nc); a = (i % nc - (ir - 1) / 2) * sx; b = ((rows - 1) / 2 - row) * sz; } const k = G.turn ? 1 : -1; extra.push({ id: i && u.mate ? u.mate : u.id, x: g[0] + a * k, z: g[1] + b * k, y: landH(G.land, g[0], g[1]) + .8, yaw, team: G.turn, sd: (i * .377) % 1, s: U[i && u.mate ? u.mate : u.id].size, ph: G.t * 9, wa: .5 }); } } } G.al = 1; }
    else if (G.scr === 'battle' || G.scr === 'menu' || G.scr === 'result') {
      if (G.wait > 0) { G.wait -= dt; if (G.wait <= 0) cam(2.4); } else if (!G.paused) {
        const net = G.mode === 'online' && G.scr !== 'menu'; let k = (G.scr === 'menu' ? .8 : net ? 1 : G.speed) * .86; if (G.slow > 0) { G.slow -= dt; k = .05; } if (!net && (G.aim >= 0 || G.ord)) k = .12; G.acc += dt * k; let n = 0;
        while (G.acc >= DT && n++ < 8) { if (net && !turn(B)) { G.acc = Math.min(G.acc, DT); break; } for (const m of B.men) { m.px = m.x; m.pz = m.z; m.pyaw = m.yaw; } const pr = B.pr.slice(); B.step(DT); G.acc -= DT; if (B.ev.length) { for (const e of B.ev) { if (e.k === 'skill' && G.scr === 'battle') cutIn(e.side, e.skill); if (e.big && (e.k === 'dragon' || e.k === 'blade' && e.w === 'draw') && G.scr === 'battle') terror(e.d); if (e.k === 'collapse' && G.scr === 'battle') say(e.side ? 'Red breaks!' : 'Blue breaks!'); if (e.k === 'patience' && G.scr === 'battle') say('Forward!'); if (G.scr === 'battle') { news(e); const q = G.rec && G.rec.log.length < 6000 && Film.note(e, B, pr); if (q) G.rec.log.push(q); } } S.events(B.ev); if (G.scr === 'battle') snd.hear(B.ev); B.ev.length = 0; } }
        if (n >= 8) G.acc = 0; G.al = clamp(G.acc / DT, 0, 1);
      }
      if (B.over) { for (const m of B.men) if (m.side === B.over.win && !m.dead && m.s.state !== 'rout') m.ch = Math.min(1, (m.ch || 0) + dt * 1.5); G.over += dt; if (G.scr === 'menu' && G.over > 3.4) demo(); if (G.scr === 'battle') { if (G.over < .1 && !G.snd) { G.snd = 1; snd.play(G.mode === 'duel' || B.over.win === ME() ? 'win' : 'lose'); } if (G.over > 2.3 && (!B.drgs.length || G.over > 9 || B.drgs.every(d => d.solo ? d.m === 'end' && d.t > 1.5 : d.m === 'lord' && d.t > 3))) { G.snd = 0; finish(); } } }
      if (G.scr === 'battle') { G.hT -= dt; if (G.hT <= 0) { hudBattle(); G.hT = .1; } if (!(G.wait > 0)) { if (B.drgs.length && film(B)) G.cT = .05; else { G.cT = (G.cT || 0) - dt; if (G.cT <= 0) { G.cT = .4; cam(B.drgs.length ? 2 : 1.3); } } } }
      if (G.scr === 'menu' && !STILL) { G.demoT += dt; S.goal.yaw = (wide() ? .5 : .24) + Math.sin(G.demoT * .12) * .22; }
    }
    S.frame(FM ? dt * Math.max(.04, FM.rate) : dt, { battle: B, al: G.al, marks: marks(), over, extra, clear: G.scr === 'deploy', line: G.scr === 'menu' || G.scr === 'film' ? 0 : 1, hide: G.drag && G.drag.i !== undefined ? G.plan[G.turn][G.drag.i].i : -1 });
    if (FM && FM.black > 0) { S.cx.setTransform(1, 0, 0, 1, 0, 0); wipe(S.cx, S.ov.width, S.ov.height); } print();
    snd.frame(dt, B, S, { scr: G.scr === 'film' ? 'battle' : G.scr, paused: G.paused, slow: FM && FM.shots[FM.i] && FM.rate < .35 || !G.over && (G.slow > 0 || G.mode !== 'online' && (G.aim >= 0 || G.ord)) });
    // slower phones get fewer pixels instead of fewer frames
    ft += dt; if (++fr === 50) { const a = ft / fr; fr = ft = 0; if (a > .027 && G.t > 4) { if (S.q > .58) { S.q *= .84; S.size(S.w, S.h); } else if (a > .034) S.lite = true; } }
  };
  /* keep the plan when a new version of the page arrives */
  const hot = window.claude && window.claude.hot; let up1 = false; const boot = d => { if (up1) return; up1 = true; if (d && d.plan && d.mode && d.mode !== 'demo' && d.mode !== 'online') { Object.assign(G, { mode: d.mode, lv: d.lv, gold: d.gold, land: d.land, look: d.look, see: d.see, fp: d.fp || 0, roster: d.mode === 'camp' ? rosterOf(LEVELS[d.lv - 1]) : d.mode === 'duel' ? troopsUpTo(PALS) : mine(), cmds: d.mode === 'camp' ? cmdsUpTo(d.lv) : d.mode === 'duel' ? cmdsUpTo(PALS) : mineC() }); G.plan = d.plan.map(a => a.map(q => Object.assign({}, q, { i: G.uid++ }))); resize(); deploy(d.turn || 0); } else { resize(); toMenu(); } requestAnimationFrame(loop); };
  if (hot && hot.snapshot) hot.snapshot(() => G.scr === 'deploy' || G.scr === 'battle' || G.scr === 'result' || G.scr === 'film' ? { mode: G.mode, lv: G.lv, gold: G.gold, land: G.land, look: G.look, see: G.see, fp: G.fp, turn: G.scr === 'deploy' ? G.turn : 0, plan: G.plan } : {});
  window.__game = G; window.__scene = S; Object.defineProperty(G, 'room', { get: () => O }); G.api = { skip: sec => { for (let i = 0; i < sec * 30 && !G.B.over; i++) { for (const m of G.B.men) { m.px = m.x; m.pz = m.z; m.pyaw = m.yaw; } G.B.step(DT); if (i < sec * 30 - 12) G.B.ev.length = 0; } }, level, deploy, battle, put, move, refresh, openQuick, openDuel, openList, openBook, reveal, secret, reached, look, knows, openSave, openHome, openLoad, troop, finish, filmGo, filmEnd, film: () => FM, video: () => VID, closeSheet, toMenu, choose };
  if (hot && hot.ready) { hot.ready(boot); setTimeout(() => boot(), 1500); } else boot(hot && hot.data);
  Save.on(saved, offered); Save.start(); awake(); Save.ready.then(awake);
  /* a friend's link, a room that was open a moment ago, or a visitor from the Claude version */
  Save.ready.then(() => { if (Save.where === 'claude' || !Net.CAN) return; let old = null; try { old = JSON.parse(sessionStorage.getItem('bl-room') || 'null'); } catch { } if (old && !(Date.now() - old.t < 18e5 && Net.tidy(old.c) && Array.isArray(old.s))) old = null;
    const c = CALL && Net.tidy(CALL[1]); if (c && !(old && old.h && old.c === c)) { enter(c, false, old && old.c === c ? old : null); invite(); } else if (old) { sheet(`<h2>${TX`Back to your friend?`}</h2><p>${TX`You were in a room a moment ago.`}</p><div class="foot"><button class="btn" id="ono">${TX`No`}</button><button class="btn y" id="oin" data-first><b>${TX`Back to the room`}</b></button></div>`, { shut: null }); $('ono').onclick = () => { closeSheet(); try { sessionStorage.removeItem('bl-room'); } catch { } }; $('oin').onclick = () => { snd.wake(); closeSheet(); enter(old.c, !!old.h, old); if (old.h) openRoom(); else { phase('wait'); hall(); } }; } else if (WANT) openOnline(); });
  addEventListener('hashchange', () => { const m = /[#&]play=([a-z0-9]{6})/i.exec(location.hash), c = m && Net.tidy(m[1]); if (c && Net.CAN && Save.where !== 'claude' && !(O && O.code === c)) { if (O) leave(1); toMenu(); enter(c, false); invite(); } });
}
