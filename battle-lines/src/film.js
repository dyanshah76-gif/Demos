/* ================= THE FILM =================
   After a battle you can watch it as a film. The same seed and the same orders give the same battle again, so nothing has to be stored
   but a short list of what happened and when. The director chooses the moments from that list, cuts them together and moves the camera.
   Times are in steps of the battle (30 per second). */
const Film = {
  /* what a moment is worth. The first of its kind counts most */
  WORTH: { fallen: 100, arrive: 72, boom: 46, stomp: 40, charge: 44, brace: 52, mad: 58, flanked: 38, rout: 30, collapse: 0, salvo: 64, flames: 30, staked: 50, skill: 34, rally: 14, mess: 26, cartlost: 60, wreck: 40, crash: 34 },
  DART: ['arrow', 'bolt', 'jav', 'stone', 'pebble', 'ball', 'rkt', 'pot'],
  /* one line of the list, or nothing */
  note(e, B, pr) {
    if (e.k === 'shoot') return { t: B.tick, k: 'shoot', x: e.x, z: e.z, kind: e.kind };
    if (e.k === 'hit' || e.k === 'block') return Film.DART.includes(e.kind) || e.shot ? null : { t: B.tick, k: 'melee', x: e.x, z: e.z };
    if ((e.k === 'dead' && ['arrow', 'bolt', 'jav'].includes(e.kind)) || e.k === 'boom') { // whose shot was it? pr: what was in the air a moment ago
      const p = pr.filter(p => p.T - p.t < .09 && p.T > .8).map(p => [Math.hypot(p.x1 - e.x, p.z1 - e.z), p]).filter(q => q[0] < 2.4).sort((a, b) => a[0] - b[0])[0]; if (p) { const q = p[1]; return { t: B.tick, k: e.k, x: e.x, z: e.z, kind: q.k, n: e.n || 0, id: -1, side: 0, u: e.m && e.m.u.beast ? 1 : 0, fly: [q.x0, q.z0, q.x1, q.z1], T: Math.round(q.T * 30) }; }
    }
    if (e.k === 'dead') return { t: B.tick, k: 'dead', x: e.x, z: e.z, kind: e.kind, u: e.m && e.m.u.beast ? 1 : 0 };
    if (e.k === 'blade' || e.k === 'dragon') return e.w === 'parry' || e.w === 'cut' ? null : { t: B.tick, k: 'guest', w: e.w, x: e.x, z: e.z };
    if (Film.WORTH[e.k] === undefined) return null; const s = e.s; return { t: B.tick, k: e.k, x: e.x === undefined ? s ? s.cx : 0 : e.x, z: e.z === undefined ? s ? s.cz : 0 : e.z, id: s ? s.id : -1, side: e.side === undefined ? s ? s.side : 0 : e.side, n: e.n || 0, big: s && s.u.charge > 60 ? 1 : 0 };
  },
  /* the list of shots. a, b: from which step to which. t: the moment itself */
  plan(log, end, me, seed, cmds) {
    const out = [], R = rng(seed + 5), first = log.find(e => e.k === 'melee'), hit = first ? first.t : end, room = (a, b) => a >= 0 && !out.some(s => a < s.b + 14 && b > s.a - 14), put = s => { if (!room(s.a, s.b)) return false; out.push(s); return true; };
    put({ k: 'line', a: 0, b: Math.min(50, Math.max(24, hit * .3 | 0)) });
    if (first) put({ k: 'clash', a: hit - 20, b: hit + 34, t: hit + 4, x: first.x, z: first.z });
    // the two commanders, just before the armies meet
    const c0 = out[0].b, gap = hit - 20 - c0; if (cmds && gap > 40) { put({ k: 'hero', a: c0 + 14, b: c0 + 23, side: me }); out.push({ k: 'hero', a: c0 + 23, b: c0 + 32, side: 1 - me }); }
    const last = Math.max(out[out.length - 1].b + 16, end - 46); out.push({ k: 'last', a: last, b: Math.max(end + 14, last + 30), t: end, x: 0, z: 0 });
    // one arrow and one stone are followed, and only those that find somebody
    const fly = (L, n) => { for (let i = 0; i < 16 && L.length; i++) { const e = L[R() * L.length | 0]; if (put({ k: 'fly', a: e.t - Math.min(n, e.T - 1), b: e.t + 22, t: e.t, x: e.x, z: e.z, kind: e.kind, fly: e.fly })) return 1; } return 0; };
    fly(log.filter(e => e.k === 'boom' && e.fly && e.n > 1 && e.t > 50 && e.t < end - 70).sort((a, b) => b.n - a.n).slice(0, 3), 46);
    fly(log.filter(e => e.k === 'dead' && e.fly && !e.u && e.t > 45 && e.t < end - 70).sort((a, b) => b.T - a.T).slice(0, 12), 38);
    // the best moments, and the thickest of the fight
    const seen = {}, C = []; for (const e of log) { let w = Film.WORTH[e.k]; if (!w) continue; seen[e.k] = (seen[e.k] || 0) + 1; w = w / Math.sqrt(seen[e.k]) + (e.k === 'boom' ? Math.min(40, e.n * 7) : 0) + (e.big ? 22 : 0); C.push(Object.assign({}, e, { w })); }
    const heat = {}; for (const e of log) if (e.k === 'melee' || e.k === 'dead') { const q = heat[e.t / 45 | 0] || (heat[e.t / 45 | 0] = { n: 0, x: 0, z: 0, t: (e.t / 45 | 0) * 45 + 22 }); const w = e.k === 'dead' ? 3 : 1; q.n += w; q.x += e.x * w; q.z += e.z * w; }
    Object.values(heat).sort((a, b) => b.n - a.n).slice(0, 12).forEach((q, i) => C.push({ k: 'thick', t: q.t, x: q.x / q.n, z: q.z / q.n, w: 36 - i * 2 }));
    C.sort((a, b) => b.w - a.w); let n = 0, th = 0; for (const e of C) { if (n >= 5) break; if (e.k === 'thick' && th > 2) continue; const pre = 24; if (put(Object.assign({}, e, { a: e.t - pre, b: e.t + (e.k === 'thick' ? 40 : 30) }))) { n++; if (e.k === 'thick') th++; } }
    out.sort((a, b) => a.a - b.a); out.push({ k: 'win', a: out[out.length - 1].b, b: out[out.length - 1].b + 125 }); let sd = 1; for (const s of out) { s.sd = sd; sd = -sd; s.me = me; s.r = R(); } return out;
  },
  /* with a guest: the moments of his story at which time nearly stops */
  peaks(log) { const P = [], add = t => { if (!P.some(q => Math.abs(q - t) < 26)) P.push(t); }; for (const w of ['land', 'sheath', 'slam', 'roar', 'sweep']) log.filter(e => e.w === w).slice(0, w === 'sweep' ? 2 : 3).forEach(e => add(e.t + (w === 'land' ? 1 : 3))); log.filter(e => e.w === 'fall').slice(0, 1).forEach(e => { if (!P.includes(e.t + 5)) P.push(e.t + 5); }); log.filter(e => e.w === 'dive').forEach(e => P.push(e.t - 5.75)); /* not a whole number: slow, but without the picture in ink */ log.filter(e => e.w === 'strike').forEach((e, i) => { if (i % 6 === 1) add(e.t + 1); }); return P; },
  /* how fast time runs. It rushes towards the moment, hangs there, and rushes on */
  pace(s, tick, P) {
    const ramp = (d, lo, hi, a = 9, b = 13) => lo + (hi - lo) * Math.pow(clamp(Math.abs(d) / (d < 0 ? a : b), 0, 1), 1.7);
    if (s.k === 'all') { let v = 1.3; for (const t of P || []) v = Math.min(v, ramp(tick - t, .07, 1.3, 7, 9)); return v; }
    if (s.k === 'line') return .55; if (s.k === 'hero') return .3; if (s.k === 'win') return .8; if (s.k === 'fly') return tick < s.t - 8 ? .62 : ramp(tick - s.t, .05, .62, 8, 16);
    return ramp(tick - s.t, s.k === 'last' ? .045 : s.k === 'thick' ? .1 : .06, 1.75);
  },
  /* how near the moment is: 0 to 1 */
  near(s, tick, P) { if (s.k === 'all') return Math.max(0, ...(P || []).map(t => 1 - Math.abs(tick - t) / 7)); return s.t === undefined ? 0 : clamp(1 - Math.abs(tick - s.t) / (s.k === 'fly' ? 5 : 8), 0, 1); },
  /* where the camera stands. u: 0 to 1 through the shot. m: what it remembers during this shot */
  look(s, u, B, m, w, dt, al) {
    const f = s.me ? Math.PI : 0, z1 = s.me ? -1 : 1, go = (x, y, z, yaw, pitch, d) => ({ x, y, z, yaw, pitch, d: d * (w ? .8 : 1) }), soft = (x, z, k) => { if (m.x === undefined) { m.x = x; m.z = z; } const q = 1 - Math.exp(-dt * k); m.x += (x - m.x) * q; m.z += (z - m.z) * q; }, e = ease(u);
    if (s.k === 'line') { const L = B.sq.filter(q => q.side === s.me && q.n), r = Math.min(...L.map(q => q.r)), F = L.filter(q => q.r <= r + (L.length > 3 ? 0 : 3)), x0 = Math.min(...F.map(q => q.cx)), x1 = Math.max(...F.map(q => q.cx)), z = F.reduce((a, q) => a + q.cz, 0) / F.length; return go(x0 + (x1 - x0) * (.12 + .7 * e), 1.9, z, f + Math.PI - s.sd * (.62 - .3 * e), .1 + .05 * e, 17 + 3 * e); }
    if (s.k === 'fly') {
      if (!m.p && B.tick < s.t) m.p = B.pr.find(p => p.x0 === s.fly[0] && p.z0 === s.fly[1] && p.x1 === s.fly[2] && p.z1 === s.fly[3]);
      const p = m.p, big = s.kind === 'stone', now = B.tick + al - 1, out = Math.max(0, now - s.t + 1); if (!p) return go(s.x, 1.4, s.z, f + s.sd * .9, .14, big ? 20 : 12);
      const t = clamp((p.t + al / 30) / p.T, 0, 1), g = out > 0 ? 1 : t, y = out > 0 ? p.y1 : p.y0 + (p.y1 - p.y0) * t + p.arc * 4 * t * (1 - t) * .55, k = ease(clamp(out / 14, 0, 1)), e2 = ease(clamp((t - .55) / .45, 0, 1));
      return go(p.x0 + (p.x1 - p.x0) * g, y * (1 - k) + 1.2 * k, p.z0 + (p.z1 - p.z0) * g, Math.atan2(p.x0 - p.x1, p.z0 - p.z1) + s.sd * (.16 + .5 * e2 + .75 * k), .09 + .13 * e2 - .06 * k, (big ? 14 : 6.4) + e2 * (big ? 5 : 3.4) + k * (big ? 10 : 2.6)); // behind it, then beside it, and in the end you see him fall
    }
    if (s.k === 'hero') { const q = B.sq.find(q => q.side === s.side && q.u.cmd && q.n), h = q && (q.men.find(m => !m.dead) || q); if (!h) return go(0, 2, 0, f, .2, 24); const hx = h.x === undefined ? q.cx : h.x, hz = h.z === undefined ? q.cz : h.z, up = q.u.horse ? 1.5 : 0; return go(hx, 1.5 + up, hz, (s.side ? 0 : Math.PI) + s.sd * (.5 - .22 * u), .05 + .02 * u, 12.5 + up * 2 - 2.2 * u); }
    if (s.k === 'win') {
      if (!m.q) { const S1 = B.sq.filter(q => q.n && q.side === (B.over ? B.over.win : s.me) && q.state !== 'rout' && !q.u.cargo), c = S1.find(q => q.u.cmd) || S1.sort((a, b) => b.n - a.n)[0]; m.q = c || { cx: 0, cz: 0, side: s.me, u: {} }; }
      const q = m.q; soft(q.cx, q.cz, 3); return go(m.x, (q.u.beast ? 3.6 : q.u.horse ? 2.8 : 2) + e, m.z, (q.side ? 0 : Math.PI) + s.sd * (.75 - 1.15 * e), .07 + .26 * e * e, (q.u.beast ? 24 : 15) + 15 * e * e);
    }
    if (s.k === 'last') { const D = B.men.filter(q => !q.dead && !q.out && (q.mel > 0 || q.s.state === 'rout')); if (D.length) { D.sort((a, b) => a.x - b.x); const X = D[D.length >> 1].x; D.sort((a, b) => a.z - b.z); soft(X, D[D.length >> 1].z, 1.6); } else if (m.x === undefined) soft(0, 0, 1); return go(m.x, 1.8, m.z, f + s.sd * (.95 - .5 * e), .17 + .05 * e, 25 - 5 * e); }
    let x = s.x, z = s.z, d = 19, p = .16, q = s.id >= 0 && B.sq[s.id]; if (q && q.n && (s.k === 'rout' || s.k === 'flanked' || s.k === 'mad' || s.k === 'rally' || s.k === 'mess')) { soft(q.cx, q.cz, 4); x = m.x; z = m.z; d = 23; }
    if (s.k === 'boom' || s.k === 'salvo' || s.k === 'flames') { d = 25; p = .24; } if (s.k === 'arrive' || s.k === 'skill') { d = 34; p = .28; } if (s.k === 'thick') { d = 21; p = .2; } if (s.k === 'fallen') d = 15; if (q && q.u.beast) d += 7;
    return go(x, 1.8, z, f + s.sd * ((s.k === 'clash' ? 1.05 : .8) + .35 * s.r - .5 * u), p, d - 3.5 * e);
  }
};
