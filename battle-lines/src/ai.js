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
  { rows: ['.shhhs.', '..aaa..', '.p.4.p.', '..L.L..'], ord: { L: 'flank', p: 'hold' }, more: 'sahb' }
];
/* bred in about twenty thousand test battles. Nobody told them to put archers behind the line: they all did */
const CHAMPS = {
  800: [
    { rows: ['...k...','..kpk..','.s.2.s.','.......'] },
    { rows: ['hpp.pph','.a.x.a.','...2...','.......'] }
  ],
  1200: [
    { rows: ['..hkh..','...a...','s.k2k.s','...t...'] },
    { rows: ['sss.sss','paalaap','..s2s..','.......'], ord: { '2,1': 'reserve', '4,1': 'reserve' } },
    { rows: ['hp.h.ph','saa.aas','s..1..s','...p...'], ord: { '1,0': 'hold', '5,0': 'hold' } },
    { rows: ['sshhhss','t.a2a.t','.......','.......'] }
  ],
  1600: [
    { rows: ['.kk.kk.','kaa.aak','p..2..p','.......'], ord: { '0,2': 'hold', '6,2': 'hold' } },
    { rows: ['ssx.xss','.xabax.','.p...p.','..L2L..'], ord: { '1,2': 'hold', '5,2': 'hold', '2,3': 'flank', '4,3': 'flank' } },
    { rows: ['.phthp.','qssassq','..hbh..','...2...'], ord: { '1,0': 'hold', '5,0': 'hold' } }
  ],
  2000: [
    { rows: ['.sk.ks.','xaa2aax','kpa.apk','...t...'], ord: { '1,2': 'hold', '5,2': 'hold' } },
    { rows: ['shh.hhs','xaa2aax','.ph.hp.','..L.L..'], ord: { '1,2': 'hold', '5,2': 'hold', '2,3': 'flank', '4,3': 'flank' } }
  ]
};
/* a troop that the player does not have yet is replaced by the closest one that he has */
const LIKE = { levy: 'sword', spear: 'sword', shield: 'sword', axe: 'sword', crossbow: 'archer', scout: 'spear', banner: 'sword', lancer: 'scout', knight: 'axe', catapult: 'crossbow', harcher: 'archer', elephant: 'knight' };
const like = (t, can) => { while (!can.includes(t)) t = LIKE[t]; return t; };
const tame = (a, can, cmds) => ({ squads: a.squads.map(q => Object.assign({}, q, { t: !U[q.t].cmd ? like(q.t, can) : cmds.includes(q.t) ? q.t : 'leon' })) });
const foeArmy = (gold, level, r, can = SHOP, cmds = CMDS) => {
  const pickOf = a => a[r() * a.length | 0], lists = level === 2 && CHAMPS[gold] ? CHAMPS[gold] : null, P = lists ? pickOf(lists) : pickOf(PLANS), out = []; let g = level === 0 ? gold * .78 : gold;
  const A0 = readArmy(P.rows, P.ord), A = tame(A0, can, cmds).squads, full = lists && A.every((q, i) => q.t === A0.squads[i].t), more = [...(P.more || 'sahpa')].map(ch => like(LET[ch], can)), flip = r() < .5, cm = A.find(q => U[q.t].cmd) || { t: 'leon', c: 3, r: 2 }; out.push({ t: cm.t, c: cm.c, r: cm.r, o: cm.o });
  const mid = A.filter(q => !U[q.t].cmd).sort((a, b) => (a.r * 2 + Math.abs(a.c - 3) * .6 + (U[a.t].soft ? -1 : 0)) - (b.r * 2 + Math.abs(b.c - 3) * .6 + (U[b.t].soft ? -1 : 0)));
  const pair = []; for (const q of mid) if (!pair.some(p => p.includes(q))) pair.push(mid.filter(w => w.t === q.t && w.r === q.r && Math.abs(w.c - 3) === Math.abs(q.c - 3))); // wings are bought in pairs
  for (const p of pair) { const c = p.reduce((n, q) => n + U[q.t].cost, 0); if (c <= g) { out.push(...p); g -= c; } else if (p.length > 1 && U[p[0].t].cost <= g && r() < .5) { out.push(p[0]); g -= U[p[0].t].cost; } }
  const free = t => { const u = U[t], rows = u.soft ? [1, 2] : t === 'banner' ? [1, 2] : [0, 1, 2], cols = u.horse ? [0, 6, 1, 5] : [3, 2, 4, 1, 5, 0, 6]; for (const y of rows) for (const c of cols) if (!out.some(q => q.c === c && q.r === y) && (!u.soft || out.some(q => q.r < y && Math.abs(q.c - c) <= 1 && !U[q.t].soft))) return { c, r: y }; return null; };
  for (let i = 0; i < 24 && !full; i++) { const t = more[i % more.length]; if (U[t].cost > g || t === 'banner' && out.some(q => q.t === t)) { if (g < 80) break; continue; } const f = free(t); if (f) { out.push({ t, o: undefined, ...f }); g -= U[t].cost; } }
  if (level === 0) for (let i = 0; i < 3; i++) { const a = pickOf(out.filter(q => !U[q.t].cmd)), b = pickOf(out.filter(q => !U[q.t].cmd)); if (a && b) { [a.r, b.r] = [b.r, a.r];[a.c, b.c] = [b.c, a.c]; a.o = b.o = undefined; } } // a beginner mixes things up
  return { squads: out.map(q => ({ t: q.t, c: flip ? 6 - q.c : q.c, r: q.r, o: q.o })) };
};
