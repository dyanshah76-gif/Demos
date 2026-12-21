/* ================= MODELS =================
   Everything is built from balls, tubes, boxes and sheets. A man looks towards +z, his right hand is at -x.
   Bones: 0 body 1,2 legs 3 weapon 4 shield arm 5 head 6 cape | 7 horse 8-11 its legs 12 its head 13 its tail | 14-18 rider (body, weapon, shield arm, head, cape)
   19 flag 20 throwing arm 21 wheel 22 trunk 23,24 ears 25 never moves 26 sways in the wind */
const C = { P: 0, PD: 1, PL: 2, ST: 3, SD: 4, SK: 5, HA: 6, LE: 7, WO: 8, CL: 9, GO: 10, IN: 11, HO: 12, MA: 13, EL: 14, ED: 15, WH: 16, G1: 17, G2: 18, RO: 19, SW: 20, TR: 21, BO: 22, AC: 23, H2: 24, GL: 25, FI: 26, CA: 27, BR: 28, PO: 29 };
const PALETTE = [
  ['#2566ff', '#1536a6', '#7ab2ff', '#d6e1ee', '#7e8da8', '#ffdcba', '#2b2233', '#754929', '#b27a46', '#f7f2e6', '#ffca2c', '#181426', '#8d5836', '#2a2030', '#9ea4ba', '#767b94', '#ffffff', '#4ab848', '#257d46', '#9ea4b4', '#e8cd82', '#6b462e', '#3e2b20', '#ffffff', '#ffd34d', '#eef5ff', '#ff8420', '#daa762', '#dc9936', '#a44a2a'],
  ['#ec2832', '#9e1020', '#ff9285', '#e0d8dc', '#8e818a', '#ffdcba', '#2b2233', '#754929', '#b27a46', '#f7f2e6', '#ffca2c', '#181426', '#8d5836', '#2a2030', '#9ea4ba', '#767b94', '#ffffff', '#e48d30', '#c05c22', '#9ea4b4', '#e8cd82', '#6b462e', '#3e2b20', '#ffe9a8', '#e9e4ee', '#fff0ee', '#ff8420', '#daa762', '#dc9936', '#a44a2a']
];
const ACT = { slash: 0, thrust: 1, over: 2, bow: 3, xbow: 4, lance: 5, stomp: 6, siege: 7, flag: 8, gun: 9, wyrm: 10, solo: 11 };

