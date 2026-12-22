/* ================= PROGRESS =================
   In Claude, the place that counts is the artifact's own database, under data/users/<player>/progress: private to
   the player, and it survives closing the game, a new phone and a new version of the page. localStorage is only a
   quick copy there: the Claude app can empty it when the game is closed, so never rely on it.
   On a website (<html data-web>) there is no account. The browser keeps the progress, in two places at once, and the
   player can take it along as a link or a code. Two traps on iPhone: Safari empties a site that is not opened for a
   week, and a game on the Home Screen starts with a storage of its own. So the address always carries the progress. */
const Save = (() => {
  const KEY = 'battle-lines-1', WEB = !!document.documentElement && document.documentElement.dataset.web !== undefined;
  const UA = typeof navigator === 'object' && navigator.userAgent || '', IOS = /iP(hone|ad|od)/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1;
  const APP = WEB && (navigator.standalone === true || matchMedia('(display-mode: standalone)').matches);
  const fresh = () => ({ stars: {}, forms: {}, snd: 1, cmd: 'leon', seen: 1, at: 0, quick: { gold: 1200, foe: 1, land: 0, see: 0 }, duel: { gold: 1200, land: 0 } });
  const text = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, n) => { o[n] = x[n]; return o; }, {}) : x);

  /* whatever was stored, by this version or an old one: keep what makes sense, drop the rest */
  const clean = x => {
    const s = fresh(); if (!x || typeof x !== 'object') return s;
    const num = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? clamp(Math.round(v), a, b) : d, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    for (const l of LEVELS) { const v = num(x.stars && x.stars[l.n], 0, 3, 0); if (v) s.stars[l.n] = v; }
    // battles that only a newer version of the game knows: an old page that is still open carries them along and never throws them away
    for (const from of [x.stars, x.more]) for (const k of Object.keys(from || {})) { const n = +k, v = /^[1-9]\d?$/.test(k) ? num(from[k], 0, 3, 0) : 0; if (!v) continue; if (n <= LEVELS.length) s.stars[n] = Math.max(s.stars[n] || 0, v); else (s.more = s.more || {})[n] = Math.max(s.more[n] || 0, v); }
    for (const k of Object.keys(x.forms || {})) {
      if (!/^[qf]?\d{1,4}$/.test(k) || !Array.isArray(x.forms[k])) continue; const used = new Set(), f = [];
      for (const q of x.forms[k].slice(0, 28)) { if (!q || !has(U, q.t) || U[q.t].hidden) continue; const c = num(q.c, 0, 6, -1), r = num(q.r, 0, 3, -1), at = c + ',' + r; if (c < 0 || r < 0 || used.has(at)) continue; used.add(at); f.push({ t: q.t, c, r, o: ordersFor(q.t).includes(q.o) ? q.o : U[q.t].order || 'advance' }); }
      if (f.length) s.forms[k] = f;
    }
    s.snd = x.snd === 0 ? 0 : 1; if (x.lang === 'en' || x.lang === 'fr') s.lang = x.lang; if (typeof x.dev === 'string' && /^[0-9a-f]{64}$/.test(x.dev)) s.dev = x.dev; if (CMDS.includes(x.cmd)) s.cmd = x.cmd; s.seen = num(x.seen, 1, LEVELS.length, 1); if (num(x.told, 0, 99, 0)) s.told = num(x.told, 0, 99, 0); s.at = num(x.at, 0, 9e15, 0);
    const gold = v => [800, 1200, 1600, 2000].includes(v) ? v : 1200, q = x.quick || {}, d = x.duel || {};
    s.quick = { gold: gold(q.gold), foe: num(q.foe, 0, 2, 1), land: num(q.land, 0, 10, 0), see: num(q.see, 0, 2, 0) }; s.duel = { gold: gold(d.gold), land: num(d.land, 0, 10, 0) };
    const W = x.war; if (W && typeof W === 'object') s.war = { at: num(W.at, 0, 9e15, 0), s: typeof W.s === 'string' && /^\w{0,1200}$/.test(W.s) ? W.s : '', w: [0, 1, 2].map(i => num(W.w && W.w[i], 0, 99, 0)), b: [0, 1, 2].map(i => num(W.b && W.b[i], 0, 999, 0)) }; // the war on the map (war.js)
    if (!s.at && (Object.keys(s.stars).length || Object.keys(s.forms).length)) s.at = 1; // saved by the first version, which kept no time
    return s;
  };
  /* two saves become one: a won battle is never lost, for the rest the newer one counts.
     The order of a and b must not matter, or two open phones would keep correcting each other for ever. */
  const joinWar = (a, b) => { if (!a || !b) return JSON.parse(JSON.stringify(a || b)); const n = b.at > a.at || b.at === a.at && b.s > a.s ? b : a; return { at: n.at, s: n.s, w: a.w.map((v, i) => Math.max(v, b.w[i])), b: a.b.map((v, i) => v && b.b[i] ? Math.min(v, b.b[i]) : v || b.b[i]) }; }; // the newer state of the war, the best results of both
  const join = (a, b) => {
    const rest = x => text([x.cmd, x.snd, x.quick, x.duel, x.lang || '']), tie = a.at === b.at, n = (tie ? rest(b) > rest(a) : b.at > a.at) ? b : a, o = n === a ? b : a, s = clean(n);
    for (const l of LEVELS) { const v = Math.max(a.stars[l.n] || 0, b.stars[l.n] || 0); if (v) s.stars[l.n] = v; }
    for (const k of Object.keys(o.more || {})) (s.more = s.more || {})[k] = Math.max(s.more[k] || 0, o.more[k]);
    if (a.war || b.war) s.war = joinWar(a.war, b.war); else delete s.war;
    s.forms = Object.assign({}, o.forms, n.forms); if (tie) for (const k of Object.keys(o.forms)) if (n.forms[k] && text(o.forms[k]) > text(n.forms[k])) s.forms[k] = o.forms[k];
    s.forms = JSON.parse(JSON.stringify(s.forms)); s.seen = Math.max(a.seen, b.seen); if (a.told || b.told) s.told = Math.max(a.told || 0, b.told || 0); if (!s.lang && o.lang) s.lang = o.lang; if (!s.dev && o.dev) s.dev = o.dev; return s;
  };

  /* the whole save as a short text, for a link or a note: only letters, digits, - and _ , with a check at the end */
  const ORD = ['advance', 'hold', 'flank', 'reserve', 'lead', 'flankl', 'flankr', 'tflank', 'tflankl', 'tflankr', 'madvance', 'mflank', 'mflankl', 'mflankr'], /* only add at the end */ QG = [800, 1200, 1600, 2000], SLOT = [...LEVELS.slice(0, 12).map(l => '' + l.n), ...QG.map(g => 'q' + g), ...LEVELS.slice(12).map(l => '' + l.n)], // never change this order, or old codes put a formation in the wrong battle
    LT = Object.fromEntries(Object.entries(LET).map(([l, t]) => [t, l]));
  const ABC = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; // one sign for each place in SLOT
  const check = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  const write = d => {
    const all = Object.assign({}, d.stars, d.more), top = Math.max(LEVELS.length, ...Object.keys(all).map(Number)), b = ['BL1', Array.from({ length: top }, (_, i) => all[i + 1] || 0).join(''), [0, d.snd, CMDS.indexOf(d.cmd), QG.indexOf(d.quick.gold), d.quick.foe, d.quick.land.toString(36), d.quick.see, QG.indexOf(d.duel.gold), d.duel.land.toString(36)].join(''), d.at.toString(36),
      SLOT.map((k, i) => d.forms[k] ? ABC[i] + d.forms[k].map(q => LT[q.t] + (q.r * 7 + q.c).toString(36) + Math.max(0, ORD.indexOf(q.o)).toString(36)).join('') : '').filter(Boolean).join('_')].join('-'); return b + '-' + check(b) + (d.war ? warCode(d.war) : '');
  };
  /* the war travels behind the check of the rest, with a check of its own: an old game reads the first part and does not mind */
  const warCode = w => { const b = [w.at.toString(36), w.w.map(v => v.toString(36).padStart(2, '0')).join('') + w.b.map(v => v.toString(36).padStart(2, '0')).join(''), w.s].join('.'); return '~' + b + '.' + check(b); };
  const warRead = t => { const m = /~([0-9a-z]+)\.([0-9a-z]{12})\.(\w*)\.([0-9a-z]+)/.exec(t); if (!m || check([m[1], m[2], m[3]].join('.')) !== m[4]) return undefined; const v = m[2].match(/../g).map(q => parseInt(q, 36)); return { at: parseInt(m[1], 36), s: m[3], w: v.slice(0, 3), b: v.slice(3) }; };
  const read = t => {
    const m = /BL1-([0-3]+)-([0-9a-z]{9})-([0-9a-z]+)-(\w*)-([0-9a-z]+)/.exec(t || ''); if (!m || check(m[0].slice(0, m[0].lastIndexOf('-'))) !== m[5]) return null;
    const o = [...m[2]].map(c => parseInt(c, 36)), stars = {}, forms = {}; [...m[1]].forEach((c, i) => { stars[i + 1] = +c; }); for (const f of m[4].split('_')) if (f) forms[SLOT[ABC.indexOf(f[0])]] = (f.slice(1).match(/.{3}/g) || []).map(u => { const c = parseInt(u[1], 36); return { t: LET[u[0]], c: c % 7, r: c / 7 | 0, o: ORD[parseInt(u[2], 36)] }; });
    return clean({ stars, forms, war: warRead(t), snd: o[1], cmd: CMDS[o[2]], at: parseInt(m[3], 36), quick: { gold: QG[o[3]], foe: o[4], land: o[5], see: o[6] }, duel: { gold: QG[o[7]], land: o[8] } });
  };

  const here = () => { try { return clean(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { return fresh(); } };
  const copy = () => { try { localStorage.setItem(KEY, JSON.stringify(api.data)); } catch { } };
  const take = s => { const d = api.data; for (const k of ['stars', 'forms']) { for (const n of Object.keys(d[k])) delete d[k][n]; Object.assign(d[k], s[k]); } Object.assign(d.quick, s.quick); Object.assign(d.duel, s.duel); d.snd = s.snd; if (s.lang) d.lang = s.lang; if (s.dev) d.dev = s.dev; d.cmd = s.cmd; d.seen = s.seen; if (s.told) d.told = s.told; else delete d.told; d.at = s.at; if (s.more) d.more = s.more; else delete d.more; if (s.war) d.war = s.war; else delete d.war; };

  /* state: load (asking), ok (stored), busy (storing), slow (no answer, still trying), off (no account storage in this view) */
  const wait = ms => new Promise(r => setTimeout(r, ms)), limit = (p, ms) => Promise.race([p, wait(ms).then(() => { throw { code: 'unavailable' }; })]), DEAD = ['invalid_argument', 'quota_exceeded', 'not_granted', 'capability_disabled', 'capability_removed', 'revoked', 'transform_error'];
  let ref = null, open = false, sent = '', busy = false, again = false, tries = 0, tell = () => { }, go;
  const api = { data: here(), state: 'load', where: !WEB ? 'claude' : APP ? 'app' : IOS ? 'safari' : 'web', ios: IOS, ready: new Promise(r => { go = r; }) };
  const mark = (st, changed) => { api.state = st; if (st !== 'load') go(); tell(st, !!changed); };

  /* one write at a time, only when something changed, and never before the store has told us what it holds */
  const push = async () => {
    if (!open || !api.data.at) return; if (busy) { again = true; return; }
    const body = text(api.data); if (body === sent) { if (api.state !== 'ok') mark('ok'); return; }
    busy = true; again = false; mark('busy'); const late = setTimeout(() => mark('slow'), 10000);
    try {
      await limit(ref.set(JSON.parse(body)), 45000);
      clearTimeout(late); sent = body; tries = 0; busy = false; if (!open) mark('off'); else if (again) push(); else mark('ok');
    } catch (e) {
      clearTimeout(late); if (DEAD.includes(e && e.code)) { busy = false; open = false; mark('off'); return; }
      mark('slow'); await wait(Math.min(30000, 900 * 2 ** tries++) * (.7 + Math.random() * .6)); busy = false; push();
    }
  };
  const listen = () => ref.onSnapshot(snap => {
    if (snap.metadata.hasPendingWrites) return; // my own write on its way
    let changed = false;
    if (snap.exists) { const there = clean(snap.data()), was = text(api.data); if (!busy) sent = text(there); take(join(api.data, there)); changed = text(api.data) !== was; if (changed) copy(); }
    if (!snap.metadata.fromCache) open = true;
    if (busy) { again = true; if (changed) tell(api.state, true); }
    else if (open && api.data.at && text(api.data) !== sent) { if (changed) tell(api.state, true); push(); }
    else if (open) mark('ok', changed); else if (changed) tell(api.state, true);
  }, e => { open = false; if (e && e.code === 'unavailable') { mark('slow'); setTimeout(listen, 4000); } else mark('off'); });
  const connect = async () => {
    const can = () => window.claude && typeof window.claude.use === 'function'; for (let i = 0; i < 8 && !can(); i++) await wait(250); if (!can()) { mark('off'); return; }
    try { const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]), id = user ? await user.id() : null; if (!db || !id) { mark('off'); return; } ref = db.doc('data/users/' + id + '/progress'); listen(); } catch { mark('off'); }
  };

  /* ---- on a website ---- */
  const disk = (mode, f) => new Promise((ok, no) => {
    const o = indexedDB.open(KEY, 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onerror = () => no(o.error);
    o.onsuccess = () => { const db = o.result; try { const t = db.transaction('kv', mode, { durability: 'strict' }), q = f(t.objectStore('kv')); t.oncomplete = () => { db.close(); ok(q.result); }; t.onabort = t.onerror = () => { db.close(); no(t.error); }; } catch (e) { db.close(); no(e); } };
  });
  /* on an iPhone the address carries the progress: a Home Screen icon made from this page, or "Open in Safari", takes it along */
  const address = () => { if (api.where !== 'safari') return; try { history.replaceState(history.state, '', location.pathname + location.search + (Object.keys(api.data.stars).length ? '#' + write(api.data) : '')); } catch { } };
  let asked = 0;
  const stow = async () => {
    take(join(api.data, here())); // another tab may have won something in the meantime
    const body = JSON.stringify(api.data); let good = false; try { localStorage.setItem(KEY, body); good = localStorage.getItem(KEY) === body; } catch { } mark(good ? 'ok' : 'busy'); address();
    if (!asked++ && navigator.storage && navigator.storage.persist && !/Firefox/.test(UA)) navigator.storage.persist().catch(() => { }); // "please do not clean this up". Firefox would ask the player
    try { await limit(disk('readwrite', s => s.put(body, 'save')), 3000); good = true; } catch { } mark(good ? 'ok' : 'off');
  };
  const more = s => LEVELS.some(l => (s.stars[l.n] || 0) > (api.data.stars[l.n] || 0));
  const fromAddress = () => { const s = location.hash.length > 4 ? read(location.hash) : null; if (s) address(); if (s && api.where !== 'safari') try { history.replaceState(history.state, '', location.pathname + location.search); } catch { } return s; };
  const website = async () => {
    const s = fromAddress(), was = text(api.data); try { const b = await limit(disk('readonly', k => k.get('save')), 2500); if (b) take(join(api.data, clean(JSON.parse(b)))); } catch { }
    if (s && APP) take(join(api.data, s)); // the icon was made from this address
    const changed = text(api.data) !== was; if (api.data.at) await stow(); else { let good = false; try { localStorage.setItem(KEY + '-try', '1'); localStorage.removeItem(KEY + '-try'); good = true; } catch { try { await limit(disk('readwrite', k => k.put('1', 'try')), 3000); good = true; } catch { } } mark(good ? 'ok' : 'off'); }
    if (changed) tell(api.state, true); if (s && !APP && more(s)) offer(s);
    addEventListener('hashchange', () => { const n = fromAddress(); if (n && more(n)) offer(n); });
    addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; const old = text(api.data); take(join(api.data, here())); if (text(api.data) !== old) { address(); tell(api.state, true); } });
  };

  let offer = () => { };
  api.keep = () => { api.data.at = Math.max(Date.now(), api.data.at + 1); if (WEB) stow(); else { copy(); push(); } };
  api.on = (f, g) => { tell = f; if (g) offer = g; f(api.state, false); };
  api.start = () => { if (WEB) { website(); return; } setTimeout(() => { if (api.state === 'load') mark('slow'); }, 8000); connect(); };
  api.code = () => (WEB ? location.origin + location.pathname + '#' : '') + write(api.data); // on a website a link, in Claude a code
  api.read = read; api.add = s => { take(join(api.data, s)); api.keep(); tell(api.state, true); };
  for (const n of ['pagehide', 'visibilitychange']) addEventListener(n, () => { if (!WEB && (document.visibilityState === 'hidden' || n === 'pagehide')) push(); });
  api.parts = { clean, join, text, fresh, write, read }; // for tests
  return api;
})();
