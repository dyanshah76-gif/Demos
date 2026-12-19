// the rules of joining two saves: order must not matter, nothing won may disappear, and two phones must agree after one exchange
import fs from 'node:fs';
const src = ['data.js', 'sim.js', 'levels.js'].map(f => fs.readFileSync(new URL('../src/' + f, import.meta.url), 'utf8')).join('\n') + fs.readFileSync(new URL('../src/save.js', import.meta.url), 'utf8');
const env = new Function('window', 'document', 'localStorage', 'addEventListener', src + '\nreturn { Save, LEVELS, U, SHOP, CMDS, ordersFor };');
const { Save, LEVELS, U, SHOP, CMDS, ordersFor } = env({}, {}, { getItem: () => null, setItem() { } }, () => { });
const { clean, join, text, fresh } = Save.parts, R = Math.random, pick = a => a[R() * a.length | 0];
const form = () => { const f = [], used = new Set(); for (let i = 0; i < 1 + R() * 6; i++) { const c = R() * 7 | 0, r = R() * 4 | 0; if (used.has(c + ',' + r)) continue; used.add(c + ',' + r); const t = i ? pick(SHOP) : pick(CMDS); f.push({ t, c, r, o: pick(ordersFor(t)) }); } return f; };
const rnd = () => { const s = fresh(); for (const l of LEVELS) if (R() < .4) s.stars[l.n] = 1 + (R() * 3 | 0); for (let i = 0; i < R() * 5; i++) s.forms[R() < .7 ? 1 + (R() * 12 | 0) : 'q' + pick([800, 1200, 1600, 2000])] = form(); s.snd = R() < .5 ? 0 : 1; s.cmd = pick(CMDS); s.all = R() < .2 ? 1 : 0; s.at = 1 + (R() * 4 | 0); s.quick = { gold: pick([800, 1200, 1600, 2000]), foe: R() * 3 | 0, land: R() * 6 | 0, see: R() * 3 | 0 }; s.duel = { gold: pick([800, 1200, 1600, 2000]), land: R() * 6 | 0 }; return clean(s); };
let bad = 0; const no = (w, ...x) => { if (bad++ < 5) console.log('FAIL', w, ...x.map(text)); };
for (let i = 0; i < 40000; i++) {
  const a = rnd(), b = rnd(), c = rnd(), ka = text(a), m = join(a, b);
  if (text(m) !== text(join(b, a))) no('order matters', a, b);
  if (text(join(a, a)) !== ka) no('same twice changes', a);
  if (text(clean(JSON.parse(text(m)))) !== text(m)) no('not stable after storing', m);
  if (text(join(a, m)) !== text(m) || text(join(b, m)) !== text(m)) no('phones do not agree', a, b);
  for (const l of LEVELS) if ((m.stars[l.n] || 0) !== Math.max(a.stars[l.n] || 0, b.stars[l.n] || 0)) no('stars', a, b);
  for (const k of [...Object.keys(a.forms), ...Object.keys(b.forms)]) if (!m.forms[k]) no('formation lost', a, b);
  if (text(a) !== ka) no('input changed', a);
  // a wiped phone that has already been touched (newer time, nothing won) must not hide the stored wins
  const wiped = fresh(); wiped.at = 99; const w = join(wiped, a); if (text(w.stars) !== text(a.stars) || text(w.forms) !== text(a.forms)) no('wiped phone wins', a);
}
// rubbish in, something playable out
for (const x of [null, 1, 'x', [], { stars: 5 }, { stars: { 1: 'a', 2: NaN, 3: 99, 44: 3, 4: -2 } }, { forms: { 1: 'x', 2: [null, 5, { t: 'constructor', c: 1, r: 1 }, { t: 'archer', c: 1, r: 1, o: 'nope' }, { t: 'archer', c: 1, r: 1 }], '__proto__': [] } }, { quick: null, duel: 4, cmd: '<b>', snd: 'x', at: 'y' }]) { try { const s = clean(x); if (text(clean(s)) !== text(s)) no('clean twice', s); console.log(text(s).slice(0, 150)); } catch (e) { bad++; console.log('FAIL throws', e.message); } }
console.log(bad ? bad + ' FAILED' : 'all good: 40000 random pairs');
// the link and the code: everything comes back, and a damaged one is refused
{ const { write, read } = Save.parts; let no = 0, long = 0; const A = 'abcXYZ019-_';
  for (let i = 0; i < 20000; i++) { const s = rnd(); s.at = 1e12 + (R() * 1e12 | 0); const w = write(s), b = read('Look: https://x.y/z#' + w + ' !'); long = Math.max(long, w.length); if (!b || text(b) !== text(s)) { if (no++ < 3) console.log('FAIL round trip', text(s), text(b)); } if (!/^[\w-]+$/.test(w)) no++;
    const p = R() * w.length | 0, c = A[R() * A.length | 0]; if (c !== w[p]) { const d = w.slice(0, p) + c + w.slice(p + 1), x = read(d); if (x && text(x) !== text(s)) { if (no++ < 3) console.log('FAIL damaged save accepted', d); } } if (read(w.slice(0, w.length - 3 - (R() * 40 | 0)))) { if (no++ < 3) console.log('FAIL cut save accepted'); } }
  for (const x of ['', null, undefined, 'hello', 'BL1-', 'BL1-0-0-0--0', '#BL1-333333333333-011110110-x--1']) if (read(x)) { no++; console.log('FAIL accepted', x); }
  const full = fresh(); for (const l of LEVELS) { full.stars[l.n] = 3; full.forms[l.n] = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) full.forms[l.n].push({ t: 'sword', c, r, o: 'advance' }); } full.at = Date.now(); console.log(no ? no + ' FAILED' : 'codes: 20000 round trips good, longest random', long, 'chars, every square full:', write(full).length); }