function buildModels(R) {
  /* the people and animals in this game have no faces, on purpose */
  /* small metallic rivet stud */
  const fine = (M, fn) => { const q = M.fine; M.fine = 1; fn(); M.fine = q; return M; };
  const rivet = (M, x, y, z, r = .042, col = C.GO) => fine(M, () => M.ball(x, y, z, r, r, r, col, { seg: 4, ring: 2 }));

  /* a body of rings around an upright line: [y, half width, half depth, x, z]. Bends well, because it has many rings. a0..a1: part of the way round (0 is the front) */
  const loft = (M, rings, col, o = {}) => {
    const s0 = o.seg || 10, sg = M.low && s0 > 5 ? Math.max(5, Math.round(s0 * .58)) : s0, a0 = o.a0 === undefined ? 0 : o.a0, a1 = o.a1 === undefined ? 6.28318 : o.a1, N = rings.length, P = (i, j) => { const [y, rx, rz, x = 0, z = 0] = rings[i], a = a0 + (a1 - a0) * j / sg, k = 1 + (o.fold ? o.fold(y) * Math.cos(a * 6 + y * 1.5) : 0); return [x + Math.sin(a) * rx * k, y, z + Math.cos(a) * rz * k]; };
    for (const sd of o.two ? [1, -1] : [1]) { const id = []; for (let i = 0; i < N; i++) for (let j = 0; j <= sg; j++) { const a = a0 + (a1 - a0) * j / sg, r = rings[i], u = rings[Math.max(0, i - 1)], v = rings[Math.min(N - 1, i + 1)], sl = ((v[1] + v[2]) - (u[1] + u[2])) / 2 / ((u[0] - v[0]) || 1), n = V3.mul(V3.norm([Math.sin(a) / r[1], sl / Math.max(r[1], r[2]), Math.cos(a) / r[2]]), sd), p = P(i, j), e = i === 0 ? .7 : i === N - 1 ? -.7 : 0; id.push(M.vert(V3.add(p, V3.mul(n, o.two ? .012 : 0)), n, V3.norm(V3.add(n, [0, e, 0])), typeof col === 'function' ? col(i, j / sg, sd) : col)); } for (let i = 0; i < N - 1; i++) for (let j = 0; j < sg; j++) { const k = i * (sg + 1) + j; M.quad(id[k], id[k + 1], id[k + sg + 2], id[k + sg + 1]); } } return M;
  };
  /* A man, about four and a half heads tall: long legs, slim waist, broad shoulders, wide clothes down to below the knee. His face is only shadow, and a cloth is wound over the lower half of it.
     Knees bend in the shader; forearms and what is in the hands belong to bones of their own (27, 28 on foot, 29, 30 on a horse), so elbows bend too.
     Everything that is added to him afterwards (helmets, shields, weapons, capes) was drawn for the older, short and round men: the frame set at the end puts it in its place on the new body */
  const person = (M, o = {}) => {
    const ride = o.ride, B = ride ? [14, 15, 16, 17, 18] : [0, 3, 4, 5, 6], H = ride ? [29, 30] : [27, 28], dy = ride ? -.43 : 0, t = o.t === undefined ? C.P : o.t, leg = o.leg === undefined ? C.BO : o.leg, sl = o.sl === undefined ? t : o.sl, gl = o.gl === undefined ? C.LE : o.gl, boot = o.boot === undefined ? C.BO : o.boot, belt = o.belt === undefined ? C.LE : o.belt, wrap = o.wrap === undefined ? C.LE : o.wrap, hem = o.hem === undefined ? t === C.P ? C.PD : C.P : o.hem, gold = o.goldTrim ? C.GO : C.ST;
    const T0 = M.T, up = fn => { if (dy) M.put([0, dy, 0], null, fn); else fn(); };
    if (ride) { M.on(14); for (const s of [-1, 1]) M.tube([.16 * s, .66, 0], [.5 * s, .5, .3], .15, .12, leg, { seg: 8 }).ball(.5 * s, .49, .3, .125, .125, .125, leg, { seg: 7, ring: 4 }).tube([.5 * s, .5, .3], [.56 * s, .02, .1], .115, .09, boot, { seg: 8 }).tube([.505 * s, .46, .28], [.515 * s, .38, .25], .13, .125, C.LE, { seg: 8, open: 1 }).box(.57 * s, -.04, .19, .14, .11, .36, boot, { tz: .7, tx: .8 }); }
    else for (const s of [-1, 1]) { const x = .145 * s; M.on(s < 0 ? 1 : 2, [x, 1.05, 0]);
      loft(M, [[1.1, .14, .15, x], [.92, .16, .175, x, .005], [.74, .148, .16, x, .012], [.62, .122, .135, x, .012], [.54, .105, .112, x, .012], [.45, .108, .115, x, .004]].filter((q, i) => !M.low || i !== 1 && i !== 3), leg, { seg: 9 });
      loft(M, [[.5, .125, .132, x, .004], [.44, .118, .125, x], [.3, .1, .112, x, -.012], [.16, .082, .09, x, -.008], [.08, .085, .1, x]].filter((q, i) => !M.low || i !== 2 && i !== 4), (i, u) => i === 0 ? C.LE : boot, { seg: 9 });
      M.box(x, .05, .075, .16, .1, .38, boot, { tz: .72, tx: .82 }); fine(M, () => { for (const y of [.18, .27, .36]) M.tube([x, y, 0], [x, y + .03, 0], .112, .114, C.SW, { seg: 8, open: 1 }); }); }
    up(() => {
      // the tunic: narrow at the belt, wide and full of folds below it, down to under the knee
      M.on(B[0]); loft(M, [[1.9, .1, .1], [1.84, .15, .125], [1.77, .27, .165], [1.68, .325, .19], [1.52, .31, .2], [1.34, .255, .175], [1.18, .22, .16], [1.08, .24, .18], [.9, .285, .225], [.75, .32, .262], [.6, .35, .3], [.53, .356, .306]].filter(q => !ride || q[0] > .85), (i, u) => !ride && i > 10 ? hem : t, { seg: 12, fold: y => y < 1.1 ? (1.1 - y) * .13 : 0 });
      if (!o.nobelt) { M.tube([0, 1.12, 0], [0, 1.21, 0], .242, .236, belt, { fl: .76, seg: 11, open: 1 }); M.box(0, 1.165, .185, .1, .1, .04, o.buckle === undefined ? C.GO : o.buckle); fine(M, () => M.box(.06, 1.0, .205, .05, .24, .025, belt).box(-.235, 1.08, .07, .1, .14, .13, C.LE).box(-.24, 1.14, .07, .115, .05, .145, C.TR)); }
      if (!o.nostrap && !M.low) M.tube([-.2, 1.8, .13], [.2, 1.24, .18], .03, .03, o.strap === undefined ? C.LE : o.strap, { seg: 5 }).tube([-.18, 1.8, -.13], [.19, 1.24, -.17], .03, .03, o.strap === undefined ? C.LE : o.strap, { seg: 5 });
      if (o.plate) { const pc = o.plate, pt = o.trim === undefined ? pc === C.SD ? C.ST : C.SD : o.trim;
        loft(M, [[1.76, .2, .165], [1.7, .315, .215], [1.56, .335, .24], [1.4, .29, .22], [1.25, .245, .19]], pc, { seg: 12 }); M.tube([0, 1.24, 0], [0, 1.275, 0], .262, .262, pt, { fl: .78, seg: 12, open: 1 }).tube([0, 1.68, 0], [0, 1.71, 0], .325, .315, pt, { fl: .7, seg: 12, open: 1 }).box(0, 1.5, .235, .05, .34, .03, pt);
        // plates that hang from the belt, in two rows
        for (let k = 0; k < (M.low ? 1 : 2); k++) for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + (k ? .52 : 0), rr = .27 + k * .045; M.put([Math.sin(a) * rr, 1.03 - k * .17, Math.cos(a) * rr * .8], [-.16 * Math.cos(a), a, 0], () => M.box(0, 0, 0, .235, .2, .03, o.goldTrim ? k ? pt : pc : k ? C.TR : C.LE, { tx: .92 })); }
        for (const s of [-1, 1]) { rivet(M, .2 * s, 1.63, .19, .022, gold); rivet(M, .19 * s, 1.32, .19, .02, gold); } }
      if (o.pads) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) M.put([(.35 + i * .035) * s, 1.76 - i * .085, 0], [0, 0, -(.5 + i * .22) * s], () => M.ball(0, 0, 0, .155 - i * .008, .06, .175 - i * .006, i === 1 ? o.goldTrim ? C.GO : C.SD : o.pads, { seg: 9, ring: 4 }));
      // arms: upper arm, elbow, forearm, hand
      const AR = o.arms || 'slash', arm = (s, h, b, hb) => { const a = [.325 * s, 1.7, 0], q = AR === 'throw' && s < 0 ? [-.56, 1.74, -.1] : AR === 'aim' ? [(a[0] + h[0]) / 2 + .03 * s, 1.4, 0] : [(a[0] + h[0]) / 2 + .1 * s, 1.4, -.06]; M.on(b, a).ball(a[0], a[1], a[2], .135, .13, .135, sl, { seg: 8, ring: 5 }).tube(a, q, .132, .108, sl, { seg: 8 }); M.on(hb, a); if (!M.low) M.ball(q[0], q[1], q[2], .11, .108, .11, sl, { seg: 7, ring: 4 }); M.tube(q, h, .112, .072, sl, { seg: 8 }).ball(h[0], h[1], h[2], .082, .085, .088, gl, { seg: 7, ring: 5 }); const v = k => V3.add(V3.mul(q, 1 - k), V3.mul(h, k)); M.tube(v(.42), v(.94), .104, .086, wrap, { seg: 8, open: 1 }); fine(M, () => M.tube(v(.42), v(.5), .111, .109, gold, { seg: 8, open: 1 }).tube(v(.86), v(.94), .095, .093, gold, { seg: 8, open: 1 })); };
      if (AR === 'pole') arm(-1, [-.5, 1.2, .26], B[0], B[0]); else arm(-1, AR === 'aim' ? [-.36, 1.08, .06] : AR === 'throw' ? [-.62, 2.02, -.06] : [-.5, 1.16, .22], B[1], H[0]);
      if (AR === 'two') arm(1, [-.02, 1.1, .36], B[1], H[0]); else arm(1, AR === 'aim' ? [.38, 1.08, .06] : [.43, 1.16, .2], B[2], H[1]);
      // head: shadow, and the cloth over mouth and neck
      M.on(B[3], [0, 1.86, 0]); if (!o.nohead) { M.ball(0, 2.115, 0, .178, .218, .2, C.IN, { seg: 10, ring: 7 }); const k = o.mask === undefined ? C.PD : o.mask; if (k !== null) loft(M, [[2.13, .17, .2, 0, .0], [2.09, .19, .218, 0, .005], [2.02, .186, .213, 0, .01], [1.94, .155, .172, 0, .01], [1.88, .135, .14], [1.82, .18, .15]], k, { seg: 11, fold: y => y < 2.1 ? .035 : 0 }); }
    });
    // the frame for everything that comes after
    const D3 = ({ aim: [.06, .58, 0], throw: [.08, .56, 0], pole: [.08, .34, -.04], two: [.02, .36, -.12] })[o.arms] || [.1, .38, -.1], D4 = o.arms === 'aim' ? [-.08, .58, 0] : [-.08, o.sdy === undefined ? .38 : o.sdy, -.08], Y = y => y < 0 ? y : y < .62 ? y * 1.694 : y < 1.24 ? 1.05 + (y - .62) * 1.274 : y + .6;
    const old = M.T, at = v => { const c = M.cat; let q; if (c === B[3]) q = [v[0] * .42, 2.115 + (v[1] - 1.74) * .45, v[2] * .42]; else if (c === B[1]) q = V3.add(v, D3); else if (c === B[2]) q = V3.add(v, D4); else if (c === B[4]) q = [v[0] * .82, Y(v[1]), v[2] * .66]; else if (c === B[0] && (Math.abs(v[0]) > .5 && Math.abs(v[2]) < .5 || v[1] > 1.6)) q = V3.add(v, [.08 * -Math.sign(v[0]), .34, -.04]); else q = [v[0] * .66, Y(v[1]), v[2] * .62]; q[1] += dy; return q; };
    M.T = { p: v => old ? old.p(at(v)) : at(v), d: v => old ? old.d(v) : v }; M.hand = { [B[1]]: H[0], [B[2]]: H[1] };
    return B;
  };

  /* a man of whom you only see the upper half. y: where his belt is */
  const crew = (M, y) => { loft(M, [[y + .72, .1, .1], [y + .62, .26, .17], [y + .5, .32, .2], [y + .3, .28, .19], [y, .27, .2]], C.P, { seg: 10 }); loft(M, [[y + .64, .22, .18], [y + .52, .335, .22], [y + .36, .3, .21]], C.SD, { seg: 10 }); for (const s of [-1, 1]) M.tube([.31 * s, y + .54, 0], [.36 * s, y + .22, .12], .1, .08, C.P, { seg: 7 }).tube([.36 * s, y + .22, .12], [.24 * s, y + .3, .42], .08, .065, C.LE, { seg: 7 }); M.ball(0, y + .95, 0, .2, .24, .22, C.IN, { seg: 9, ring: 6 }); loft(M, [[y + .97, .215, .24], [y + .84, .2, .22], [y + .7, .17, .16]], C.PD, { seg: 10 }); M.ball(0, y + 1.0, -.01, .255, .23, .265, C.ST, { seg: 10, ring: 5, a1: .52 }).tube([0, y + .99, -.01], [0, y + 1.03, -.01], .34, .27, C.SD, { seg: 11 }); };
  const spikes = (M, col, n, r, len, y0 = 1.95, back = 1) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + .3, u = Math.sin(a), w = Math.cos(a) * back; M.tube([u * r * .75, y0 + .05, w * r * .75 - .04], [u * (r + len), y0 + .12 + (i % 2) * .2 - Math.abs(u) * .1, w * (r + len) - .12], .19, .015, col, { seg: 5 }); } };
  const hair = (M, col, o = {}) => { M.ball(0, 1.8, -.04, .61, .56, .6, col, { seg: 10, ring: 5, a1: .47, rot: [-.32, 0, 0] }).ball(0, 1.68, -.12, .585, .53, .5, col, { seg: 10, ring: 5 }); for (const [x, l] of o.bangs || [[-.38, .3], [-.14, .36], [.1, .3], [.34, .34]]) M.tube([x, 2.12, .4], [x * 1.12 + .04, 2.12 - l, .6], .14, .02, col, { seg: 5, fl: .5 }); };
  const under = (M, col) => { M.ball(0, 1.68, -.11, .58, .52, .5, col, { seg: 10, ring: 5 }); for (const x of [-.42, .42]) M.tube([x, 1.9, .3], [x * 1.12, 1.5, .34], .11, .02, col, { seg: 5 }); };
  const diamond = (M, x, y, z, w, h, col, th = .05) => M.put([x, y, z], [0, 0, .7854], () => M.box(0, 0, 0, w, h, th, col));

  /* shield: raised thick metallic rim, rivets, simple geometric diamond/chevron pattern, centre dome boss */
  const round = (M, B, r = .48, em = C.CL, rimCol = C.ST) => {
    M.on(B[2], [.4, 1.1, 0])
     .tube([.4, .92, .40], [.4, .92, .52], r, r, rimCol, { seg: 12 })
     .tube([.4, .92, .46], [.4, .92, .545], r * .86, r * .84, C.P, { seg: 12 })
     .tube([.4, .92, .53], [.4, .92, .558], r * .72, r * .70, C.PD, { seg: 12, open: 1 });
    diamond(M, .4, .92, .555, r * .96, r * .96, em, .04);
    diamond(M, .4, .92, .565, r * .58, r * .58, C.P, .04);
    M.ball(.4, .92, .58, .155, .155, .105, C.GO, { seg: 7, ring: 4 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; rivet(M, .4 + Math.cos(a) * r * .92, .92 + Math.sin(a) * r * .92, .53, .032, C.GO); }
  };

  /* sword: wrapped grip with bands, sculpted crossguard, fuller line down the centre of the blade */
  const sword = (M, B, len = 1.25, w = .15, gold) => M.on(B[1], [-.4, 1.1, 0]).put([-.6, .8, .34], [.55, 0, .12], () => {
    const mt = gold ? C.GO : C.SD;
    M.tube([0, -.24, 0], [0, .15, 0], .062, .058, C.LE, { seg: 6 });
    for (const y of [-.15, -.05, .05]) M.tube([0, y, 0], [0, y + .04, 0], .069, .069, C.SW, { seg: 6, open: 1 });
    M.box(0, .18, 0, .50, .095, .14, mt).ball(-.26, .19, 0, .065, .065, .065, mt, { seg: 5, ring: 3 }).ball(.26, .19, 0, .065, .065, .065, mt, { seg: 5, ring: 3 });
    M.box(0, .22 + len / 2, 0, w, len, .058, C.ST, { tx: .70 })
     .box(0, .24 + len * .45, 0, w * .26, len * .82, .072, C.SD, { tx: .55 }) // central fuller line in the blade
     .tube([0, .22 + len, 0], [0, .44 + len, 0], w * .42, .01, C.ST, { seg: 4, fl: .5 })
     .ball(0, -.28, 0, .095, .095, .095, mt, { seg: 6, ring: 4 });
  });

  /* cape with folds and optional gold bottom trim */
  const cape = (M, B, col, len = 1, w = .8, trim) => {
    M.on(B[4], [0, 1.22, -.28]);
    M.sheet(4, 4, (u, v) => {
      const k = (u - .5) * 2;
      return [k * (.35 + v * (w - .35)), 1.24 - v * len, -.34 - v * .32 - (1 - k * k) * .08 + Math.cos(k * 5) * .045 * v];
    }, trim ? (u, v) => v > .84 ? C.GO : col : col, .06);
    if (trim) for (const s of [-1, 1]) rivet(M, .34 * s, 1.22, -.24, .06, C.GO);
  };

  /* helmets: reinforcing metal bands, rivets, and articulated neck guard */
  const neckGuard = (M, col, y0 = 1.46, y1 = 1.78, r = .63) => {
    M.sheet(4, 2, (u, v) => {
      const a = (u - .5) * 2.5;
      const rad = r + v * .12;
      return [Math.sin(a) * rad, y1 - v * (y1 - y0), -Math.cos(a) * rad - .04];
    }, col === C.ST || col === C.SD ? (u, v) => v > .8 ? col : C.P : col, .05); // cloth in the colour of the army, with a steel edge: from behind you see at once whose men they are
  };
  const kettle = (M, B, c = C.ST, dome = C.P) => {
    M.on(B[3], [0, 1.24, 0])
     .ball(0, 1.9, -.02, .6, .44, .58, dome, { seg: 10, ring: 5, a1: .52 })
     .box(0, 2.12, -.02, .10, .38, .92, c, { tz: .45 })
     .ball(0, 2.35, -.02, .095, .085, .095, C.GO, { seg: 6, ring: 3 })
     .tube([0, 1.85, -.02], [0, 1.94, -.02], .84, .62, c, { seg: 12 })
     .tube([0, 1.92, -.02], [0, 1.99, -.02], .65, .62, C.SD, { seg: 12, open: 1 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .25; rivet(M, Math.sin(a) * .64, 1.94, Math.cos(a) * .62 - .02, .036, C.GO); }
    neckGuard(M, c, 1.48, 1.84, .60);
  };
  const cap = (M, gold) => {
    const trim = gold ? C.GO : C.SD;
    M.ball(0, 1.88, -.02, .63, .50, .60, C.ST, { seg: 10, ring: 5, a1: .52 })
     .tube([0, 1.83, -.02], [0, 1.95, -.02], .71, .64, trim, { seg: 12 })
     .box(0, 2.15, -.02, .09, .42, .94, trim, { tz: .45 })
     .tube([0, 2.32, -.02], [0, 2.54, -.02], .09, .02, gold ? C.GO : C.ST, { seg: 5 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; rivet(M, Math.sin(a) * .67, 1.89, Math.cos(a) * .64 - .02, .036, C.GO); }
    neckGuard(M, C.SD, 1.46, 1.83, .60);
  };
  const nasal = (M, B, crest, dome = C.P, gold) => {
    const band = gold ? C.GO : C.ST;
    M.on(B[3], [0, 1.24, 0])
     .ball(0, 1.84, -.02, .61, .56, .60, dome, { seg: 10, ring: 5, a1: .5 })
     .tube([0, 1.79, -.02], [0, 1.93, -.02], .65, .635, band, { seg: 12 })
     .box(0, 1.70, .60, .11, .36, .07, band)
     .box(0, 2.20, -.02, .13, .48, .95, band, { tz: .55 }); // one band only: two would make a cross
    for (const a of [-.9, -.4, .4, .9, 2.4, -2.4]) rivet(M, Math.sin(a) * .64, 1.86, Math.cos(a) * .62 - .02, .035, C.GO);
    neckGuard(M, C.SD, 1.45, 1.80, .60);
    if (crest) M.tube([0, 2.34, 0], [0, 2.66, -.02], .10, .17, crest, { seg: 6 }).ball(0, 2.66, -.02, .18, .14, .18, crest, { seg: 6, ring: 4 });
  };
  const greathelm = (M, B, plume) => {
    M.on(B[3], [0, 1.24, 0])
     .tube([0, 1.20, 0], [0, 2.02, 0], .555, .575, C.ST, { seg: 12 })
     .ball(0, 2.02, 0, .575, .23, .575, C.ST, { seg: 10, ring: 3, a1: .5 })
     .box(0, 1.76, .555, .76, .095, .08, C.IN)
     .box(0, 1.84, .56, .80, .065, .07, C.GO)
     .tube([0, 1.95, 0], [0, 2.04, 0], .595, .59, C.GO, { seg: 12, open: 1 })
     .tube([0, 1.22, 0], [0, 1.32, 0], .62, .57, C.SD, { seg: 12, open: 1 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3; rivet(M, Math.sin(a) * .595, 1.99, Math.cos(a) * .595, .036, C.GO); }
    neckGuard(M, C.SD, 1.12, 1.44, .58);
    if (plume !== undefined) M.tube([0, 2.16, -.08], [0, 2.82, -.20], .10, .22, plume, { seg: 6 }).tube([0, 2.82, -.20], [0, 2.54, -.78], .23, .13, plume, { seg: 6 }).tube([0, 2.54, -.78], [0, 1.92, -.98], .14, .02, plume, { seg: 6 });
  };

  /* a wound turban with clear layered folds of cloth, with or without its tail hanging down the back */
  const turban = (M, col, band, tail, gold) => {
    if (red) { cap(M, gold); return; }
    M.ball(0, 1.96, -.05, .64, .34, .60, col, { seg: 10, ring: 5 })
     .ball(0, 2.22, -.06, .48, .28, .46, col, { seg: 9, ring: 4 })
     .tube([-.58, 1.86, .20], [.52, 2.26, .22], .135, .125, col, { seg: 6 })
     .tube([.58, 1.88, .20], [-.44, 2.30, .24], .125, .115, col, { seg: 6 })
     .tube([-.56, 2.08, -.16], [.46, 2.34, -.12], .12, .11, col, { seg: 6 })
     .tube([-.54, 1.94, .28], [.44, 2.28, .26], .085, .085, band, { seg: 6 })
     .tube([0, 1.84, -.04], [0, 1.94, -.04], .65, .64, band, { seg: 12, open: 1 });
    if (gold) {
      M.tube([0, 1.92, -.04], [0, 1.99, -.04], .66, .655, C.GO, { seg: 12, open: 1 })
       .ball(0, 2.16, .44, .11, .14, .08, C.GO, { seg: 6, ring: 4 })
       .tube([0, 2.24, .44], [0, 2.66, .34], .08, .015, C.WH, { seg: 5, fl: .4 });
    }
    if (tail) M.sheet(2, 5, (u, v) => [(u - .5) * (.36 + v * .12), 2.02 - v * 1.22, -.60 - Math.sin(v * 2.4) * .17], col, .06);
  };
  const beard = (M, col) => M.ball(0, 1.4, .33, .33, .24, .2, col, { seg: 8, ring: 4 }).tube([0, 1.34, .4], [0, 1.04, .44], .2, .04, col, { seg: 6 });

  const bow = (M, B, col = C.WO, k = 1) => {
    M.on(B[2], [.4, 1.1, 0]);
    const pt = t => [.46, .44 - .34 * (1 - t * t) * k, .06 + t * .98 * k];
    for (let i = -4; i < 4; i++) M.tube(pt(i / 4), pt((i + 1) / 4), .055 + .02 * (1 - Math.abs(i / 4)), .055, col, { seg: 5 });
    M.tube(pt(-.15), pt(.15), .075, .075, C.LE, { seg: 5, open: 1 });
    const a = pt(-1), b = pt(1), q = M.ink; M.ink = 0; M.tube(a, b, .016, .016, C.WH, { seg: 4 }); M.ink = q;
  };
  const quiver = (M, B) => {
    M.on(B[0]).put([-.2, 1.02, -.44], [-.25, 0, .45], () => {
      M.tube([0, -.38, 0], [0, .34, 0], .15, .175, C.LE, { seg: 7 })
       .tube([0, .26, 0], [0, .34, 0], .185, .185, C.GO, { seg: 7, open: 1 });
      for (const [x, z] of [[-.06, .03], [.07, .02], [0, -.06]]) M.tube([x, .3, z], [x, .58, z], .03, .03, C.WO, { seg: 4 }).box(x, .6, z, .12, .16, .04, C.CL);
    });
  };

  /* horse: sculpted muscles, layered mane & tail hair, contoured saddle, blanket with geometric border, bridle & reins (smooth head, no face) */
  const horse = (M, o = {}) => {
    const c = o.c === undefined ? C.HO : o.c, m = C.MA, sad = o.saddle === undefined ? C.P : o.saddle;
    /* muscular torso, chest pectorals, and strong croup/haunches */
    M.on(7)
     .ball(0, 1.28, -.02, .50, .49, 1.02, c, { seg: 10, ring: 6 })
     .ball(0, 1.38, .62, .45, .52, .50, c, { seg: 9, ring: 5 })
     .ball(0, 1.38, -.68, .50, .52, .50, c, { seg: 9, ring: 5 });
    for (const s of [-1, 1]) M.ball(.24 * s, 1.30, .74, .22, .28, .28, c, { seg: 6, ring: 4 }).ball(.28 * s, 1.32, -.66, .24, .34, .34, c, { seg: 6, ring: 4 });
    /* legs with sculpted upper muscles, knees, fetlocks & hooves */
    [[8, .25, .66], [9, -.25, .66], [10, .27, -.72], [11, -.27, -.72]].forEach(([b, x, z]) => {
      M.on(b, [x, 1.12, z])
       .tube([x, 1.22, z], [x, .60, z + .02], .20, .115, c, { seg: 6 })
       .ball(x, .60, z + .02, .125, .11, .125, c, { seg: 5, ring: 3 })
       .tube([x, .60, z + .02], [x, .20, z], .11, .092, o.sock ? C.WH : c, { seg: 6 })
       .tube([x, .20, z + .01], [x, 0, z + .04], .12, .155, C.IN, { seg: 6 });
    });
    /* arched muscular neck, smooth head (no face), ears, layered mane, and bridle */
    M.on(12, [0, 1.5, .72])
     .tube([0, 1.34, .70], [0, 2.28, 1.20], .38, .22, c, { seg: 8 })
     .put([0, 2.30, 1.26], [2.0, 0, 0], () => {
       M.tube([0, -.24, 0], [0, .72, .02], .27, .17, c, { seg: 8 })
        .ball(0, .74, .02, .18, .14, .16, o.sock ? C.WH : c, { seg: 6, ring: 4 });
       /* bridle: browband, noseband, cheekpieces, bit rings */
       M.tube([0, .48, .02], [0, .56, .02], .21, .20, C.LE, { seg: 8, open: 1 })
        .tube([0, -.12, .02], [0, -.04, .02], .28, .27, C.LE, { seg: 8, open: 1 });
       for (const s of [-1, 1]) {
         M.tube([.22 * s, -.06, .06], [.18 * s, .52, .06], .032, .032, C.LE, { seg: 4 });
         rivet(M, .20 * s, .52, .04, .055, C.GO);
       }
     });
    /* reins running back toward saddle pommel */
    for (const s of [-1, 1]) M.tube([.18 * s, 2.02, 1.72], [.28 * s, 1.92, .45], .028, .028, C.LE, { seg: 4 });
    for (const s of [-1, 1]) M.tube([.13 * s, 2.46, 1.10], [.17 * s, 2.84, 1.04], .085, .015, c, { seg: 5 });
    /* layered flowing mane locks & forelock */
    for (let i = 0; i < 5; i++) M.tube([0, 1.62 + i * .19, .68 + i * .11], [.04 * (i % 2 ? 1 : -1), 1.80 + i * .20, .38 + i * .12], .17, .035, m, { seg: 5, fl: .6 });
    M.tube([0, 2.54, 1.14], [0, 2.38, 1.58], .13, .025, m, { seg: 5, fl: .6 });
    /* full flowing multi-strand tail */
    M.on(13, [0, 1.55, -1.08])
     .tube([0, 1.58, -1.05], [0, 1.22, -1.44], .13, .21, m, { seg: 6 })
     .tube([0, 1.22, -1.44], [0, .52, -1.52], .21, .03, m, { seg: 6 })
     .tube([.08, 1.20, -1.42], [.14, .68, -1.54], .10, .02, m, { seg: 5 });
    /* saddle with raised pommel & cantle, girth, stirrups, and geometric-bordered blanket */
    M.on(7)
     .box(0, 1.72, -.08, .92, .14, .98, sad)
     .box(0, 1.84, -.08, .72, .16, .66, C.LE)
     .box(0, 1.96, .22, .56, .20, .14, C.LE, { tx: .75 })
     .box(0, 1.98, -.38, .60, .24, .15, C.LE, { tx: .82 })
     .tube([0, 1.00, .50], [0, 1.64, .34], .54, .51, C.LE, { seg: 10, fl: .16, open: 1 })
     .tube([0, 1.26, -.06], [0, 1.38, -.06], .53, .53, C.LE, { seg: 10, open: 1 });
    for (const s of [-1, 1]) {
      /* side blanket panels with gold edge & geometric diamond border */
      M.box(.51 * s, 1.46, -.08, .08, .54, .96, sad, { rot: [0, 0, .08 * s] })
       .box(.54 * s, 1.20, -.08, .07, .09, 1.00, C.GO, { rot: [0, 0, .08 * s] });
      for (const z of [-.34, -.08, .18]) M.put([.555 * s, 1.36, z], [0, 1.5708, .7854], () => M.box(0, 0, 0, .14, .14, .04, C.CL));
      /* stirrup strap & iron stirrup */
      M.tube([.44 * s, 1.76, .02], [.54 * s, 1.06, .08], .032, .032, C.LE, { seg: 4 })
       .box(.56 * s, 1.00, .08, .08, .14, .16, C.ST);
    }
  };

  /* draped armoured horse caparison with geometric border & smooth steel chamfron */
  const caparison = (M, col = C.P) => {
    M.on(7)
     .tube([0, .62, -.02], [0, 1.62, -.02], .64, .52, col, { seg: 12, fl: 2.12, open: 1 })
     .tube([0, .55, -.02], [0, .72, -.02], .67, .66, C.GO, { seg: 12, fl: 2.1, open: 1 })
     .ball(0, 1.62, -.02, .52, .20, 1.10, col, { seg: 12, ring: 3, a1: .5 });
    for (const s of [-1, 1]) for (const z of [-.65, -.05, .55]) M.put([.62 * s, .86, z], [0, 1.5708, .7854], () => M.box(0, 0, 0, .20, .20, .05, C.CL));
    M.on(12, [0, 1.5, .72])
     .tube([0, 1.50, .82], [0, 2.26, 1.16], .42, .28, col, { seg: 8 })
     .put([0, 2.30, 1.26], [2.0, 0, 0], () => {
       M.box(0, .14, -.20, .33, .68, .12, C.ST, { tx: .75 })
        .box(0, .14, -.24, .08, .58, .06, C.GO);
     });
  };

  let red = false; // the red side wears helmets where blue wears a turban: its men are only the other team
  const mk = (id, act, fn) => { for (const k of ['leon', 'kaze', 'surgeon', 'camel', 'water'].includes(id) ? [0, 1] : [0]) { red = !!k; const M = new Mesh(); fn(M); let L = null; if (M.n > 150 && id !== 'solo' && id !== 'dragon') { L = new Mesh(); L.low = 1; fn(L); } R.model(id + (k ? '_r' : ''), M, ACT[act] === undefined ? act : ACT[act], L); } red = false; };

  /* ---------- infantry ---------- */
  mk('levy', 'thrust', M => { // conical straw hat, loose tunic, pitchfork
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.LE, arms: 'pole', belt: C.P, buckle: C.SD });
    under(M, C.HA);
    M.on(5, [0, 1.24, 0])
     .tube([0, 1.98, 0], [0, 2.06, 0], .94, .84, C.SW, { seg: 12 })
     .tube([0, 2.04, 0], [0, 2.48, 0], .52, .18, C.SW, { seg: 10 })
     .tube([0, 2.04, 0], [0, 2.16, 0], .535, .49, C.P, { seg: 10, open: 1 });
    M.on(0).tube([0, 1.16, 0], [0, 1.32, 0], .38, .31, C.P, { seg: 8 });
    M.on(3, [-.58, .9, .34])
     .tube([-.58, -.1, .34], [-.58, 2.2, .34], .05, .05, C.WO, { seg: 5 })
     .tube([-.58, 2.05, .34], [-.58, 2.20, .34], .07, .07, C.SD, { seg: 5, open: 1 })
     .box(-.58, 2.22, .34, .48, .075, .075, C.SD);
    for (const x of [-.21, 0, .21]) M.tube([-.58 + x, 2.22, .34], [-.58 + x, 2.70, .34], .035, .012, C.ST, { seg: 4 });
  });

  mk('sword', 'slash', M => {
    const B = person(M, { plate: C.SD, pads: C.SD, gl: C.LE });
    under(M, C.HA); nasal(M, B); round(M, B); sword(M, B);
    M.on(0).tube([0, 1.14, 0], [0, 1.30, 0], .38, .31, C.SD, { seg: 8 });
  });

  mk('spear', 'thrust', M => {
    const B = person(M, { plate: C.SD, arms: 'pole', gl: C.LE, sl: C.CL });
    under(M, C.HA); kettle(M, B);
    M.on(4, [.4, 1.1, 0])
     .tube([.44, .9, .38], [.44, .9, .48], .38, .38, C.ST, { seg: 12 })
     .tube([.44, .9, .43], [.44, .9, .50], .32, .30, C.P, { seg: 12 })
     .ball(.44, .9, .52, .12, .12, .085, C.GO, { seg: 6, ring: 4 });
    diamond(M, .44, .9, .51, .28, .28, C.CL, .035);
    M.on(3, [-.58, .9, .34])
     .tube([-.58, -.4, .34], [-.58, 2.95, .34], .05, .045, C.WO, { seg: 5 })
     .tube([-.58, 2.90, .34], [-.58, 3.48, .34], .135, .01, C.ST, { seg: 4, fl: .45 })
     .tube([-.58, 2.70, .34], [-.58, 2.88, .34], .11, .07, C.P, { seg: 6 });
  });

  mk('shield', 'slash', M => {
    const B = person(M, { plate: C.SD, pads: C.ST, gl: C.SD, sl: C.SD, leg: C.SD, sdy: .14 });
    under(M, C.HA);
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.80, -.02, .62, .58, .61, C.SD, { seg: 10, ring: 5, a1: .55 })
     .tube([0, 1.78, -.02], [0, 1.90, -.02], .65, .63, C.ST, { seg: 12, open: 1 })
     .box(0, 1.94, .57, .82, .12, .14, C.ST)
     .box(0, 2.38, -.06, .20, .36, 1.02, C.P, { tz: .6 });
    for (const a of [-.7, .7, 2.4, -2.4]) rivet(M, Math.sin(a) * .64, 1.85, Math.cos(a) * .62 - .02, .035, C.GO);
    neckGuard(M, C.SD, 1.44, 1.78, .61);
    /* heavy curved tower shield with raised steel frame, rivets, geometric diamond & central boss */
    M.on(4, [.4, 1.1, 0])
     .sheet(5, 2, (u, v) => [.16 + (u - .5) * 1.16, .10 + v * 1.58, .66 - (u - .5) ** 2 * 1.1], C.P, .10, C.WO)
     .box(-.14, .90, .70, .12, 1.52, .06, C.CL).box(.46, .90, .70, .12, 1.52, .06, C.CL)
     .box(.16, 1.70, .60, 1.20, .11, .16, C.ST).box(.16, .10, .60, 1.20, .11, .16, C.ST);
    diamond(M, .16, .98, .74, .46, .46, C.CL);
    diamond(M, .16, .98, .755, .26, .26, C.PD);
    M.ball(.16, .98, .78, .17, .17, .105, C.GO, { seg: 7, ring: 4 });
    for (const x of [-.34, .66]) for (const y of [.26, 1.56]) rivet(M, x, y, .65, .04, C.GO);
    sword(M, B, .82, .14);
  });

  mk('axe', 'over', M => {
    /* loose sleeved heavy wool/leather tunic down below knees (no bare skin arms), war beard, fur mantle, giant bearded axe */
    const B = person(M, { t: C.LE, sl: C.TR, leg: C.PD, belt: C.P, pads: C.SD, arms: 'two', wrap: C.SW });
    hair(M, C.HA); spikes(M, C.HA, 7, .5, .28, 2.0);
    M.on(5, [0, 1.24, 0])
     .tube([0, 1.94, -.01], [0, 2.08, -.02], .61, .61, C.P, { seg: 12 })
     .box(0, 1.50, .48, .34, .22, .14, C.HA, { tx: 1.5 })
     .ball(0, 1.36, .36, .26, .20, .18, C.HA, { seg: 7, ring: 4 });
    M.on(0).ball(0, 1.22, -.02, .54, .22, .45, C.CL, { seg: 9, ring: 4 });
    M.on(3, [-.4, 1.1, 0]).put([-.44, .78, .42], [.42, 0, .1], () => {
      M.tube([0, -.62, 0], [0, 1.58, 0], .055, .055, C.WO, { seg: 6 });
      for (const y of [-.2, .35, .88]) M.tube([0, y, 0], [0, y + .08, 0], .068, .068, C.LE, { seg: 6, open: 1 });
      M.box(0, 1.30, .30, .075, .74, .52, C.ST)
       .box(0, 1.30, -.22, .075, .44, .32, C.ST)
       .box(0, 1.30, .58, .05, .88, .09, C.WH)
       .box(0, 1.30, .08, .12, .30, .18, C.SD)
       .tube([0, 1.52, 0], [0, 1.82, 0], .09, .02, C.SD, { seg: 5 });
    });
  });

  mk('knight', 'over', M => {
    const B = person(M, { nohead: 1, plate: C.ST, trim: C.SD, sl: C.ST, gl: C.ST, leg: C.ST, boot: C.SD, pads: C.ST, belt: C.GO, arms: 'two', goldTrim: 1 });
    greathelm(M, B, C.P);
    M.on(0); diamond(M, 0, 1.00, .42, .26, .26, C.CL, .08);
    for (const s of [-1, 1]) M.on(s < 0 ? 1 : 2, [.2 * s, .62, 0]).ball(.2 * s, .42, .16, .16, .14, .11, C.ST, { seg: 6, ring: 4 });
    cape(M, B, C.P, .92, .72, 1);
    sword(M, B, 1.78, .21, 1);
  });

  mk('archer', 'bow', M => {
    const B = person(M, { arms: 'aim', sl: C.CL, leg: C.LE, wrap: C.LE });
    under(M, C.HA);
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.80, -.07, .65, .60, .62, C.P, { seg: 10, ring: 5, a1: .52, rot: [-.42, 0, 0] })
     .ball(0, 1.60, -.16, .60, .50, .50, C.P, { seg: 9, ring: 5, a0: .3, a1: .85, rot: [-1.1, 0, 0] })
     .tube([0, 2.12, -.42], [0, 2.02, -1.00], .30, .03, C.P, { seg: 7 });
    M.on(0).ball(0, 1.22, 0, .48, .17, .43, C.PD, { seg: 9, ring: 4 });
    quiver(M, B); bow(M, B);
  });

  mk('crossbow', 'xbow', M => {
    const B = person(M, { arms: 'aim', t: C.LE, sl: C.P, gl: C.LE, leg: C.PD, belt: C.P, plate: C.LE });
    under(M, C.HA); kettle(M, B, C.SD, C.LE);
    M.on(0).ball(0, 1.22, 0, .47, .18, .42, C.P, { seg: 9, ring: 4 })
     .put([.3, .7, -.42], [0, 0, -.3], () => {
       M.box(0, 0, 0, .30, .42, .20, C.WO).box(0, .16, 0, .32, .06, .22, C.LE);
       for (const x of [-.08, .04]) M.tube([x, .18, 0], [x, .36, 0], .03, .03, C.CL, { seg: 4 });
     });
    M.on(3, [-.4, 1.1, 0])
     .box(-.26, .50, .10, .15, 1.16, .20, C.WO)
     .box(-.26, .02, .10, .22, .20, .25, C.SD);
    for (const s of [-1, 1]) M.tube([-.26, .04, .10], [-.26 + s * .42, .10, .10], .06, .05, C.ST, { seg: 5 }).tube([-.26 + s * .42, .10, .10], [-.26 + s * .74, .30, .10], .05, .03, C.ST, { seg: 5 });
    const q = M.ink; M.ink = 0; for (const s of [-1, 1]) M.tube([-.26 + s * .74, .30, .12], [-.26, .42, .14], .015, .015, C.WH, { seg: 3 }); M.ink = q;
    M.tube([-.26, .50, .23], [-.26, -.12, .23], .026, .012, C.GO, { seg: 4 });
  });

  mk('catapult', 'siege', M => {
    M.on(25);
    for (const s of [-1, 1]) {
      M.box(.8 * s, .72, -.1, .22, .26, 3.7, C.WO)
       .box(.8 * s, .72, 1.5, .26, .30, .24, C.SD)
       .box(.8 * s, .72, -1.7, .26, .30, .24, C.SD)
       .tube([.8 * s, .75, .8], [.8 * s, 2.25, .15], .13, .12, C.WO, { seg: 6 })
       .tube([.8 * s, .75, -.7], [.8 * s, 2.25, .15], .13, .12, C.WO, { seg: 6 });
    }
    for (const z of [1.5, 0, -1.7]) M.box(0, .72, z, 1.7, .22, .24, C.WO);
    M.tube([-1, 2.2, .15], [1, 2.2, .15], .12, .12, C.SD, { seg: 7 })
     .tube([-.7, 1.0, .15], [.7, 1.0, .15], .25, .25, C.SW, { seg: 8 })
     .box(0, 2.25, .42, 1.5, .32, .26, C.P);
    diamond(M, 0, 2.25, .56, .28, .28, C.GO, .04);
    for (const s of [-1, 1]) for (const z of [1.15, -1.35]) {
      M.on(21, [1.05 * s, .58, z])
       .tube([.95 * s, .58, z], [1.17 * s, .58, z], .58, .58, C.WO, { seg: 10 })
       .tube([.94 * s, .58, z], [1.19 * s, .58, z], .60, .60, C.SD, { seg: 10, open: 1 })
       .tube([.94 * s, .58, z], [1.21 * s, .58, z], .20, .18, C.SD, { seg: 7 });
      for (const a of [0, 1.05, 2.1]) M.box(1.18 * s, .58, z, .05, 1.0, .13, C.TR, { rot: [a, 0, 0] });
    }
    M.on(20, [0, 1.0, .15])
     .tube([0, 1.0, .15], [0, 1.5, -2.5], .15, .11, C.WO, { seg: 6 })
     .tube([0, 1.36, -2.62], [0, 1.66, -2.56], .26, .42, C.LE, { seg: 8 })
     .ball(0, 1.78, -2.55, .35, .32, .34, C.RO, { seg: 6, ring: 4 });
    for (const [x, z, y] of [[-1.9, .5, .5], [1.95, -.7, -.6]]) M.put([x, 0, z], [0, y, 0], () => {
      const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; };
      person(M, { t: C.CL, sl: C.CL, belt: C.P, leg: C.LE, nostrap: 1 });
      under(M, C.HA); M.tube([0, 1.96, -.02], [0, 2.1, -.03], .62, .60, C.P, { seg: 9 });
      M.on = k; M.hand = null;
    });
  });

  /* ---------- cavalry & animals ---------- */
  const rider = (M, o, fn, at = [0, 1.2, -.08]) => M.put(at, [0, 0, 0], () => { const B = person(M, Object.assign({ ride: 1 }, o)); fn(B); }, .94);

  mk('scout', 'slash', M => {
    horse(M, { sock: 1 });
    rider(M, { sl: C.CL, leg: C.LE }, B => {
      under(M, C.HA);
      M.on(17, [0, 1.24, 0])
       .ball(0, 1.92, -.03, .62, .42, .60, C.LE, { seg: 10, ring: 4, a1: .52 })
       .tube([0, 1.88, 0], [0, 1.97, 0], .68, .64, C.P, { seg: 10 })
       .tube([.45, 2.0, -.1], [.64, 2.78, -.46], .09, .02, C.CL, { seg: 5, fl: .4 });
      cape(M, B, C.P, .96, .74); sword(M, B, 1.22, .16);
      M.on(16, [.4, 1.1, 0]).tube([.5, .85, .30], [.54, .85, .40], .36, .36, C.ST, { seg: 10 }).tube([.52, .85, .36], [.55, .85, .42], .30, .28, C.P, { seg: 10 }).ball(.56, .85, .43, .10, .10, .08, C.GO, { seg: 6, ring: 3 });
    });
  });

  mk('rider', 'slash', M => {
    horse(M, { sock: 1, saddle: C.PD });
    rider(M, { sl: C.SD, leg: C.SD, plate: C.ST, pads: C.ST }, B => {
      under(M, C.HA); nasal(M, B, C.P); cape(M, B, C.P, .96, .74); sword(M, B, 1.32, .16, 1); round(M, B, .42);
    });
  });

  mk('lancer', 'lance', M => {
    horse(M); caparison(M);
    rider(M, { nohead: 1, plate: C.ST, sl: C.ST, gl: C.ST, leg: C.ST, pads: C.ST, belt: C.GO, arms: 'pole', goldTrim: 1 }, B => {
      greathelm(M, B, C.P);
      M.on(16, [.4, 1.1, 0])
       .tube([.52, .95, .34], [.58, .95, .44], .44, .44, C.ST, { seg: 10 })
       .tube([.55, .95, .39], [.59, .95, .46], .36, .35, C.P, { seg: 10 })
       .ball(.60, .95, .48, .12, .12, .08, C.GO, { seg: 6, ring: 3 });
      M.on(15, [-.62, .86, .3])
       .tube([-.62, -.35, .3], [-.62, 2.2, .3], .10, .07, C.CL, { seg: 6 })
       .tube([-.62, 2.2, .3], [-.62, 3.55, .3], .07, .045, C.P, { seg: 6 })
       .tube([-.62, 3.50, .3], [-.62, 4.05, .3], .12, .01, C.ST, { seg: 5 })
       .tube([-.62, .26, .3], [-.62, .58, .3], .29, .10, C.ST, { seg: 8 })
       .tube([-.62, .25, .3], [-.62, .32, .3], .30, .29, C.GO, { seg: 8, open: 1 });
    });
  });

  mk('harcher', 'bow', M => {
    horse(M, { saddle: C.LE });
    rider(M, { arms: 'aim', leg: C.LE, belt: C.GO }, B => {
      under(M, C.HA);
      M.on(17, [0, 1.24, 0])
       .tube([0, 1.90, -.02], [0, 2.09, -.02], .72, .68, C.TR, { seg: 10 })
       .ball(0, 2.05, -.02, .58, .42, .56, C.P, { seg: 10, ring: 4, a1: .52 })
       .ball(0, 2.48, -.02, .09, .09, .09, C.GO, { seg: 5, ring: 3 });
      quiver(M, B); bow(M, B, C.LE, .85);
    });
  });

  mk('elephant', 'stomp', M => {
    M.on(7).ball(0, 2.45, -.1, 1.35, 1.25, 1.95, C.EL, { seg: 12, ring: 8 });
    for (const s of [-1, 1]) M.ball(.75 * s, 2.25, .95, .62, .72, .66, C.EL, { seg: 7, ring: 5 }).ball(.76 * s, 2.25, -1.15, .64, .75, .68, C.EL, { seg: 7, ring: 5 });
    [[8, .78, 1.05], [9, -.78, 1.05], [10, .8, -1.25], [11, -.8, -1.25]].forEach(([b, x, z]) => {
      M.on(b, [x, 2.1, z]).tube([x, 2.2, z], [x, .05, z], .56, .46, C.EL, { seg: 8 }).tube([x, .22, z], [x, 0, z], .50, .53, C.ED, { seg: 8 });
      for (const a of [-.5, 0, .5]) M.ball(x + Math.sin(a) * .46, .13, z + Math.cos(a) * .46, .13, .12, .10, C.CL, { seg: 5, ring: 3 });
    });
    M.on(13, [0, 2.6, -2]).tube([0, 2.7, -1.9], [0, 1.6, -2.3], .12, .06, C.ED, { seg: 5 }).ball(0, 1.5, -2.32, .13, .20, .13, C.MA, { seg: 5, ring: 4 });
    /* smooth elephant head (no face) with ornate armoured forehead plate & brass-banded tusks */
    M.on(12, [0, 2.9, 1.4])
     .ball(0, 3.15, 2.05, .95, 1.0, .95, C.EL, { seg: 11, ring: 7 })
     .ball(0, 3.75, 1.9, .62, .50, .60, C.EL, { seg: 8, ring: 5 })
     .ball(0, 3.55, 2.52, .52, .64, .50, C.P, { seg: 8, ring: 5, a1: .62 })
     .ball(0, 3.50, 3.02, .17, .17, .10, C.GO, { seg: 6, ring: 4 });
    for (const s of [-1, 1]) M.tube([.42 * s, 2.70, 2.75], [.62 * s, 2.15, 3.45], .16, .13, C.CL, { seg: 6 }).tube([.62 * s, 2.15, 3.45], [.56 * s, 2.35, 4.18], .13, .02, C.CL, { seg: 6 }).tube([.50 * s, 2.50, 3.0], [.55 * s, 2.34, 3.22], .195, .185, C.GO, { seg: 6 });
    M.on(23, [.85, 3.3, 1.9]).ball(1.5, 3.1, 1.75, .78, .98, .12, C.EL, { seg: 9, ring: 5 }).ball(1.46, 3.08, 1.82, .55, .72, .10, C.ED, { seg: 7, ring: 4 });
    M.on(24, [-.85, 3.3, 1.9]).ball(-1.5, 3.1, 1.75, .78, .98, .12, C.EL, { seg: 9, ring: 5 }).ball(-1.46, 3.08, 1.82, .55, .72, .10, C.ED, { seg: 7, ring: 4 });
    M.on(22, [0, 2.9, 2.8]); let a = [0, 2.95, 2.75], r = .42; for (const [p, q] of [[[0, 2.2, 3.15], .35], [[0, 1.5, 3.2], .28], [[0, .95, 3.3], .22], [[0, .7, 3.62], .16]]) { M.tube(a, p, r, q, C.EL, { seg: 7 }); a = p; r = q; }
    /* caparison blanket with gold border & geometric panels + howdah tower */
    M.on(7)
     .ball(0, 2.62, -.2, 1.42, 1.18, 1.32, C.P, { seg: 12, ring: 5, a1: .5 })
     .tube([0, 2.48, -.2], [0, 2.68, -.2], 1.48, 1.46, C.GO, { seg: 14, fl: .92, open: 1 })
     .box(0, 4.35, -.2, 1.72, 1.0, 1.72, C.WO, { tx: 1.12, tz: 1.12 })
     .box(0, 4.86, -.2, 2.08, .16, 2.08, C.GO)
     .box(0, 4.35, .74, 1.12, .52, .10, C.P)
     .box(.94, 4.35, -.2, .10, .52, 1.12, C.P)
     .box(-.94, 4.35, -.2, .10, .52, 1.12, C.P);
    diamond(M, 0, 4.35, .81, .34, .34, C.GO, .04);
    for (const [x, z, y] of [[-.4, .1, .2], [.42, -.4, -.3]]) M.put([x, 4.1, z], [0, y, 0], () => {
      crew(M, .55);
      M.tube([-.3, .8, .4], [-.3, 2.95, .5], .05, .04, C.WO, { seg: 5 }).tube([-.3, 2.95, .5], [-.3, 3.30, .54], .10, .01, C.ST, { seg: 4 });
    }, .92);
  });

  const puff = (M, x, y, z, s = 1) => { M.ball(x, y + .14 * s, z, .16 * s, .14 * s, .16 * s, C.RO, { seg: 6, ring: 4 }).ball(x + .1 * s, y + .36 * s, z - .03, .2 * s, .17 * s, .18 * s, C.ST, { seg: 6, ring: 4 }).ball(x - .03 * s, y + .62 * s, z, .13 * s, .12 * s, .13 * s, C.RO, { seg: 5, ring: 4 }); };
  const flame = (M, x, y, z, s = 1) => { const q = M.ink; M.ink = 0; M.tube([x, y, z], [x, y + .16 * s, z], .07 * s, .13 * s, C.FI, { seg: 6 }).tube([x, y + .16 * s, z], [x + .03 * s, y + .52 * s, z], .13 * s, .01, C.FI, { seg: 6 }).tube([x, y + .02, z + .07 * s], [x, y + .3 * s, z + .09 * s], .07 * s, .01, C.GO, { seg: 5 }); M.ink = q; };
  const pot = (M, x, y, z, r = .22) => { M.ball(x, y, z, r, r * .95, r, C.PO, { seg: 8, ring: 5 }).tube([x, y + r * .75, z], [x, y + r * 1.25, z], r * .5, r * .62, C.PO, { seg: 7 }); };

  mk('javelin', 'slash', M => { // pointed cloth hood, loose tunic & sleeves, oval shield with backup javelins
    const B = person(M, { sl: C.CL, leg: C.TR, boot: C.LE, arms: 'throw' }); under(M, C.HA); const f = C.TR;
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.82, -.07, .65, .58, .62, f, { seg: 10, ring: 5, a1: .54, rot: [-.3, 0, 0] })
     .tube([0, 1.94, -.05], [0, 2.06, -.06], .655, .63, C.P, { seg: 10 })
     .tube([0, 2.28, -.16], [.04, 2.64, -.38], .30, .05, f, { seg: 7 });
    M.on(0).ball(0, 1.20, -.06, .56, .20, .48, f, { seg: 9, ring: 4 });
    for (const s of [-1, 1]) M.tube([.2 * s, 1.24, .36], [.12 * s, .84, .42], .10, .06, f, { seg: 5 });
    M.on(4, [.4, 1.1, 0])
     .tube([.44, .9, .40], [.44, .9, .50], .43, .43, C.ST, { seg: 12, fl: 1.4 })
     .tube([.44, .9, .46], [.44, .9, .54], .36, .34, C.P, { seg: 12, fl: 1.4 })
     .ball(.44, .9, .565, .13, .16, .10, C.BR, { seg: 7, ring: 4 });
    diamond(M, .44, .9, .55, .28, .36, C.CL, .035);
    for (const [x, r] of [[.2, -.1], [.62, .12]]) M.tube([x, .1, .34], [x + r, 2.3, .18], .035, .035, C.WO, { seg: 4 }).tube([x + r, 2.28, .18], [x + r * 1.18, 2.62, .155], .07, .01, C.ST, { seg: 4 });
    M.on(3, [-.4, 1.1, 0]).tube([-.7, 1.42, -1.15], [-.7, 1.62, 1.05], .045, .045, C.WO, { seg: 5 }).tube([-.7, 1.61, 1.0], [-.7, 1.66, 1.56], .10, .01, C.ST, { seg: 5 }).box(-.7, 1.51, -.12, .12, .13, .30, C.P);
  });

  mk('pike', 'thrust', M => { // linen armour, bronze peaked helmet with cheek/neck guards, and a pike six steps long
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.P, arms: 'pole', plate: C.CL, trim: C.BR });
    under(M, C.HA);
    M.on(0)
     .tube([0, .38, 0], [0, .74, 0], .57, .44, C.P, { fl: .85, seg: 10 })
     .tube([0, .34, 0], [0, .42, 0], .585, .58, C.BR, { fl: .85, seg: 10, open: 1 });
    for (const s of [-1, 1]) M.box(.26 * s, 1.18, .08, .20, .12, .56, C.P);
    diamond(M, 0, 1.00, .42, .22, .22, C.BR, .06);
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.84, -.02, .62, .52, .60, C.BR, { seg: 10, ring: 5, a1: .52 })
     .tube([0, 1.81, -.02], [0, 1.91, -.02], .68, .63, C.BR, { seg: 12 })
     .tube([0, 2.20, -.08], [0, 2.62, -.02], .40, .25, C.BR, { seg: 8 })
     .tube([0, 2.60, -.04], [0, 2.70, .34], .25, .10, C.BR, { seg: 7 })
     .ball(0, 2.70, .36, .12, .12, .12, C.GO, { seg: 6, ring: 3 });
    for (const s of [-1, 1]) M.box(.53 * s, 1.58, .16, .08, .40, .30, C.BR, { tz: 1.2 });
    neckGuard(M, C.BR, 1.48, 1.82, .60);
    M.on(4, [.4, 1.1, 0])
     .tube([.46, .95, .36], [.48, .95, .44], .43, .43, C.BR, { seg: 12 })
     .tube([.47, .95, .40], [.49, .95, .48], .37, .35, C.P, { seg: 12 });
    diamond(M, .49, .95, .50, .32, .32, C.CL, .04);
    M.ball(.49, .95, .53, .11, .11, .075, C.GO, { seg: 6, ring: 3 });
    M.on(3, [-.58, .9, .34])
     .tube([-.58, -.35, .34], [-.58, 6.70, .34], .055, .042, C.WO, { seg: 5 })
     .tube([-.58, 6.62, .34], [-.58, 7.28, .34], .14, .01, C.ST, { seg: 4, fl: .45 })
     .tube([-.58, 6.40, .34], [-.58, 6.58, .34], .10, .07, C.P, { seg: 6 })
     .tube([-.58, -.62, .34], [-.58, -.32, .34], .015, .09, C.BR, { seg: 5 });
  });

  mk('camel', 'lance', M => {
    const c = C.CA, d = C.TR;
    M.on(7)
     .ball(0, 1.74, -.04, .52, .55, 1.06, c, { seg: 10, ring: 6 })
     .ball(0, 1.80, .64, .44, .48, .48, c, { seg: 8, ring: 5 })
     .ball(0, 1.80, -.74, .46, .50, .48, c, { seg: 8, ring: 5 })
     .ball(0, 2.34, -.66, .34, .44, .40, c, { seg: 8, ring: 5 })
     .ball(0, 2.68, -.70, .20, .14, .22, d, { seg: 6, ring: 4 });
    [[8, .25, .68], [9, -.25, .68], [10, .27, -.78], [11, -.27, -.78]].forEach(([b, x, z]) => {
      M.on(b, [x, 1.55, z]).tube([x, 1.64, z], [x, .84, z + .03], .18, .10, c, { seg: 6 }).ball(x, .82, z + .03, .125, .13, .125, c, { seg: 5, ring: 3 }).tube([x, .84, z + .03], [x, .14, z], .10, .085, c, { seg: 6 }).ball(x, .08, z + .06, .18, .10, .22, d, { seg: 6, ring: 4 });
    });
    M.on(12, [0, 1.8, .86])
     .tube([0, 1.78, .80], [0, 1.56, 1.36], .36, .25, c, { seg: 7 })
     .ball(0, 1.56, 1.36, .25, .25, .25, c, { seg: 7, ring: 4 })
     .tube([0, 1.52, 1.40], [0, 2.78, 1.66], .24, .16, c, { seg: 7 })
     .ball(0, 2.92, 1.82, .22, .21, .30, c, { seg: 8, ring: 5 })
     .ball(0, 2.84, 2.12, .17, .15, .22, c, { seg: 7, ring: 4 })
     .ball(0, 2.77, 2.27, .14, .10, .11, d, { seg: 6, ring: 4 })
     .ball(0, 3.10, 1.72, .15, .10, .17, d, { seg: 6, ring: 4 });
    for (let i = 0; i < 4; i++) M.tube([0, 1.50 + i * .22, 1.60 + i * .03], [0, 1.28 + i * .24, 1.70 + i * .03], .12, .02, d, { seg: 5, fl: .6 });
    for (const s of [-1, 1]) M.tube([.16 * s, 3.02, 1.66], [.27 * s, 3.17, 1.56], .07, .02, c, { seg: 5 });
    /* camel bridle & tasselled halter */
    M.tube([0, 2.72, 2.08], [0, 3.00, 2.06], .20, .20, C.P, { seg: 8, open: 1 })
     .tube([0, 2.30, 1.56], [0, 2.42, 1.585], .22, .215, C.P, { seg: 8 })
     .ball(0, 2.24, 1.78, .08, .15, .08, C.GO, { seg: 5, ring: 3 });
    for (const s of [-1, 1]) M.tube([.18 * s, 2.74, 2.04], [.28 * s, 2.28, .48], .028, .028, C.LE, { seg: 4 });
    M.on(13, [0, 1.95, -1.16]).tube([0, 1.98, -1.12], [0, 1.20, -1.34], .06, .04, c, { seg: 5 }).ball(0, 1.12, -1.35, .09, .17, .09, d, { seg: 6, ring: 4 });
    /* saddle & geometric-bordered camel blanket */
    M.on(7);
    for (const s of [-1, 1]) {
      M.box(.50 * s, 1.92, -.02, .10, .82, .94, C.P, { rot: [0, 0, .12 * s] })
       .box(.56 * s, 1.50, -.02, .10, .11, .98, C.GO);
      for (const z of [-.28, .0, .28]) M.put([.565 * s, 1.76, z], [0, 1.5708, .7854], () => M.box(0, 0, 0, .15, .15, .04, C.CL));
    }
    M.box(0, 2.26, -.02, .86, .16, .90, C.P).box(0, 2.40, .34, .56, .20, .12, C.LE).tube([0, 1.14, .36], [0, 2.30, .36], .56, .50, C.LE, { seg: 10, fl: .1, open: 1 });
    rider(M, { t: C.CL, sl: C.CL, leg: C.CL, belt: C.P, arms: 'pole' }, B => {
      under(M, C.HA); M.on(17, [0, 1.24, 0]);
      if (red) cap(M);
      else M.ball(0, 1.83, -.05, .65, .56, .62, C.CL, { seg: 10, ring: 5, a1: .55 }).tube([0, 1.97, -.04], [0, 2.10, -.05], .64, .60, C.P, { seg: 10 }).tube([-.52, 1.94, .22], [.42, 2.20, .20], .10, .09, C.CL, { seg: 5 }).ball(0, 1.52, -.20, .60, .46, .44, C.CL, { seg: 9, ring: 5 }).tube([0, 1.60, -.40], [0, .85, -.62], .50, .42, C.CL, { seg: 7, fl: .35 });
      cape(M, B, C.P, .92, .72);
      M.on(16, [.4, 1.1, 0]).tube([.5, .88, .32], [.54, .88, .42], .37, .37, C.ST, { seg: 10 }).tube([.52, .88, .38], [.55, .88, .44], .31, .29, C.P, { seg: 10 }).ball(.56, .88, .45, .11, .11, .08, C.GO, { seg: 6, ring: 3 });
      M.on(15, [-.62, .86, .3]).tube([-.62, -.50, .3], [-.62, 2.52, .3], .05, .045, C.WO, { seg: 5 }).tube([-.62, 2.48, .3], [-.62, 3.08, .3], .13, .01, C.ST, { seg: 4, fl: .45 }).tube([-.62, 2.30, .3], [-.62, 2.46, .3], .10, .07, C.P, { seg: 6 });
    }, [0, 1.72, .04]);
  });

  /* the one-man army: a wandering swordsman. A wide lacquered hat, and under it only shadow. Silver hair, a long open coat, a scarf in the colour of his side.
     Bones: 1,2 legs 3,4 arms 20,21 swords 5 head and hat 6 scarf 9 hair 8 coat below the belt */
  mk('solo', 'solo', M => {
    const K = C.IN, D2 = C.MA;
    for (const s of [-1, 1]) { const x = .16 * s; M.on(s < 0 ? 1 : 2, [x, .95, 0]); // wide trousers, tied below the knee, and bound shins
      loft(M, [[1.0, .17, .18, x], [.86, .2, .21, x], [.72, .215, .225, x, .01], [.6, .21, .22, x, .01], [.5, .2, .21, x, .015], [.4, .2, .205, x, .01], [.32, .165, .17, x], [.27, .1, .11, x]], (i, u) => u > .2 && u < .26 || u > .74 && u < .8 ? C.SD : D2, { seg: 12 });
      loft(M, [[.3, .1, .11, x], [.2, .085, .1, x], [.09, .08, .1, x, .01]], i => C.CL, { seg: 8 }); for (const y of [.15, .21, .27]) M.tube([x, y, .005], [x, y + .025, .005], .115, .115, K, { seg: 8, open: 1 });
      M.box(x, .045, .07, .19, .09, .4, K, { tz: .8, tx: .85 }).box(x, .1, .12, .2, .03, .06, C.P); }
    M.on(0); loft(M, [[.9, .25, .2], [1.0, .24, .19], [1.12, .235, .18], [1.26, .28, .2], [1.4, .33, .215], [1.5, .33, .2], [1.58, .24, .17], [1.66, .13, .13]], (i, u) => u < .09 || u > .91 ? C.CL : D2, { seg: 14 });
    // the coat above the belt: open in front, with a bright edge
    loft(M, [[1.63, .19, .17, 0, -.01], [1.56, .31, .21, 0, -.01], [1.46, .385, .245, 0, -.01], [1.32, .35, .245], [1.18, .29, .225], [1.04, .28, .23]], (i, u, sd) => u < .06 || u > .94 ? C.P : K, { seg: 16, a0: .42, a1: 5.86, two: 1 });
    // the sash, its knot, and two empty sheaths
    loft(M, [[1.14, .27, .225], [1.08, .285, .24], [.98, .285, .24], [.93, .27, .23]], C.P, { seg: 14 }); M.tube([0, 1.035, 0], [0, 1.06, 0], .3, .3, C.GO, { seg: 14, fl: .85, open: 1 });
    for (const s of [1, -1]) { const S = t => [(.25 + .19 * t) * s, 1.1 - .3 * t - .12 * t * t, .24 - 1.16 * t]; for (let i = 0; i < 6; i++) M.tube(S(i / 6), S((i + 1) / 6), .062 - i * .002, .06 - i * .002, K, { seg: 7, fl: .8, open: 1 }); M.ball(...S(1), .056, .056, .056, C.GO, { seg: 7, ring: 4 }).tube(S(-.01), S(.05), .076, .072, C.GO, { seg: 8 }).tube(S(.2), S(.25), .07, .07, C.P, { seg: 7 }).tube(S(.29), S(.33), .068, .068, C.P, { seg: 7 }).tube(S(.84), S(.99), .06, .056, C.GO, { seg: 7 }); } // one sheath on each hip, bent like the blade
    // the coat below the belt: two long halves that fly
    M.on(8, [0, 1.04, 0]); for (const s of [-1, 1]) { const R2 = []; for (let i = 0; i <= 8; i++) { const t = i / 8; R2.push([1.06 - t * .86, .285 + t * .2 + t * t * .06, .235 + t * .2 + t * t * .08, s * t * .03, -t * .05]); } loft(M, R2, (i, u, sd) => sd < 0 ? C.PD : i > 6 ? C.P : (s > 0 ? u < .09 : u > .91) ? C.P : K, { seg: 9, two: 1, a0: s > 0 ? .62 : 3.24, a1: s > 0 ? 3.04 : 5.66 }); }
    for (const x of [-.05, .06]) M.sheet(2, 5, (u, v) => [x + (u - .5) * .11 + v * x * .5, 1.0 - v * .62, .27 + v * .07], (u, v) => v > .82 ? C.GO : C.P, .025);
    // arms: bound forearms. Three plates of steel on one shoulder only
    for (const s of [-1, 1]) { const x = .4 * s; M.on(s < 0 ? 3 : 4, [.36 * s, 1.5, 0]);
      loft(M, [[1.56, .06, .08, .33 * s], [1.52, .13, .135, .36 * s], [1.42, .135, .14, .39 * s], [1.3, .125, .135, x], [1.22, .115, .125, x], [1.15, .105, .115, x], [1.06, .1, .11, x], [.96, .085, .095, x], [.88, .07, .08, x]], i => i > 4 ? C.CL : K, { seg: 10 });
      if (s < 0) loft(M, [[1.4, .15, .155, x], [1.28, .18, .19, x], [1.14, .22, .235, x, -.03]], (i, u, sd) => sd < 0 ? C.PD : i > 1 ? C.P : K, { seg: 10, two: 1 }); // a wide sleeve on the right
      loft(M, [[1.1, .112, .122, x], [.98, .102, .112, x], [.92, .098, .108, x]], (i, u) => i === 1 ? C.SD : C.ST, { seg: 9, a0: -1.7, a1: 1.7 }); for (const y of [1.09, .925]) M.tube([x, y, 0], [x, y + .03, 0], .122, .122, C.GO, { seg: 9, open: 1 });
      M.ball(x, .82, .02, .075, .085, .08, K, { seg: 7, ring: 5 }); }
    M.on(4, [.36, 1.5, 0]); for (let i = 0; i < 3; i++) M.put([.42 + i * .045, 1.56 - i * .115, 0], [0, 0, -.62 - i * .22], () => M.ball(0, 0, 0, .2 - i * .012, .07, .215 - i * .01, i & 1 ? C.SD : C.ST, { seg: 10, ring: 5 }).tube([0, -.03, 0], [0, .0, 0], .212 - i * .012, .212 - i * .012, C.GO, { seg: 10, open: 1 }));
    // two katanas: long, bent, sharp on one side only. Dark back, a ridge, a wavy temper line and a white edge that runs back to the point. Bound grip, round guard
    for (const s of [-1, 1]) { const x = .4 * s; M.on(s < 0 ? 20 : 21, [x, .82, .02]); for (let i = 0; i < 4; i++) M.tube([x, .72 + i * .13, .02 - i * i * .004], [x, .85 + i * .13, .02 - (i + 1) * (i + 1) * .004], .044, .044, K, { seg: 7, fl: 1.25, open: 1 });
      for (let i = 0; i < 7; i++) for (const e of [1, -1]) M.put([x + .036 * e, .76 + i * .068, .02 - i * i * .001], [.785, 0, 0], () => M.box(0, 0, 0, .02, .05, .05, C.CL)); M.ball(x, 1.25, -.045, .055, .04, .065, C.GO, { seg: 7, ring: 4 });
      M.tube([x, .715, .02], [x, .685, .02], .15, .15, K, { seg: 14 }).tube([x, .708, .02], [x, .692, .02], .16, .16, C.GO, { seg: 14 }).tube([x, .69, .02], [x, .6, .02], .036, .034, C.GO, { seg: 6, fl: 2.1 });
      const ik = M.ink; M.ink = ik * .5; const L = 1.85, n = 16, P = t => [.66 - t * L, .02 - .26 * t * t], W = t => .088 * (1 - .2 * t), edge = t => t < .91 ? W(t) : W(t) * (1 - Math.pow((t - .91) / .09, 1.6) * 1.9), ham = t => t > .93 ? -W(t) * .2 : W(t) * (.42 + .16 * Math.sin(t * 46) + .07 * Math.sin(t * 91)), R = t => [[.013, -W(t), C.SD], [.026, -W(t) * .15, C.SD], [.021, Math.min(ham(t), edge(t) - .004), C.GL], [.0015, edge(t), C.WH]];
      const V = (dx, y, z, nx, nz, c) => M.vert([x + dx, y, z], V3.norm([nx, 0, nz]), V3.norm([nx, 0, nz]), c); for (let i = 0; i < n; i++) { const t = i / n, q = i === n - 1 ? .999 : (i + 1) / n, [y, z] = P(t), [y1, z1] = P(q), a = R(t), b = R(q), cs = [C.SD, C.GL, C.WH];
        for (const e of [1, -1]) for (let k = 0; k < 3; k++) { const N = [-.5, .15, .5][k], N2 = [.1, .5, .8][k]; M.quad(V(a[k][0] * e, y, z + a[k][1], e, N, cs[k]), V(a[k + 1][0] * e, y, z + a[k + 1][1], e, N2, cs[k]), V(b[k + 1][0] * e, y1, z1 + b[k + 1][1], e, N2, cs[k]), V(b[k][0] * e, y1, z1 + b[k][1], e, N, cs[k])); }
        M.quad(V(a[0][0], y, z + a[0][1], 0, -1, C.SD), V(-a[0][0], y, z + a[0][1], 0, -1, C.SD), V(-b[0][0], y1, z1 + b[0][1], 0, -1, C.SD), V(b[0][0], y1, z1 + b[0][1], 0, -1, C.SD)); }
      M.ink = ik; }
    // head: only shadow, and the hat low over it
    M.on(5, [0, 1.66, 0]).ball(0, 1.87, .01, .2, .225, .21, K, { seg: 10, ring: 7 }); M.put([0, 2.0, 0], [.2, 0, 0], () => {
      loft(M, [[.33, .012, .012], [.31, .06, .06], [.225, .17, .17], [.13, .32, .32], [.05, .45, .45], [.0, .515, .515]], (i, u) => i > 4 ? C.GO : i === 3 ? C.P : C.PD, { seg: 18 }); loft(M, [[-.03, .515, .515], [-.01, .49, .49], [.05, .35, .35], [.08, .05, .05]].map(r => [r[0], r[1], r[2]]).reverse(), K, { seg: 18 }); loft(M, [[.0, .515, .515], [-.03, .517, .517]], C.GO, { seg: 18 }); M.ball(0, .335, 0, .04, .035, .04, C.GO, { seg: 6, ring: 4 }); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, u = Math.sin(a), w = Math.cos(a); M.tube([u * .06, .318, w * .06], [u * .48, .036, w * .48], .012, .014, C.SD, { seg: 3, open: 1 }); } });
    for (const s of [-1, 1]) M.tube([.19 * s, 2.0, .06], [.05 * s, 1.68, .2], .012, .012, C.P, { seg: 4 }).tube([.17 * s, 1.98, .1], [.215 * s, 1.62, .13], .05, .008, C.WH, { seg: 5, fl: .5 }).tube([.13 * s, 1.98, .15], [.15 * s, 1.7, .2], .04, .006, C.WH, { seg: 5, fl: .5 });
    // hair, bound together, in many locks
    M.on(9, [0, 1.86, -.17]); for (const [x, y, l, r] of [[0, 0, 1.05, .085], [.07, .03, .9, .065], [-.07, .02, .95, .065], [.04, -.05, .78, .055], [-.05, -.05, .7, .05]]) { let a = [x * .4, 1.86 + y * .5, -.15]; for (let i = 1; i <= 7; i++) { const t = i / 7, q = [x * (1 + t * .9), 1.86 + y - t * .05, -.17 - l * t]; M.tube(a, q, r * (1.05 - Math.abs(t - .5) * .5) * (i === 1 ? .8 : 1), i === 7 ? .004 : r * (1 - Math.abs(t - .42) * .9), C.WH, { seg: 6, fl: .75, open: 1 }); a = q; } } M.tube([0, 1.86, -.17], [0, 1.86, -.24], .075, .075, C.P, { seg: 7 });
    // the scarf: wound high around the neck, two long ends
    M.on(0); for (const [y, r, dz, c] of [[1.6, .235, .01, C.P], [1.67, .225, .02, C.PD], [1.735, .205, .03, C.P]]) for (let i = 0; i < 12; i++) { const q = t => { const a = t / 12 * 6.283; return [Math.sin(a) * r, y + Math.cos(a) * -.03 + Math.sin(a * 2 + y * 9) * .012, Math.cos(a) * r * .92 + dz]; }; M.tube(q(i), q(i + 1), .058, .058, c, { seg: 6, open: 1 }); }
    M.on(6, [0, 1.64, -.2]); for (const s of [-1, 1]) M.sheet(3, 14, (u, v) => { const w = .27 * (1 - .25 * v) * (v < .06 ? .55 + v * 7 : 1); return [s * .07 + (u - .5) * w, 1.64 + s * .025 + Math.sin(u * 6.28 + v * 3) * .018, -.2 - v * (s < 0 ? 2.15 : 1.75) - (v > .9 ? Math.abs(u - .5) * .5 * (v - .9) * 10 : 0)]; }, (u, v) => v > .9 ? C.GO : v > .84 ? C.PL : s < 0 ? C.P : C.PD, .03);
  });

  /* the dragon: body 40, wings 41, neck and head 42, tail 43, hind legs 44, front legs 45. No eyes, no mouth, like everybody here: only horns and a smooth shield of bone */
  mk('dragon', 'wyrm', M => {
    const b = C.MA, d = C.IN, g = C.FI, w = C.PD, w2 = C.P, h = C.CL; let q;
    M.on(40).ball(0, 2.75, .1, 1.3, 1.25, 3.1, b, { seg: 12, ring: 8 }).ball(0, 2.95, 1.9, 1.32, 1.28, 1.5, b, { seg: 11, ring: 7 }).ball(0, 2.6, -2.0, 1.02, 1.0, 1.7, b, { seg: 10, ring: 7 });
    for (let i = 0; i < 6; i++) M.box(0, 1.62 + Math.abs(i - 2.5) * .09, 2.3 - i * .92, 1.15 - Math.abs(i - 2) * .12, .2, .78, C.ED, { tx: .8 }); // plates on the belly
    q = M.ink; M.ink = 0; for (let i = 0; i < 5; i++) M.box(0, 1.6 + Math.abs(i - 2) * .09, 1.84 - i * .92, .8 - Math.abs(i - 2) * .1, .14, .12, g); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = 2.5 - i * .86, w3 = Math.sqrt(Math.max(.1, 1 - Math.pow((z - .1) / 3.5, 2))); M.put([s * 1.31 * w3, 2.35 + i % 2 * .22, z], [.45, 0, s * .28], () => M.box(0, 0, 0, .1, .78 - Math.abs(i - 2) * .08, .15, g)); } M.ink = q;
    const spine = (x, y, z, l, t) => M.tube([x, y - .25, z], [x, y + l, z - l * .75], t, .02, d, { seg: 4, fl: 1.5 });
    for (let i = 0; i < 8; i++) { const z = 2.7 - i * .82; spine(0, 3.98 - Math.max(0, i - 3) * .1 - (i < 1 ? .1 : 0), z, .62 - Math.abs(i - 3) * .05, .24); }
    M.on(42); let p = [0, 3.35, 2.7], r = .98; const N = [[0, 3.95, 4.1, .78], [0, 4.5, 5.4, .66], [0, 4.85, 6.6, .6]]; N.forEach(([x, y, z, k], i) => { M.tube(p, [x, y, z], r, k, b, { seg: 9 }); M.ball(x, y, z, k * .99, k * .99, k * .99, b, { seg: 8, ring: 5 }); M.box(0, (p[1] + y) / 2 - (r + k) / 2 * .93, (p[2] + z) / 2 + .18, .8 - i * .12, .16, 1.0, C.ED, { tx: .8, rot: [-.42, 0, 0] }); q = M.ink; M.ink = 0; for (const s of [-1, 1]) for (const t of [.3, .8]) { const R2 = r + (k - r) * t; M.put([s * R2 * .97, p[1] + (y - p[1]) * t - .08, p[2] + (z - p[2]) * t], [.75, 0, 0], () => M.box(0, 0, 0, .09, .58 - i * .08, .12, g)); } M.ink = q; for (const t of [.25, .75]) spine(0, p[1] + (y - p[1]) * t + (r + (k - r) * t) * .96, p[2] + (z - p[2]) * t, .5 - i * .06, .19); p = [x, y, z]; r = k; });
    M.ball(0, 5.0, 7.2, .74, .62, .95, b, { seg: 10, ring: 6 }).tube([0, 4.98, 7.3], [0, 4.62, 9.05], .62, .3, b, { seg: 8, fl: .74 }).ball(0, 4.62, 9.05, .3, .23, .26, b, { seg: 7, ring: 4 });
    M.put([0, 5.42, 7.3], [.2, 0, 0], () => M.ball(0, 0, 0, .66, .24, 1.0, d, { seg: 9, ring: 4, a1: .5 }));
    for (const s of [-1, 1]) { M.tube([.42 * s, 5.35, 6.9], [.86 * s, 6.0, 5.75], .27, .18, h, { seg: 6 }).tube([.86 * s, 6.0, 5.75], [1.0 * s, 6.15, 4.75], .18, .1, h, { seg: 5 }).tube([1.0 * s, 6.15, 4.75], [.82 * s, 6.5, 4.0], .1, .01, h, { seg: 5 }).tube([.6 * s, 4.95, 6.8], [1.22 * s, 4.85, 5.9], .2, .01, h, { seg: 5 }).tube([.5 * s, 4.6, 7.2], [.95 * s, 4.15, 6.4], .15, .01, h, { seg: 5 }); M.tube([.3 * s, 5.0, 8.3], [.42 * s, 5.35, 7.9], .12, .01, h, { seg: 4 }); }
    M.on(43); p = [0, 2.55, -3.1]; r = .84; [[0, 2.42, -4.7, .62], [0, 2.32, -6.2, .45], [0, 2.28, -7.7, .32], [0, 2.3, -9.2, .2], [0, 2.34, -10.6, .12]].forEach(([x, y, z, k], i) => { M.tube(p, [x, y, z], r, k, b, { seg: 8 }); M.ball(x, y, z, k * .98, k * .98, k * .98, b, { seg: 7, ring: 4 }); for (const t of [.2, .7]) spine(0, p[1] + (y - p[1]) * t + (r + (k - r) * t) * .9, p[2] + (z - p[2]) * t, .46 - i * .07, .17 - i * .02); p = [x, y, z]; r = k; });
    M.sheet(2, 4, (u, v) => [(u - .5) * 2.3 * Math.sin(Math.min(1, v * 1.15) * 2.75) * (1 - v * .25), 2.36, -10.2 - v * 2.5], d, .1);
    for (const s of [-1, 1]) {
      M.on(44, [.9 * s, 2.3, -1.7]).ball(1.0 * s, 1.95, -1.65, .58, .85, .95, b, { seg: 8, ring: 5 }).tube([1.12 * s, 1.5, -1.3], [1.22 * s, .82, -2.15], .42, .26, b, { seg: 7 }).tube([1.22 * s, .86, -2.15], [1.24 * s, .2, -1.6], .25, .2, b, { seg: 7 }); for (const a of [-.42, 0, .42]) M.tube([1.24 * s, .2, -1.6], [(1.24 + a) * s, .12, -.85], .17, .12, b, { seg: 5 }).tube([(1.24 + a) * s, .13, -.9], [(1.24 + a * 1.2) * s, .03, -.5], .11, .01, h, { seg: 4 });
      M.on(45, [1.0 * s, 2.5, 2.0]).ball(1.05 * s, 2.2, 2.0, .46, .66, .6, b, { seg: 7, ring: 5 }).tube([1.15 * s, 1.95, 1.95], [1.28 * s, .98, 1.5], .32, .21, b, { seg: 6 }).tube([1.28 * s, 1.0, 1.5], [1.28 * s, .2, 2.05], .2, .16, b, { seg: 6 }); for (const a of [-.34, 0, .34]) M.tube([1.28 * s, .2, 2.05], [(1.28 + a) * s, .12, 2.65], .13, .1, b, { seg: 5 }).tube([(1.28 + a) * s, .12, 2.6], [(1.28 + a * 1.2) * s, .03, 2.98], .09, .01, h, { seg: 4 });
    }
    const lead = x => x < 4.6 ? 1.5 + (x - 1) * .36 : x < 6.4 ? 2.8 + (x - 4.6) * .16 : 3.09 - Math.pow((x - 6.4) / 5.6, 1.5) * 4.2, back = x => { const F = [1, 4.1, 7.1, 9.7, 12], Z = [-2.5, -5.1, -5.2, -3.9, -1.15]; let i = 0; while (i < 3 && x > F[i + 1]) i++; const t = (x - F[i]) / (F[i + 1] - F[i]); return Z[i] + (Z[i + 1] - Z[i]) * t + Math.sin(t * 3.14159) * (1.15 - i * .12); }, top = (x, z) => 3.62 + Math.min(1, (x - 1) / 4) * .42 - Math.max(0, x - 5) * .03 - Math.max(0, lead(x) - z) * .045;
    for (const s of [-1, 1]) {
      M.on(41); M.sheet(14, 4, (u, v) => { const x = 1 + 11 * u, z = lead(x) + (back(x) - lead(x)) * v; return [x * s, top(x, z) - .06, z]; }, (u, v) => v > .86 || u > .97 ? w2 : w, .09, undefined);
      const at = (x, z) => [x * s, top(x, z) + .03, z]; M.tube(at(.7, 1.3), at(2.8, 2.15), .42, .34, b, { seg: 7 }).tube(at(2.8, 2.15), at(4.6, 2.8), .34, .28, b, { seg: 7 }).ball(4.6 * s, top(4.6, 2.8) + .03, 2.8, .33, .33, .33, b, { seg: 7, ring: 4 }).tube(at(4.6, 2.8), at(6.4, 3.09), .26, .2, b, { seg: 6 }).tube(at(6.4, 3.0), [6.5 * s, top(6.4, 3) + .5, 4.1], .16, .01, h, { seg: 5 });
      let a = at(6.4, 3.05); for (let i = 1; i <= 6; i++) { const x = 6.4 + 5.6 * i / 6, c = at(x, lead(x)); M.tube(a, c, .2 - i * .02, .18 - i * .022, b, { seg: 5 }); a = c; }
      for (const [x1, z1] of [[9.7, -3.9], [7.1, -5.2], [4.1, -5.1]]) { let c = at(5.7, 2.75); for (let i = 1; i <= 4; i++) { const t = i / 4, x = 5.7 + (x1 - 5.7) * t, z = 2.75 + (z1 - 2.75) * t, e = at(x, z); M.tube(c, e, .17 - i * .02, .15 - i * .025, b, { seg: 5 }); c = e; } M.tube(c, at(x1 + (x1 - 5.7) * .03, z1 - .45), .06, .01, h, { seg: 4 }); }
    }
  });

  mk('caravan', 'lance', M => { // a camel with sacks and a rolled carpet. Nobody rides it
    const c = C.CA, d = C.TR;
    M.on(7).ball(0, 1.74, -.04, .52, .55, 1.06, c, { seg: 10, ring: 6 }).ball(0, 1.80, .64, .44, .48, .48, c, { seg: 8, ring: 5 }).ball(0, 1.80, -.74, .46, .50, .48, c, { seg: 8, ring: 5 }).ball(0, 2.40, -.10, .34, .44, .44, c, { seg: 8, ring: 5 }).ball(0, 2.76, -.12, .20, .14, .22, d, { seg: 6, ring: 4 });
    [[8, .25, .68], [9, -.25, .68], [10, .27, -.78], [11, -.27, -.78]].forEach(([b, x, z]) => M.on(b, [x, 1.55, z]).tube([x, 1.64, z], [x, .84, z + .03], .18, .10, c, { seg: 6 }).ball(x, .82, z + .03, .125, .13, .125, c, { seg: 5, ring: 3 }).tube([x, .84, z + .03], [x, .14, z], .10, .085, c, { seg: 6 }).ball(x, .08, z + .06, .18, .10, .22, d, { seg: 6, ring: 4 }));
    M.on(12, [0, 1.8, .86]).tube([0, 1.78, .80], [0, 1.56, 1.36], .36, .25, c, { seg: 7 }).ball(0, 1.56, 1.36, .25, .25, .25, c, { seg: 7, ring: 4 }).tube([0, 1.52, 1.40], [0, 2.78, 1.66], .24, .16, c, { seg: 7 }).ball(0, 2.92, 1.82, .22, .21, .30, c, { seg: 8, ring: 5 }).ball(0, 2.84, 2.12, .17, .15, .22, c, { seg: 7, ring: 4 }).ball(0, 2.77, 2.27, .14, .10, .11, d, { seg: 6, ring: 4 }).ball(0, 3.10, 1.72, .15, .10, .17, d, { seg: 6, ring: 4 }).tube([0, 2.72, 2.08], [0, 3.00, 2.06], .20, .20, C.P, { seg: 8, open: 1 });
    M.on(13, [0, 1.95, -1.16]).tube([0, 1.98, -1.12], [0, 1.20, -1.34], .06, .04, c, { seg: 5 }).ball(0, 1.12, -1.35, .09, .17, .09, d, { seg: 6, ring: 4 });
    M.on(7).box(0, 2.10, -.06, 1.0, .12, 1.30, C.P).box(0, 2.10, -.06, 1.04, .07, 1.36, C.GO);
    for (const s of [-1, 1]) M.ball(.68 * s, 1.72, .28, .34, .50, .40, C.CL, { seg: 8, ring: 5 }).ball(.68 * s, 1.72, -.42, .34, .50, .38, C.WO, { seg: 8, ring: 5 }).tube([.68 * s, 2.12, .28], [.68 * s, 2.30, .28], .13, .17, C.CL, { seg: 6 }).tube([.36 * s, 2.30, -.06], [1.0 * s, 1.50, -.06], .05, .05, C.LE, { seg: 5 });
    M.tube([-.62, 2.36, .46], [.62, 2.36, .46], .20, .20, C.P, { seg: 8 }).tube([-.66, 2.36, .46], [-.60, 2.36, .46], .22, .22, C.GO, { seg: 8 }).tube([.60, 2.36, .46], [.66, 2.36, .46], .22, .22, C.GO, { seg: 8 }).tube([0, 1.14, .36], [0, 2.20, .36], .56, .50, C.LE, { seg: 10, fl: .1, open: 1 });
  });

  mk('gunner', 'gun', M => { // long coat, tall felt cap, row of powder flasks, ornate brass-banded matchlock
    const B = person(M, { gl: C.LE, leg: C.CL, boot: C.LE, belt: C.CL, arms: 'pole' }); under(M, C.HA);
    M.on(0)
     .tube([0, .32, 0], [0, .74, 0], .61, .45, C.P, { fl: .86, seg: 10 })
     .box(0, .56, .51, .12, .42, .06, C.GO)
     .tube([0, 1.12, 0], [0, 1.26, 0], .40, .33, C.CL, { seg: 8 })
     .put([0, .96, 0], [0, 0, .62], () => { M.tube([0, -.06, 0], [0, .07, 0], .47, .47, C.LE, { seg: 10, fl: .82, open: 1 }); });
    for (let i = 0; i < 4; i++) M.tube([.24 - i * .15, 1.08 - i * .13, .38 + (i % 3 ? .03 : 0)], [.24 - i * .15, .86 - i * .13, .43 + (i % 3 ? .03 : 0)], .055, .065, C.WO, { seg: 5 });
    M.on(5, [0, 1.24, 0])
     .tube([0, 1.86, -.02], [0, 2.04, -.02], .65, .63, C.GO, { seg: 12 })
     .tube([0, 2.02, -.02], [0, 2.74, .04], .58, .50, C.CL, { seg: 10 })
     .ball(0, 2.74, .02, .50, .16, .49, C.CL, { seg: 10, ring: 4 })
     .tube([0, 2.74, -.18], [0, 2.18, -.78], .50, .44, C.CL, { seg: 8, fl: .34 })
     .tube([0, 2.18, -.78], [0, 1.50, -.84], .44, .40, C.CL, { seg: 8, fl: .22 })
     .tube([0, 2.0, .60], [0, 2.62, .56], .07, .05, C.P, { seg: 5 });
    M.on(3, [-.58, .9, .34])
     .box(-.58, .64, .30, .13, .62, .24, C.WO, { tz: .6 })
     .box(-.58, 1.45, .30, .10, 1.30, .12, C.WO)
     .tube([-.58, .92, .38], [-.58, 2.74, .38], .075, .07, C.SD, { seg: 7 })
     .tube([-.58, 2.64, .38], [-.58, 2.78, .38], .105, .105, C.BR, { seg: 7 })
     .tube([-.58, 1.60, .36], [-.58, 1.68, .36], .105, .105, C.BR, { seg: 6 })
     .box(-.49, 1.00, .40, .08, .16, .14, C.BR);
    flame(M, -.46, 1.08, .42, .28); // lit match on the firearm (object only)
  });

  mk('wagon', 'siege', M => { // war wagon: iron-bound planks, wheels, shields, two crossbowmen
    M.on(25).box(0, .74, 0, 1.96, .16, 1.50, C.TR);
    for (const z of [.72, -.72]) for (const x of [-.56, .56]) {
      const e = Math.sign(z);
      M.tube([x, .50, z], [x, .50, z + .14 * e], .50, .50, C.WO, { seg: 10 })
       .tube([x, .50, z], [x, .50, z + .15 * e], .52, .52, C.SD, { seg: 10, open: 1 })
       .tube([x, .50, z], [x, .50, z + .20 * e], .15, .13, C.SD, { seg: 7 });
      for (const a of [0, 1.05, 2.1]) M.box(x, .50, z + .14 * e, .10, .90, .05, C.TR, { rot: [0, 0, a] });
    }
    for (let i = 0; i < 4; i++) M.box(0, 1.0 + i * .30, .66, 1.94, .27, .12, i % 2 ? C.TR : C.WO);
    for (const x of [-.55, .05, .60]) M.box(x, 1.75, .715, .24, .13, .06, C.IN);
    for (const s of [-1, 1]) M.box(.9 * s, 1.42, .68, .15, 1.45, .20, C.TR).box(.92 * s, 1.05, -.02, .10, .50, 1.30, C.WO);
    M.box(0, 2.10, .66, 1.96, .10, .20, C.SD);
    for (const s of [-1, 1]) {
      M.tube([.46 * s, 1.16, .72], [.46 * s, 1.16, .80], .34, .34, C.GO, { seg: 10 })
       .tube([.46 * s, 1.16, .76], [.46 * s, 1.16, .84], .28, .26, C.P, { seg: 10 })
       .ball(.46 * s, 1.16, .86, .10, .10, .07, C.CL, { seg: 6, ring: 3 });
    }
    for (let i = 0; i <= 10; i++) M.ball(-1 + i * .2, .62 - Math.sin(i / 10 * 3.14) * .16, .98, .085, .06, .06, C.SD, { seg: 5, ring: 3 });
    for (const [x, y] of [[-.46, .1], [.44, -.12]]) M.put([x, .78, -.08], [0, y, 0], () => {
      crew(M, .45); M.box(-.24, 1.16, .62, .13, .15, 1.10, C.WO);
      for (const s of [-1, 1]) M.tube([-.24, 1.18, 1.10], [-.24 + s * .46, 1.18, .88], .05, .03, C.SD, { seg: 5 });
    }, .9);
    M.tube([.9, 1.9, .5], [.9, 3.5, .5], .05, .045, C.WO, { seg: 5 }).ball(.9, 3.54, .5, .09, .10, .09, C.GO, { seg: 6, ring: 3 });
    M.on(19, [.9, 3.45, .5]).sheet(5, 2, (u, v) => [.9 + u * 1.15, 3.45 - v * .62 * (1 - u * .8) - u * .2, .5], C.P, .05);
  });

  mk('fire', 'over', M => { // leather apron, cloth wrap, basket of smoke pots
    const B = person(M, { t: C.P, sl: C.P, gl: C.LE, leg: C.LE, belt: C.LE }); under(M, C.HA);
    M.on(0).sheet(3, 2, (u, v) => [(u - .5) * .78, 1.12 - v * .88, .42 + v * .12 - (u - .5) ** 2 * .6], C.TR, .07);
    M.box(0, .86, .50, .42, .05, .06, C.SW);
    for (const s of [-1, 1]) M.tube([.26 * s, 1.10, .34], [.20 * s, 1.26, 0], .05, .05, C.LE, { seg: 5 });
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.82, -.05, .64, .58, .61, C.LE, { seg: 10, ring: 5, a1: .52, rot: [-.22, 0, 0] })
     .tube([0, 2.0, -.04], [0, 2.1, -.05], .62, .60, C.P, { seg: 10 })
     .ball(0, 1.46, .10, .50, .21, .47, C.P, { seg: 10, ring: 4 })
     .tube([.10, 1.44, -.42], [.42, 1.20, -.72], .12, .03, C.P, { seg: 5, fl: .5 })
     .ball(0, 1.68, -.16, .60, .50, .50, C.LE, { seg: 9, ring: 5 });
    M.on(0).tube([0, .55, -.60], [0, 1.22, -.64], .34, .43, C.SW, { seg: 9 }).tube([0, 1.18, -.64], [0, 1.28, -.64], .46, .46, C.WO, { seg: 9 });
    for (const [x, z] of [[-.17, -.56], [.20, -.60], [0, -.86]]) pot(M, x, 1.34, z, .19);
    M.on(3, [-.4, 1.1, 0]); pot(M, -.62, 1.02, .42, .25); puff(M, -.62, 1.30, .42, .95);
    M.on(4, [.4, 1.1, 0]); pot(M, .54, .96, .40, .20);
  });

  mk('surgeon', 'slash', M => { // long robe, wound turban (helm on red), medicine chest & bandages
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.CL, boot: C.LE, belt: C.P });
    M.on(5, [0, 1.24, 0]).ball(0, 1.40, .34, .30, .27, .20, C.EL, { seg: 7, ring: 4 }).tube([0, 1.34, .42], [0, 1.02, .46], .17, .03, C.EL, { seg: 5 });
    turban(M, C.WH, C.P); M.ball(0, 1.68, -.16, .58, .46, .46, C.EL, { seg: 9, ring: 5 });
    M.on(0).tube([0, .18, 0], [0, .78, 0], .60, .45, C.CL, { fl: .88, seg: 10 }).tube([0, .14, 0], [0, .26, 0], .615, .60, C.P, { fl: .88, seg: 10, open: 1 }).ball(0, 1.18, 0, .50, .16, .42, C.P, { seg: 9, ring: 4 });
    M.box(0, .98, -.66, .92, .82, .46, C.WO).box(0, 1.00, -.90, .96, .12, .04, C.LE).box(0, 1.42, -.66, .98, .10, .52, C.TR).box(0, .98, -.91, .26, .22, .05, C.GO);
    M.tube([-.52, 1.63, -.64], [.52, 1.63, -.64], .19, .19, C.WH, { seg: 8 }).tube([-.54, 1.63, -.64], [.54, 1.63, -.64], .07, .07, C.P, { seg: 5 }).tube([.60, .50, -.60], [.60, .86, -.60], .11, .07, C.G2, { seg: 6 }).tube([-.60, .46, -.60], [-.60, .86, -.60], .13, .13, C.PO, { seg: 6 });
    M.on(3, [-.4, 1.1, 0]).tube([-.76, .92, .36], [-.44, .92, .42], .13, .13, C.WH, { seg: 7 }).sheet(1, 3, (u, v) => [-.7 + u * .22, .9 - v * .66, .5 + Math.sin(v * 5) * .06], C.WH, .03);
    M.on(4, [.4, 1.1, 0]).ball(.54, 1.0, .40, .15, .15, .15, C.G2, { seg: 7, ring: 4 }).tube([.54, 1.12, .40], [.54, 1.30, .40], .06, .075, C.WO, { seg: 5 });
  });

  mk('rocket', 'siege', M => { // rocket cart on two iron-rimmed wheels + crewman with lit torch (fire on torch only)
    for (const s of [-1, 1]) {
      M.on(21, [1.12 * s, .66, 0])
       .tube([1.06 * s, .66, 0], [1.26 * s, .66, 0], .66, .66, C.WO, { seg: 12 })
       .tube([1.05 * s, .66, 0], [1.27 * s, .66, 0], .68, .68, C.SD, { seg: 12, open: 1 })
       .tube([1.04 * s, .66, 0], [1.32 * s, .66, 0], .20, .17, C.SD, { seg: 7 });
      for (const a of [0, 1.05, 2.1]) M.box(1.27 * s, .66, 0, .05, 1.16, .13, C.TR, { rot: [a, 0, 0] });
    }
    M.on(25).tube([-1.1, .66, 0], [1.1, .66, 0], .10, .10, C.SD, { seg: 6 });
    for (const s of [-1, 1]) M.tube([.62 * s, .74, .7], [.62 * s, .42, -2.1], .10, .08, C.WO, { seg: 6 }).tube([.62 * s, .70, .3], [.62 * s, 1.50, .3], .09, .09, C.WO, { seg: 6 }).tube([.62 * s, .66, -.6], [.62 * s, 1.10, -.5], .09, .09, C.WO, { seg: 6 });
    M.box(0, .44, -2.02, 1.50, .12, .14, C.TR).box(0, 0, -1.9, .10, .90, .10, C.WO);
    M.put([0, 1.62, .1], [-.5, 0, 0], () => {
      M.box(0, 0, 0, 1.90, 1.12, 1.30, C.TR, { cols: { 2: C.IN } });
      for (const y of [-.58, .58]) M.box(0, y, 0, 2.04, .10, 1.42, C.P);
      for (const x of [-.97, .97]) M.box(x, 0, 0, .10, 1.20, 1.42, C.P);
      for (const x of [-.97, .97]) for (const y of [-.58, .58]) M.box(x, y, .68, .18, .18, .10, C.GO);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) {
        const x = -.77 + i * .22, y = -.42 + j * .21, k = .86 + ((i * 7 + j * 5) % 4) * .05, q = M.ink; M.ink = .6;
        M.tube([x, y, .6], [x, y, k], .032, .032, C.SW, { seg: 4, open: 1 }).tube([x, y, k], [x, y, k + .22], .062, .01, C.ST, { seg: 4, open: 1 });
        M.ink = q;
      }
    });
    M.put([1.95, 0, -.75], [0, -.35, 0], () => {
      const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; };
      person(M, { t: C.P, sl: C.CL, belt: C.CL, leg: C.CL, nostrap: 1 });
      under(M, C.HA);
      M.ball(0, 1.92, -.03, .62, .42, .60, C.IN, { seg: 10, ring: 4, a1: .5 }).tube([0, 1.90, -.03], [0, 1.96, -.03], .86, .80, C.IN, { seg: 12 }).tube([-.62, .55, .34], [-.62, 1.55, .42], .05, .06, C.WO, { seg: 5 });
      flame(M, -.62, 1.55, .42, .9);
      M.on = k; M.hand = null;
    });
  });

  mk('sling', 'over', M => { // loose sleeved tunic, headband with tails, stone pouch, whirling sling
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.LE, belt: C.P, arms: 'throw', wrap: C.P }); hair(M, C.HA);
    M.on(5, [0, 1.24, 0]).tube([0, 1.94, -.01], [0, 2.06, -.02], .61, .61, C.P, { seg: 11 }).tube([.10, 2.0, -.55], [.38, 1.60, -.88], .10, .02, C.P, { seg: 5, fl: .5 });
    M.on(0).ball(.38, .62, .26, .21, .23, .17, C.LE, { seg: 7, ring: 4 });
    M.on(3, [-.4, 1.1, 0])
     .tube([-.7, 1.50, -.06], [-.78, 2.05, -.42], .03, .03, C.SW, { seg: 4 })
     .tube([-.7, 1.50, -.06], [-.68, 2.02, -.50], .03, .03, C.SW, { seg: 4 })
     .ball(-.74, 2.10, -.48, .13, .10, .15, C.LE, { seg: 6, ring: 4 })
     .ball(-.74, 2.16, -.48, .09, .09, .09, C.SD, { seg: 5, ring: 3 });
  });

  mk('hook', 'thrust', M => { // quilted coat, riveted steel skullcap with neck guard, long iron billhook
    const B = person(M, { t: C.PD, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.LE, arms: 'pole' }); under(M, C.HA);
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.86, -.02, .61, .50, .59, C.ST, { seg: 10, ring: 5, a1: .5 })
     .tube([0, 1.83, -.02], [0, 1.94, -.02], .67, .62, C.LE, { seg: 12 })
     .box(0, 2.10, -.02, .09, .38, .90, C.SD, { tz: .45 });
    for (const a of [-.8, 0, .8, 2.4, -2.4]) rivet(M, Math.sin(a) * .64, 1.89, Math.cos(a) * .62 - .02, .034, C.GO);
    neckGuard(M, C.LE, 1.48, 1.83, .60);
    M.on(0).tube([0, 1.10, 0], [0, 1.28, 0], .44, .34, C.P, { seg: 9 });
    for (const y of [.56, .90, 1.04]) M.tube([0, y, 0], [0, y + .035, 0], .48 - (y - .5) * .2, .48 - (y - .5) * .2, C.P, { fl: .86, seg: 9, open: 1 });
    M.on(3, [-.58, .9, .34])
     .tube([-.58, -.20, .34], [-.58, 3.00, .34], .055, .05, C.WO, { seg: 5 })
     .tube([-.58, 2.95, .34], [-.58, 3.65, .34], .10, .01, C.ST, { seg: 4, fl: .5 })
     .tube([-.58, 2.98, .36], [-.58, 3.10, .80], .06, .06, C.ST, { seg: 5 })
     .tube([-.58, 3.10, .80], [-.58, 2.70, .94], .075, .02, C.ST, { seg: 5 })
     .tube([-.58, 2.80, .34], [-.58, 2.95, .34], .10, .08, C.P, { seg: 6 });
  });

  mk('mantlet', 'siege', M => { // rolling plank wall with iron straps, rivets & geometric emblem, pushed by soldier
    M.on(25).box(0, 1.28, .62, 2.60, 1.90, .16, C.WO, { rot: [-.16, 0, 0] });
    for (const x of [-.86, 0, .86]) M.box(x, 1.28, .74, .10, 1.94, .08, C.TR, { rot: [-.16, 0, 0] });
    for (const y of [.56, 2.0]) { M.box(0, y, .78 - (y - .56) * .16, 2.66, .16, .10, C.SD, { rot: [-.16, 0, 0] }); for (const x of [-1.05, -.45, .45, 1.05]) rivet(M, x, y, .83 - (y - .56) * .16, .045, C.GO); }
    M.box(0, 1.28, .76, .66, .66, .06, C.P, { rot: [-.16, 0, .785] }).ball(0, 1.28, .82, .16, .16, .10, C.GO, { seg: 7, ring: 4 });
    for (const s of [-1, 1]) M.tube([1.02 * s, .42, .20], [1.20 * s, .42, .20], .42, .42, C.TR, { seg: 10 }).tube([1.0 * s, .42, .20], [1.26 * s, .42, .20], .12, .10, C.SD, { seg: 6 }).tube([.8 * s, .45, .50], [.6 * s, 1.00, -.90], .06, .06, C.WO, { seg: 5 });
    M.put([0, 0, -1.05], [0, 0, 0], () => {
      const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; };
      person(M, { t: C.P, sl: C.CL, belt: C.LE, leg: C.TR, nostrap: 1 });
      under(M, C.HA); M.ball(0, 1.86, -.02, .61, .48, .59, C.LE, { seg: 10, ring: 4, a1: .52 });
      M.on = k; M.hand = null;
    });
  });

  mk('staker', 'over', M => { // leather apron, stakes on back, iron-banded wooden mallet
    const B = person(M, { t: C.P, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.LE }); under(M, C.HA);
    M.on(5, [0, 1.24, 0]).ball(0, 1.86, -.03, .62, .44, .60, C.CL, { seg: 10, ring: 5, a1: .55 }).tube([0, 1.84, -.03], [0, 1.96, -.03], .64, .62, C.P, { seg: 10 });
    M.on(0).sheet(3, 2, (u, v) => [(u - .5) * .72, 1.06 - v * .74, .42 + v * .10], C.LE, .06);
    for (const [x, r] of [[-.2, -.12], [0, .03], [.2, .16]]) M.tube([x, .50, -.50], [x + r, 2.0, -.62], .07, .07, C.WO, { seg: 5 }).tube([x + r, 2.0, -.62], [x + r * 1.15, 2.28, -.64], .07, .01, C.SW, { seg: 5 });
    M.on(3, [-.4, 1.1, 0]).put([-.6, .8, .34], [.5, 0, .1], () => {
      M.tube([0, -.3, 0], [0, 1.0, 0], .055, .055, C.WO, { seg: 6 })
       .tube([0, 1.12, -.36], [0, 1.12, .36], .22, .22, C.TR, { seg: 8 })
       .tube([0, 1.12, .24], [0, 1.12, .31], .245, .245, C.SD, { seg: 8, open: 1 })
       .tube([0, 1.12, -.31], [0, 1.12, -.24], .245, .245, C.SD, { seg: 8, open: 1 });
    });
  });

  mk('water', 'slash', M => { // light robe, wrapped cloth head (helm on red), leather water skin, cup & bucket
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.CL, boot: C.LE, belt: C.P }); under(M, C.HA);
    if (red) cap(M);
    else M.on(5, [0, 1.24, 0]).ball(0, 1.86, -.05, .63, .52, .60, C.CL, { seg: 10, ring: 5, a1: .55 }).tube([0, 1.96, -.04], [0, 2.08, -.05], .635, .61, C.P, { seg: 10 }).tube([-.50, 1.92, .20], [.42, 2.18, .18], .09, .085, C.CL, { seg: 5 }).ball(0, 1.56, -.20, .58, .42, .42, C.CL, { seg: 9, ring: 5 });
    M.on(0).ball(0, .98, -.62, .42, .52, .34, C.LE, { seg: 9, ring: 6 }).tube([.20, 1.36, -.60], [.34, 1.56, -.50], .13, .08, C.LE, { seg: 6 }).tube([0, .16, 0], [0, .78, 0], .57, .45, C.CL, { fl: .88, seg: 10 }).tube([0, .13, 0], [0, .24, 0], .585, .57, C.P, { fl: .88, seg: 10, open: 1 });
    M.on(3, [-.4, 1.1, 0]).tube([-.62, .84, .40], [-.62, 1.06, .42], .13, .17, C.WO, { seg: 8 }).tube([-.62, 1.00, .415], [-.62, 1.05, .42], .14, .145, C.PL, { seg: 8 });
    M.on(4, [.4, 1.1, 0]).tube([.52, .40, .34], [.52, .74, .34], .17, .20, C.TR, { seg: 8 }).tube([.52, .70, .34], [.52, .73, .34], .17, .17, C.PL, { seg: 8 }).tube([.36, .74, .34], [.52, 1.0, .33], .02, .02, C.SD, { seg: 4 }).tube([.68, .74, .34], [.52, 1.0, .33], .02, .02, C.SD, { seg: 4 });
  });

  mk('guard', 'slash', M => {
    const B = person(M, { plate: C.ST, sl: C.SD, gl: C.SD, leg: C.SD, belt: C.GO, pads: C.ST, goldTrim: 1 });
    under(M, C.HA); nasal(M, B, C.CL, C.PD, 1); cape(M, B, C.PD, .95, .70, 1); round(M, B, .50, C.GO); sword(M, B, 1.32, .16, 1);
  });

  mk('banner', 'flag', M => {
    const B = person(M, { plate: C.ST, sl: C.SD, gl: C.SD, leg: C.SD, belt: C.GO, pads: C.ST, arms: 'pole', goldTrim: 1 });
    under(M, C.HA); nasal(M, B, C.GO, C.PD, 1); cape(M, B, C.P, .98, .74, 1);
    M.on(0).tube([-.58, .10, .34], [-.58, 5.05, .34], .07, .06, C.WO, { seg: 6 }).ball(-.58, 5.14, .34, .17, .22, .17, C.GO, { seg: 7, ring: 4 }).tube([-.58, 4.86, .34], [1.45, 4.86, .34], .048, .048, C.GO, { seg: 5 });
    M.on(19, [-.55, 4.8, .34])
     .sheet(7, 3, (u, v) => [-.55 + u * 2.10, 4.80 - v * 1.60, .34], (u, v) => v > .84 || v < .10 ? C.GO : C.P, .05)
     .sheet(3, 2, (u, v) => [.10 + u * .90, 4.48 - v * .90, .34], C.CL, .09)
     .sheet(2, 1, (u, v) => [.32 + u * .46, 4.26 - v * .46, .34], C.GO, .12);
  });

  /* ---------- commanders: longer gold-trimmed capes, gilded edges, finer layered armour — recognizable at once ---------- */
  mk('leon', 'over', M => {
    const B = person(M, { plate: C.GL, trim: C.GO, sl: C.GL, gl: C.LE, leg: C.SD, boot: C.LE, belt: C.GO, pads: C.ST, arms: 'two', goldTrim: 1, hem: C.GO });
    under(M, C.HA); turban(M, C.WH, C.P, 1, 1); beard(M, C.HA);
    M.on(0).ball(0, 1.26, -.06, .64, .22, .52, C.WH, { seg: 9, ring: 4 }).box(0, .58, .44, .36, .68, .06, C.P).box(0, .28, .45, .38, .10, .065, C.GO);
    diamond(M, 0, 1.02, .43, .24, .24, C.GO, .06);
    cape(M, B, C.P, 1.30, 1.12, 1);
    sword(M, B, 2.02, .27, 1);
  });

  mk('ren', 'slash', M => {
    const B = person(M, { plate: C.ST, trim: C.GO, sl: C.SD, gl: C.ST, leg: C.SD, boot: C.SD, belt: C.GO, pads: C.ST, goldTrim: 1, hem: C.GO, sdy: .16 });
    under(M, C.HA);
    M.on(5, [0, 1.24, 0])
     .ball(0, 1.86, -.03, .61, .60, .59, C.ST, { seg: 10, ring: 5, a1: .52 })
     .tube([0, 1.84, -.03], [0, 2.04, -.03], .68, .65, C.P, { seg: 12 })
     .tube([0, 1.98, -.03], [0, 2.06, -.03], .665, .655, C.GO, { seg: 12, open: 1 })
     .box(0, 2.16, -.03, .10, .40, .92, C.GO, { tz: .45 })
     .tube([0, 2.40, -.03], [0, 2.82, -.03], .11, .01, C.GO, { seg: 6 });
    neckGuard(M, C.ST, 1.44, 1.82, .61);
    beard(M, C.HA);
    M.on(0);
    for (const s of [-1, 1]) M.ball(.58 * s, 1.20, 0, .38, .32, .38, C.ST, { seg: 8, ring: 4 }).tube([.60 * s, .96, 0], [.56 * s, 1.06, 0], .36, .34, C.GO, { seg: 8, open: 1 });
    cape(M, B, C.PD, 1.24, 1.02, 1);
    M.on(4, [.4, 1.1, 0])
     .sheet(5, 2, (u, v) => [.46 + (u - .5) * 1.24, .02 + v * 1.64, .62 - (u - .5) ** 2 * 1.0], C.P, .12, C.WO)
     .box(.14, .82, .62, .12, 1.54, .07, C.GO).box(.78, .82, .62, .12, 1.54, .07, C.GO)
     .box(.46, 1.66, .54, 1.28, .13, .20, C.GO).box(.46, .04, .54, 1.28, .13, .20, C.GO);
    diamond(M, .46, .95, .72, .50, .50, C.WH, .06);
    M.ball(.46, .95, .76, .19, .19, .12, C.GO, { seg: 8, ring: 4 });
    M.on(3, [-.4, 1.1, 0]).put([-.6, .8, .34], [.5, 0, .1], () => {
      M.tube([0, -.42, 0], [0, 1.32, 0], .07, .07, C.LE, { seg: 6 })
       .box(0, 1.44, 0, .44, .52, .88, C.SD)
       .box(0, 1.44, .46, .52, .60, .10, C.GO)
       .box(0, 1.44, -.46, .52, .60, .10, C.GO)
       .tube([0, 1.68, 0], [0, 1.94, 0], .10, .02, C.GO, { seg: 5 });
    });
  });

  mk('kaze', 'lance', M => {
    horse(M, { saddle: C.PD, sock: 1 }); caparison(M, C.P);
    rider(M, { plate: C.GL, trim: C.GO, sl: C.GL, gl: C.SD, leg: C.SD, pads: C.GO, belt: C.GO, arms: 'pole', goldTrim: 1, hem: C.GO }, B => {
      M.on(17, [0, 1.24, 0]); under(M, C.HA); turban(M, C.CL, C.P, 1, 1); beard(M, C.HA);
      cape(M, B, C.P, 1.28, 1.06, 1);
      M.on(15, [-.62, .86, .3])
       .tube([-.62, -.45, .3], [-.62, 3.05, .3], .075, .06, C.GO, { seg: 6 })
       .tube([-.62, 3.00, .3], [-.62, 4.18, .3], .18, .01, C.ST, { seg: 4, fl: .45 })
       .tube([-.62, 2.86, .3], [-.62, 3.06, .3], .22, .11, C.P, { seg: 6 })
       .sheet(4, 1, (u, v) => [-.62 - u * 1.05, 2.82 - v * .46 * (1 - u * .8), .3 - u * .28], (u, v) => v > .8 ? C.GO : C.P, .05);
    });
  });

  mk('haru', 'bow', M => {
    const B = person(M, { plate: C.LE, trim: C.GO, arms: 'aim', sl: C.CL, gl: C.LE, leg: C.PD, belt: C.GO, pads: C.LE, goldTrim: 1, hem: C.GO });
    under(M, C.TR); beard(M, C.TR);
    M.on(5, [0, 1.24, 0])
     .tube([0, 2.02, -.03], [0, 2.11, -.04], 1.00, .90, C.P, { seg: 12, fl: .9 })
     .tube([0, 2.01, -.03], [0, 2.06, -.04], 1.02, .99, C.GO, { seg: 12, fl: .9, open: 1 })
     .ball(0, 2.10, -.04, .56, .42, .54, C.P, { seg: 10, ring: 4, a1: .52 })
     .tube([0, 2.10, -.04], [0, 2.23, -.04], .58, .565, C.GO, { seg: 12 })
     .tube([.42, 2.20, -.10], [.98, 2.94, -.78], .16, .03, C.WH, { seg: 5, fl: .35 })
     .tube([.98, 2.94, -.78], [1.10, 2.66, -1.32], .045, .01, C.GO, { seg: 4 });
    cape(M, B, C.P, 1.28, 1.08, 1); quiver(M, B); bow(M, B, C.GO, 1.25);
  });

  /* ---------- things that fly & stakes ---------- */
  const fly = (id, fn) => mk(id, 100, fn);
  fly('pebble', M => { M.ball(0, 0, 0, .12, .12, .12, C.SD, { seg: 5, ring: 3 }); });
  mk('stake', 100, M => { for (let i = 0; i < 6; i++) { const x = -2.9 + i * 1.16; M.tube([x, 0, -.5], [x, 1.5, .62], .13, .11, C.WO, { seg: 6 }).tube([x, 1.5, .62], [x, 1.88, .92], .11, .01, C.SW, { seg: 6 }); } M.tube([-3.2, .5, -.16], [3.2, .5, -.16], .09, .09, C.TR, { seg: 5 }); });
  fly('arrow', M => { M.tube([0, 0, -.75], [0, 0, .7], .04, .04, C.WO, { seg: 4 }).tube([0, 0, .66], [0, 0, 1.0], .1, .01, C.ST, { seg: 4 }); for (const a of [0, 2.094, 4.189]) M.box(Math.sin(a) * .06, Math.cos(a) * .06, -.68, .03, .12, .24, C.WH, { rot: [0, 0, -a] }); }); // three feathers: four would look like a cross
  fly('bolt', M => { M.tube([0, 0, -.5], [0, 0, .45], .055, .055, C.WO, { seg: 4 }).tube([0, 0, .42], [0, 0, .8], .12, .01, C.SD, { seg: 4 }).box(0, 0, -.42, .22, .04, .22, C.P); });
  fly('jav', M => { M.tube([0, 0, -1.1], [0, 0, .85], .05, .05, C.WO, { seg: 5 }).tube([0, 0, .82], [0, 0, 1.4], .1, .01, C.ST, { seg: 5 }).box(0, 0, -.1, .13, .13, .3, C.P); });
  fly('ball', M => { M.ball(0, 0, 0, .13, .13, .17, C.IN, { seg: 6, ring: 4 }); M.ink = 0; M.tube([0, 0, -1.7], [0, 0, -.12], .01, .08, C.GO, { seg: 5 }); });
  fly('pot', M => { pot(M, 0, 0, 0, .27); puff(M, 0, .3, 0, 1.1); });
  fly('rkt', M => { M.tube([0, 0, -.85], [0, 0, .8], .04, .04, C.SW, { seg: 4 }).tube([0, 0, .78], [0, 0, 1.12], .1, .01, C.ST, { seg: 4 }).tube([0, 0, .05], [0, 0, .6], .1, .1, C.P, { seg: 6 }); M.ink = 0; M.tube([0, 0, .05], [0, 0, -.95], .12, .01, C.FI, { seg: 6 }).tube([0, 0, .04], [0, 0, -.5], .07, .01, C.GO, { seg: 5 }); });
  fly('stone', M => { M.ball(0, 0, 0, .82, .72, .76, C.RO, { seg: 6, ring: 4 }); });

  /* ---------- scenery (trees <= 900 verts, faceted rocks, tents with ropes, poles & folds) ---------- */
  mk('tree', 'slash', M => {
    /* gnarled trunk, flared roots, 2 branches, and 4 rich layered tiers of leaves */
    M.on(25)
     .tube([0, 0, 0], [0, 2.4, 0], .46, .26, C.TR, { seg: 7 })
     .tube([0, 1.6, 0], [.95, 2.6, .45], .22, .12, C.TR, { seg: 5 })
     .tube([0, 1.7, 0], [-.95, 2.7, -.25], .22, .12, C.TR, { seg: 5 });
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + .3; M.tube([Math.cos(a) * .25, .45, Math.sin(a) * .25], [Math.cos(a) * .78, -.05, Math.sin(a) * .78], .20, .08, C.TR, { seg: 5 }); }
    M.on(26, [0, 1.6, 0])
     .ball(0, 2.65, 0, 2.15, 1.15, 2.05, C.G2, { seg: 9, ring: 5 })      // layer 1: deep shaded lower boughs
     .ball(1.18, 3.15, .62, 1.35, 1.05, 1.25, C.G2, { seg: 8, ring: 5 }) // layer 2a: side canopy
     .ball(-1.22, 3.25, -.32, 1.38, 1.05, 1.28, C.G1, { seg: 8, ring: 5 })// layer 2b: side canopy
     .ball(-.12, 3.92, .38, 1.62, 1.22, 1.54, C.G1, { seg: 9, ring: 5 }) // layer 3: main sunlit mid-crown
     .ball(.22, 4.98, -.12, 1.18, .92, 1.12, C.G1, { seg: 8, ring: 4 }); // layer 4: bright top crown
  });

  mk('pine', 'slash', M => {
    /* 4 crisp layered pine bough tiers with root flare */
    M.on(25).tube([0, 0, 0], [0, 1.7, 0], .36, .24, C.TR, { seg: 6 });
    for (let i = 0; i < 3; i++) { const a = i * 2.094; M.tube([Math.cos(a) * .20, .35, Math.sin(a) * .20], [Math.cos(a) * .60, -.04, Math.sin(a) * .60], .14, .06, C.TR, { seg: 4 }); }
    M.on(26, [0, 1.0, 0]);
    const tiers = [[.95, 1.85, 1.75, C.G2], [2.05, 1.52, 1.70, C.G2], [3.15, 1.18, 1.65, C.G1], [4.20, .82, 1.65, C.G1]];
    for (const [y, r, h, col] of tiers) M.tube([0, y, 0], [0, y + h, 0], r, .04, col, { seg: 8 });
  });

  mk('bush', 'slash', M => {
    M.on(26)
     .ball(0, .55, 0, 1.12, .72, 1.02, C.G2, { seg: 8, ring: 5 })
     .ball(.82, .45, .24, .70, .54, .65, C.G2, { seg: 6, ring: 4 })
     .ball(-.78, .44, -.16, .68, .52, .64, C.G1, { seg: 6, ring: 4 })
     .ball(.08, .92, .05, .74, .56, .68, C.G1, { seg: 7, ring: 4 });
  });

  mk('rock', 'slash', M => {
    /* sharp angular faceted rock outcrops */
    M.on(25)
     .ball(0, .42, 0, 1.08, .78, .88, C.RO, { seg: 5, ring: 3, rot: [.18, .4, -.12] })
     .ball(.86, .26, .34, .62, .52, .54, C.RO, { seg: 5, ring: 3, rot: [-.22, 1.1, .2] })
     .ball(-.68, .22, -.28, .54, .44, .50, C.SD, { seg: 5, ring: 3, rot: [.25, -.7, -.15] })
     .box(.22, .68, -.16, .64, .58, .56, C.RO, { tx: .45, tz: .55, rot: [.12, .6, -.22] });
  });

  mk('tent', 'slash', M => {
    /* military pavilion: vertical cloth wall folds, ribbed pitched roof, entrance flaps, poles, and guy-ropes with stakes */
    M.on(25)
     .tube([0, 0, 0], [0, 1.36, 0], 2.34, 2.12, C.CL, { seg: 10 })
     .tube([0, 1.30, 0], [0, 3.65, 0], 2.58, .12, C.P, { seg: 10 })
     .tube([0, 1.16, 0], [0, 1.38, 0], 2.62, 2.54, C.GO, { seg: 10, open: 1 })
     .box(0, .68, 2.08, .96, 1.36, .28, C.IN);
    /* parted entrance flaps */
    for (const s of [-1, 1]) M.box(.62 * s, .72, 2.20, .34, 1.32, .10, C.P, { tx: .55, rot: [0, -.28 * s, -.16 * s] });
    /* cloth roof ribs & wall folds + outer support poles + guy-ropes tied to ground pegs */
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.283 + .52, sx = Math.sin(a), cz = Math.cos(a);
      M.tube([sx * 2.52, 1.30, cz * 2.52], [sx * .14, 3.60, cz * .14], .075, .04, C.PD, { seg: 4, open: 1 });
      M.tube([sx * 2.34, 0, cz * 2.34], [sx * 2.20, 1.32, cz * 2.20], .06, .055, C.WO, { seg: 4, open: 1 });
      const q = M.ink; M.ink = .4;
      M.tube([sx * 2.54, 1.26, cz * 2.54], [sx * 3.35, .08, cz * 3.35], .028, .028, C.SW, { seg: 4, open: 1 });
      M.ink = q;
      M.tube([sx * 3.35, 0, cz * 3.35], [sx * 3.45, .28, cz * 3.45], .055, .02, C.TR, { seg: 4 });
    }
    M.tube([0, 3.55, 0], [0, 4.78, 0], .065, .055, C.WO, { seg: 5 }).ball(0, 4.84, 0, .14, .18, .14, C.GO, { seg: 6, ring: 4 });
    M.on(19, [0, 4.72, 0]).sheet(5, 1, (u, v) => [u * 1.65, 4.72 - v * .82 * (1 - u * .85) - u * .26, 0], C.P, .05);
  });

  mk('pole', 'slash', M => {
    M.on(25)
     .tube([0, 0, 0], [0, 6.70, 0], .12, .08, C.WO, { seg: 6 })
     .tube([0, 0, 0], [0, .55, 0], .18, .14, C.SD, { seg: 6 })
     .tube([0, 6.42, 0], [2.75, 6.42, 0], .05, .04, C.GO, { seg: 5 })
     .ball(0, 6.82, 0, .22, .26, .22, C.GO, { seg: 7, ring: 4 });
    M.on(19, [0, 6.40, 0])
     .sheet(7, 3, (u, v) => [u * 2.70, 6.40 - v * 1.75, 0], (u, v) => v > .84 || v < .10 ? C.GO : C.P, .05)
     .sheet(3, 2, (u, v) => [.75 + u * 1.15, 6.10 - v * 1.15, 0], C.CL, .09);
  });

  mk('tuft', 'slash', M => {
    M.on(26);
    for (const [x, z, h, d] of [[0, 0, .78, .10], [.18, .06, .58, .28], [-.17, .02, .62, -.26], [.05, -.10, .52, 0], [-.08, .12, .48, -.14]]) {
      M.tube([x, 0, z], [x + d, h, z + d * .3], .085, .01, C.G1, { seg: 3 });
    }
  });

  // plates of earth, broken out of the ground and standing on edge (they lean away from +z)
  mk('slab', 'slash', M => { M.on(25).box(0, .3, 0, 1.5, .42, 1.15, C.TR, { rot: [-.75, .12, .06], tx: .82, tz: .78 }).box(.1, .52, .05, 1.12, .14, .84, C.CA, { rot: [-.75, .12, .06], tx: .9, tz: .86 }).box(-.72, .1, .5, .5, .36, .42, C.BO, { rot: [.3, .7, .2], tx: .6, tz: .7 }); });
  mk('slab2', 'slash', M => { M.on(25).box(0, .42, 0, .8, .5, 1.5, C.TR, { rot: [-1.0, -.2, .1], tx: .7, tz: .75 }).box(.02, .62, .1, .6, .12, 1.1, C.CA, { rot: [-1.0, -.2, .1], tx: .8, tz: .8 }).ball(.55, .12, .3, .26, .2, .24, C.BO, { seg: 5, ring: 3 }); });

  mk('blade', 12, M => { M.on(25); for (const [x, z, h, d, e] of [[0, 0, .62, .14, .05], [.14, .1, .46, -.12, .1], [-.13, .08, .52, .1, -.12], [.06, -.14, .4, .16, -.06], [-.1, -.1, .34, -.14, 0]]) M.tube([x, 0, z], [x + d * .4, h * .6, z + e * .4], .04, .028, C.G1, { seg: 3, open: 1, fl: .5 }).tube([x + d * .4, h * .6, z + e * .4], [x + d, h, z + e], .028, .004, C.G1, { seg: 3, open: 1, fl: .5 }); }); // the film: grass around the camera

  mk('flower', 'slash', M => {
    M.on(26);
    for (const [x, z, h, c] of [[0, 0, .62, C.WH], [.40, .25, .48, C.GO], [-.35, .20, .52, C.WH], [.14, -.32, .44, C.PL]]) {
      M.tube([x, 0, z], [x, h, z], .035, .03, C.G2, { seg: 3 }).ball(x, h + .05, z, .15, .10, .15, c, { seg: 5, ring: 3 });
    }
  });

  mk('hillfar', 'slash', M => { M.on(25).ball(0, 0, 0, 34, 15, 20, C.G2, { seg: 14, ring: 6, a1: .52 }); });
}
