/* ================= THE FILM =================
   After a battle you can watch it as a film. The same seed and the same orders give the same battle again, so nothing has to be stored
   but a short list of what happened and when. The director chooses the moments from that list, cuts them together and moves the camera.
   Times are in steps of the battle (30 per second).
   The rhythm: calm and long at first (the line, the two commanders, the bows go up), then the armies run into each other, then the best moments,
   then many short ones, one after the other, then the last blow in the slowest time of all, and the winner under a big sky. */
const Film = {
  /* what a moment is worth. The first of its kind counts most */
  WORTH: { fallen: 100, arrive: 72, boom: 46, stomp: 40, charge: 60, brace: 58, mad: 58, flanked: 12, rout: 12, collapse: 0, salvo: 64, flames: 30, staked: 50, skill: 26, rally: 10, mess: 20, cartlost: 60, wreck: 40, crash: 34 },
  DART: ['arrow', 'bolt', 'jav', 'stone', 'pebble', 'ball', 'rkt', 'pot'],
  /* one line of the list, or nothing */
  note(e, B, pr) {
    if (e.k === 'shoot') return { t: B.tick, k: 'shoot', x: e.x, z: e.z, kind: e.kind };
    if (e.k === 'hit' || e.k === 'block') return Film.DART.includes(e.kind) || e.shot ? null : { t: B.tick, k: 'melee', x: e.x, z: e.z };
    if ((e.k === 'dead' && ['arrow', 'bolt', 'jav'].includes(e.kind)) || e.k === 'boom') { // whose shot was it? pr: what was in the air a moment ago
      const p = pr.filter(p => p.T - p.t < .09 && p.T > .8).map(p => [Math.hypot(p.x1 - e.x, p.z1 - e.z), p]).filter(q => q[0] < 2.4).sort((a, b) => a[0] - b[0])[0]; if (p) { const q = p[1]; return { t: B.tick, k: e.k, x: e.x, z: e.z, kind: q.k, n: e.n || 0, id: -1, side: 0, u: e.m && e.m.u.beast ? 1 : 0, fly: [q.x0, q.z0, q.x1, q.z1], T: Math.round(q.T * 30) }; }
    }
    if (e.k === 'dead') { // a blow from man to man: who, whom, and how many others stand around them
      const r = { t: B.tick, k: 'dead', x: e.x, z: e.z, kind: e.kind, u: e.m && e.m.u.beast ? 1 : 0 }, d = e.m; if (d && (d.fx || d.fz) && ['cut', 'pierce', 'crush'].includes(e.kind) && !d.toss) { const X = e.x - d.fx, Z = e.z - d.fz; let a = -1, q = 1.2, n = 0; B.men.forEach((m, i) => { if (m.dead || m.out) return; if (m.side !== d.side) { const l = Math.hypot(m.x - X, m.z - Z); if (l < q) { q = l; a = i; } } if (Math.hypot(m.x - e.x, m.z - e.z) < 3) n++; }); if (a >= 0) { r.v = B.men.indexOf(d); r.by = a; r.n = n; r.th = Math.atan2(d.fx, d.fz); r.c = (d.u.cmd ? 2 : 0) + (B.men[a].u.cmd ? 2 : 0) + (B.men[a].u.horse || d.u.horse ? .6 : 0) + (B.men[a].u.beast || d.u.beast ? -3 : 0); } }
      return r;
    }
    if (e.k === 'blade' || e.k === 'dragon') return e.w === 'parry' || e.w === 'cut' ? null : { t: B.tick, k: 'guest', w: e.w, x: e.x, z: e.z };
    if (Film.WORTH[e.k] === undefined) return null; const s = e.s; return { t: B.tick, k: e.k, x: e.x === undefined ? s ? s.cx : 0 : e.x, z: e.z === undefined ? s ? s.cz : 0 : e.z, id: s ? s.id : -1, side: e.side === undefined ? s ? s.side : 0 : e.side, n: e.n || 0, big: s && s.u.charge > 60 ? 1 : 0, h: s && s.u.horse ? 1 : 0, run: e.k === 'charge' && s ? Math.max(0, ...s.men.map(m => m.dead || m.out ? 0 : m.run)) : 0 };
  },
  /* the list of shots. a, b: from which step to which. t: the moment itself. whip: the camera swings over to it, without a curtain */
  plan(log, end, me, seed, cmds) {
    const out = [], R = rng(seed + 5), first = log.find(e => e.k === 'melee'), hit = first ? first.t : end, room = (a, b, g = 14) => a >= 0 && !out.some(s => a < s.b + g && b > s.a - g), put = (s, g) => { if (!room(s.a, s.b, g)) return false; out.push(s); return true; };
    put({ k: 'line', a: 0, b: Math.min(48, Math.max(24, hit * .3 | 0)) });
    if (first) put({ k: 'clash', a: hit - 26, b: hit + 30, t: hit + 4, x: first.x, z: first.z });
    // if riders are the first to arrive, you see them come
    const c0 = out[0].b, r0 = log.find(e => e.k === 'charge' && e.h && e.run > 7 && Math.abs(e.t - hit) < 14); if (r0 && hit - 58 > c0 + 2) out.push({ k: 'ride', a: hit - 58, b: hit - 26, id: r0.id, x: r0.x, z: r0.z, t: hit });
    // the two commanders, just before the armies meet
    const gap = hit - (r0 ? 58 : 26) - c0; if (cmds && gap > 40) { put({ k: 'hero', a: c0 + 14, b: c0 + 23, side: me }); out.push({ k: 'hero', a: c0 + 23, b: c0 + 32, side: 1 - me }); }
    // the last blow. If two men are in it, the camera goes to these two
    const K = log.filter(e => e.k === 'dead' && e.v !== undefined && e.t > 20), fin = K.filter(e => e.t > end - 34 && e.t <= end && e.c > -2).sort((a, b) => b.t - b.n * 2 - a.t + a.n * 2)[0];
    if (fin) out.push(Object.assign({}, fin, { k: 'duel', a: Math.max(fin.t - 24, out[out.length - 1].b + 2), b: Math.max(end + 12, fin.t + 26), t: fin.t, last: 1 })); else { const last = Math.max(out[out.length - 1].b + 16, end - 46); out.push({ k: 'last', a: last, b: Math.max(end + 14, last + 30), t: end, x: 0, z: 0 }); }
    // the first volley: a row of archers draws and lets go
    const S = log.filter(e => e.k === 'shoot' && e.kind === 'arrow' && e.t > 34 && e.t < end - 60), dense = e => { let n = 0; for (const q of S) if (Math.abs(q.t - e.t) < 10 && Math.hypot(q.x - e.x, q.z - e.z) < 6) n++; return n > 3; }; for (const e of S.slice(0, 220)) if (room(e.t - 22, e.t + 14) && dense(e)) { put({ k: 'volley', a: e.t - 22, b: e.t + 14, t: e.t + 1, x: e.x, z: e.z }); break; }
    // one arrow and one stone are followed, and only those that find somebody
    const fly = (L, n) => { for (let i = 0; i < 16 && L.length; i++) { const e = L[R() * L.length | 0]; if (put({ k: 'fly', a: e.t - Math.min(n, e.T - 1), b: e.t + 22, t: e.t, x: e.x, z: e.z, kind: e.kind, fly: e.fly })) return 1; } return 0; };
    fly(log.filter(e => e.k === 'boom' && e.fly && e.n > 1 && e.t > 50 && e.t < end - 70).sort((a, b) => b.n - a.n).slice(0, 3), 46);
    fly(log.filter(e => e.k === 'dead' && e.fly && !e.u && e.t > 45 && e.t < end - 70).sort((a, b) => b.T - a.T).slice(0, 12), 38);
    // riders: first from the ground in front of them, then the crash
    let rides = 0; for (const e of log) { if (rides > 1) break; if (e.k === 'charge' && e.h && e.run > 7 && e.t > 50 && room(e.t - 34, e.t + 26)) { out.push({ k: 'ride', a: e.t - 34, b: e.t - 7, id: e.id, x: e.x, z: e.z, t: e.t }); out.push(Object.assign({}, e, { a: e.t - 7, b: e.t + 26, cut: 1 })); rides++; } }
    // the best moments
    const seen = {}, C = []; for (const e of log) { let w = Film.WORTH[e.k]; if (!w) continue; seen[e.k] = (seen[e.k] || 0) + 1; w = w / Math.sqrt(seen[e.k]) + (e.k === 'boom' ? Math.min(40, e.n * 7) : 0) + (e.big ? 22 : 0); C.push(Object.assign({}, e, { w })); }
    for (const e of K) C.push(Object.assign({}, e, { k: 'duel', w: 74 - e.n * 2.2 + e.c * 12 + R() * 6 }));
    const heat = {}; for (const e of log) if (e.k === 'melee' || e.k === 'dead') { const q = heat[e.t / 45 | 0] || (heat[e.t / 45 | 0] = { n: 0, x: 0, z: 0, t: (e.t / 45 | 0) * 45 + 22 }); const w = e.k === 'dead' ? 3 : 1; q.n += w; q.x += e.x * w; q.z += e.z * w; }
    Object.values(heat).sort((a, b) => b.n - a.n).slice(0, 12).forEach((q, i) => C.push({ k: 'thick', t: q.t, x: q.x / q.n, z: q.z / q.n, w: 30 - i * 2 }));
    C.sort((a, b) => b.w - a.w); let n = 0, th = 0, du = 0; for (const e of C) { if (n >= 3) break; if (e.k === 'thick' && (th > 0 || K.length > 5) || e.k === 'duel' && (du > 1 || e.t < hit + 20)) continue; if (put(Object.assign({}, e, { a: e.t - 22, b: e.t + (e.k === 'duel' ? 24 : 30) }))) { n++; if (e.k === 'thick') th++; if (e.k === 'duel') du++; } }
    // then many short ones, faster and faster, before the last blow
    const L = K.filter(e => e.t > hit + 25 && e.c > -2).sort((a, b) => (b.t > end * .45 ? 6 : 0) - b.n + b.c - (a.t > end * .45 ? 6 : 0) + a.n - a.c); let q = 0; for (const e of L) { if (q > 5) break; if (put(Object.assign({}, e, { k: 'duel', a: e.t - 7, b: e.t + 9, quick: 1 }), 5)) q++; }
    out.sort((a, b) => a.a - b.a); out.push({ k: 'win', a: out[out.length - 1].b, b: out[out.length - 1].b + 122 }); let sd = 1; for (let i = 0; i < out.length; i++) { const s = out[i], p = out[i - 1]; s.sd = sd; sd = -sd; s.me = me; s.r = R(); if (p && !s.cut && s.a > p.b && s.a - p.b < 110 && p.k !== 'line' && p.k !== 'hero' && s.k !== 'last' && s.k !== 'win') s.whip = 1; } return out;
  },
  /* with a guest: the moments of his story at which time nearly stops */
  peaks(log) { const P = [], add = t => { if (!P.some(q => Math.abs(q - t) < 26)) P.push(t); }; for (const w of ['land', 'sheath', 'slam', 'roar', 'sweep']) log.filter(e => e.w === w).slice(0, w === 'sweep' ? 2 : 3).forEach(e => add(e.t + (w === 'land' ? 1 : 3))); log.filter(e => e.w === 'fall').slice(0, 1).forEach(e => { if (!P.includes(e.t + 5)) P.push(e.t + 5); }); log.filter(e => e.w === 'dive').forEach(e => P.push(e.t - 5.75)); /* not a whole number: slow, but without the picture in ink */ log.filter(e => e.w === 'strike').forEach((e, i) => { if (i % 6 === 1) add(e.t + 1); }); return P; },
  /* how fast time runs. It rushes towards the moment, hangs there, and rushes on. It never stands still */
  pace(s, tick, P) {
    const ramp = (d, lo, hi, a = 9, b = 13) => lo + (hi - lo) * Math.pow(clamp(Math.abs(d) / (d < 0 ? a : b), 0, 1), 1.7);
    if (s.k === 'all') { let v = 1.3; for (const t of P || []) v = Math.min(v, ramp(tick - t, .07, 1.3, 7, 9)); return v; }
    if (s.k === 'line') return .42; if (s.k === 'hero') return .3; if (s.k === 'win') return .78; if (s.k === 'fly') return tick < s.t - 8 ? .62 : ramp(tick - s.t, .05, .62, 8, 16);
    if (s.k === 'ride') return tick < s.b - 9 ? .5 : .5 + 1.1 * clamp((tick - s.b + 9) / 7, 0, 1); if (s.k === 'volley') return ramp(tick - s.t, .1, .95, 12, 12);
    if (s.k === 'duel') return s.quick ? ramp(tick - s.t, .26, 1.3, 5, 7) : ramp(tick - s.t - .5, s.last ? .04 : .065, s.last ? 1.1 : 1.45, 9, s.last ? 20 : 11);
    return ramp(tick - s.t, s.k === 'last' ? .045 : s.k === 'thick' ? .1 : .06, 1.5);
  },
  /* how near the moment is: 0 to 1 */
  near(s, tick, P) { if (s.k === 'all') return Math.max(0, ...(P || []).map(t => 1 - Math.abs(tick - t) / 7)); return s.t === undefined || s.k === 'ride' ? 0 : clamp(1 - Math.abs(tick - s.t) / (s.k === 'fly' ? 5 : 8), 0, 1) * (s.k === 'volley' ? .4 : 1); },
  /* where the camera stands. u: 0 to 1 through the shot. m: what it remembers during this shot */
  look(s, u, B, m, w, dt, al) {
    const f = s.me ? Math.PI : 0, go = (x, y, z, yaw, pitch, d) => ({ x, y, z, yaw, pitch, d: d * (w ? .8 : 1) }), soft = (x, z, k) => { if (m.x === undefined) { m.x = x; m.z = z; } const q = 1 - Math.exp(-dt * k); m.x += (x - m.x) * q; m.z += (z - m.z) * q; }, e = ease(u), at = q => [q.px + (q.x - q.px) * al, q.pz + (q.z - q.pz) * al];
    if (s.k === 'line') { // along the shields, close and low, and up at the end, until you see how many they are
      const L = B.sq.filter(q => q.side === s.me && q.n), r = Math.min(...L.map(q => q.r)), F = L.filter(q => q.r <= r + (L.length > 3 ? 0 : 3)), x0 = Math.min(...F.map(q => q.cx)), x1 = Math.max(...F.map(q => q.cx)), z = F.reduce((a, q) => a + q.cz, 0) / F.length, h = ease(clamp((u - .45) / .55, 0, 1)), fr = s.sd > 0 ? u : 1 - u, big = F.some(q => q.u.horse || q.u.beast) ? 1.4 : 1;
      return go(x0 + (x1 - x0) * (.14 + .6 * fr), (1.35 + .8 * h) * big, z, f + Math.PI - s.sd * (1.12 - .55 * h), .035 + .1 * h, (8.5 + 11 * h) * big); }
    if (s.k === 'volley') { // beside a row of archers
      if (!m.q) m.q = B.men.filter(q => q.u.range && !q.dead && !q.out && q.side === (B.sq.filter(o => o.u.range && o.n).sort((a, b) => Math.hypot(a.cx - s.x, a.cz - s.z) - Math.hypot(b.cx - s.x, b.cz - s.z))[0] || { side: 0 }).side).sort((a, b) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(b.x - s.x, b.z - s.z))[0] || { px: s.x, pz: s.z, x: s.x, z: s.z, yaw: f }; const [x, z] = at(m.q), y = m.q.yaw; soft(x, z, 8);
      return go(m.x + Math.sin(y) * .7, 1.7, m.z + Math.cos(y) * .7, y - s.sd * (1.75 - .75 * e), .03 + .03 * e, 7.4 - 1.2 * e); }
    if (s.k === 'fly') {
      if (!m.p && B.tick < s.t) m.p = B.pr.find(p => p.x0 === s.fly[0] && p.z0 === s.fly[1] && p.x1 === s.fly[2] && p.z1 === s.fly[3]);
      const p = m.p, big = s.kind === 'stone', now = B.tick + al - 1, out = Math.max(0, now - s.t + 1); if (!p) return go(s.x, 1.4, s.z, f + s.sd * .9, .14, big ? 20 : 12);
      const t = clamp((p.t + al / 30) / p.T, 0, 1), g = out > 0 ? 1 : t, y = out > 0 ? p.y1 : p.y0 + (p.y1 - p.y0) * t + p.arc * 4 * t * (1 - t) * .55, k = ease(clamp(out / 14, 0, 1)), e2 = ease(clamp((t - .55) / .45, 0, 1));
      return go(p.x0 + (p.x1 - p.x0) * g, y * (1 - k) + 1.2 * k, p.z0 + (p.z1 - p.z0) * g, Math.atan2(p.x0 - p.x1, p.z0 - p.z1) + s.sd * (.16 + .5 * e2 + .75 * k), .09 + .13 * e2 - .06 * k, (big ? 14 : 6.4) + e2 * (big ? 5 : 3.4) + k * (big ? 10 : 2.6)); // behind it, then beside it, and in the end you see him fall
    }
    if (s.k === 'hero') { const q = B.sq.find(q => q.side === s.side && q.u.cmd && q.n), h = q && (q.men.find(m => !m.dead) || q); if (!h) return go(0, 2, 0, f, .2, 24); const hx = h.x === undefined ? q.cx : h.x, hz = h.z === undefined ? q.cz : h.z, up = q.u.horse ? 1.5 : 0; return go(hx, 1.5 + up, hz, (s.side ? 0 : Math.PI) + s.sd * (.5 - .22 * u), .05 + .02 * u, 12.5 + up * 2 - 2.2 * u); }
    if (s.k === 'duel') { // two men. From behind his shoulder around to the side, always close, and the blow falls in the middle of the picture
      const V = B.men[s.v], A = B.men[s.by], big = V && V.u.beast || A && A.u.beast ? 2.1 : V && V.u.horse || A && A.u.horse ? 1.55 : 1; if (!V) return go(s.x, 1.4, s.z, f + 1, .1, 9); const [vx, vz] = at(V), [ax, az] = A ? at(A) : [vx, vz], far = Math.hypot(ax - vx, az - vz) > 4 * big; soft(far ? vx : vx * .55 + ax * .45, far ? vz : vz * .55 + az * .45, 12);
      const c = s.quick ? 1.1 + .35 * u + .35 * s.r : .55 + 1.0 * e + .2 * s.r; return go(m.x, (1.35 - .15 * u) * big, m.z, s.th + Math.PI - s.sd * c, s.quick ? .06 : .1 - .05 * e, (s.quick ? 7.4 : s.last ? 9.4 - 2 * e : 8.8 - 1.6 * e) * big);
    }
    if (s.k === 'ride') { // from the grass in front of the riders, backwards, while they come nearer and nearer
      if (!m.q) { const q = B.sq[s.id], L = (q && q.men || []).filter(q => !q.dead && !q.out); m.q = L.sort((a, b) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(b.x - s.x, b.z - s.z))[0]; } const q = m.q; if (!q) return go(s.x, 1.8, s.z, f + 1, .1, 18); const [x, z] = at(q), h = q.pyaw + wrapA(q.yaw - q.pyaw) * al; m.h = m.h === undefined ? h : m.h + wrapA(h - m.h) * (1 - Math.exp(-dt * 5));
      return go(x + Math.sin(m.h) * .8, 1.75, z + Math.cos(m.h) * .8, m.h + s.sd * (.62 - .5 * e), .0, 13 - 4.8 * e);
    }
    if (s.k === 'win') { // over the field, down, and in front of the one who won it: he stands under a big sky
      if (!m.q) { const S1 = B.sq.filter(q => q.n && q.side === (B.over ? B.over.win : s.me) && q.state !== 'rout' && !q.u.cargo), c = S1.find(q => q.u.cmd) || S1.sort((a, b) => b.st.kills - a.st.kills)[0]; m.q = c || { cx: 0, cz: 0, side: s.me, u: {}, men: [] }; m.p = m.q.men.find(m => !m.dead && !m.out); }
      const q = m.q, p = m.p && !m.p.dead ? at(m.p) : [q.cx, q.cz], hy = m.p ? m.p.yaw : q.side ? 0 : Math.PI; m.h = m.h === undefined ? hy : m.h; soft(p[0], p[1], 6); const up = q.u.beast ? 2 : q.u.horse ? 1.3 : .35, k = ease(clamp(u / .62, 0, 1)), k2 = clamp((u - .62) / .38, 0, 1);
      return go(m.x, 1.5 + up + .25 * k, m.z, m.h + s.sd * (1.5 - 1.05 * k - .16 * k2), .34 * (1 - k) + .015, (q.u.beast ? 25 : q.u.horse ? 15 : 10.5) + 21 * (1 - k) - .9 * k2);
    }
    if (s.k === 'last') { const D = B.men.filter(q => !q.dead && !q.out && (q.mel > 0 || q.s.state === 'rout')); if (D.length) { D.sort((a, b) => a.x - b.x); const X = D[D.length >> 1].x; D.sort((a, b) => a.z - b.z); soft(X, D[D.length >> 1].z, 1.6); } else if (m.x === undefined) soft(0, 0, 1); return go(m.x, 1.8, m.z, f + s.sd * (.95 - .5 * e), .17 + .05 * e, 25 - 5 * e); }
    if (s.k === 'clash') return go(s.x, 1.7, s.z, f + s.sd * (1.68 - .3 * u), .06 + .03 * e, 23 - 8 * e); // from the side: one army comes from the left, one from the right
    let x = s.x, z = s.z, d = 19, p = .16, q = s.id >= 0 && B.sq[s.id]; if (q && q.n && (s.k === 'rout' || s.k === 'flanked' || s.k === 'mad' || s.k === 'rally' || s.k === 'mess')) { soft(q.cx, q.cz, 4); x = m.x; z = m.z; d = 23; }
    if (s.k === 'charge' || s.k === 'brace') { d = 15; p = .07; } if (s.k === 'boom' || s.k === 'salvo' || s.k === 'flames') { d = 25; p = .24; } if (s.k === 'arrive' || s.k === 'skill') { d = 34; p = .28; } if (s.k === 'thick') { d = 21; p = .2; } if (s.k === 'fallen') d = 15; if (q && q.u.beast) d += 7;
    return go(x, 1.8, z, f + s.sd * ((s.k === 'charge' || s.k === 'brace' ? 1.35 : .8) + .35 * s.r - .5 * u), p, d - 3.5 * e);
  }
};
