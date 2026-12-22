/* ================= NEW BATTLEFIELDS, THE PICTURE =================
   Walls, bridges and night (the rules are in sim.js: raise, through, fence, lit). Models first, then what the scene draws every frame. */
LOOK.night = { g: ['#2f5a5c', '#234449', '#4b7f72', '#5a5a5c'], sky: ['#0b1436', '#33508e', '#8fa6d8', '#2a3a74'], sun: [.70, .84, 1.16], shade: [.40, .48, .84], L: [-.46, .74, -.40], leaf: 0, dust: [.44, .50, .66], mist: [.40, .52, .82], mote: [1.0, .80, .42], name: 'Night' };

/* on the quick battle page, after the old ones. k: possible looks, red: how much gold Red gets for it, solo: not for two players, from: the battle that has to be reached first.
   tip: the same field in one sentence */
const FIELDS = [
  { n: LX('Red wall'), k: ['steppe', 'autumn', 'meadow'], solo: 1, red: .8, l: { wall: [{ z: -11, side: 1, gate: [-12, 12], k: 'stone' }] }, tip: LX('Red stands behind a wall and has a fifth less gold. Your men have to break down one of the two gates.') },
  { n: LX('Your wall'), k: ['meadow', 'steppe', 'dusk'], solo: 1, red: 1.1, l: { wall: [{ z: 11, side: 0, gate: [-12, 12], k: 'stone' }] }, tip: LX('You stand behind a wall, and Red has a tenth more gold. Your men stay inside until you send them out. After that the gate is open for everyone.') },
  { n: LX('Old wall'), k: ['autumn', 'steppe', 'dawn'], l: { wall: [{ z: 0, side: 2, gap: [-12, 12], k: 'stone' }] }, tip: LX('Nobody climbs over it. There are only two holes, but arrows fly over it.') },
  { n: LX('Two bridges'), k: ['meadow', 'autumn', 'dawn'], from: () => 1 + LEVELS.findIndex(l => l.land && l.land.river), l: { river: [{ x: 0, z: 0, r: 60, rz: 4.5 }], bridge: [{ x: -12 }, { x: 12 }] }, tip: LX('The water is too deep. Both armies have to cross two narrow bridges.') },
  { n: LX('Night'), k: ['night'], l: { night: 1, fire: [{ x: -13, z: 0 }, { x: 13, z: 0 }] }, tip: LX('Shooters only see what is close to them or near a fire. Walk where it is dark.') }
];
const TIPS = [LX('You see it when you place your troops.'), LX('Nothing to hide behind.'), LX('From above, arrows fly further and blows are harder.'), LX('Trees stop half of all arrows, and horses are slow between them.'), LX('Everybody walks slowly through mud, and no horse can charge there.'), LX('Cold feet, but an open field.')];

