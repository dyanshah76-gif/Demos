/* ================= MOMENTS =================
   Everything here only LOOKS at the battle (state and events) and never changes it: two phones and the film compute the same as without it.
   watch(B)    a note taker: after every step he gets the events. He remembers who ran and why, who was surrounded, who took the bait
   turn(w, sd) the moment at which the army of side sd broke, with one sentence that says why
   ways(w, me) how the battle was won, by facts only. They are kept with the battle in the save (`how`)
   Below: the short replay of the turning point, the big words, the men on both sides. ui.js calls them with one line each. */
const Moments = (() => {
  const LEFT = LX('on the left'), MID = LX('in the middle'), RIGHT = LX('on the right');
  const hyp = Math.hypot, ELSE = 6; // how many seconds before the flight count as its reason
  /* how many men stand there: an animal or a machine counts the men who work it */
  const CREW = { elephant: 3, catapult: 2, rocket: 2, wagon: 2 };
  const men = L => L.reduce((a, q) => a + (U[q.t].drg || U[q.t].cargo ? 0 : (q.n0 || U[q.t].men) * (CREW[q.t] || (U[q.t].siege && U[q.t].men < 2 ? 2 : 1))), 0);

  const watch = B => ({ B, H: [], runs: [], fell: [], bait: [], ring: new Set(), took: new Set(), said: [], out: [], brk: [0, 0], flank: 0, slow: 0, free: [], n: 0 });
  const hand = t => (t.cut || 0) + (t.pierce || 0) + (t.crush || 0), shot = t => (t.arrow || 0) + (t.bolt || 0) + (t.jav || 0) + (t.pebble || 0) + (t.ball || 0) + (t.rkt || 0) + (t.stone || 0);
  /* which side of him is he on? 0 front, 1 side, 2 behind */
  const pos = (s, e) => { const dx = e.cx - s.cx, dz = e.cz - s.cz, l = hyp(dx, dz) || 1, c = (Math.sin(s.yaw) * dx + Math.cos(s.yaw) * dz) / l; return c > .4 ? 0 : c > -.5 ? 1 : 2; };
  const tell = (w, k, x, z, col, text, big) => { // at most four in a battle, each kind twice, and never two at once
    const t = w.B.t; if (k !== 'break' && [0, 1].some(sd => w.B.power(sd) < w.B.start[sd] * .3)) return false; /* it is decided, he does not need words for that */ const same = w.said.filter(q => q.k === k).length; if (w.said.length > 3 || same > 1 || k === 'flank' && w.said.length > 2 || w.said.some(q => t - q.t < (k === 'flank' ? 5 : 3.5) && !(big && q.k === 'flank'))) return false;
    w.said.push({ k, t }); const m = { k, x, z, col, text, slow: 0 }; if (big && w.slow < 2 && !w.said.some(q => q.s && t - q.t < 9)) { w.slow++; m.slow = 1; w.said[w.said.length - 1].s = 1; } if (k !== 'flank') w.out.push(m); return true;
  };
  const sample = w => {
    const B = w.B, t = B.t; w.n++;
    for (const s of B.sq) {
      const h = w.H[s.id] || (w.H[s.id] = []), k = s.st.took, L = {}; if (!s.n) continue;
      for (const id in s.st.from) { const e = B.sq[id]; if (e && e.side !== s.side) L[id] = [s.st.from[id], e.n && s.eng > 0 && hyp(e.cx - s.cx, e.cz - s.cz) < 9 ? pos(s, e) : 0]; }
      h.push({ t, hand: hand(k), shot: shot(k), side: s.st.side, rear: s.st.rear, L }); if (h.length > 16) h.shift();
      if (s.o0 !== s.o && s.st.went === undefined && w.free.every(q => q !== s.id) && readOrder(s.o0).w === 't' && s.o !== 'reserve' && t > 10) w.free.push(s.id);
      // enemies on all four sides of him?
      if (w.n % 2 || w.ring.has(s.id) || s.n < 3 || s.eng < .3 || s.state !== 'ok' || !(s.u.foot || s.u.horse) || s.flee > 0) continue; const q = [0, 0, 0, 0], own = [0, 0, 0, 0], who = new Set();
      for (const m of B.men) { if (m.dead || m.out || m.s === s || m.s.state === 'rout') continue; const dx = m.x - s.cx, dz = m.z - s.cz, l = hyp(dx, dz); if (l > 6.5) continue; const i = Math.abs(dx) > Math.abs(dz) ? dx > 0 ? 0 : 1 : dz > 0 ? 2 : 3; if (m.side === s.side) own[i]++; else { q[i]++; who.add(m.s.id); } }
      if (who.size > 1 && q.every((n, i) => n > 1 && n > own[i])) { w.ring.add(s.id); tell(w, 'ring', s.cx, s.cz, 1 - s.side, LX('Surrounded!'), 1); }
    }
    // he runs after men who fall back, and then somebody stands beside him
    for (const b of w.bait) { if (t > b.t + 15) continue; for (const [id, x, z, base] of b.E) { const e = B.sq[id]; if (w.took.has(id) || !e.n) continue; if (e.tgt && b.sq.includes(e.tgt.id) && t < b.t + 8 && hyp(e.cx - x, e.cz - z) > 3.5) b.go.add(id); if (b.go.has(id) && e.st.side + e.st.rear - base > .1 * e.n0 * e.u.hp) { w.took.add(id); tell(w, 'bait', e.cx, e.cz, b.side, LX('He took the bait!'), 1); } } }
  };
  /* after every step of the battle. A small word of the scene that would be one too many gets `mute` */
  const step = (w, ev) => {
    const B = w.B, t = B.t; if (B.tick % 15 === 0 && !B.over) sample(w);
    for (const e of ev) {
      if (e.k === 'feint' || e.k === 'pull') { const L = e.q || (e.s ? [e.s] : []), sd = L.length ? L[0].side : e.side; if (L.length) w.bait.push({ t, side: sd, sq: L.map(s => s.id), go: new Set(), E: B.sq.filter(q => q.side !== sd && q.n && !q.u.siege).map(q => [q.id, q.cx, q.cz, q.st.side + q.st.rear]) }); }
      else if (e.k === 'fallen' && e.s) { w.fell.push({ t, id: e.s.id, side: e.s.side, x: e.s.cx, z: e.s.cz }); }
      else if (e.k === 'flanked' && e.s) { if (!tell(w, 'flank', e.s.cx, e.s.cz, 1 - e.s.side)) e.mute = 1; }
      else if (e.k === 'rout' && e.s) {
        const s = e.s; w.runs.push({ t, id: s.id, side: s.side, x: s.cx, z: s.cz, n: s.n / s.n0, pw: B.power(s.side) / (B.start[s.side] || 1), y: reason(w, s) });
        const sd = s.side, near = w.runs.filter(r => r.side === sd && t - r.t < 5); if (!w.brk[sd] && near.length > 2 && t < 900) { w.brk[sd] = t; const m = near.length; tell(w, 'break', near.reduce((a, r) => a + r.x, 0) / m, near.reduce((a, r) => a + r.z, 0) / m, 2 + sd, LX('They are breaking!'), 1); }
      }
    }
  };
  /* why did he run? Only what really happened to him in the last seconds */
  const reason = (w, s) => {
    const B = w.B, H = w.H[s.id] || [], t = B.t, a = H.find(h => t - h.t <= ELSE) || { hand: 0, shot: 0, side: 0, rear: 0, L: {} }, k = s.st.took, D = { hand: hand(k) - a.hand, shot: shot(k) - a.shot, side: s.st.side - a.side, rear: s.st.rear - a.rear }, all = D.hand + D.shot || 1;
    const got = {}, flank = {}; let last = a.L; for (const h of H) if (h.t > a.t) { for (const id in h.L) { const d = h.L[id][0] - (last[id] ? last[id][0] : 0); got[id] = (got[id] || 0) + d; if (h.L[id][1]) flank[id] = (flank[id] || 0) + d; } last = h.L; } for (const id in s.st.from) if (B.sq[id] && B.sq[id].side !== s.side) got[id] = (got[id] || 0) + s.st.from[id] - (last[id] ? last[id][0] : 0);
    const top = (o, f) => { const L = Object.keys(o).filter(id => o[id] > 0 && (!f || f(B.sq[id]))).sort((p, q) => o[q] - o[p]); return L.length ? +L[0] : -1; }, crowd = B.sq.filter(e => e.side !== s.side && e.n && e.eng > .2 && hyp(e.cx - s.cx, e.cz - s.cz) < 6.5).length;
    if (w.fell.some(f => f.side === s.side && t - f.t < 3)) return { k: 'cmd', by: -1 };
    if (D.hand > .35 * all && D.rear > .28 * D.hand) return { k: 'rear', by: top(flank) }; if (D.hand > .35 * all && D.rear + D.side > .42 * D.hand) return { k: 'side', by: top(flank) };
    const near = w.runs.find(r => r.side === s.side && t - r.t < 2.5 && hyp(r.x - s.cx, r.z - s.cz) < 11); if (near && s.n / s.n0 > .45) return { k: 'pull', by: -1 };
    if (D.shot > .6 * all) return { k: 'shot', by: top(got, e => !!e.u.range) }; if (crowd > 2) return { k: 'crowd', by: top(got), c: crowd }; const f = top(got); return { k: f >= 0 && B.sq[f].u.range && D.shot > .3 * all ? 'shot' : 'front', by: f };
  };

  /* the moment that turned the battle against side sd: usually the first squad that ran and pulled others with it, or the commander. Not somebody who was already spent */
  const turn = (w, sd) => {
    const B = w.B, R = w.runs.filter(r => r.side === sd && !B.sq[r.id].u.cargo), C = [], cost = id => B.sq[id].u.cost || 180, after = (t, T, me) => R.filter(r => r.id !== me && r.t >= t && r.t <= t + T);
    for (const r of R) { const A = after(r.t, 9, r.id); C.push(Object.assign({}, r, { k: 'run', w: (cost(r.id) * (r.n < .3 ? .4 : 1) + A.reduce((a, q) => a + cost(q.id) * .6, 0)) * (r.pw < .35 ? .45 : 1) * (r === R[0] ? 1.25 : 1), more: new Set(A.map(q => q.id)).size })); }
    for (const f of w.fell) if (f.side === sd) { const A = after(f.t, 7, f.id); if (A.length) C.push(Object.assign({}, f, { k: 'cmd', w: 100 + A.reduce((a, q) => a + cost(q.id) * .9, 0), more: A.length, y: { k: 'cmd', by: -1 } })); }
    for (const s of B.sq) if (s.side === sd && !s.u.cargo && !s.u.cmd && !s.n && s.state === 'dead') { const h = w.H[s.id], t = h && h.length ? h[h.length - 1].t : 0; if (t) C.push({ k: 'gone', t, id: s.id, side: sd, x: s.cx, z: s.cz, w: cost(s.id) * .55 + after(t, 6, s.id).reduce((a, q) => a + cost(q.id) * .4, 0), more: after(t, 6, s.id).length, y: null }); }
    if (!C.length) return null; let b = C.sort((p, q) => q.w - p.w || p.t - q.t)[0];
    for (let i = 0; i < 3 && b.k === 'run'; i++) { const p = C.filter(q => q.k === 'run' && q.t < b.t && b.t - q.t < 3.5 && hyp(q.x - b.x, q.z - b.z) < 13 && q.n > .3).sort((p, q) => p.t - q.t)[0]; if (!p) break; b = p; } // who ran before him, right beside him?
    b.first = b.k === 'run' && b.id === R[0].id; return b;
  };
  const place = (x, me) => { const q = me ? -x : x; return q < -4 ? LEFT : q > 4 ? RIGHT : MID; };
  /* one or two plain sentences. me: who reads it. cname: what a commander is called */
  const text = (w, b, me, cname) => {
    const B = w.B, s = B.sq[b.id], own = s.side === me, nm = U[s.t].name, at = tr(place(own ? s.x0 : b.x, me)), O = [];
    if (b.k === 'cmd') O.push(own ? TX`${cname(s.t, s.side)} fell after ${Math.round(b.t)} seconds, and every squad lost courage.` : TX`The commander of the other army fell, and his men lost heart.`);
    else if (b.k === 'gone') O.push(own ? TX`Your ${nm} ${at} fought to the last man. Then there was a hole in your line.` : TX`Their ${nm} ${at} fought to the last man. Then there was a hole in their line.`);
    else O.push(own ? b.first ? TX`Your ${nm} ${at} ran first.` : TX`Your ${nm} ${at} ran, and your line broke there.` : b.first ? TX`Their ${nm} ${at} ran first.` : TX`Their ${nm} ${at} ran, and their line broke there.`);
    const y = b.y, by = y && y.by >= 0 ? U[B.sq[y.by].t].name : TX`The enemy`; if (y && b.k === 'run') O.push({ cmd: () => TX`Their commander had just fallen.`, rear: () => TX`${by} hit them from behind.`, side: () => TX`${by} hit them from the side.`, pull: () => TX`They saw their neighbours run.`, shot: () => TX`${by} kept shooting at them.`, crowd: () => TX`${y.c} squads fought them at the same time.`, front: () => TX`${by} beat them from the front.` }[y.k]());
    if (b.more > 1 && b.k === 'run') O.push(TX`Then ${b.more} more squads ran.`); return O;
  };

  /* ---------- how it was won ---------- */
  /* bit in the save, sign, name. Never change the order, only add at the end (15 places) */
  const WAYS = [
    ['bait', 'fallb', LX('Perfect trap')],
    ['few', 'hold', LX('Almost nobody lost')],
    ['roll', 'side', LX('One broke, all ran')],
    ['safe', 'aim', LX('Nobody reached your shooters')],
    ['ring', 'redo', LX('Surrounded')],
    ['spear', 'pass', LX('Riders stopped')],
    ['head', 'crown', LX('Commander first')],
    ['many', 'army', LX('Few against many')],
    ['back', 'flank', LX('From behind')],
    ['firm', 'lead', LX('Nobody ran')],
    ['late', 'reserve', LX('The reserve decided it')]
  ];
  const ways = (w, me) => {
    const B = w.B, S = B.sq.filter(s => s.side === me && !s.u.cargo), E = B.sq.filter(s => s.side !== me), sum = (L, f) => L.reduce((a, s) => a + f(s), 0), T = o => Object.values(o).reduce((a, b) => a + b, 0), dealt = sum(E, s => T(s.st.took)) || 1, n0 = sum(S, s => s.n0), out = sum(S, s => s.men.filter(m => m.dead || m.fled || s.state === 'rout').length), R = w.runs.filter(r => r.side === me), F = w.runs.filter(r => r.side !== me), W = {};
    if (!B.over || B.over.win !== me || B.over.late || B.drgs.length || E.length < 3) return [];
    const caught = E.filter(e => w.took.has(e.id)); if (caught.length > 1 || caught.some(e => e.st.routAt)) W.bait = 10;
    if (out <= n0 * .1) W.few = 9; const f0 = F[0]; if (f0 && F.filter(r => r.t <= f0.t + 8).length >= Math.max(4, E.length * .6) && F.filter(r => r.n > .4).length >= 3) W.roll = 6;
    const A = S.filter(s => s.u.soft && s.u.range && !s.u.siege && !s.u.kite); if (A.length > 1 && A.every(s => !hand(s.st.took) && s.state === 'ok') && sum(A, s => s.st.dealt) > dealt * .25 && E.filter(e => !e.u.soft && !e.u.cmd).length > 2) W.safe = 7;
    if (E.filter(e => w.ring.has(e.id)).length > 1) W.ring = 7.5; if (sum(E, s => s.st.braced) >= 4) W.spear = 6.5;
    const h = w.fell.find(f => f.side !== me); if (h && !R.some(r => r.t < h.t) && h.t < B.over.t * .7) W.head = 7;
    const a = men(S), b = men(E); if (b >= a * 1.4 && sum(E, s => s.u.cost || 0) >= sum(S, s => s.u.cost || 0) * .95) W.many = 8.5;
    if (sum(E, s => s.st.rear) > dealt * .28) W.back = 6; if (!R.length && !w.fell.some(f => f.side === me) && out > n0 * .28 && S.length > 4) W.firm = 5.5;
    if (w.free.some(id => S.includes(B.sq[id]) && B.sq[id].st.dealt > dealt * .18)) W.late = 7.2;
    return Object.keys(W).sort((p, q) => W[q] - W[p]).slice(0, 3);
  };
  const mask = L => L.reduce((a, k) => a | 1 << WAYS.findIndex(q => q[0] === k), 0), list = v => WAYS.filter((q, i) => v >> i & 1);

  /* ---------- the short replay ---------- */
  let X = null, el = null; const $ = id => document.getElementById(id);
  const CSS = `#mcap{position:absolute;z-index:1;left:14px;right:14px;bottom:calc(9.5% + 14px);max-width:520px;margin:0 auto;padding:10px 14px 11px;background:rgba(255,255,255,.96);border:3px solid var(--ink);border-radius:12px;color:var(--ink);font-weight:700;font-size:16px;line-height:1.35}#mcap[hidden]{display:none}#mcap u{display:block;text-decoration:none;font:400 18px/1.2 var(--head);margin-bottom:3px;color:var(--redd)}#mcap.g u{color:#14803c}
#ttl .odds{display:block;margin-top:4px;font:800 13px/1.1 var(--body);white-space:nowrap}#ttl .odds i{display:inline-block;width:9px;height:9px;margin:0 4px 0 0;border-radius:50%;background:var(--blue);border:1.5px solid #fff}#ttl .odds i+i,#ttl .odds i.r{background:var(--red);margin-left:9px}
.ways{display:flex;flex-wrap:wrap;gap:6px;margin:10px auto 0}.ways span{display:flex;align-items:center;gap:4px;padding:3px 7px 3px 5px;border:2.5px solid var(--ink);border-radius:10px;background:var(--y);font-weight:800;font-size:13px;line-height:1.2}.ways span.old{background:#fff}.ways .ic{width:16px;height:16px;flex:none}
#sheet p.odd{margin:8px auto 0;font-weight:800}.hits{display:flex;height:22px;margin:4px auto 0;border:2.5px solid var(--ink);border-radius:8px;overflow:hidden;font-weight:800;font-size:12.5px;line-height:18px;color:#fff;text-align:center;white-space:nowrap}.hits i{font-style:normal;overflow:hidden;background:#5c5f78}.hits i+i{background:var(--blue)}.hitl{display:flex;justify-content:space-between;gap:10px;margin:12px auto 0;font-weight:700;font-size:13.5px}
.mr .mw{display:flex;gap:3px;margin-top:3px}.mr.r .mw{justify-content:flex-end}.mr .mw i{display:grid;place-items:center;width:21px;height:21px;border-radius:6px;background:var(--y);border:2px solid var(--ink);box-sizing:border-box}.mr .mw .ic{width:13px;height:13px;stroke-width:3}`;
  const init = x => { X = x; const s = document.createElement('style'); s.textContent = CSS; document.head.append(s); el = document.createElement('div'); el.id = 'mcap'; el.hidden = true; $('film').append(el); };
  /* before: 2.5 seconds, after: 2. back: afterwards he stands in front of his formation again */
  const go = back => {
    const { G } = X, w = G.mom, me = G.mode === 'duel' ? G.B.over.win : X.ME(), won = G.B.over.win === me, b = G.turnP; if (!w || !b) return; const T = Math.round(b.t * 30), s = G.B.sq[b.id];
    X.filmGo(0, { k: 'rp', a: Math.max(0, T - 62), b: T + 56, t: T, id: b.id, by: b.y && b.y.by >= 0 ? b.y.by : -1, me, back: back && s.side === me && { c: s.c, r: s.r, t: s.t, y: b.y ? b.y.k : '', key: G.mode + G.lv }, sd: 1 }); el.className = won ? 'g' : ''; el.innerHTML = `<u>${won ? TX`Best moment` : TX`What broke first?`}</u>${text(w, b, me, X.cname).slice(0, 2).join(' ')}`; el.hidden = true;
  };
  /* one picture of it. one(): a step of the battle, quietly or with sound */
  const roll = (dt, F, one) => {
    const { G, S } = X, s = F.rp, B = G.B; if (B.tick < s.a) { F.in = 1; F.black = 1; const t = performance.now(); while (B.tick < s.a && performance.now() - t < 34) one(1); F.skip = (F.skip || 0) + 1; if (B.tick < s.a) return; F.skip = 0; F.i = 0; S.parts.length = S.rings.length = S.texts.length = 0; S.shake = 0; el.hidden = false; }
    F.in = 0; F.black = Math.max(0, F.black - dt * 6); const now = B.tick + G.al - 1, d = Math.abs(now - s.t); F.rate = X.CALM() ? .8 : .85 - .5 * Math.max(0, 1 - d / 16); F.acc += dt * .86 * F.rate; let n = 0; while (F.acc >= X.DT && n++ < 4) { one(); F.acc -= X.DT; } if (n >= 4) F.acc = 0; G.al = Math.max(0, Math.min(1, F.acc / X.DT));
    const q = B.sq[s.id], e = s.by >= 0 && B.sq[s.by].n ? B.sq[s.by] : null, m = F.m, u = Math.min(1, (now + 1 - s.a) / (s.b - s.a)), near = e && hyp(e.cx - q.cx, e.cz - q.cz) < 16 ? .3 : 0, x = q.cx + (near ? (e.cx - q.cx) * near : 0), z = q.cz + (near ? (e.cz - q.cz) * near : 0), k = m.x === undefined ? 1 : 1 - Math.exp(-dt * 3); m.x = (m.x || 0) + (x - (m.x || 0)) * k; m.z = (m.z || 0) + (z - (m.z || 0)) * k; if (m.y === undefined) m.y = (s.me ? Math.PI : 0) + (m.x > 0 ? .5 : -.5) * (X.wide() ? 1.6 : 1);
    const c = X.CALM() ? .5 : u; S.to({ T: [m.x, 1.4 + landH(G.land, m.x, m.z), m.z], yaw: m.y - (m.x > 0 ? .25 : -.25) * c, pitch: .78 - .1 * c, d: (X.wide() ? 28 : 36) - 6 * c, fov: .66, ox: 0, oy: .06 }, 0); S.near = 0; S.see = null;
    if (now >= s.b) { F.hold = (F.hold || 0) + dt; if (F.hold > .5) { X.filmEnd(); if (s.back) { G.brk = s.back; X.again(); } } }
  };
  /* the rings around the squad, in the replay and afterwards in the formation */
  const marks = M => {
    const { G } = X, F = X.FM(); if (F && F.rp && G.scr === 'film') { const q = G.B.sq[F.rp.id], e = F.rp.by >= 0 && G.B.sq[F.rp.by], p = X.CALM() ? 0 : .35 * Math.sin(G.t * 6); if (q) M.push({ k: 5, x: q.cx, z: q.cz, s: 4.6 + p, c: [1, .83, 0], a: 1 }); if (e && e.n) M.push({ k: 5, x: e.cx, z: e.cz, s: 3.6, c: e.side ? [1, .3, .3] : [.4, .65, 1], a: .75 }); }
    else if (G.scr === 'deploy' && mine()) { const [x, z] = cellXZ(0, G.brk.c, G.brk.r); M.push({ k: 0, x, z, s: 2.95, asp: .825, c: [1, .83, 0], a: .62 + (X.CALM() ? 0 : .22 * Math.sin(G.t * 4)), t: .22 }); } return M;
  };
  /* and an arrow over it, because its men hide the square they stand on */
  const arrow = cx => {
    const { G, S } = X, b = mine(); if (!b || b.off) return; const [x, z] = cellXZ(0, b.c, b.r), [a, y0] = S.px(x, landH(G.land, x, z) + 3.6, z), y = y0 + (X.CALM() ? 0 : Math.sin(G.t * 5) * 3), P = [[-7, -24], [7, -24], [7, -13], [14, -13], [0, 2], [-14, -13], [-7, -13]];
    cx.save(); cx.beginPath(); P.forEach((p, i) => i ? cx.lineTo(a + p[0], y + p[1]) : cx.moveTo(a + p[0], y + p[1])); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = '#171326'; cx.stroke(); cx.fillStyle = '#ffd400'; cx.fill(); cx.restore();
  };
  /* a softer time for a moment: down to a third and back, never a stop */
  const slow = (G, dt) => { if (!(G.soft > 0)) return 1; G.soft -= dt; const t = 1 - Math.max(0, G.soft) / .95; return 1 - .66 * Math.min(1, Math.sin(Math.min(1, t) * Math.PI) * 1.4); };
  const show = (S, G, calm) => { const w = G.mom; while (w.out.length) { const m = w.out.shift(); S.say(m.text, m.x, landH(G.land, m.x, m.z) + 5.5, m.z, m.col, 2); if (m.slow && !calm) G.soft = .95; } };

  /* ---------- the men on both sides, on the placing screen ---------- */
  const odds = () => {
    const { G } = X, me = G.turn, hid = G.mode === 'duel' || G.mode === 'online' || G.see || X.has('hide') || G.mode === 'war', a = men(G.plan[me]), b = men(X.seen(1 - me)); /* only what he can see */ let t = $('ttl').querySelector('.odds'); if (hid) { if (t) t.remove(); return; }
    if (!t) { t = document.createElement('span'); t.className = 'odds'; $('ttl').append(t); } t.innerHTML = `<i></i>${TX`You ${a}`}<i class="r"></i>${TX`Red ${b} men`}`;
  };

  /* ---------- the result page ---------- */
  /* called before the page is built: what turned it, how it was won, and whether that is new for this battle */
  const sum = (save, L, me) => {
    const { G } = X, w = G.mom, won = G.B.over.win === me; G.turnP = null; G.ways = []; if (!w || w.B !== G.B) return; const b = turn(w, G.B.over.win ? 0 : 1); if (b && !G.B.drgs.length) G.turnP = b; if (won) { const old = L && save.how && save.how[L.n] || 0, W = ways(w, me); G.ways = W.map(k => [...WAYS.find(q => q[0] === k), !(old >> WAYS.findIndex(q => q[0] === k) & 1)]); if (L && W.length) { (save.how = save.how || {})[L.n] = old | mask(W); return (old | mask(W)) !== old; } }
  };
  const first = me => { const { G } = X; return G.turnP ? [{ good: G.B.over.win === me, text: text(G.mom, G.turnP, me, X.cname).join(' ') }] : []; };
  const btn = me => X.G.turnP && X.G.rec && X.G.rec.args ? `<button class="btn ${X.G.B.over.win === me ? '' : 'y'}" id="rb">${ic('eye')}${X.G.B.over.win === me ? TX`Best moment` : TX`What broke first?`}</button>` : '';
  /* one line of help in front of the formation, until he taps it away or changes that squad */
  const mine = () => { const { G } = X, b = G.brk; return b && b.key === G.mode + G.lv && G.scr === 'deploy' && !G.turn && G.plan[0].some(q => q.c === b.c && q.r === b.r && q.t === b.t) ? b : null; };
  const tip = () => { const b = mine(); return !b || b.off ? '' : b.y === 'side' || b.y === 'rear' ? TX`Your line broke here. Put somebody beside this squad, or keep a reserve.` : TX`Your line broke here. Help this squad: a strong friend beside it, or somebody behind it.`; };
  const chips = () => X.G.ways.length ? `<div class="ways">${X.G.ways.map(q => `<span class="${q[3] ? '' : 'old'}">${ic(q[1])}${tr(q[2])}</span>`).join('')}</div>` : '';
  const proud = me => { const { G } = X, B = G.B, a = men(B.sq.filter(s => s.side === me)), b = men(B.sq.filter(s => s.side !== me)); return !B.drgs.length && B.over.win === me && b >= a * 1.15 ? `<p class="odd">${TX`${a} men beat ${b}.`}</p>` : ''; };
  const hits = me => { const E = X.G.B.sq.filter(s => s.side !== me), h = E.reduce((a, s) => a + hand(s.st.took), 0), f = E.reduce((a, s) => a + s.st.side + s.st.rear, 0); if (h < 300) return ''; const v = Math.max(0, Math.min(100, Math.round(f / Math.max(h, f) * 100))); return `<p class="hitl"><span>${TX`Your blows: from the front`}</span><span>${TX`side and behind`}</span></p><div class="hits"><i style="width:${100 - v}%">${v < 90 ? 100 - v + ' %' : ''}</i><i style="width:${v}%">${v > 10 ? v + ' %' : ''}</i></div>`; };
  const signs = v => { const L = v ? list(v) : []; return L.length ? `<div class="mw" role="img" aria-label="${L.map(q => tr(q[2])).join(', ')}">${L.map(q => `<i title="${tr(q[2])}">${ic(q[1])}</i>`).join('')}</div>` : ''; };
  return { watch, step, turn, text, ways, mask, list, men, WAYS, init, go, roll, marks, arrow, slow, show, odds, sum, first, btn, tip, chips, proud, hits, signs };
})();
