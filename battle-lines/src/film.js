/* ================= THE FILM =================
   After a battle you can watch it as a film. The same seed and the same orders give the same battle again, so nothing has to be stored
   but a short list of what happened and when. The director chooses the moments from that list, cuts them together and moves the camera.
   Times are in steps of the battle (30 per second). */
const Film = {
  /* what a moment is worth. The first of its kind counts most */
  WORTH: { fallen: 100, arrive: 72, boom: 46, stomp: 40, charge: 44, brace: 52, mad: 58, flanked: 38, rout: 30, collapse: 0, salvo: 64, flames: 30, staked: 50, skill: 34, rally: 14, mess: 26, cartlost: 60, wreck: 40, crash: 34 },
  DART: ['arrow', 'bolt', 'jav', 'stone', 'pebble', 'ball', 'rkt', 'pot'],
  /* one line of the list, or nothing */
  note(e, B) {
    if (e.k === 'shoot') return { t: B.tick, k: 'shoot', x: e.x, z: e.z, kind: e.kind };
    if (e.k === 'hit' || e.k === 'block') return Film.DART.includes(e.kind) || e.shot ? null : { t: B.tick, k: 'melee', x: e.x, z: e.z };
    if (e.k === 'dead') return { t: B.tick, k: 'dead', x: e.x, z: e.z };
    if (Film.WORTH[e.k] === undefined) return null; const s = e.s; return { t: B.tick, k: e.k, x: e.x === undefined ? s ? s.cx : 0 : e.x, z: e.z === undefined ? s ? s.cz : 0 : e.z, id: s ? s.id : -1, side: e.side === undefined ? s ? s.side : 0 : e.side, n: e.n || 0, big: s && s.u.charge > 60 ? 1 : 0 };
  },
  /* the list of shots. a, b: from which step to which. t: the moment itself */
  plan(log, end, me, seed) {
    const out = [], R = rng(seed + 5), first = log.find(e => e.k === 'melee'), hit = first ? first.t : end, room = (a, b) => a >= 0 && !out.some(s => a < s.b + 14 && b > s.a - 14), put = s => { if (!room(s.a, s.b)) return false; out.push(s); return true; };
    put({ k: 'line', a: 0, b: Math.min(50, Math.max(24, hit * .3 | 0)) });
    if (first) put({ k: 'clash', a: hit - 20, b: hit + 34, t: hit + 4, x: first.x, z: first.z });
    const last = Math.max(out[out.length - 1].b + 16, end - 46); out.push({ k: 'last', a: last, b: Math.max(end + 14, last + 30), t: end, x: 0, z: 0 });
    // one arrow and one stone are followed from the bow to the ground
    const fly = kinds => { const L = log.filter(e => e.k === 'shoot' && kinds.includes(e.kind) && e.t > 12 && e.t < end - 60); for (let i = 0; i < 14 && L.length; i++) { const e = L[R() * L.length * .7 | 0]; if (put({ k: 'fly', a: e.t, b: e.t + 58, t: e.t, x: e.x, z: e.z, kind: e.kind })) return 1; } return 0; };
    fly(['stone', 'pot']); fly(['arrow', 'bolt', 'jav', 'pebble']);
    // the best moments, and the thickest of the fight
    const seen = {}, C = []; for (const e of log) { let w = Film.WORTH[e.k]; if (!w) continue; seen[e.k] = (seen[e.k] || 0) + 1; w = w / Math.sqrt(seen[e.k]) + (e.k === 'boom' ? Math.min(40, e.n * 7) : 0) + (e.big ? 22 : 0); C.push(Object.assign({}, e, { w })); }
    const heat = {}; for (const e of log) if (e.k === 'melee' || e.k === 'dead') { const q = heat[e.t / 45 | 0] || (heat[e.t / 45 | 0] = { n: 0, x: 0, z: 0, t: (e.t / 45 | 0) * 45 + 22 }); const w = e.k === 'dead' ? 3 : 1; q.n += w; q.x += e.x * w; q.z += e.z * w; }
    Object.values(heat).sort((a, b) => b.n - a.n).slice(0, 12).forEach((q, i) => C.push({ k: 'thick', t: q.t, x: q.x / q.n, z: q.z / q.n, w: 36 - i * 2 }));
    C.sort((a, b) => b.w - a.w); let n = 0, th = 0; for (const e of C) { if (n >= 5) break; if (e.k === 'thick' && th > 2) continue; const pre = e.k === 'charge' || e.k === 'boom' || e.k === 'brace' ? 24 : 14; if (put(Object.assign({}, e, { a: e.t - pre, b: e.t + (e.k === 'thick' ? 40 : 30) }))) { n++; if (e.k === 'thick') th++; } }
    out.sort((a, b) => a.a - b.a); out.push({ k: 'win', a: out[out.length - 1].b, b: out[out.length - 1].b + 125 }); let sd = 1; for (const s of out) { s.sd = sd; sd = -sd; s.me = me; s.r = R(); } return out;
  },
  /* how fast time runs: nearly still at the moment itself */
  pace(s, tick) {
    if (s.k === 'line') return .5; if (s.k === 'win') return .95; if (s.k === 'fly') return tick - s.a < 5 ? .3 : .52; if (s.k === 'thick') return .55; const d = Math.abs(tick - s.t), k = s.k === 'last' ? 16 : 11; return .17 + .83 * Math.pow(clamp(d / k, 0, 1), 1.4);
  },
  /* where the camera stands. u: 0 to 1 through the shot. m: what it remembers during this shot */
  look(s, u, B, m, w, dt) {
    const f = s.me ? Math.PI : 0, z1 = s.me ? -1 : 1, go = (x, y, z, yaw, pitch, d) => ({ x, y, z, yaw, pitch, d: d * (w ? .8 : 1) }), soft = (x, z, k) => { if (m.x === undefined) { m.x = x; m.z = z; } const q = 1 - Math.exp(-dt * k); m.x += (x - m.x) * q; m.z += (z - m.z) * q; }, e = ease(u);
    if (s.k === 'line') { const L = B.sq.filter(q => q.side === s.me && q.n), r = Math.min(...L.map(q => q.r)), F = L.filter(q => q.r <= r + (L.length > 3 ? 0 : 3)), x0 = Math.min(...F.map(q => q.cx)), x1 = Math.max(...F.map(q => q.cx)), z = F.reduce((a, q) => a + q.cz, 0) / F.length; return go(x0 + (x1 - x0) * (.12 + .7 * e), 1.9, z, f + Math.PI - s.sd * (.62 - .3 * e), .1 + .05 * e, 17 + 3 * e); }
    if (s.k === 'fly') {
      if (!m.p) m.p = B.pr.filter(p => p.k === s.kind && Math.abs(p.x0 - s.x) + Math.abs(p.z0 - s.z) < 2.5).sort((a, b) => a.t - b.t)[0]; const p = m.p; if (!p) return go(s.x, 2, s.z, f + .5, .2, 20);
      const t = clamp(p.t / p.T, 0, 1), big = s.kind === 'stone', y = p.y0 + (p.y1 - p.y0) * t + p.arc * 4 * t * (1 - t) * .55; if (t >= 1 || !B.pr.includes(p)) m.out = (m.out || 0) + dt; const k = m.out ? 1 : t, after = Math.min(1, (m.out || 0) * 1.1);
      return go(p.x0 + (p.x1 - p.x0) * k, (m.out ? p.y1 + 1 : y) + .2, p.z0 + (p.z1 - p.z0) * k, Math.atan2(p.x0 - p.x1, p.z0 - p.z1) + s.sd * (.22 + after * .3), .1 + .2 * t * t + after * .1, (big ? 15 : 9.5) + after * 15);
    }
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