function fieldModels(mk) {
  const S1 = C.CA, S2 = C.SW, S3 = C.RO; // warm stone, light stone, grey stone
  /* a course of single stones that stand out a little: never two joints above each other */
  const bricks = (M, y, z, w, off, n, h, col) => { for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5 + off) * w / n; if (Math.abs(x) < w / 2 - .2) M.box(x, y, z, w / n * .72, h, .1, col, { tx: .96 }); } };
  mk('wall', 100, M => { // one piece, 6 steps long, 2.5 high. +z is outside
    M.on(25).box(0, .3, 0, 6.06, .6, 1.62, S3, { tz: .9 }).box(0, 1.45, 0, 6.04, 1.75, 1.34, S1, { tz: .9 }).box(0, 2.38, .02, 6.08, .16, 1.5, S2);
    bricks(M, .92, .66, 6, .1, 5, .3, S2); bricks(M, 1.42, .645, 6, -.32, 4, .32, S2); bricks(M, 1.92, .63, 6, .22, 5, .3, S2); bricks(M, .34, .78, 6, .3, 4, .34, C.ED); bricks(M, 1.2, -.65, 6, .1, 4, .3, S2);
    for (const x of [-2.25, -.75, .75, 2.25]) M.box(x, 2.76, .5, .84, .62, .42, S1).box(x, 3.1, .5, .94, .1, .52, S2);
  });
  mk('wallend', 100, M => { M.on(25).box(0, 1.5, 0, 1.5, 3, 1.9, S1, { tx: .92, tz: .92 }).box(0, 3.1, 0, 1.62, .2, 2.0, S2).box(0, .3, 0, 1.72, .6, 2.1, S3, { tx: .92, tz: .92 }); });
  mk('wallb', 100, M => { // broken: what is left at both ends, and the stones on the ground
    M.on(25).box(-2.72, .75, 0, .66, 1.5, 1.4, S1, { tx: .6 }).box(2.76, .95, 0, .58, 1.9, 1.4, S1, { tx: .55 }).box(-2.8, 1.7, .1, .46, .5, .9, S1, { tx: .5, rot: [0, .1, .12] });
    const R = [[-2.1, .2, .5, .7], [-1.5, .14, -.6, .5], [-.7, .12, .9, .42], [.2, .1, -.9, .36], [1.0, .14, .7, .5], [1.7, .2, -.3, .62], [2.2, .26, .8, .7], [-2.3, .24, -1.1, .55], [.5, .08, 1.5, .3], [-1.2, .1, 1.7, .34], [1.5, .1, -1.6, .36]];
    R.forEach(([x, y, z, s], i) => M.box(x, y, z, s, s * .66, s * .8, i % 3 ? S1 : S2, { rot: [i * .7 % .5 - .2, i * 1.9, i * .9 % .5 - .25], tx: .86 }));
  });
  mk('gate', 100, M => { // two square towers with a beam between them. The doors are models of their own
    M.on(25); for (const s of [-1, 1]) {
      const x = 3.42 * s; M.box(x, .4, 0, 1.62, .8, 2.3, S3, { tx: .94, tz: .94 }).box(x, 2.1, 0, 1.4, 3.0, 2.0, S1, { tx: .96, tz: .96 }).box(x, 3.66, 0, 1.66, .2, 2.26, S2);
      for (const [a, b] of [[-.5, .84], [.5, .84], [-.5, -.84], [.5, -.84]]) M.box(x + a, 4.02, b, .5, .56, .46, S1).box(x + a, 4.33, b, .58, .1, .54, S2);
      M.box(x, 2.5, 1.0, .26, .8, .06, C.IN).box(x, 1.3, 1.01, .9, .3, .08, S2).box(x, 1.85, .99, .74, .28, .08, S2);
    }
    M.box(0, 2.98, 0, 5.7, .42, 1.1, C.WO).box(0, 3.26, 0, 5.9, .16, 1.34, C.TR); for (const x of [-2, -1, 0, 1, 2]) M.box(x, 2.98, .58, .16, .46, .1, C.SD);
    M.on(19, [0, 2.86, .62]).sheet(5, 2, (u, v) => [(u - .5) * 1.5, 2.86 - v * 1.02 * (1 - .22 * Math.abs(u - .5) * 2), .66], (u, v) => v > .8 ? C.GO : C.P, .05);
  });
  const leaf = (M, w) => { // one half of a gate: the hinge is at x = 0
    M.on(25); for (let i = 0; i < 5; i++) M.box(w * (i + .5) / 5, 1.34, 0, w / 5 * .94, 2.62, .16, i & 1 ? C.TR : C.WO); for (const y of [.5, 1.36, 2.2]) { M.box(w / 2, y, 0, w * .98, .17, .24, C.SD); for (let i = 0; i < 4; i++) M.ball(w * (i + .6) / 4.3, y, .13, .05, .05, .05, C.ST, { seg: 5, ring: 3 }); } M.ball(w - .3, 1.15, .16, .13, .13, .08, C.GO, { seg: 7, ring: 4 });
  };
  mk('door', 100, M => leaf(M, 2.68));
  mk('planks', 100, M => { M.on(25); [[-1.6, .5, .3, 2.2], [-.4, 1.2, 1.1, 1.8], [1.1, .3, -.4, 2.3], [1.9, 1.4, .7, 1.5], [.4, -1.0, 2.2, 1.7], [-1.9, -1.2, 1.7, 1.3]].forEach(([x, z, a, l], i) => M.box(x, .1 + i % 2 * .06, z, l, .12, .42, i & 1 ? C.TR : C.WO, { rot: [.05, a, i % 2 ? .07 : -.05] })); M.box(.2, .14, .4, 1.6, .06, .16, C.SD, { rot: [0, .6, .05] }); });
  /* a palisade: trunks with sharp tops */
  const logs = (M, w, n, h) => { for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n, k = h + ((i * 7) % 5) * .07, r = w / n * .54; M.tube([x, 0, 0], [x, k, 0], r, r * .94, i % 3 ? C.WO : C.TR, { seg: 7 }).tube([x, k, 0], [x, k + .52, 0], r * .94, .02, C.SW, { seg: 7 }); } };
  mk('pali', 100, M => { M.on(25); logs(M, 6.04, 11, 2.0); for (const y of [.7, 1.6]) M.tube([-3.02, y, -.32], [3.02, y, -.32], .11, .11, C.TR, { seg: 5 }); for (const x of [-2.1, .1, 2.2]) M.tube([x, 1.7, -.3], [x + .1, 0, -1.5], .1, .1, C.WO, { seg: 5 }); });
  mk('palib', 100, M => { M.on(25); for (let i = 0; i < 9; i++) { const x = -2.7 + i * .68; M.tube([x, 0, 0], [x + (i % 2 ? .06 : -.05), .3 + (i * 5 % 4) * .12, 0], .27, .24, i % 3 ? C.WO : C.TR, { seg: 6, cap: C.SW }); } [[-1.4, .8, .4], [.6, 1.3, -.3], [1.7, .7, 1.0], [-.2, -1.2, .2]].forEach(([x, z, a]) => M.tube([x - Math.cos(a) * 1.1, .24, z + Math.sin(a) * 1.1], [x + Math.cos(a) * 1.1, .24, z - Math.sin(a) * 1.1], .24, .22, C.WO, { seg: 6, cap: C.SW })); });
  mk('paligate', 100, M => { M.on(25); for (const s of [-1, 1]) { M.tube([3.0 * s, 0, 0], [3.0 * s, 3.5, 0], .36, .32, C.TR, { seg: 8 }).tube([3.0 * s, 3.5, 0], [3.0 * s, 4.1, 0], .32, .02, C.SW, { seg: 8 }).tube([3.0 * s, 2.0, -.1], [3.0 * s, 0, -1.6], .15, .15, C.WO, { seg: 5 }); for (const y of [.8, 2.6]) M.tube([3.0 * s, y, 0], [3.0 * s, y + .22, 0], .4, .4, C.SW, { seg: 8 }); } M.tube([-3.3, 3.05, 0], [3.3, 3.05, 0], .2, .2, C.WO, { seg: 7 }); M.on(19, [0, 3.0, .24]).sheet(4, 2, (u, v) => [(u - .5) * 1.3, 2.96 - v * .8 * (1 - .22 * Math.abs(u - .5) * 2), .26], C.P, .05); });
  /* bridges: pieces of 2 steps, laid one behind the other */
  mk('deck', 100, M => { M.on(25); for (let i = 0; i < 4; i++) M.box((i % 2 ? .05 : -.04), .3, -.75 + i * .5, 5.9 + (i % 3) * .14, .16, .46, i % 3 ? C.WO : C.SW); for (const s of [-1, 1]) M.box(2.5 * s, .1, 0, .3, .32, 2.02, C.TR).tube([2.92 * s, -.4, 0], [2.92 * s, 1.24, 0], .12, .1, C.TR, { seg: 6 }).tube([2.92 * s, 1.1, -1.02], [2.92 * s, 1.1, 1.02], .075, .075, C.WO, { seg: 5 }).tube([2.92 * s, .72, -1.02], [2.92 * s, .72, 1.02], .055, .055, C.WO, { seg: 5 }); });
  mk('decks', 100, M => { M.on(25).box(0, .22, 0, 6.2, .34, 2.02, S1).box(0, .41, 0, 5.2, .06, 2.02, S2); for (const s of [-1, 1]) M.box(3.0 * s, .66, 0, .42, .62, 2.02, S1).box(3.0 * s, 1.02, 0, .56, .12, 2.04, S2); for (const s of [-1, 1]) M.box(3.02 * s, .0, 0, .5, .5, 1.2, S3); });
  mk('ramp', 100, M => { M.on(25).box(0, .12, .2, 5.9, .34, 1.5, C.WO, { rot: [.26, 0, 0] }); for (const s of [-1, 1]) M.tube([2.92 * s, 0, .3], [2.92 * s, 1.24, -.6], .13, .11, C.TR, { seg: 6 }); });
  mk('ramps', 100, M => { M.on(25).box(0, .1, .2, 6.1, .4, 1.6, S1, { rot: [.26, 0, 0] }); for (const s of [-1, 1]) M.box(3.05 * s, .62, -.1, .8, 1.24, .8, S1, { tx: .9, tz: .9 }).box(3.05 * s, 1.3, -.1, .9, .14, .9, S2); });
  /* a camp fire on the ground: a ring of stones, crossed-free: the logs lean together like a tent */
  mk('hearth', 100, M => { M.on(25); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; M.ball(Math.sin(a) * .98, .13, Math.cos(a) * .98, .27, .2, .24, i % 2 ? S3 : C.ED, { seg: 6, ring: 3 }); } for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + .3; M.tube([Math.sin(a) * .72, .06, Math.cos(a) * .72], [Math.sin(a) * .07, .92, Math.cos(a) * .07], .1, .08, C.TR, { seg: 5 }); } M.ball(0, .12, 0, .62, .14, .62, C.IN, { seg: 8, ring: 3 }).ball(0, .2, 0, .4, .14, .4, C.FI, { seg: 7, ring: 3 }); });
  mk('torch', 100, M => { M.on(25).tube([0, 0, 0], [0, 2.3, 0], .08, .07, C.TR, { seg: 5 }).tube([0, 2.2, 0], [0, 2.52, 0], .1, .19, C.SD, { seg: 7 }).ball(0, 2.52, 0, .15, .1, .15, C.FI, { seg: 6, ring: 3 }); });
}

