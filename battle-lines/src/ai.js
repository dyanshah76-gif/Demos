/* ================= THE COMPUTER'S ARMIES (quick battle) =================
   rows: front line first, seen from the army's own side. more: what it buys with the gold that is left. */
const PLANS = [
  { rows: ['.phhhp.', '..aaa..', '.s.1.s.', '...b...'], ord: { p: 'hold' }, more: 'sahx' },
  { rows: ['L.sps.L', '..axa..', '.r.1.r.'], ord: { r: 'flank' }, more: 'psab' },
  { rows: ['.skkks.', '..aaa..', 'p..2..p', '...t...'], ord: { p: 'hold' }, more: 'xsab' },
  { rows: ['.ppspp.', '.a.x.a.', '..s1s..'], more: 'pasb' },
  { rows: ['q.hhh.q', '..aaa..', 'r..3..r'], ord: { r: 'reserve' }, more: 'qhas' },
  { rows: ['.s.e.s.', 'p.x.x.p', '..a2a..', '...t...'], more: 'epas' },
  { rows: ['.h.h.h.', '.x.x.x.', '.sa1as.', 'r.....r'], ord: { r: 'flank' }, more: 'xhsa' },
  { rows: ['.hshsh.', '..a.a..', 'p.t2t.p'], ord: { p: 'hold' }, more: 'hsab' },
  { rows: ['hc.s.ch', '.x.s.x.', '..a4a..'], more: 'shap' },
  { rows: ['.shhhs.', '..aaa..', '.p.4.p.', '..L.L..'], ord: { L: 'flank', p: 'hold' }, more: 'sahb' },
  // need: only for players who have all of these
  { need: 'm', rows: ['m.shs.m', '..aaa..', '.p.1.p.'], ord: { p: 'hold' }, more: 'psah' },
  { need: 'j', rows: ['.jjsjj.', '..a.a..', '.h.1.h.', '...b...'], more: 'jsah' },
  { need: 'i', rows: ['.sshss.', '.ii.ii.', 'p..2..p', '..a.a..'], ord: { p: 'hold' }, more: 'isa' },
  { need: 'f', rows: ['.hshsh.', '..f.f..', 'p..2..p', '..a.a..'], ord: { p: 'hold' }, more: 'sfha' },
  { need: 'g', rows: ['.hgsgh.', '..a.a..', 'p..4..p'], ord: { p: 'hold' }, more: 'sahp' },
  { need: 'w', rows: ['.swhws.', '..a.a..', 'p..4..p'], ord: { p: 'hold' }, more: 'sahp' },
  { need: 'u', rows: ['.skkks.', '..aua..', 'p..2..p'], ord: { p: 'hold' }, more: 'shax' },
  { need: 'o', rows: ['.hshsh.', '..a.a..', 'p..2..p', '...o...'], ord: { p: 'hold' }, more: 'sahp' },
  { need: 'd', rows: ['d.shs.d', '..aaa..', '.p.1.p.'], ord: { p: 'hold' }, more: 'psah' },
  { need: 'v', rows: ['.svsvs.', '..a.a..', 'p..1..p'], ord: { p: 'hold' }, more: 'sahv' },
  { need: 'n', rows: ['.n.n.n.', 'p.hhh.p', '.aa2aa.'], ord: { p: 'hold', h: 'hold' }, more: 'sax' },
  { need: 'z', rows: ['pzhhhzp', '..a.a..', '.a.1.a.'], ord: { p: 'hold', h: 'hold' }, more: 'xas' },
  { need: 'y', rows: ['.skkks.', '..aya..', 'p..2..p'], ord: { p: 'hold' }, more: 'shax' },
  { need: 'H', rows: ['.sshss.', 'H.aaa.H', '...1...'], ord: { s: 'hold', h: 'hold' }, more: 'sahb' },
  { need: 'M', rows: ['.sshss.', 'M.aaa.M', 'p..3..p'], ord: { M: 'flank', p: 'hold' }, more: 'sahp' },
  { need: 'G', rows: ['.ss.ss.', 'p.aGa.p', '...2...'], ord: { p: 'hold', s: 'hold' }, more: 'sahb' },
  { need: 'C', rows: ['.hhhhh.', '.aaaa..', 'p.C1..p'], ord: { h: 'hold', p: 'hold' }, more: 'ahsa' }
];
/* bred in about twenty thousand test battles. Nobody told them to put archers behind the line: they all did */
const CHAMPS = {
  800: [
    { rows: ['...k...','..kpk..','.s.2.s.','.......'] },
    { rows: ['hpp.pph','.a.x.a.','...2...','.......'] },
    { need: 'i', rows: ['s.hkh.s','..i.i..','...2...','.......'] }
  ],
  1200: [
    { rows: ['..hkh..','...a...','s.k2k.s','...t...'] },
    { rows: ['sss.sss','paalaap','..s2s..','.......'], ord: { '2,1': 'reserve', '4,1': 'reserve' } },
    { rows: ['hp.h.ph','saa.aas','s..1..s','...p...'], ord: { '1,0': 'hold', '5,0': 'hold' } },
    { rows: ['sshhhss','t.a2a.t','.......','.......'] },
    { need: 'u', rows: ['.skkks.','..aua..','p..2..p','.......'], ord: { p: 'hold' } },
    { need: 'u', rows: ['.hhkhh.','..tut..','p..2..p','.......'], ord: { p: 'hold' } }
  ],
  1600: [
    { rows: ['.kk.kk.','kaa.aak','p..2..p','.......'], ord: { '0,2': 'hold', '6,2': 'hold' } },
    { rows: ['ssx.xss','.xabax.','.p...p.','..L2L..'], ord: { '1,2': 'hold', '5,2': 'hold', '2,3': 'flank', '4,3': 'flank' } },
    { rows: ['.phthp.','qssassq','..hbh..','...2...'], ord: { '1,0': 'hold', '5,0': 'hold' } },
    { need: 'wu', rows: ['ws.s.sw','.sa2as.','p.tut.p','.......'], ord: { p: 'hold' } },
    { need: 'u', rows: ['.kkhkk.','.aauaa.','p..2..p','.......'], ord: { p: 'hold' } },
    { need: 'fu', rows: ['.hhkhh.','.f.u.f.','.at2ta.','.......'] }
  ],
  2000: [
    { rows: ['.sk.ks.','xaa2aax','kpa.apk','...t...'], ord: { '1,2': 'hold', '5,2': 'hold' } },
    { rows: ['shh.hhs','xaa2aax','.ph.hp.','..L.L..'], ord: { '1,2': 'hold', '5,2': 'hold', '2,3': 'flank', '4,3': 'flank' } },
    { need: 'u', rows: ['shkkkhs','.aauaa.','p.t2t.p','.......'], ord: { p: 'hold' } },
    { need: 'wu', rows: ['ws.k.sw','.aauaa.','pht2thp','.......'], ord: { p: 'hold' } }
  ]
};
/* a troop that the player does not have yet is replaced by the closest one that he has */
const LIKE = { levy: 'sword', spear: 'sword', shield: 'sword', axe: 'sword', crossbow: 'archer', scout: 'spear', banner: 'sword', lancer: 'scout', knight: 'axe', catapult: 'crossbow', harcher: 'archer', elephant: 'knight', javelin: 'sword', pike: 'spear', camel: 'scout', gunner: 'crossbow', wagon: 'shield', fire: 'archer', surgeon: 'banner', rocket: 'catapult', sling: 'archer', hook: 'axe', mantlet: 'shield', staker: 'spear', water: 'banner', ambush: 'axe', mounted: 'scout', ballista: 'catapult', supply: 'banner' };
const like = (t, can) => { while (!can.includes(t)) t = LIKE[t]; return t; };
const tame = (a, can, cmds) => ({ squads: a.squads.map(q => Object.assign({}, q, { t: !U[q.t].cmd ? like(q.t, can) : cmds.includes(q.t) ? q.t : 'leon' })) });
/* f: one of the new battlefields (FIELDS in fields.js). Whoever has the wall pays for it, and whoever has to break it brings axes and stones */
const foeArmy = (gold, level, r, can = SHOP, cmds = CMDS, f) => {
  const wall = f && f.l.wall && f.solo ? f.l.wall[0].side + 1 : 0;
  const has = p => !p.need || [...p.need].every(ch => can.includes(LET[ch])), pickOf = a => a[r() * a.length | 0], lists = level === 2 && CHAMPS[gold] ? CHAMPS[gold].filter(has) : null, P = lists ? pickOf(lists) : pickOf(PLANS.filter(has)), out = []; let g = (level === 0 ? gold * .78 : gold) * (f && f.red || 1);
  const A0 = readArmy(P.rows, P.ord), A = tame(A0, can, cmds).squads, full = lists && !wall && A.every((q, i) => q.t === A0.squads[i].t), more = [...(wall === 1 ? 'xt' : '') + (P.more || 'sahpa')].map(ch => like(LET[ch], can)), flip = r() < .5, cm = A.find(q => U[q.t].cmd) || { t: 'leon', c: 3, r: 2 }; out.push({ t: cm.t, c: cm.c, r: cm.r, o: cm.o });
  const mid = A.filter(q => !U[q.t].cmd).sort((a, b) => (a.r * 2 + Math.abs(a.c - 3) * .6 + (U[a.t].soft ? -1 : 0)) - (b.r * 2 + Math.abs(b.c - 3) * .6 + (U[b.t].soft ? -1 : 0)));
  const cnt = {}, price = list => { const k = {}; return list.reduce((n, q) => { const m = (cnt[q.t] || 0) + (k[q.t] = k[q.t] === undefined ? 0 : k[q.t] + 1); return n + priceOf(q.t, m); }, 0); }, take = list => { g -= price(list); for (const q of list) cnt[q.t] = (cnt[q.t] || 0) + 1; }; // Red pays the same prices
  const pair = []; for (const q of mid) if (!pair.some(p => p.includes(q))) pair.push(mid.filter(w => w.t === q.t && w.r === q.r && Math.abs(w.c - 3) === Math.abs(q.c - 3))); // wings are bought in pairs
  for (const p of pair) { if (price(p) <= g) { out.push(...p); take(p); } else if (p.length > 1 && price([p[0]]) <= g && r() < .5) { out.push(p[0]); take([p[0]]); } }
  const free = t => { const u = U[t], rows = u.fort ? [0] : u.soft || t === 'banner' || t === 'pike' ? [1, 2] : [0, 1, 2], cols = u.horse ? [0, 6, 1, 5] : [3, 2, 4, 1, 5, 0, 6]; for (const y of rows) for (const c of cols) if (!out.some(q => q.c === c && q.r === y) && (!u.soft || out.some(q => q.r < y && Math.abs(q.c - c) <= 1 && !U[q.t].soft))) return { c, r: y }; return null; };
  for (let i = 0; i < 24 && !full; i++) { const t = more[i % more.length]; if (price([{ t }]) > g || t === 'banner' && out.some(q => q.t === t)) { if (g < 80) break; continue; } const f = free(t); if (f) { out.push({ t, o: undefined, ...f }); take([{ t }]); } }
  if (level === 0) for (let i = 0; i < 3; i++) { const a = pickOf(out.filter(q => !U[q.t].cmd)), b = pickOf(out.filter(q => !U[q.t].cmd)); if (a && b) { [a.r, b.r] = [b.r, a.r];[a.c, b.c] = [b.c, a.c]; a.o = b.o = undefined; } } // a beginner mixes things up
  return { squads: out.map(q => ({ t: q.t, c: flip ? 6 - q.c : q.c, r: q.r, o: wall === 2 && !U[q.t].cmd ? q.r ? 'guard' : 'hold' : q.o })) };
};
/* quick battle: a better opponent sometimes puts his middle in deep ranks, or draws his wings out wide. Never both everywhere, and never the same twice */
const ranksOf = (A, level, r) => {
  if (!level || r() > (level > 1 ? .6 : .35)) return A; const F1 = A.squads.filter(q => shapes(q.t) && q.r === 0), mid = F1.filter(q => Math.abs(q.c - 3) < 2), out = F1.filter(q => Math.abs(q.c - 3) > 1); if (F1.length < 3) return A;
  if (r() < .6) { for (const q of mid) q.f = 'd'; if (level > 1 && r() < .4) for (const q of out) q.f = 'w'; } else for (const q of out) q.f = 'w'; return A;
};