Object.assign(Scene.prototype, {
  /* once, when a landscape is made. put(id, x, z, size, team, yaw) */
  fieldDeco(land, put) {
    const near = (d, x, z, r) => (d.x - x) * (d.x - x) + (d.z - z) * (d.z - z) < r * r, br = land.bridge ? land.river[0] : null;
    this.dec = this.dec.filter(d => !(land.wall || []).some(w => Math.abs(d.z - w.z) < 2.4 && Math.abs(d.x) < 44) && !(land.fire || []).some(f => near(d, f.x, f.z, 2.2)) && !(br && land.bridge.some(b => Math.abs(d.x - b.x) < 4 && Math.abs(d.z - br.z) < br.rz + 3.4)));
    this.torch = []; const D = this.dec, add = (id, x, z, s, tm, yaw, y) => D.push({ id, x, z, y: y === undefined ? landH(this.land, x, z) : y, s, team: tm || 0, yaw: yaw || 0, sd: .5 });
    for (const w of land.wall || []) { const face = w.side === 0 ? Math.PI : 0, stone = w.k !== 'wood'; // beyond the edge of the field the wall goes on into the trees
      for (const sd of [-1, 1]) for (let i = 6; i < 9; i++) add(stone ? 'wall' : 'pali', sd * i * 6, w.z, 1, w.side & 1, face); if (stone) for (const sd of [-1, 1]) add('wallend', sd * 33, w.z, 1, w.side & 1, face); }
    for (const b of land.bridge || []) { const s = b.k === 'stone' ? 's' : '', n = Math.ceil((br.rz * 2 + .8) / 2), L = n; for (let i = 0; i < n; i++) add('deck' + s, b.x, br.z - L + 1 + i * 2, 1, 0, 0, 0); add('ramp' + s, b.x, br.z + L + .5, 1, 0, 0, 0); add('ramp' + s, b.x, br.z - L - .5, 1, 0, Math.PI, 0); }
    if (land.night) { for (const sd of [-1, 1]) for (const x of [-21, -7.5, 7.5, 21]) this.torch.push([x, sd * 41.5]); for (const b of land.bridge || []) for (const s of [-1, 1]) for (const t of [-1, 1]) this.torch.push([b.x + s * 3.9, br.z + t * (br.rz + 2)]); for (const w of land.wall || []) if (w.side < 2) for (const g of w.gate || []) for (const s of [-1, 1]) this.torch.push([g + s * 5, w.z - (w.side ? -1.6 : 1.6)]); for (const [x, z] of this.torch) add('torch', x, z, 1); }
  },
  /* how much a gate or a wall still holds, over the place that is being broken */
  gates(cx, B) {
    for (const w of B.walls) for (const p of w.P) { if (p.open || p.hp >= p.hp0) continue; const q = this.px(p.x, (p.gate ? 4.9 : 3.7) + landH(this.land, p.x, w.z), w.z); if (q[2] < 1) continue; const x = q[0] - 22, y = q[1]; cx.fillStyle = '#171326'; cx.fillRect(x - 2, y - 2, 48, 9); cx.fillStyle = '#c98a4b'; cx.fillRect(x, y, 44 * p.hp / p.hp0, 5); cx.fillStyle = 'rgba(255,255,255,.35)'; cx.fillRect(x, y, 44 * p.hp / p.hp0, 1.6); }
  },
  /* what the picture does with the new events */
  fieldEvent(e) {
    const y = landH(this.land, e.x || 0, e.z || 0), R = Math.random, chips = (n, s, v, c) => { for (let i = 0; i < n; i++) { const a = R() * 6.28; this.part(0, e.x + (R() - .5) * 4, y + .6 + R() * 2, e.z + (R() - .5) * 1.4, s * (.6 + R() * .8), c, .7 + R() * .6, { vx: Math.cos(a) * v * R(), vz: Math.sin(a) * v * R(), vy: 1 + R() * 2, a: .8, gr: 1.4, r: R() * 6 }); } };
    if (e.k === 'gate' && e.w === 'hit') { chips(2, .3, 2, [.86, .76, .6]); this.sparks(e.x + (R() - .5) * 3, y + 1.4, e.z + (e.side ? .5 : -.5), 2, .6); }
    else if (e.k === 'gate' && e.w === 'open') this.say(LX('Gate open!'), e.x, y + 5.6, e.z, e.side & 1);
    else if (e.k === 'gate') { this.say(LX('The gate is down!'), e.x, y + 5.6, e.z, 1 - (e.side & 1), 1); chips(18, .8, 5, [.84, .74, .58]); this.shake = Math.min(1, this.shake + .4); }
    else if (e.k === 'breach') { this.say(LX('A hole in the wall!'), e.x, y + 5.2, e.z, 1 - (e.side & 1), 1); chips(26, 1, 6, [.88, .8, .64]); this.shake = Math.min(1, this.shake + .5); }
    else if (e.k === 'mind') this.say({ help: LX('Go and help!'), away: LX('Get away!'), round: LX('Around them!'), back: LX('Come back!'), stand: LX('Stand still!') }[e.w], e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4.6, e.s.cz, e.side);
  },
  /* every frame: walls and gates as they are now, and the fires */
  field(B, dt) {
    const L = this.land, R = this.R, rnd = Math.random, E = this.C.eye, T = this.cam ? this.cam.T : [0, 0, 0];
    // a wall never stands between a low camera and the man it looks at
    const free = (x, z) => { const a = E[2] - z, b = T[2] - z; if (Math.abs(a) < 3 && E[1] < 5.8 && Math.abs(E[0] - x) < 7.5) return false; if (a * b >= 0) return true; const t = a / (a - b), y = E[1] + (T[1] - E[1]) * t; return y > 4.7 || Math.abs(E[0] + (T[0] - E[0]) * t - x) > 6.6; };
    if (L.wall) { // before the battle runs there may be no walls in B: then everything is still whole
      const W = B && B.walls && B.walls.filter(w => w.k !== 'water'), D = this.doors || (this.doors = {}); L.wall.forEach((l, i) => {
        const w = W && W[i], face = l.side === 0 ? Math.PI : 0, tm = l.side & 1, wood = l.k === 'wood', y = landH(L, 0, l.z), k = 'w' + i;
        for (let c = -5; c <= 5; c++) {
          const x = c * 6; if (!free(x, l.z)) continue; const p = w && w.P.find(p => p.x === x), gate = (l.gate || []).includes(x), open = p ? p.open : (l.gap || []).includes(x), hit = p && p.hit > 0 ? p.hit : 0, sh = hit ? Math.sin(this.t * 60 + c) * hit * .07 : 0;
          if (gate) {
            R.inst(wood ? 'paligate' : 'gate', x, y, l.z, face, 0, 0, 0, 0, 0, 0, 1, tm, 0, .5, 0, 0); const q = D[k + c] || (D[k + c] = { a: 0 }), broke = open && p.hp <= 0; if (!open) q.a = 0; else q.a = Math.min(1, q.a + dt * (broke ? 3.2 : 1.1));
            const a = broke ? 0 : q.a * q.a * (3 - 2 * q.a) * 1.75; for (const s of [-1, 1]) { const f = face ? -1 : 1; if (broke) { const t = q.a * q.a * (s > 0 ? 1.45 : 1.36); R.inst('door', x - 2.68 * s, y + .06, l.z - f * .1, s > 0 ? face : face + Math.PI, (s > 0 ? -1 : 1) * t, 0, 0, 0, 0, 0, 1, tm, 0, .5, 0, 0); } else R.inst('door', x - 2.68 * s, y, l.z + sh, (s > 0 ? 0 : Math.PI) + a * s * f + sh * .6 * s, 0, 0, 0, 0, 0, hit * .5, 1, tm, 0, .5, 0, 0); }
          } else if (open && !(p && p.hp0 && !(l.gap || []).includes(x) || (l.gap || []).includes(x))) continue;
          else R.inst(open ? (wood ? 'palib' : 'wallb') : wood ? 'pali' : 'wall', x + sh, y, l.z, face, 0, 0, 0, 0, 0, hit * .3, 1, tm, 0, .5, 0, 0);
        }
      });
    }
    if (L.fire) for (const f of L.fire) { const y = landH(L, f.x, f.z); R.inst('hearth', f.x, y, f.z, f.x, 0, 0, 0, 0, 0, 0, 1, 0, 0, .5, 0, 0); if (!STILL) { if (rnd() < dt * 15) { const a = rnd() * 6.28, d = rnd() * .42; this.flame(f.x + Math.cos(a) * d, y + .55 + rnd() * .3, f.z + Math.sin(a) * d, .5 + rnd() * .42, { vx: (rnd() - .5) * .5, vz: (rnd() - .5) * .5, vy: 1.7 + rnd() * 1.3 }); } if (rnd() < dt * 2.2) this.part(4, f.x + (rnd() - .5) * .8, y + 1.2, f.z + (rnd() - .5) * .8, .05 + rnd() * .05, [1, .72, .25], 1.5, { vy: 2 + rnd() * 2, vx: (rnd() - .5) * 1.4, vz: (rnd() - .5) * 1.4 }); if (rnd() < dt * 1.1) this.part(0, f.x, y + 2.1, f.z, .5 + rnd() * .4, [.30, .32, .42], 1.9, { vy: 1.6, vx: .4, a: .34, gr: 1.5 }); } }
    if (this.torch && this.torch.length && !STILL) for (const [x, z] of this.torch) if (rnd() < dt * 9) this.flame(x, landH(L, x, z) + 2.6, z, .2 + rnd() * .16, { vx: (rnd() - .5) * .3, vz: (rnd() - .5) * .3, vy: 1.1 + rnd() * .7 });
  }
});
