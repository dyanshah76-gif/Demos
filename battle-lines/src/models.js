/* ================= MODELS =================
   Everything is built from balls, tubes, boxes and sheets. A man looks towards +z, his right hand is at -x.
   Bones: 0 body 1,2 legs 3 weapon 4 shield arm 5 head 6 cape | 7 horse 8-11 its legs 12 its head 13 its tail | 14-18 rider (body, weapon, shield arm, head, cape)
   19 flag 20 throwing arm 21 wheel 22 trunk 23,24 ears 25 never moves 26 sways in the wind */
const C = { P: 0, PD: 1, PL: 2, ST: 3, SD: 4, SK: 5, HA: 6, LE: 7, WO: 8, CL: 9, GO: 10, IN: 11, HO: 12, MA: 13, EL: 14, ED: 15, WH: 16, G1: 17, G2: 18, RO: 19, SW: 20, TR: 21, BO: 22, AC: 23, H2: 24, GL: 25, FI: 26, CA: 27, BR: 28, PO: 29, ML: 30, LI: 31, LT: 32, CK: 33, PS: 34 }; // ML mail, LI linen, LT light leather, CK dark cloth, PS painted steel
const PALETTE = [
  ['#2566ff', '#1536a6', '#7ab2ff', '#d6e1ee', '#7e8da8', '#ffdcba', '#2b2233', '#754929', '#b27a46', '#f7f2e6', '#ffca2c', '#181426', '#8d5836', '#2a2030', '#9ea4ba', '#767b94', '#ffffff', '#4ab848', '#257d46', '#9ea4b4', '#e8cd82', '#6b462e', '#3e2b20', '#ffffff', '#ffd34d', '#eef5ff', '#ff8420', '#daa762', '#dc9936', '#a44a2a', '#a3b1c9', '#d3bf9c', '#a8703e', '#37345c', '#2566ff'],
  ['#ec2832', '#9e1020', '#ff9285', '#e0d8dc', '#8e818a', '#ffdcba', '#2b2233', '#754929', '#b27a46', '#f7f2e6', '#ffca2c', '#181426', '#8d5836', '#2a2030', '#9ea4ba', '#767b94', '#ffffff', '#e48d30', '#c05c22', '#9ea4b4', '#e8cd82', '#6b462e', '#3e2b20', '#ffe9a8', '#e9e4ee', '#fff0ee', '#ff8420', '#daa762', '#dc9936', '#a44a2a', '#b8acb6', '#d3bf9c', '#a8703e', '#4c2a38', '#ec2832']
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
  /* ---------- three steps of detail ----------
     M.low: men far away (the normal battle). M.hi: men right in front of the camera (film, book, big pictures). Neither: in between.
     M.sh: painted light of the next points, from -1 (deep in a fold) to 1 (an edge that catches the light) */
  const TAU = 6.28318, rich = (M, fn) => { if (M.hi) fn(); return M; }, mid = (M, fn) => { if (!M.low) fn(); return M; };
  const thin = (M, k, fn) => { const q = M.ink; M.ink = q * k; fn(); M.ink = q; return M; }, tint = (M, s, fn) => { const q = M.sh; M.sh = s; fn(); M.sh = q; return M; };
  const smoothR = (R, S) => { // more rows on a smooth curve through the given ones, never beyond them
    const n = R.length, T = R.map((r, i) => r.map((v, q) => { const a = i ? v - R[i - 1][q] : 0, b = i < n - 1 ? R[i + 1][q] - v : 0; return !i ? b : i === n - 1 ? a : a * b <= 0 ? 0 : 2 * a * b / (a + b); })), Q = [];
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < S; k++) { const t = k / S, t2 = t * t, t3 = t2 * t; Q.push(R[i].map((v, q) => (2 * t3 - 3 * t2 + 1) * v + (t3 - 2 * t2 + t) * T[i][q] + (3 * t2 - 2 * t3) * R[i + 1][q] + (t3 - t2) * T[i + 1][q])); }
    Q.push(R[n - 1]); return Q;
  };
  /* a grid of points becomes a skin: true normals (folds catch the light), every field one clean colour, an inner side if it is cloth.
     col(i, u, side): i counts the given rows, u 0..1 across. sh(i, u): painted light */
  const skin = (M, G, I, U, col, o, wrapU, out) => {
    const N = G.length, S = G[0].length - 1, nm = []; let sum = 0;
    for (let i = 0; i < N; i++) { const L = []; for (let j = 0; j <= S; j++) { const a = G[i][j < S ? j + 1 : wrapU ? 1 : j], b = G[i][j ? j - 1 : wrapU ? S - 1 : j], c = G[Math.min(N - 1, i + 1)][j], d = G[Math.max(0, i - 1)][j]; let n = V3.cross(V3.sub(a, b), V3.sub(c, d)); const l = Math.hypot(...n); n = l > 1e-8 ? V3.mul(n, 1 / l) : null; if (n) sum += V3.dot(n, out(i, j)); L.push(n); } nm.push(L); }
    const sg = sum < 0 ? -1 : 1, mean = i => { const r = G[i]; let c = [0, 0, 0]; for (let j = 0; j < S; j++) c = V3.add(c, r[j]); return V3.mul(c, 1 / S); };
    for (let i = 0; i < N; i++) for (let j = 0; j <= S; j++) nm[i][j] = nm[i][j] ? V3.mul(nm[i][j], sg) : V3.norm(V3.sub(G[i][j], mean(i ? i - 1 : 1)));
    for (const sd of o.two ? [1, -1] : [1]) { const mem = new Map(), th = o.th || .02, id = (i, j, c) => { const k = c * 65536 + i * 256 + j; let v = mem.get(k); if (v === undefined) { const n = sd > 0 ? nm[i][j] : V3.mul(nm[i][j], -1), p = sd > 0 ? G[i][j] : V3.add(G[i][j], V3.mul(n, th)); let e = n; if (i === 0 || i === N - 1) { const d = V3.sub(G[i][j], G[i ? i - 1 : 1][j]); e = V3.add(e, V3.mul(V3.norm(d), .75)); } if (!wrapU && (j === 0 || j === S)) e = V3.add(e, V3.mul(V3.norm(V3.sub(G[i][j], G[i][j ? j - 1 : 1])), .75)); const q = M.sh; if (o.sh) M.sh = clamp(q + o.sh(I[i], U(i, j), sd), -1, 1); if (sd < 0) M.sh = clamp(M.sh - .35, -1, 1); v = M.vert(p, n, V3.norm(e), c); M.sh = q; mem.set(k, v); } return v; };
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < S; j++) { const im = (I[i] + I[i + 1]) / 2, um = (U(i, j) + U(i, j + 1)) / 2, c = sd < 0 && o.in !== undefined ? typeof o.in === 'function' ? o.in(im, um) : o.in : typeof col === 'function' ? col(im, um, sd) : col; M.quad(id(i, j, c), id(i, j + 1, c), id(i + 1, j + 1, c), id(i + 1, j, c)); } }
    return M;
  };
  /* a body of rings [y, half width, half depth, x, z] along an upright line, or [z, half width, half height, x, y] with ax 'z'.
     seg corners, a0..a1 part of the way round (0 is the front, with ax 'z' the top), open(i) half the gap in front, fold(y, a) in and out, warp(p, a, i), lo rows for far away, cap closed ends (1 both, 2 first, 3 last) */
  const form = (M, rings, col, o = {}) => {
    let R = rings.map((r, i) => [r[0], r[1], r[2] === undefined ? r[1] : r[2], r[3] || 0, r[4] || 0, i]); const n0 = R.length, s0 = o.seg || 10, z = o.ax === 'z';
    if (M.low && n0 > 3) R = o.lo ? o.lo.map(i => R[i]) : n0 > 4 ? R.filter((r, i) => i === n0 - 1 || !(i & 1)) : R; if (M.hi && n0 > 2 && !o.hard) R = smoothR(R, o.sub || 2);
    const S = M.low ? Math.max(o.min || 5, Math.round(s0 * .6)) : M.hi ? Math.round(s0 * (o.k || 1.8)) : s0, G = [], A = [], F = [];
    for (const r of R) { const op = o.open ? o.open(r[5]) : 0, a0 = o.a0 === undefined ? op : o.a0, a1 = o.a1 === undefined ? TAU - op : o.a1, g = [], aa = [], ff = []; for (let j = 0; j <= S; j++) { const a = a0 + (a1 - a0) * j / S, f = o.fold ? o.fold(r[0], a) : 0, k = 1 + f; let p = z ? [r[3] + Math.sin(a) * r[1] * k, r[4] + Math.cos(a) * r[2] * k, r[0]] : [r[3] + Math.sin(a) * r[1] * k, r[0], r[4] + Math.cos(a) * r[2] * k]; if (o.warp) p = o.warp(p, a, r[5]); g.push(p); aa.push(a); ff.push(f); } G.push(g); A.push(aa); F.push(ff); }
    const I = R.map(r => r[5]), shut = !o.open && o.a0 === undefined, U = (i, j) => j / S, q = o.fold || o.sh ? Object.assign({}, o, { sh: (i, u, sd) => { const r = Math.min(R.length - 1, Math.max(0, I.indexOf(i))), j = Math.round(u * S); return (o.sh ? o.sh(i, u, sd) : 0) + (o.fold ? clamp(F[r][j] * (o.deep || 9), -.95, .5) * sd : 0); } }) : o;
    skin(M, G, I, U, col, q, shut, (i, j) => o.face || (z ? [Math.sin(A[i][j]), Math.cos(A[i][j]), 0] : [Math.sin(A[i][j]), 0, Math.cos(A[i][j])]));
    const lid = (i, i2) => { const r = R[i], c = z ? [r[3], r[4], r[0]] : [r[3], r[0], r[4]], n = V3.norm(V3.sub(c, z ? [R[i2][3], R[i2][4], R[i2][0]] : [R[i2][3], R[i2][0], R[i2][4]])), k = o.capc !== undefined ? o.capc : typeof col === 'function' ? col(r[5], .5, 1) : col, m = M.vert(c, n, n, k), L = G[i].map(p => M.vert(p, n, V3.norm(V3.add(n, V3.norm(V3.sub(p, c)))), k)); for (let j = 0; j < S; j++) M.tri(m, L[j], L[j + 1]); };
    if (o.cap === 1 || o.cap === 2) lid(0, 1); if (o.cap === 1 || o.cap === 3) lid(R.length - 1, R.length - 2); return M;
  };
  /* a bent tube through the points P, r one radius or one per point, fl how flat, side the direction of its wide side */
  const cord = (M, P, r, col, o = {}) => {
    const n0 = P.length; let Q = P.map((p, i) => [p[0], p[1], p[2], Array.isArray(r) ? r[i] : r, i]); if (M.low && n0 > 3 && !o.keep) Q = Q.filter((p, i) => i === n0 - 1 || !(i & 1)); if (M.hi && n0 > 2 && !o.hard) Q = smoothR(Q, o.sub || 2);
    const N = Q.length, s0 = o.seg || 6, S = M.low ? Math.max(3, Math.round(s0 * .65)) : M.hi ? Math.round(s0 * 1.6) : s0, G = [], D = []; let s = o.side || null;
    for (let i = 0; i < N; i++) { const t = V3.norm(V3.sub(Q[Math.min(N - 1, i + 1)], Q[Math.max(0, i - 1)])); if (!s) s = Math.abs(t[1]) > .9 ? [1, 0, 0] : V3.norm(V3.cross([0, 1, 0], t)); s = V3.norm(V3.sub(s, V3.mul(t, V3.dot(s, t)))); const b = V3.cross(t, s), g = [], d = []; for (let j = 0; j <= S; j++) { const a = TAU * j / S + (o.tw || 0), v = V3.add(V3.mul(s, Math.cos(a)), V3.mul(b, Math.sin(a) * (o.fl || 1))); g.push(V3.add(Q[i].slice(0, 3), V3.mul(v, Q[i][3]))); d.push(V3.norm(v)); } G.push(g); D.push(d); }
    skin(M, G, Q.map(q => q[4]), (i, j) => j / S, col, o, true, (i, j) => D[i][j]);
    if (!o.open) for (const [i, k] of [[0, 1], [N - 1, N - 2]]) { if (Q[i][3] < .02) continue; const c = Q[i].slice(0, 3), n = V3.norm(V3.sub(c, Q[k].slice(0, 3))), cc = typeof col === 'function' ? col(Q[i][4], .5, 1) : col, L = G[i].slice(0, S).map(p => M.vert(p, n, V3.norm(V3.add(n, V3.norm(V3.sub(p, c)))), cc)); for (let j = 1; j < S - 1; j++) M.tri(L[0], L[j], L[j + 1]); }
    return M;
  };
  /* cloth: f(u, v) gives a point. us, vs: where the lines run (0..1), so that a border can be narrow. in: colour of the lining */
  const drape = (M, us, vs, f, col, o = {}) => {
    const line = q => { let L = typeof q === 'number' ? Array.from({ length: q + 1 }, (_, i) => i / q) : q; if (M.low && L.length > 3 && !o.keep) L = L.filter((x, i) => i === 0 || i >= L.length - (typeof q === 'number' ? 1 : 2) || !(i & 1)); if (M.hi) { const k = o.sub || 3, P = []; for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < k; j++) P.push(L[i] + (L[i + 1] - L[i]) * j / k); P.push(L[L.length - 1]); L = P; } return L; };
    const u = line(us), v = line(vs), G = v.map(b => u.map(a => f(a, b))), e = o.out || [0, 0, 1]; return skin(M, G, v, (i, j) => u[j], typeof col === 'function' ? (i, a, s) => col(a, i, s) : col, Object.assign({ two: 1 }, o, o.sh ? { sh: (i, a, s) => o.sh(a, i, s) } : {}), false, () => e);
  };
  /* a blade along +y from y0: two ground faces that meet in a ridge, a bright edge, a real point. one: sharp on one side only. bend: how far the point curves back */
  const blade = (M, y0, len, w, o = {}) => thin(M, o.ink || .5, () => {
    const W = w / 2 + (M.low ? .024 : 0), th = (o.th || Math.max(.011, w * .13)) * (M.low ? 1.5 : 1), tp = o.tip || .17, tr = o.taper === undefined ? .28 : o.taper, B2 = o.bend || 0, T = M.low ? [0, 1 - tp, 1] : M.hi ? [0, .12, .24, .36, .48, .6, .72, 1 - tp, 1 - tp * .72, 1 - tp * .46, 1 - tp * .22, 1] : [0, .3, .58, 1 - tp, 1 - tp * .45, 1], one = o.one;
    const wd = t => W * (t <= 1 - tp ? 1 - tr * t / (1 - tp) + (o.leaf ? o.leaf * Math.sin(t / (1 - tp) * 3.1416) : 0) : (1 - tr) * Math.pow((1 - t) / tp, .72)), cx = t => -B2 * t * t, hk = t => (1 - .45 * t) * (t > 1 - tp ? Math.pow((1 - t) / tp, .5) : 1);
    const a = M.low ? C.WH : C.ST, b = o.dark === undefined ? C.SD : o.dark, E = C.WH, row = t => { const q = wd(t), h = th * hk(t); return one ? M.low ? [[-q, h * .8, b], [q * .1, h, a], [q, 0, a]] : [[-q, h * .8, b], [-q * .15, h, a], [q * .62, h * .42, E], [q, 0, E]] : M.hi ? [[-q, 0, E], [-q * .74, h * .3, a], [-q * .16, h, b], [q * .16, h, b], [q * .74, h * .3, E], [q, 0, E]] : [[-q, 0, a], [0, h, b], [q, 0, b]]; };
    for (const s of [1, -1]) for (let i = 0; i < T.length - 1; i++) { const p = row(T[i]), q = row(T[i + 1]), y1 = y0 + T[i] * len, y2 = y0 + T[i + 1] * len, x1 = cx(T[i]), x2 = cx(T[i + 1]); for (let k = 0; k < p.length - 1; k++) { const dx = p[k + 1][0] - p[k][0], dz = p[k + 1][1] - p[k][1], n = V3.norm([-dz, 0, dx * s]), nn = [n[0], 0, n[2]], c = p[k][2], V = (r, x, y) => M.vert([x + r[0], y, r[1] * s], nn, V3.norm([Math.sign(r[0]) * 1.2, y === y0 + len ? 1 : 0, s * .5]), c); M.quad(V(p[k], x1, y1), V(p[k + 1], x1, y1), V(q[k + 1], x2, y2), V(q[k], x2, y2)); } }
    if (one) for (let i = 0; i < T.length - 1; i++) { const p = row(T[i])[0], q = row(T[i + 1])[0], y1 = y0 + T[i] * len, y2 = y0 + T[i + 1] * len, V = (x, y, z) => M.vert([x, y, z], [-1, 0, 0], [-1, 0, 0], b); M.quad(V(cx(T[i]) + p[0], y1, p[1]), V(cx(T[i]) + p[0], y1, -p[1]), V(cx(T[i + 1]) + q[0], y2, -q[1]), V(cx(T[i + 1]) + q[0], y2, q[1])); }
  });
  /* a flat plate in the y-z plane: P = [y, z, sharp?]. Where two sharp corners follow each other the side is ground to an edge */
  const cut = (M, P, th, col, o = {}) => thin(M, o.ink || .6, () => {
    const n = P.length, c = o.c || P.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]), k = o.k || .7, X = o.x || 0, inn = P.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]), ed = o.edge === undefined ? C.WH : o.edge;
    for (const s of [1, -1]) { const V = (y, z, x, N, cc) => M.vert([X + x * s, y, z], V3.norm([N[0] * s, N[1], N[2]]), V3.norm([.3 * s, y - c[0], z - c[1]]), cc); for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = P[i], b = P[j], p = inn[i], q = inn[j], e = a[2] && b[2], m = V3.norm([0, (a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]), N = [e ? .8 : .95, m[1] * .6, m[2] * .6], cc = e ? ed : col; M.tri(V(c[0], c[1], th, [1, 0, 0], col), V(p[0], p[1], th, [1, 0, 0], col), V(q[0], q[1], th, [1, 0, 0], col)); M.quad(V(p[0], p[1], th, N, cc), V(q[0], q[1], th, N, cc), V(b[0], b[1], b[2] ? .002 : th * .8, N, cc), V(a[0], a[1], a[2] ? .002 : th * .8, N, cc)); if (!e && s > 0) { const W = (r, x) => M.vert([X + x * (r[2] ? .002 : th * .8), r[0], r[1]], m, V3.norm([x * .4, m[1], m[2]]), o.side === undefined ? C.SD : o.side); M.quad(W(a, 1), W(b, 1), W(b, -1), W(a, -1)); } } }
  });
  /* ---------- hands, feet, cloth and armour ---------- */
  const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], steps = L => i => { const k = clamp(i, 0, L.length - 1), a = Math.floor(k), b = Math.min(L.length - 1, a + 1); return L[a] + (L[b] - L[a]) * (k - a); };
  /* a closed hand. ax: the way the shaft in it runs, d: the way the forearm points, s: which side is outside */
  const fist = (M, h, s, col, ax = [-.1, .85, .52], d = [0, -1, .2]) => {
    if (!M.hi) { M.ball(h[0], h[1], h[2], .064, .076, .074, col, { seg: 7, ring: 4 }); return mid(M, () => { const y = V3.norm(ax), q = V3.norm(V3.sub(d, V3.mul(y, V3.dot(d, y)))), p = V3.add(h, V3.mul(q, .018)); M.tube(V3.add(p, V3.mul(y, -.068)), V3.add(p, V3.mul(y, .068)), .064, .058, col, { seg: 6 }); }); }
    const y = V3.norm(ax), q = V3.norm(V3.sub(d, V3.mul(y, V3.dot(d, y)))); let z = V3.cross(y, q); if (z[0] * s < 0) z = V3.mul(z, -1); const P = (o, a, r) => V3.add(h, V3.add(V3.mul(y, o), V3.add(V3.mul(q, Math.cos(a) * r), V3.mul(z, Math.sin(a) * r))));
    M.ball(...P(0, 2.2, .03), .055, .08, .062, col, { seg: 7, ring: 5 });
    for (let j = 0; j < 4; j++) { const o = (j - 1.5) * .037, r = .054 - Math.abs(j - 1.2) * .003; cord(M, [P(o, 2.0, r * .9), P(o, 1.1, r * 1.08), P(o, .2, r * 1.05), P(o, -.8, r * .98), P(o, -1.6, r * .8)], [.021, .023, .022, .02, .014], col, { seg: 4, sub: 2, sh: i => i > .6 && i < 1.4 ? .5 : -.1 }); }
    cord(M, [P(.05, 2.7, .05), P(.062, -2.7, .058), P(.04, -1.9, .062)], [.024, .024, .015], col, { seg: 4, sub: 2 });
  };
  /* a shoe with heel, instep and toe */
  const shoe = (M, x, col, sole = C.IN) => form(M, [[-.1, .02, .03, x, .045], [-.082, .06, .062, x, .058], [-.01, .076, .088, x, .078], [.08, .08, .064, x, .058], [.165, .08, .046, x, .045], [.235, .054, .033, x, .04], [.262, .012, .012, x, .044]], (i, u) => !M.low && u > .32 && u < .68 ? sole : col, { ax: 'z', seg: 8, lo: [0, 2, 4, 6], warp: p => [p[0], Math.max(p[1], .004), p[2]] });
  /* strips of leather or cloth that hang from the belt */
  const strips = (M, y0, y1, rx, rz, fl, n, col, tip, dark) => { if (M.low) return form(M, [[y0, rx, rz], [y1, rx + fl, rz + fl]], (i, u) => Math.floor(u * 7) & 1 ? dark : col, { seg: 12 }); for (let i = 0; i < n; i++) { const a = (i + .5) / n * TAU, w = TAU * (rx + fl * .4) / n * .47; M.put([Math.sin(a) * rx, y0, Math.cos(a) * rz], [0, a, 0], () => tint(M, i & 1 ? -.3 : .1, () => drape(M, 1, [0, .8, 1], (u, v) => [(u - .5) * 2 * w * (v > .9 ? .5 : 1), -(y0 - y1) * v, v * fl + .008 + (i & 1) * .008], (u, v) => v > .8 ? tip : col, { th: .014, sub: 1, in: dark }))); } return M; };

  /* A man, five and a half heads tall: long legs, slim waist, broad shoulders, clothes in layers down to the knee. His face is only shadow, and a cloth is wound over the lower half of it.
     Knees bend in the shader; forearms and what is in the hands belong to bones of their own (27, 28 on foot, 29, 30 on a horse), so elbows bend too.
     M.raw draws in the measures of this body. What is added to him without it (weapons, some things on belt and back) was drawn for the older, short and round men: the frame set at the end puts it in its place */
  const person = (M, o = {}) => {
    const ride = o.ride, B = ride ? [14, 15, 16, 17, 18] : [0, 3, 4, 5, 6], H = ride ? [29, 30] : [27, 28], dy = ride ? -.43 : 0, D = (v, d) => v === undefined ? d : v, hi = M.hi, low = M.low;
    const t = D(o.t, C.P), leg = D(o.leg, C.CK), sl0 = D(o.sl, t), sl = sl0 === C.SD ? C.ML : sl0, gl = D(o.gl, C.LE), boot = D(o.boot, C.BO), belt = D(o.belt, C.LE), wrap = D(o.wrap, C.LE), hem = D(o.hem, t === C.P ? C.PD : C.P), au = o.goldTrim, gold = au ? C.GO : C.SD, pc = o.plate, pt = D(o.trim, au ? C.GO : pc === C.SD ? C.ST : C.SD), steel = leg === C.ST || leg === C.SD || leg === C.GL, thigh = steel ? C.ML : leg;
    const T0 = M.T, up = fn => { if (dy) M.put([0, dy, 0], null, fn); else fn(); }, crease = k => hi ? (y, a) => Math.sin(a * 3 + y * 23) * Math.sin(y * 31 + a) * k : null;
    if (ride) { M.on(14); for (const s of [-1, 1]) { cord(M, [[.13 * s, .7, -.03], [.34 * s, .63, .15], [.5 * s, .5, .3]], [.17, .155, .118], thigh, { seg: 8 }); cord(M, [[.5 * s, .53, .3], [.525 * s, .37, .245], [.55 * s, .17, .155], [.56 * s, .03, .1]], [.122, .112, .086, .076], steel ? leg : boot, { seg: 8 }); if (steel) M.ball(.51 * s, .52, .35, .095, .1, .07, C.ST, { seg: 7, ring: 4 }); else mid(M, () => M.tube([.505 * s, .5, .29], [.515 * s, .42, .265], .134, .13, C.LT, { seg: 8, open: 1 })); M.put([.565 * s, -.1, .1], [0, .15 * s, 0], () => shoe(M, 0, steel ? C.SD : boot)); } }
    else for (const s of [-1, 1]) { const x = .145 * s; M.on(s < 0 ? 1 : 2, [x, 1.05, 0]);
      form(M, [[1.08, .1, .11, x], [.95, .118, .13, x * .95, .004], [.8, .132, .146, x, .01], [.68, .136, .152, x, .014], [.57, .134, .15, x, .016], [.49, .142, .156, x, .012], [.43, .112, .124, x, .004]], thigh, { seg: 9, lo: [0, 2, 4, 6], fold: crease(.035), sh: i => i > 4.6 ? -.35 : i < 1.5 ? -.3 : 0 });
      if (steel) { form(M, [[.5, .112, .13, x, .004], [.42, .116, .136, x, -.002], [.3, .1, .118, x, -.006], [.17, .078, .092, x, -.002], [.09, .086, .106, x, .01]], (i, u) => au && !low && (i < .4 || i > 3.6) ? C.GO : leg, { seg: 9, lo: [0, 2, 4], warp: (p, a) => { const q = Math.cos(a); return q > .8 ? [p[0], p[1], p[2] + (q - .8) * .07] : p; } }); M.ball(x, .555, .075, .1, .092, .1, C.ST, { seg: 7, ring: 4 }); mid(M, () => M.box(x + .085 * s, .555, .05, .05, .1, .1, C.ST, { tx: .5, tz: .6 })); }
      else if (boot === C.LE) form(M, [[.5, .13, .144, x, .004], [.47, .134, .148, x, .004], [.42, .126, .14, x], [.41, .11, .124, x], [.28, .096, .11, x, -.01], [.15, .078, .09, x, -.004], [.06, .08, .1, x, .01]], i => i < 2 ? C.LT : boot, { seg: 9, lo: [0, 2, 4, 6], fold: crease(.02) });
      else { const R = [.112, .112, .106, .098, .088, .08, .078, .082]; if (hi) for (let k = 0; k < 8; k++) form(M, [[.45 - k * .046, R[k] - .004, R[k] + .01, x, -.004], [.44 - k * .046, R[k] + .008, R[k] + .022, x, -.004], [.392 - k * .046, R[k] + .001, R[k] + .014, x, -.004]], C.LI, { seg: 9, hard: 1, warp: (p, a) => [p[0], p[1] + Math.sin(a + k * .4) * .012, p[2]], sh: i => i < .5 ? -.5 : i > 1.6 ? -.45 : .2 }); else form(M, [[.45, .118, .132, x, -.002], [.36, .112, .126, x, -.008], [.26, .096, .11, x, -.01], [.15, .08, .092, x, -.004], [.08, .082, .098, x, .004]], C.LI, { seg: 9, lo: [0, 2, 4], sh: i => i & 1 ? -.3 : .1 }); }
      shoe(M, x, steel ? C.SD : boot); }
    up(() => {
      M.on(B[0]);
      // the tunic: wide shoulders, a loose fold over the belt, full of pleats below it
      const W = [[1.9, .088, .09], [1.85, .128, .114], [1.79, .238, .15], [1.72, .316, .182], [1.62, .328, .202], [1.47, .302, .2], [1.32, .264, .188], [1.245, .264, .196], [1.2, .236, .177]], K = [[1.1, .238, .18], [.97, .29, .232], [.85, .322, .27], [.75, .342, .294], [.66, .358, .312], [.62, .362, .316], [.615, .325, .28]], pleat = (y, a) => y < 1.13 ? (1.13 - y) * (hi ? .1 * Math.cos(a * 9 + y * 1.5 + Math.sin(a * 2 + 1) * 1.3) * (1 + .4 * Math.sin(a * 3)) : .12 * Math.cos(a * 6 + y * 1.5)) : hi && y < 1.8 ? .016 * Math.sin(a * 4 + y * 26) * Math.sin(a * 2 - y * 17) : 0;
      const ring = pc === undefined ? [...W, ...K] : pc === C.SD ? [[.9, .29, .24], [.8, .325, .275], ...K.slice(4)] : [[.98, .25, .2], [.88, .285, .235], [.78, .325, .275], ...K.slice(4)], n = ring.length, R0 = ride ? ring.filter(q => q[0] > .85).concat([[.84, .3, .24]]) : ring;
      form(M, R0, i => ride ? t : i > n - 2 ? C.IN : i > n - 3 && (low || !ride) ? hem : t, { seg: 12, fold: pleat, lo: ride || pc !== undefined ? undefined : [1, 3, 4, 6, 8, 9, 11, 14], sh: i => pc === undefined && i > 7.4 && i < 9.2 ? -.5 : 0 });
      if (!ride && !low) form(M, [[.68, .33, .286], [.555, .35, .304], [.55, .31, .27]], i => i > 1 ? C.IN : t === C.P || t === C.PD ? C.LI : C.P, { seg: 12, fold: (y, a) => .06 * Math.cos(a * (hi ? 8 : 6) + 1), hard: 1 });
      if (pc === undefined) rich(M, () => { form(M, [[1.905, .098, .1], [1.86, .135, .122], [1.835, .165, .135]], hem, { seg: 10 }); thin(M, .3, () => cord(M, [[0, 1.84, .137], [0, 1.72, .19], [0, 1.6, .208]], .006, C.IN, { seg: 3 })); });
      if (pc === C.SD) { // a shirt of mail, and over it in front and behind a coat in the colour of the army
        const cloth = u => { const a = u * TAU, d = Math.min(a, Math.abs(a - 3.1416), TAU - a); return d < (low ? .7 : .62) ? 1 : d < (low ? 0 : .86) ? 2 : 0; };
        form(M, [[1.83, .16, .135], [1.76, .3, .18], [1.65, .34, .213], [1.48, .318, .216], [1.32, .275, .2], [1.24, .27, .202], [1.2, .244, .184], [1.1, .25, .19], [.97, .302, .246], [.86, .33, .28], [.76, .348, .302], [.755, .32, .272]], (i, u) => { const c = cloth(u); return i > 10 ? C.IN : c === 1 ? t : c === 2 ? hem : C.ML; }, { seg: 14, min: 8, lo: [0, 2, 3, 6, 8, 10], fold: (y, a) => (hi && Math.min(Math.abs(Math.sin(a / 2)), Math.abs(Math.cos(a / 2))) < .42 ? .045 : 0) + (y < 1.1 ? (1.1 - y) * .07 * Math.cos(a * 6) : 0), deep: 4, sh: i => i > 5.4 && i < 7.3 ? -.5 : 0 }); }
      else if (pc === C.LE) { form(M, [[1.83, .16, .135], [1.76, .3, .18], [1.65, .342, .216], [1.48, .32, .22], [1.32, .275, .202], [1.235, .262, .196], [1.225, .24, .18]], (i, u) => i < 1 ? pt : C.LE, { seg: 12, lo: [0, 2, 3, 5] }); strips(M, 1.13, .74, .24, .184, .1, 12, C.LE, pt, C.TR); mid(M, () => { for (let k = 0; k < 4; k++) thin(M, .4, () => M.tube([-.04, 1.68 - k * .1, .222 - Math.abs(k - 1) * .004], [.04, 1.64 - k * .1, .222 - Math.abs(k - 1) * .004], .009, .009, C.SW, { seg: 3 })); }); }
      else if (pc === C.CL) { form(M, [[1.83, .16, .135], [1.76, .3, .18], [1.65, .342, .216], [1.48, .322, .222], [1.34, .285, .207], [1.25, .262, .194], [1.225, .246, .184]], i => i < 1 || i > 4 ? pt : C.CL, { seg: 12, lo: [0, 2, 3, 5] }); strips(M, 1.13, .72, .24, .184, .11, 14, C.CL, pt, C.P); for (const s of [-1, 1]) M.box(.2 * s, 1.775, .06, .12, .05, .24, t === C.CL ? C.P : t, { rot: [.35, 0, -.45 * s] }); }
      else if (pc !== undefined) { // a breastplate with a ridge, plates in rows over hip and thighs
        form(M, [[1.83, .15, .13], [1.77, .28, .176], [1.66, .336, .226], [1.52, .334, .25], [1.38, .292, .228], [1.265, .252, .195], [1.225, .254, .197]], i => !low && (i < .9 || i > 5) ? pt : pc, { seg: 12, lo: [0, 2, 3, 5], warp: (p, a) => { const q = Math.cos(a); return q > .86 ? [p[0], p[1], p[2] + (q - .86) * .16] : p; }, sh: (i, u) => i > 4.4 ? -.25 : 0 });
        if (low) form(M, [[1.14, .246, .19], [.84, .33, .28]], pc, { seg: 12 }); else for (let k = 0; k < 3; k++) form(M, [[1.15 - k * .1, .244 + k * .024, .186 + k * .026], [1.055 - k * .1, .276 + k * .024, .224 + k * .028], [1.04 - k * .1, .278 + k * .024, .226 + k * .028], [1.036 - k * .1, .255 + k * .02, .2 + k * .026]], i => i > 2 ? C.IN : i > 1 ? pt : pc, { seg: 12, hard: 1, sh: i => i < .5 ? -.6 : 0 });
        if (!ride) mid(M, () => { for (const s of [-1, 1]) form(M, [[.9, .33, .285], [.8, .352, .312], [.71, .36, .324], [.68, .335, .304]], (i, u) => i > 2 || u < .12 || u > .88 ? pt : pc, { a0: s > 0 ? .16 : -1.1, a1: s > 0 ? 1.1 : -.16, seg: 4, two: 1, th: .02, in: C.IN, warp: (p, a, i) => i > 2.5 ? [p[0] * .96, p[1], p[2]] : p }); }); rich(M, () => { for (const s of [-1, 1]) for (const y of [1.7, 1.3]) M.ball(.19 * s, y, y > 1.5 ? .185 : .182, .014, .014, .014, gold, { seg: 4, ring: 3 }); }); }
      // belt with buckle and hanging end, a pouch, and the sheath of his sword
      if (!o.nobelt) { form(M, [[1.222, .242, .183], [1.214, .254, .194], [1.136, .258, .2], [1.128, .246, .19]], belt, { seg: 12, hard: 1, lo: [1, 2], keep: 1, sh: i => i < .5 ? .4 : 0 }); const bk = D(o.buckle, C.GO); if (hi) { for (const s of [-1, 1]) M.box(.036 * s, 1.175, .208, .014, .096, .02, bk).box(0, 1.175 + .041 * s, .208, .086, .014, .02, bk); M.box(.016, 1.176, .216, .05, .012, .014, bk).box(0, 1.175, .2, .06, .07, .006, C.IN); } else M.box(0, 1.175, .204, .082, .092, .024, bk);
        mid(M, () => { drape(M, [0, 1], [0, .45, .85, 1], (u, v) => [-.05 - v * .03 + (u - .5) * .042 * (v > .9 ? .3 : 1), 1.17 - v * .34, .206 + v * .062 + Math.sin(v * 3) * .012], (u, v) => v > .85 ? bk : belt, { th: .012, in: C.TR }); M.put([-.222, 1.02, .118], [.06, -1.05, 0], () => form(M, [[.1, .05, .025, 0, -.004], [.085, .064, .044], [.02, .072, .05], [-.05, .066, .046], [-.08, .035, .022]], (i, u) => i < 1.7 ? C.LT : C.LE, { seg: 8 }).ball(0, .03, .054, .012, .012, .012, C.GO, { seg: 4, ring: 3 })); }); }
      if (o.sheath) mid(M, () => { const c = o.sheath, L = [[.215, 1.17, .165], [.268, 1.0, -.03], [.305, .78, -.27], [.318, .62, -.45]]; cord(M, L, [.036, .034, .03, .018], c === 1 ? C.LE : c, { seg: 6, fl: .5, side: [0, .77, .64] }); cord(M, [L[0], lerp3(L[0], L[1], .22)], [.045, .043], gold === C.SD ? C.ST : gold, { seg: 6, fl: .6, side: [0, .77, .64] }); cord(M, [lerp3(L[2], L[3], .5), L[3], [.32, .59, -.485]], [.029, .023, .006], gold === C.SD ? C.ST : gold, { seg: 6, fl: .6, side: [0, .77, .64], hard: 1 }); });
      if (!o.nostrap && pc === undefined) mid(M, () => { const c = D(o.strap, C.LE); for (const z of [1, -1]) cord(M, [[-.2, 1.8, .13 * z], [-.06, 1.58, .214 * z], [.1, 1.38, .206 * z], [.225, 1.22, .155 * z]], .024, c, { seg: 4, fl: .4, side: [.75, .66, 0], open: 1 }); });
      // shoulder plates that lie over each other
      if (o.pads !== undefined) for (const s of [-1, 1]) M.put([.335 * s, 1.75, 0], [0, 0, -.48 * s], () => { const pd = o.pads, tr = au ? C.GO : pd === C.LE ? C.LT : C.SD; form(M, [[.092, .02, .026], [.084, .072, .088], [.052, .126, .15], [0, .15, .178], [-.022, .153, .181], [-.026, .13, .16]], i => i > 4 ? C.IN : i > 3 && !low ? tr : pd, { seg: 9, lo: [0, 2, 4] }); for (const k of low ? [0] : [0, 1]) form(M, [[-.012 - k * .066, .14 + k * .004, .168], [-.084 - k * .066, .156 + k * .006, .18], [-.092 - k * .066, .157 + k * .006, .181], [-.096 - k * .066, .134, .16]], i => i > 2 ? C.IN : i > 1 ? tr : pd, { seg: 9, hard: 1, lo: [0, 2], sh: i => i < .5 ? -.6 : .1 }); });
      // arms: a sleeve with creases, a bracer, and a hand that is closed around something
      const AR = o.arms || 'slash', arm = (s, h, b, hb) => { const a = [.325 * s, 1.7, 0], q = AR === 'throw' && s < 0 ? [-.56, 1.74, -.1] : AR === 'aim' ? [(a[0] + h[0]) / 2 + .03 * s, 1.4, 0] : [(a[0] + h[0]) / 2 + .1 * s, 1.4, -.06], v = k => lerp3(q, h, k), pl = sl === C.ST || sl === C.GL, dir = V3.sub(h, q), ax = AR === 'aim' ? [0, 0, 1] : AR === 'throw' && s < 0 ? [0, .1, 1] : AR === 'pole' && s < 0 ? [0, 1, 0] : [-.1, .85, .52];
        M.on(b, a); cord(M, [[a[0] - .035 * s, a[1] + .045, a[2]], lerp3(a, q, .22), lerp3(a, q, .62), q], [.1, .138, .124, .108], sl, { seg: 8, keep: !low, sh: hi && !pl ? (i, u) => Math.sin(i * 7 + u * 12) * .35 : i => i > 2.5 ? -.2 : 0 });
        M.on(hb, a); if (!low) M.ball(q[0], q[1], q[2], pl ? .118 : .107, pl ? .116 : .105, pl ? .118 : .107, pl ? C.ST : sl, { seg: 7, ring: 4 }); if (pl) cord(M, [q, v(.35), v(.9)], [.1, .1, .074], sl, { seg: 8 }); else cord(M, [q, v(.2), v(.42)], [.107, .118, .1], sl, { seg: 8, sh: i => i > 1.4 ? -.5 : 0 });
        cord(M, [v(.38), v(.44), v(.72), v(.92), v(.96)], [.092, .101, .09, .077, .07], low ? wrap : i => i < 1 || i > 3 ? gold : wrap, { seg: 8, hard: 1 }); rich(M, () => { for (const k of [.52, .64, .76]) cord(M, [v(k - .012), v(k), v(k + .012)], [.09, .1, .09].map(r => r - (k - .5) * .05), wrap === C.LE ? C.LT : C.LE, { seg: 8, hard: 1, open: 1 }); });
        fist(M, h, s, gl, ax, dir); };
      if (AR === 'pole') arm(-1, [-.5, 1.2, .26], B[0], B[0]); else arm(-1, AR === 'aim' ? [-.36, 1.08, .06] : AR === 'throw' ? [-.62, 2.02, -.06] : [-.5, 1.16, .22], B[1], H[0]);
      if (AR === 'two') arm(1, [-.02, 1.1, .36], B[1], H[0]); else arm(1, AR === 'aim' ? [.38, 1.08, .06] : [.43, 1.16, .2], B[2], H[1]);
      // head: shadow, and the cloth over mouth and neck
      M.on(B[3], [0, 1.86, 0]); if (!o.nohead) { M.ball(0, 2.115, 0, .176, .216, .198, C.IN, { seg: 9, ring: 6 }); const k = o.mask === undefined ? C.PD : o.mask; if (k !== null) form(M, [[2.135, .166, .196], [2.1, .19, .218, 0, .004], [2.02, .186, .214, 0, .01], [1.94, .156, .174, 0, .01], [1.88, .138, .142], [1.82, .185, .152]], k, { seg: 10, lo: [0, 1, 3, 5], fold: (y, a) => y < 2.11 ? .035 * Math.cos(a * 5 + y * 24) : 0, deep: 12 }); }
    });
    // the frame for everything that comes after
    const D3 = ({ aim: [.06, .58, 0], throw: [.08, .56, 0], pole: [.08, .34, -.04], two: [.02, .36, -.12] })[o.arms] || [.1, .38, -.1], D4 = o.arms === 'aim' ? [-.08, .58, 0] : [-.08, o.sdy === undefined ? .38 : o.sdy, -.08], Y = y => y < 0 ? y : y < .62 ? y * 1.694 : y < 1.24 ? 1.05 + (y - .62) * 1.274 : y + .6;
    const at = v => { const c = M.cat; let q; if ((c === B[1] || c === B[2]) && v[1] === 1.1 && v[2] === 0 && Math.abs(v[0]) === .4) q = [.325 * Math.sign(v[0]), 1.7, 0]; /* the shoulder itself */ else if (c === B[3]) q = [v[0] * .42, 2.115 + (v[1] - 1.74) * .45, v[2] * .42]; else if (c === B[1]) q = V3.add(v, D3); else if (c === B[2]) q = V3.add(v, D4); else if (c === B[4]) q = [v[0] * .82, Y(v[1]), v[2] * .66]; else if (c === B[0] && (Math.abs(v[0]) > .5 && Math.abs(v[2]) < .5 || v[1] > 1.6)) q = V3.add(v, [.08 * -Math.sign(v[0]), .34, -.04]); else q = [v[0] * .66, Y(v[1]), v[2] * .62]; q[1] += dy; return q; };
    M.T = { p: v => T0 ? T0.p(at(v)) : at(v), d: v => T0 ? T0.d(v) : v }; M.hand = { [B[1]]: H[0], [B[2]]: H[1] };
    M.raw = fn => { const q = M.T; M.T = T0; up(fn); M.T = q; return M; }; M.head = fn => M.raw(() => { M.on(B[3], [0, 1.86, 0]); fn(); }); M.body = fn => M.raw(() => { M.on(B[0]); fn(); });
    return B;
  };
  /* a man of whom you only see the upper half. y: where his belt is */
  const crew = (M, y) => { form(M, [[y + .74, .09, .09], [y + .66, .2, .14], [y + .56, .33, .19], [y + .42, .32, .2], [y + .22, .27, .185], [y, .27, .2]], (i, u) => i > 1 && i < 4 && u > .2 && u < .8 ? C.ML : C.P, { seg: 10 }); for (const s of [-1, 1]) cord(M, [[.3 * s, y + .58, 0], [.37 * s, y + .38, .05], [.37 * s, y + .22, .14]], [.11, .105, .088], C.P, { seg: 7 }).ball(.24 * s, y + .3, .43, .062, .062, .066, C.LE, { seg: 6, ring: 4 }).tube([.36 * s, y + .22, .13], [.25 * s, y + .3, .4], .088, .064, C.LE, { seg: 7 }); M.ball(0, y + .95, 0, .18, .22, .2, C.IN, { seg: 8, ring: 5 }); form(M, [[y + .97, .17, .2], [y + .93, .195, .22], [y + .82, .18, .2], [y + .72, .15, .15], [y + .66, .2, .16]], C.PD, { seg: 9 }); form(M, [[y + 1.34, .01], [y + 1.31, .09], [y + 1.22, .175], [y + 1.1, .222], [y + 1.06, .226]], C.PS, { seg: 10 }); form(M, [[y + 1.1, .226], [y + 1.08, .24], [y + 1.02, .33], [y + 1.015, .32], [y + 1.05, .2]], C.ST, { seg: 12 }); };
  /* a spoked wheel, its axle along z. yw: turned around the upright line */
  const wheel = (M, p, r, yw = 0) => M.put(p, [0, yw, 0], () => { const L = r / .52; form(M, [[-.06, r * .8, r * .8], [-.07, r * .98, r * .98], [.07, r * .98, r * .98], [.06, r * .8, r * .8]], C.WO, { ax: 'z', seg: 14, hard: 1, lo: [0, 1, 2, 3], min: 9 }); form(M, [[-.06, r * .8, r * .8], [.06, r * .8, r * .8]], C.TR, { ax: 'z', seg: 14, min: 9 }); form(M, [[-.05, r * .985, r * .985], [-.045, r * 1.03, r * 1.03], [.045, r * 1.03, r * 1.03], [.05, r * .985, r * .985]], C.SD, { ax: 'z', seg: 14, hard: 1, lo: [1, 2], min: 9 }); for (let i = 0; i < (M.low ? 5 : 7); i++) { const a = i / (M.low ? 5 : 7) * TAU + .2; M.tube([Math.sin(a) * r * .15, Math.cos(a) * r * .15, 0], [Math.sin(a) * r * .84, Math.cos(a) * r * .84, 0], .045 * L, .035 * L, C.TR, { seg: 5, open: 1 }); } form(M, [[-.12, r * .1, r * .1], [-.1, r * .2, r * .2], [.1, r * .2, r * .2], [.14, r * .14, r * .14], [.16, r * .02, r * .02]], i => i > 1.9 ? C.SD : C.TR, { ax: 'z', seg: 8 }); });
  /* a flag with a border and a lozenge in a lozenge (never a cross) */
  const flag = (M, x, y, z, w, h) => { M.on(19, [x, y, z]); drape(M, [0, .06, .2, .35, .5, .65, .8, .94, 1], [0, .08, .5, .92, 1], (u, v) => [x + u * w, y - v * h, z], (u, v) => v < .08 || v > .92 || u > .94 || u < .06 ? C.GO : C.P, { th: .02, out: [0, 0, 1], sub: 2 }); const lz = (k, c, e) => { for (const s of [1, -1]) { const V = (a, b) => M.vert([x + w * .5 + a * k * h * .5, y - h * .5 + b * k * h * .5, z + s * e], [0, 0, s], [0, 0, s], c); const m = V(0, 0), P = []; for (let i = 0; i < 12; i++) { const q = i / 12 * 4, j = Math.floor(q), f = q - j, A = [[0, 1], [1, 0], [0, -1], [-1, 0]]; P.push(V(A[j][0] * (1 - f) + A[(j + 1) % 4][0] * f, A[j][1] * (1 - f) + A[(j + 1) % 4][1] * f)); } for (let i = 0; i < 12; i++) M.tri(m, P[i], P[(i + 1) % 12]); } }; thin(M, 0, () => { lz(.68, C.CL, .055); lz(.44, C.PD, .062); lz(.24, C.GO, .069); }); };
  const diamond = (M, x, y, z, w, h, col, th = .05) => M.put([x, y, z], [0, 0, .7854], () => M.box(0, 0, 0, w, h, th, col));

  /* ---------- on the head. Middle of the head [0, 2.115, 0], half as big as .178, .218, .2 ---------- */
  const hat = rs => rs.map(r => [r[0], r[1], r[2] === undefined ? r[1] * 1.05 : r[2], r[3] || 0, r[4] === undefined ? -.008 : r[4]]);
  /* hair that shows below a helmet, in locks */
  const under = (M, col) => M.head(() => { form(M, hat([[2.28, .17], [2.2, .202], [2.08, .208, .214, 0, -.02], [1.96, .184, .176, 0, -.045], [1.9, .13, .11, 0, -.08]]), col, { seg: 10, open: steps([.95, 1.0, 1.1, 1.3, 1.5]), lo: [0, 2, 4], sh: (i, u) => Math.sin(u * 40) * .3 }); mid(M, () => { for (const a of M.hi ? [1.15, 1.55, 1.95, 2.35, 2.75, 3.14, 3.53, 3.93, 4.33, 4.73, 5.13] : [1.2, 2.2, 3.14, 4.08, 5.08]) cord(M, [[Math.sin(a) * .2, 2.03, Math.cos(a) * .2 - .02], [Math.sin(a) * .212, 1.94, Math.cos(a) * .206 - .03], [Math.sin(a + .1) * .2, 1.85 - (Math.sin(a * 9) * .5 + .5) * .05, Math.cos(a) * .2 - .05]], [.05, .042, .006], col, { seg: 4, fl: .6 }); }); });
  /* a head of hair without a hat */
  const hair = (M, col, o = {}) => M.head(() => { form(M, hat([[2.345, .02, .02, 0, -.02], [2.33, .1, .11, 0, -.02], [2.27, .175, .19, 0, -.016], [2.17, .206, .222, 0, -.02], [2.05, .206, .214, 0, -.03], [1.95, .175, .17, 0, -.055]]), col, { seg: 11, open: steps([0, .1, .5, .85, 1.2, 1.5]), lo: [0, 2, 3, 5], sh: (i, u) => Math.sin(u * 44 + i) * .35 });
    const L = o.wild ? [[.3, 2.3, .1, .16], [-.35, 2.32, .1, .16], [.9, 2.28, .13, .15], [-.95, 2.28, .13, .15], [1.6, 2.24, .15, .12], [-1.6, 2.24, .15, .12], [2.3, 2.2, .16, .08], [-2.3, 2.2, .16, .08], [3.1, 2.26, .15, .12], [3.0, 2.05, .13, -.02], [2.4, 2.02, .12, -.04], [-2.4, 2.02, .12, -.04]] : [[.45, 2.31, .05, -.09], [-.45, 2.31, .05, -.09], [.05, 2.33, .07, -.1], [1.1, 2.26, .04, -.16], [-1.1, 2.26, .04, -.16], [2.1, 2.1, .04, -.17], [-2.1, 2.1, .04, -.17], [3.14, 2.08, .04, -.18]];
    (M.low ? L.filter((q, i) => i % 2 === 0) : L).forEach(([a, y, r, h], i) => { const s = Math.sin(a), c = Math.cos(a); cord(M, [[s * .15, y - .03, c * .16 - .02], [s * (.2 + r * .4), y + h * .45 + (o.wild ? .03 : .01), c * (.21 + r * .4) - .02], [s * (.2 + r), y + h, c * (.21 + r) - .02]], [.062, .045, .005], col, { seg: 5, fl: .6 }); }); });
  /* cloth or mail that falls from the rim of a helmet over neck and shoulders, open in front */
  const curtain = (M, col = C.ML, o = {}) => { form(M, hat([[2.17, .208], [2.05, .222], [1.94, .232, .236, 0, -.012], [1.85, .28, .25, 0, -.02], [1.785, .32, .262, 0, -.025], [1.77, .325, .266, 0, -.025]]), i => i > 4 && o.hem !== undefined ? o.hem : col, { seg: 12, two: 1, th: .012, in: C.IN, open: steps(o.open || [1.05, .92, .72, .5, .4, .38]), lo: [0, 2, 4], fold: (y, a) => y < 1.95 ? .02 * Math.cos(a * 9) * (1.95 - y) * 5 : 0, sh: i => i < 1 ? -.6 : 0 }); };
  const kettle = (M, B, c = C.ST, dome = C.PS, neck = C.PD) => M.head(() => { // iron hat with a wide brim
    form(M, hat([[2.485, .01], [2.47, .066], [2.415, .145], [2.335, .197], [2.255, .216], [2.225, .22]]), dome, { seg: 12, lo: [0, 2, 3, 5] });
    form(M, hat([[2.25, .214], [2.24, .23], [2.206, .286], [2.168, .35], [2.155, .357], [2.15, .345], [2.185, .26], [2.195, .2]]), i => i > 4 ? C.SD : c, { seg: 14, lo: [0, 3, 4, 7], sh: i => i > 4.4 ? -.8 : i < 1 ? -.3 : i > 3 ? .4 : 0 });
    cord(M, [[0, 2.245, .226], [0, 2.38, .168], [0, 2.5, -.008], [0, 2.38, -.184], [0, 2.245, -.24]], .02, c, { seg: 4, fl: .7, open: 1, keep: 1, side: [1, 0, 0] });
    rich(M, () => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3; thin(M, .35, () => M.ball(Math.sin(a) * .234, 2.243, Math.cos(a) * .246 - .008, .011, .011, .011, C.GO, { seg: 5, ring: 3 })); } });
    curtain(M, neck); });
  const nasal = (M, B, crest, dome = C.PS, gold, neck = C.ML) => M.head(() => { // pointed helmet with a brow band, a bar before the face and a curtain of mail
    const band = gold ? C.GO : C.ST;
    form(M, hat([[2.55, .008], [2.525, .034], [2.46, .092], [2.37, .156], [2.27, .203], [2.2, .222], [2.17, .226]]), dome, { seg: 12, lo: [0, 2, 4, 6], fold: M.hi ? (y, a) => y < 2.5 ? .012 * Math.cos(a * 8) : 0 : null, deep: 20 });
    form(M, hat([[2.225, .222], [2.218, .235], [2.158, .239], [2.15, .225]]), band, { seg: 12, hard: 1, lo: [1, 2], keep: 1, sh: i => i < .5 ? .5 : i > 2.4 ? -.5 : 0 });
    cord(M, [[0, 2.21, .238], [0, 2.36, .172], [0, 2.55, -.008], [0, 2.36, -.186], [0, 2.21, -.25]], .019, band, { seg: 4, fl: .7, open: 1, keep: 1, side: [1, 0, 0] });
    M.box(0, 2.075, .243, .034, .17, .02, band, { tx: 1.7 }); rich(M, () => { for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU; thin(M, .35, () => M.ball(Math.sin(a) * .238, 2.188, Math.cos(a) * .25 - .008, .011, .011, .011, gold ? C.ST : C.GO, { seg: 5, ring: 3 })); } });
    if (crest !== undefined) { M.tube([0, 2.53, -.008], [0, 2.6, -.012], .022, .028, C.GO, { seg: 5 }); cord(M, [[0, 2.59, -.012], [0, 2.68, -.05], [0, 2.67, -.17], [0, 2.54, -.29], [.01, 2.36, -.35]], [.03, .055, .062, .045, .006], crest, { seg: 6, sh: (i, u) => Math.sin(u * 25) * .4 }); } else M.ball(0, 2.555, -.008, .02, .03, .02, band, { seg: 5, ring: 3 });
    curtain(M, neck); });
  const cap = (M, gold) => M.head(() => { // fluted helmet with a point
    const trim = gold ? C.GO : C.ST;
    form(M, hat([[2.56, .01], [2.53, .032], [2.46, .1], [2.37, .172], [2.28, .216], [2.2, .23], [2.165, .23]]), C.PS, { seg: 14, lo: [0, 2, 4, 6], fold: (y, a) => y < 2.45 && y > 2.2 ? .03 * Math.cos(a * 7) : 0, deep: 14 });
    form(M, hat([[2.225, .232], [2.218, .243], [2.15, .246], [2.142, .232]]), trim, { seg: 12, hard: 1, lo: [1, 2], sh: i => i < .5 ? .5 : i > 2.4 ? -.5 : 0 }); M.tube([0, 2.54, -.008], [0, 2.7, -.008], .017, .004, trim, { seg: 5 }).ball(0, 2.57, -.008, .026, .02, .026, trim, { seg: 6, ring: 3 }); curtain(M, gold ? C.ML : C.PD); });
  const greathelm = (M, B, plume) => M.head(() => { // a closed helmet: rounded skull, pointed visor, plates around the neck
    form(M, hat([[2.43, .012, .012, 0, -.02], [2.412, .09, .11, 0, -.02], [2.355, .166, .192, 0, -.016], [2.25, .206, .234, 0, -.01], [2.12, .211, .238, 0, -.006], [1.99, .2, .216], [1.9, .19, .2]]), C.ST, { seg: 12, lo: [0, 2, 3, 6] });
    const nose = k => (p, a) => { const q = Math.max(0, 1 - Math.abs(a) / 1.35); return [p[0], p[1], p[2] + Math.pow(q, 1.4) * k]; };
    form(M, hat([[2.262, .208, .236], [2.252, .222, .25], [2.19, .228, .258], [2.1, .228, .264], [2.0, .208, .24], [1.94, .184, .205]]), (i, u) => i < 1 && !M.low ? C.GO : C.ST, { seg: 8, a0: -1.35, a1: 1.35, warp: nose(.062), lo: [1, 3, 5], sh: i => i > 4 ? -.3 : i < .6 ? .5 : 0 });
    form(M, hat([[2.182, .231, .263], [2.158, .231, .265]]), C.IN, { seg: 8, a0: -.98, a1: .98, warp: nose(.064) }); rich(M, () => { for (const s of [-1, 1]) M.tube([.2 * s, 2.22, .05], [.25 * s, 2.22, .06], .034, .03, C.GO, { seg: 8 }); });
    cord(M, [[0, 2.27, .252], [0, 2.4, .13], [0, 2.462, -.04], [0, 2.39, -.2], [0, 2.22, -.262]], .017, C.GO, { seg: 4, open: 1, keep: 1, side: [1, 0, 0] });
    for (const k of M.low ? [1] : [0, 1]) form(M, [[1.955 - k * .06, .186 + k * .03, .19 + k * .02], [1.895 - k * .06, .222 + k * .035, .21 + k * .02], [1.888 - k * .06, .223 + k * .035, .211 + k * .02], [1.884 - k * .06, .19, .18]], i => i > 2 ? C.IN : i > 1 ? C.GO : C.ST, { seg: 12, hard: 1, lo: [0, 2] });
    if (plume !== undefined) { M.tube([0, 2.42, -.1], [0, 2.5, -.13], .026, .034, C.GO, { seg: 6 }); for (const [x, l, r] of M.hi ? [[0, 1, 1], [.05, .82, .7], [-.05, .88, .7], [.025, .62, .6], [-.03, .56, .6]] : [[0, 1, 1.15]]) cord(M, [[x * .3, 2.48, -.13], [x, 2.64, -.17], [x * 1.4, 2.7, -.3], [x * 1.7, 2.58, -.3 - .16 * l], [x * 2, 2.36, -.34 - .2 * l], [x * 2, 2.36 - .24 * l, -.34 - .17 * l]], [.03, .062 * r, .08 * r, .076 * r, .056 * r, .006], plume, { seg: 6, fl: .75, sh: (i, u) => Math.sin(u * 19 + i * 5) * .45 }); } });
  /* helmet of the heavy infantry: brow ridge, cheek plates, a neck of three plates and a brush in the colour of the army */
  const galea = (M, B) => M.head(() => {
    form(M, hat([[2.44, .012], [2.42, .085], [2.36, .16], [2.27, .21], [2.18, .226], [2.12, .228]]), C.ST, { seg: 12, lo: [0, 2, 3, 5] }); form(M, hat([[2.215, .228, .245], [2.2, .243, .272], [2.165, .243, .285], [2.158, .222, .245]]), C.SD, { seg: 12, hard: 1, a0: -1.5, a1: 1.5, lo: [0, 2], sh: i => i < 1 ? .5 : 0 });
    for (const s of [-1, 1]) form(M, hat([[2.17, .222, .222], [2.05, .22, .236], [1.96, .19, .226], [1.93, .17, .2]]), C.ST, { seg: 3, a0: s > 0 ? .62 : -1.65, a1: s > 0 ? 1.65 : -.62, two: 1, th: .016, in: C.IN, warp: (p, a, i) => i > 1.6 ? [p[0], p[1], p[2] + .02] : p });
    for (let k = 0; k < (M.low ? 1 : 3); k++) form(M, hat([[2.13 - k * .075, .226 + k * .022], [2.05 - k * .075, .25 + k * .026], [2.044 - k * .075, .232 + k * .024]]), i => i > 1 ? C.IN : C.ST, { seg: 8, hard: 1, a0: 1.7, a1: TAU - 1.7, sh: i => i < .5 ? -.5 : .1 });
    const P = []; for (let i = 0; i <= 8; i++) { const a = -.95 + i / 8 * 3.1; P.push(a); } M.tube([0, 2.42, -.01], [0, 2.47, -.01], .02, .03, C.GO, { seg: 5 });
    drape(M, P.map((a, i) => i / 8), [0, .22, 1], (u, v) => { const a = -.95 + u * 3.1, r = .255 + v * (.13 + .05 * Math.sin(u * 3.1)); return [0, 2.2 + Math.cos(a) * r, -.01 - Math.sin(a) * r * 1.0]; }, (u, v) => v < .22 ? C.GO : C.P, { th: .062, out: [1, 0, 0], sh: (u, v) => v > .2 ? Math.sin(u * 60) * .4 : 0 }); });
  /* a hood with its cape over the shoulders */
  const hood = (M, B, col, lining = C.IN, o = {}) => { M.head(() => {
      form(M, hat([[2.405, .02, .02, 0, -.12], [2.395, .1, .105, 0, -.085], [2.335, .18, .19, 0, -.045], [2.23, .226, .236, 0, -.018], [2.1, .238, .248, 0, -.01], [1.99, .226, .226, 0, -.005], [1.9, .2, .19]]), col, { seg: 12, two: 1, th: .026, in: lining, open: steps([0, .02, .42, .8, .9, .72, .3]), lo: [0, 2, 3, 4, 6], warp: (p, a, i) => { const q = Math.max(0, Math.cos(a)); return [p[0], p[1], p[2] + q * q * .055 * (i > 1.5 ? 1 : i / 1.5)]; }, sh: (i, u) => i > 1 && (u < .07 || u > .93) ? .5 : Math.sin(u * 30 + i * 2) * .14 });
      cord(M, [[0, 2.34, -.17], [0, 2.32, -.32], [.03, 2.2, -.44], [.05, 2.04, -.47]], [.1, .07, .04, .006], col, { seg: 6 }); });
    M.body(() => form(M, [[1.95, .165, .16], [1.88, .22, .19], [1.79, .335, .235], [1.68, .392, .272], [1.61, .405, .286], [1.6, .37, .255]], i => i > 4 ? C.IN : i > 3 && o.hem !== undefined ? o.hem : col, { seg: 13, lo: [0, 2, 3, 4], fold: (y, a) => .03 * Math.cos(a * (M.hi ? 9 : 6)) * (1.95 - y) * 3, warp: (p, a, i) => i > 3.4 ? [p[0], p[1] + (M.low ? 0 : Math.abs(Math.sin(a * 6.5)) * .05), p[2]] : p })); };
  /* a wound turban (the blue side only), with or without its end hanging down the back */
  const turban = (M, col, band, tail, gold) => { if (red) { cap(M, gold); return; } M.head(() => {
      form(M, hat([[2.47, .012], [2.455, .075], [2.41, .135], [2.36, .17]]), band, { seg: 10, lo: [0, 2, 3] });
      form(M, hat([[2.415, .13], [2.41, .19], [2.365, .238], [2.29, .264], [2.215, .258], [2.165, .232], [2.15, .205]]), col, { seg: 14, sub: 4, lo: [0, 2, 3, 4, 6], fold: (y, a) => .04 * Math.sin(a * 2 + y * 62) + .012 * Math.sin(a * 5 - y * 40), deep: 13 });
      if (gold) { M.ball(0, 2.31, .275, .036, .045, .025, C.GO, { seg: 7, ring: 4 }); cord(M, [[0, 2.33, .268], [0, 2.47, .27], [.01, 2.58, .2]], [.016, .034, .004], C.WH, { seg: 5, fl: .4 }); }
      curtain(M, col === C.WH ? C.CL : col, { open: [1.15, 1.05, .95, .85, .8, .8] }); }); if (tail) M.raw(() => { M.on(M.cat, [0, 1.86, 0]); drape(M, 2, 5, (u, v) => [(u - .5) * (.13 + v * .06), 2.2 - v * .62, -.25 - Math.sin(v * 2.6) * .07 + Math.cos(u * 6) * .012], col, { th: .016, out: [0, 0, -1] }); }); };
  const beard = (M, col) => M.head(() => { form(M, [[2.02, .13, .06, 0, .15], [1.95, .125, .075, 0, .165], [1.86, .085, .06, 0, .19], [1.77, .035, .03, 0, .2], [1.745, .006, .006, 0, .2]], col, { seg: 8, sh: (i, u) => Math.sin(u * 38 + i) * .45 }); rich(M, () => { for (const [x, l] of [[-.07, .16], [-.03, .22], [.02, .24], [.06, .17]]) cord(M, [[x, 1.98, .205], [x * .9, 1.98 - l * .5, .232], [x * .55, 1.98 - l, .215]], [.024, .022, .004], col, { seg: 5 }); }); });

  /* ---------- weapons. The one in the right hand is drawn around the fist ---------- */
  const sword = (M, B, len = 1.25, w = .15, gold, o = {}) => M.on(B[1], [-.4, 1.1, 0]).put([-.6, .8, .34], [.55, 0, .12], () => {
    const mt = gold ? C.GO : C.SD, G = len > 1.7 ? .36 : .24, q = w * 1.35, W = w * (M.low ? .95 : .78);
    form(M, [[-G + .04, .03, .034], [-G * .4, .036, .042], [.1, .03, .036]], C.LE, { seg: 6 }); rich(M, () => { for (let i = 0; i < 9; i++) { const y = -G + .06 + i * (G + .02) / 9; cord(M, [[-.03, y, .02], [0, y + .008, .044], [.03, y + .018, .02]], .007, C.SW, { seg: 3, sub: 1 }); cord(M, [[-.03, y, -.02], [0, y + .008, -.044], [.03, y + .018, -.02]], .007, C.SW, { seg: 3, sub: 1 }); } });
    M.ball(0, -G + .005, 0, .046, .05, .046, mt, { seg: 7, ring: 4 });
    // the guard sweeps towards the blade
    if (o.sabre) cord(M, [[-q * .8, .06, 0], [-q * .45, .118, 0], [0, .13, 0], [q * .5, .142, 0], [q * .85, .2, 0]], [.014, .026, .034, .026, .018], mt, { seg: 5, fl: 1.2, keep: 1 }); else cord(M, [[-q, .225, 0], [-q * .62, .155, 0], [0, .125, 0], [q * .62, .155, 0], [q, .225, 0]], [.02, .024, .032, .024, .02], mt, { seg: 5, fl: 1.25, keep: 1 });
    M.box(0, .155, 0, W * .8, .06, .05, mt); o.sabre ? blade(M, .17, len + .26, W * .82, { one: 1, bend: .24 + len * .06, tip: .24, taper: .08, th: .015 }) : blade(M, .17, len + .27, W, { taper: .3, tip: .15 });
  });
  /* a shaft with a leaf blade. x, z: where the hand is */
  const pole = (M, b, x, z, y0, y1, o = {}) => { M.on(b, [x, o.grip === undefined ? .9 : o.grip, z]); const r = (o.r || .034) * (M.low ? 1.3 : 1); M.tube([x, y0, z], [x, y1, z], r, r * .88, o.wood === undefined ? C.WO : o.wood, { seg: 6, open: 1 }).tube([x, y0 - .13, z], [x, y0 + .03, z], .006, r * 1.3, o.metal || C.SD, { seg: 5 });
    mid(M, () => M.tube([x, .78, z], [x, 1.04, z], r * 1.22, r * 1.22, C.LE, { seg: 6, open: 1 })); if (o.tassel) { M.tube([x, y1 - .06, z], [x, y1 - .01, z], .05, .046, C.GO, { seg: 6 }); if (M.low) M.tube([x, y1 - .34, z], [x, y1 - .04, z], .03, .075, C.P, { seg: 5 }); else for (let i = 0; i < (M.hi ? 11 : 5); i++) { const a = i / (M.hi ? 11 : 5) * TAU, q = .8 + .2 * Math.sin(i * 5); cord(M, [[x + Math.sin(a) * .03, y1 - .04, z + Math.cos(a) * .03], [x + Math.sin(a) * .085, y1 - .13, z + Math.cos(a) * .085], [x + Math.sin(a) * .08, y1 - .36 * q, z + Math.cos(a) * .08]], [.03, .032, .004], C.P, { seg: 4, sub: 2 }); } }
    if (o.len !== 0) M.put([x, y1, z], [0, .75, 0], () => { M.tube([0, -.07, 0], [0, .14, 0], r * 1.45, r * .8, o.metal || C.SD, { seg: 6 }); blade(M, .09, o.len || .5, o.w || .15, { leaf: .42, taper: .3, tip: .5, th: .022 }); }); return M; };
  /* a round, bulging shield: painted boards, a metal rim, a boss; the back is wood with a strap. discAt draws it where you are, facing +z */
  const discAt = (M, r, o = {}) => { const em = o.em === undefined ? C.CL : o.em, rim = o.rim === undefined ? C.ST : o.rim, q = o.oval || 1, sc = L => L.map(a => [a[0] * (.6 + r * .8), a[1] * r, a[1] * r * q]);
      form(M, sc([[.1, .02], [.098, .24], [.088, .44], [.083, .5], [.058, .76], [.036, .88]]), (i, u) => i > 2 && i < 3 ? em : M.low ? i < 3 ? em : C.PS : i > 4 || i < 2 ? C.PD : Math.floor(u * 14) & 1 ? C.PD : C.PS, { ax: 'z', seg: 14, min: 8, lo: [0, 3, 5], sh: i => i > 4.6 ? -.4 : .1 });
      form(M, sc([[.034, .86], [.056, .9], [.054, .97], [.028, 1.02], [-.004, 1.0]]), rim, { ax: 'z', seg: 14, lo: [0, 2, 4], min: 8, sh: i => i > .6 && i < 2.4 ? .3 : -.1 }); form(M, sc([[-.004, 1.0], [.012, .9], [.07, .3], [.075, .01]]), C.WO, { ax: 'z', seg: 14, lo: [0, 3], min: 8, sh: () => -.2, face: [0, 0, -1] });
      form(M, sc([[.215, .012], [.2, .12], [.155, .22], [.112, .26], [.1, .34], [.092, .35]]), C.GO, { ax: 'z', seg: 8, lo: [0, 2, 4] }); rich(M, () => { for (let i = 0; i < 14; i++) { const a = (i + .5) / 14 * TAU; M.ball(Math.sin(a) * r * .94, Math.cos(a) * r * .94 * q, .06 * (.6 + r * .8) + .006, .015, .015, .012, C.GO, { seg: 5, ring: 3 }); } cord(M, [[-.02, .14, .03], [-.03, .05, -.05], [-.03, -.05, -.05], [-.02, -.14, .03]], .018, C.LE, { seg: 4, fl: .4 }); }); return M; };
  const disc = (M, B, x, y, z, r, o = {}) => { M.on(B[2], [.4, 1.1, 0]); return M.put([x, y, z], [0, o.yaw === undefined ? .12 : o.yaw, 0], () => discAt(M, r, o)); };
  const round = (M, B, r = .48, em = C.CL, rim = C.ST) => disc(M, B, .42, .92, .42, r, { em, rim });
  /* a tall curved shield: painted boards with a border, a ridge down the middle, two chevrons, a boss */
  const tower = (M, B, x, y0, y1, z, w, o = {}) => { const tr = o.trim === undefined ? C.ST : o.trim, em = o.em === undefined ? C.CL : o.em, H = y1 - y0, cv = o.curve || .95; M.on(B[2], [.4, 1.1, 0]);
    const f = (u, v, e = 0) => { const a = (u - .5) * 2, k = 1 - .13 * Math.pow(Math.abs(2 * v - 1), 6), X = a * w / 2 * k; return [x + X, y0 + H * v - (o.point ? (1 - v) * (1 - v) * (1 - Math.abs(a)) * .16 : 0), z + .05 * (1 - (2 * v - 1) * (2 * v - 1)) - X * X * cv + e]; };
    drape(M, [0, .06, .28, .5, .72, .94, 1], [0, .04, .34, .67, .96, 1], (u, v) => f(u, v), (u, v, s) => u < .06 || u > .94 || v < .04 || v > .96 ? tr : u < .28 || u > .72 ? C.PD : C.PS, { th: .05, in: C.WO, sh: (u, v, s) => s < 0 ? -.2 : (u < .1 || u > .9) ? -.15 : .1 + (v - .5) * .3 });
    cord(M, [f(.5, .03, .02), f(.5, .3, .035), f(.5, .7, .035), f(.5, .97, .02)], .03, tr, { seg: 5, fl: .7, open: 1 });
    if (M.low) M.ball(...f(.5, .5, .05), .13, .13, .09, em, { seg: 7, ring: 3 }); else { for (const c of [.66, .8]) drape(M, [0, .25, .5, .75, 1], 1, (u, v) => { const q = .12 + u * .76; return f(q, c + .075 * (1 - Math.abs(u - .5) * 2) - v * .05, .016); }, em, { th: .02, sub: 1 }); for (const c of [.2, .34]) drape(M, [0, .25, .5, .75, 1], 1, (u, v) => { const q = .12 + u * .76; return f(q, c - .075 * (1 - Math.abs(u - .5) * 2) - v * .05, .016); }, em, { th: .02, sub: 1 }); }
    const c = f(.5, .5, 0); form(M, [[.16, .012], [.148, .075], [.1, .13], [.045, .15], [.035, .2], [.02, .205]].map(q => [q[0] + c[2], q[1], q[1], c[0], c[1]]), C.GO, { ax: 'z', seg: 10, lo: [0, 2, 5] }); rich(M, () => { for (const u of [.03, .97]) for (const v of [.1, .3, .5, .7, .9]) { const p = f(u, v, .008); thin(M, .4, () => M.ball(...p, .016, .016, .012, C.GO, { seg: 5, ring: 3 })); } }); };

  /* cape: wide folds, another colour inside, a rolled edge around the neck, two clasps */
  const cape = (M, B, col, len = 1, w = .8, trim) => { M.raw(() => { M.on(B[4], [0, 1.814, -.185]); const L = 1.42 * len, W = w * .84, n = M.hi ? 1 : .7;
      drape(M, [0, .05, .22, .4, .6, .78, .95, 1], trim ? [0, .14, .36, .6, .8, M.low ? .87 : .94, 1] : [0, .16, .4, .66, .88, 1], (u, v) => { const k = (u - .5) * 2, h = .3 + (W - .3) * Math.pow(v, .75), f = Math.cos(k * 8 + .5) * .055 * n * Math.pow(v, .7) + (M.hi ? Math.cos(k * 19 + v * 2) * .016 * v : 0); return [k * h + Math.sin(k * 8) * .02 * v, 1.845 - v * L + k * k * .03 * v, -.2 - v * .2 - (1 - k * k) * .07 + f + Math.pow(Math.abs(k), 3) * .17 * (1 - v * .7)]; }, (u, v) => trim && (v > (M.low ? .87 : .94) || u < .05 || u > .95) ? C.GO : col, { th: .024, in: col === C.P ? C.PD : trim ? C.P : C.PD, out: [0, 0, -1], sh: (u, v, s) => (Math.cos((u - .5) * 16 + .5) * -.42 * Math.pow(v, .5) - (v < .15 ? .3 : 0)) * (s > 0 ? 1 : -1), sub: 2 });
      M.on(B[0]); form(M, [[1.9, .185, .175, 0, -.03], [1.885, .235, .205, 0, -.035], [1.84, .29, .225, 0, -.035], [1.8, .3, .22, 0, -.03], [1.785, .25, .19, 0, -.03]], col, { seg: 11, open: steps([.75, .7, .68, .7, .75]), fold: (y, a) => .04 * Math.cos(a * 5 + y * 60), lo: [0, 2, 4] }); for (const s of [-1, 1]) M.ball(.215 * s, 1.83, .15, .036, .036, .026, trim ? C.GO : C.ST, { seg: 7, ring: 4 }); rich(M, () => { for (let i = 0; i < 9; i++) { const t = i / 8, x = -.2 + .4 * t; thin(M, .3, () => M.ball(x, 1.825 - Math.sin(t * 3.14) * .05, .165 + Math.sin(t * 3.14) * .075, .013, .011, .013, C.GO, { seg: 4, ring: 3 })); } }); }); };

  /* a bent bow of wood and horn. His left hand holds the middle, the string runs behind it */
  const bow = (M, B, col = C.WO, k = 1) => M.raw(() => { M.on(B[2], [.325, 1.7, 0]); const P = [], R2 = [], n = M.low ? 6 : 10; for (let i = 0; i <= n; i++) { const t = i / n * 2 - 1, a = Math.abs(t); P.push([.385, 1.05 + (.34 * Math.pow(a, 1.7) - (a > .78 ? Math.pow((a - .78) / .22, 1.5) * .13 : 0)) * k, .06 + t * .93 * k]); R2.push(.034 - .02 * a + (a < .12 ? .01 : 0)); }
    cord(M, P, R2, (i) => i < 1 || i > n - 1 ? C.CL : col, { seg: 6, fl: 1.45, side: [1, 0, 0], keep: 1, sub: 2 }); mid(M, () => cord(M, [[.385, 1.052, -.05], [.385, 1.05, .06], [.385, 1.052, .17]], .044, C.LE, { seg: 6, fl: 1.2, side: [1, 0, 0] })); thin(M, 0, () => M.tube(P[0], P[n], .009, .009, C.WH, { seg: 3, open: 1 })); });
  const quiver = (M, B) => M.body(() => M.put([-.1, 1.42, -.27], [-.18, 0, .42], () => { form(M, [[.3, .085, .06], [.285, .096, .07], [.24, .092, .066], [0, .084, .06], [-.3, .068, .048], [-.33, .04, .03]], i => i < 2 ? C.GO : i > 3.6 ? C.LT : C.LE, { seg: 8, lo: [0, 3, 5] }); for (const [x, z, h] of M.low ? [[0, 0, 0]] : [[-.045, .02, .02], [.045, .015, -.01], [0, -.03, .04], [.012, .035, -.02]]) { M.tube([x, .2, z], [x * 1.2, .5 + h, z], .011, .011, C.WO, { seg: 3, open: 1 }); for (const a of M.low ? [0] : [0, 2.1, 4.2]) M.put([x * 1.2, .46 + h, z], [0, a, 0], () => M.box(.026, 0, 0, .05, .15, .008, a ? C.CL : C.PL, { tx: .5 })); } }));

  /* ---------- the horse: chest, belly and haunches in one skin, a bent neck, knees, hooves, mane and tail in locks. No eyes, no mouth ---------- */
  const horse = (M, o = {}) => {
    const c = o.c === undefined ? C.HO : o.c, m = C.MA, sad = o.saddle === undefined ? C.P : o.saddle;
    M.on(7); form(M, [[-1.16, .04, .07, 0, 1.52], [-1.12, .2, .24, 0, 1.45], [-.98, .345, .36, 0, 1.42], [-.76, .43, .45, 0, 1.4], [-.48, .41, .43, 0, 1.4], [-.15, .43, .45, 0, 1.33], [.2, .435, .47, 0, 1.31], [.5, .41, .47, 0, 1.35], [.76, .37, .44, 0, 1.4], [.95, .26, .33, 0, 1.44], [1.06, .1, .15, 0, 1.47], [1.08, .02, .04, 0, 1.47]], c, { ax: 'z', seg: 10, lo: [0, 2, 3, 6, 8, 10, 11], sh: (i, u) => (u > .36 && u < .64 ? -.45 : 0) + (i > 3.6 && i < 5 ? -.2 : 0) + (i > 7 && i < 8.4 ? .15 : 0) });
    mid(M, () => { for (const s of [-1, 1]) M.ball(.2 * s, 1.36, .84, .17, .25, .22, c, { seg: 7, ring: 5 }); });
    [[8, .23, .66, 1], [9, -.23, .66, 1], [10, .25, -.72, 0], [11, -.25, -.72, 0]].forEach(([b, x, z, f]) => { M.on(b, [x, 1.12, z]); const sk = y => o.sock && y < .46 ? C.WH : c; // front: forearm, knee, cannon. Behind: thigh, hock set back
      form(M, f ? [[1.4, .13, .17, x, z], [1.2, .16, .2, x, z], [.98, .125, .155, x, z], [.78, .088, .105, x, z + .01], [.65, .08, .092, x, z + .015], [.58, .084, .098, x, z + .02], [.5, .06, .07, x, z + .012], [.32, .05, .06, x, z + .006], [.2, .066, .078, x, z + .01], [.14, .058, .066, x, z + .02], [.12, .07, .08, x, z + .03]] : [[1.42, .15, .24, x, z], [1.2, .17, .26, x, z + .02], [.98, .135, .19, x, z], [.8, .09, .12, x, z - .05], [.68, .078, .1, x, z - .09], [.6, .074, .092, x, z - .085], [.5, .058, .07, x, z - .07], [.32, .052, .06, x, z - .035], [.2, .068, .08, x, z - .005], [.14, .06, .068, x, z + .005], [.12, .072, .082, x, z + .012]], i => sk(i > 5.6 ? .3 : 1), { seg: 8, lo: [0, 1, 3, 5, 7, 10] });
      form(M, [[.125, .072, .084, x, z + (f ? .03 : .012)], [.02, .1, .125, x, z + (f ? .045 : .03)], [0, .1, .125, x, z + (f ? .045 : .03)]], C.IN, { seg: 8, cap: 3, hard: 1 }); });
    M.on(12, [0, 1.5, .72]); cord(M, [[0, 1.36, .6], [0, 1.62, .86], [0, 1.94, 1.08], [0, 2.2, 1.18], [0, 2.38, 1.2]], [.235, .2, .152, .128, .1], c, { seg: 9, fl: 1.62, side: [1, 0, 0], sh: (i, u) => u > .55 && u < .95 ? -.2 : .05 });
    cord(M, [[0, 2.42, 1.08], [0, 2.38, 1.2], [0, 2.29, 1.4], [0, 2.17, 1.6], [0, 2.06, 1.79], [0, 1.99, 1.92], [0, 1.96, 1.965]], [.06, .125, .142, .108, .088, .084, .04], i => o.sock && i > 4.2 ? C.WH : c, { seg: 9, fl: 1.22, side: [1, 0, 0], keep: !M.low, sh: (i, u) => u > .5 && i > .5 && i < 3 ? -.25 : 0 }); mid(M, () => { for (const s of [-1, 1]) M.ball(.075 * s, 2.23, 1.36, .07, .13, .13, c, { seg: 7, ring: 5 }); });
    for (const s of [-1, 1]) M.put([.075 * s, 2.47, 1.13], [-.25, 0, -.2 * s], () => { cord(M, [[0, -.04, 0], [0, .07, 0], [.006 * s, .2, .01]], [.04, .05, .005], c, { seg: 5, fl: .55, side: [1, 0, 0] }); });
    /* bridle, bit rings and reins */
    for (const [a, b, r] of [[[0, 2.12, 1.68], [0, 2.09, 1.735], .108], [[0, 2.33, 1.28], [0, 2.3, 1.33], .148]]) mid(M, () => M.tube(a, b, r, r * .96, C.LE, { seg: 8, open: 1, fl: 1.24 })); for (const s of [-1, 1]) { mid(M, () => { M.tube([.12 * s, 2.36, 1.26], [.106 * s, 2.13, 1.7], .016, .016, C.LE, { seg: 4 }); M.ball(.11 * s, 2.11, 1.71, .03, .03, .03, C.GO, { seg: 6, ring: 4 }); }); cord(M, [[.112 * s, 2.1, 1.7], [.17 * s, 1.92, 1.2], [.2 * s, 1.96, .42]], .016, C.LE, { seg: 4, open: 1 }); }
    /* mane: locks that fall to one side, a forelock */
    const K = M.hi ? 14 : M.low ? 4 : 7, crest = t => [0, 1.66 + t * .8, .62 + t * .5 - Math.pow(1 - t, 2) * .08]; for (let i = 0; i < K; i++) { const t = (i + .3) / K, p = crest(t), w = .95 / K, g = Math.sin(i * 2.7) * .04; cord(M, [[0, p[1] + .02, p[2] - .02], [.1, p[1] + .05, p[2] - .07], [.19 + g * .3, p[1] - .09, p[2] - .09 + g], [.2, p[1] - .3 - g, p[2] - .05 + g]], [w * .45 + .03, w * .6 + .035, w * .5 + .03, .006], m, { seg: 5, fl: .5, side: [0, .5, 1], keep: !M.low, sh: (q, u) => Math.sin(u * 13 + i) * .4 }); }
    cord(M, [[0, 2.48, 1.12], [.01, 2.5, 1.25], [.02, 2.4, 1.38], [.03, 2.28, 1.45]], [.05, .055, .04, .005], m, { seg: 5, fl: .5 });
    M.on(13, [0, 1.55, -1.08]); for (const [x, l, r] of M.hi ? [[0, 1, 1], [.07, .9, .7], [-.07, .86, .7], [.03, .74, .6], [-.04, .68, .6]] : [[0, 1, 1.25]]) cord(M, [[x * .3, 1.56, -1.08], [x * .7, 1.6, -1.24], [x, 1.42, -1.42], [x * 1.4, 1.42 - .42 * l, -1.5], [x * 1.3, 1.42 - .8 * l, -1.47], [x, 1.42 - 1.06 * l, -1.42]], [.05 * r, .075 * r, .105 * r, .11 * r, .07 * r, .006], m, { seg: 6, fl: .8, sh: (i, u) => Math.sin(u * 19 + i * 2) * .4 });
    /* blanket with a border, saddle with a high front and back, girth, breast strap, stirrups */
    M.on(7); const bl = (u, v) => { const a = (u - .5) * 3.5, r = 1 + .02 * Math.cos(v * 20); return [Math.sin(a) * .462 * r, 1.36 + Math.cos(a) * .47 * r - (Math.abs(a) > 1.4 ? (Math.abs(a) - 1.4) * .5 : 0), -.52 + v * .96]; };
    drape(M, [0, .06, .2, .35, .5, .65, .8, .94, 1], [0, .07, .5, .93, 1], bl, (u, v) => u < .06 || u > .94 || v < .07 || v > .93 ? C.GO : sad, { th: .03, in: C.PD, out: [0, 1, 0], sh: (u, v) => u < .15 || u > .85 ? .1 : -.1 }); mid(M, () => { for (const s of [0, 1]) for (let i = 0; i < 5; i++) { const p = bl(s ? .985 : .015, .1 + i * .2); M.tube([p[0], p[1], p[2]], [p[0], p[1] - .1, p[2]], .012, .024, C.GO, { seg: 4 }); } });
    form(M, [[-.46, .1, .05, 0, 1.96], [-.42, .24, .14, 0, 1.93], [-.32, .23, .07, 0, 1.87], [-.1, .19, .045, 0, 1.86], [.12, .18, .055, 0, 1.87], [.24, .15, .12, 0, 1.92], [.29, .05, .06, 0, 1.97]], C.LE, { ax: 'z', seg: 9, lo: [0, 1, 3, 5, 6], sh: i => i > .5 && i < 1.6 || i > 4.4 ? .4 : -.1 });
    mid(M, () => { M.tube([0, 1.33, .02], [0, 1.33, .1], .47, .47, C.LE, { seg: 12, open: 1, fl: 1.03 }); cord(M, [[-.43, 1.52, .36], [-.36, 1.42, .82], [0, 1.36, 1.09], [.36, 1.42, .82], [.43, 1.52, .36]], .026, C.LE, { seg: 4, fl: .5, open: 1, side: [0, 1, 0] }); M.ball(0, 1.36, 1.11, .045, .045, .03, C.GO, { seg: 7, ring: 4 }); }); for (const s of [-1, 1]) M.tube([.46 * s, 1.62, .04], [.535 * s, 1.1, .1], .015, .015, C.LE, { seg: 4 }).box(.55 * s, 1.0, .1, .09, .025, .15, C.ST);
  };
  /* a horse in cloth down to the knees, with a plate on its forehead */
  const caparison = (M, col = C.P) => {
    const f = (y, a) => y < 1.5 ? (1.5 - y) * .085 * Math.cos(a * (M.hi ? 13 : 7) + y) : 0; M.on(7);
    form(M, [[1.86, .12, .7, 0, -.05], [1.82, .3, .98, 0, -.04], [1.66, .45, 1.13, 0, -.03], [1.4, .52, 1.2, 0, -.02], [1.0, .565, 1.27], [.74, .59, 1.31], [.66, .6, 1.325], [.645, .56, 1.28]], i => i > 6 ? C.IN : i > 5 ? C.GO : col, { seg: 14, min: 10, lo: [0, 1, 2, 4, 5, 6], fold: f, deep: 12, warp: (p, a, i) => { const q = Math.pow(Math.pow(Math.abs(Math.sin(a)), 3.4) + Math.pow(Math.abs(Math.cos(a)), 3.4), -1 / 3.4); return [p[0] * q, p[1] + (i > 5.4 && !M.low ? Math.abs(Math.sin(a * 7)) * .05 : 0), (p[2] + .02) * (.94 + .06 * q) - .02]; } });
    mid(M, () => { for (const s of [-1, 1]) for (const z of [-.62, 0, .62]) M.put([.585 * s, 1.02, z], [0, 1.5708, .7854], () => M.box(0, 0, 0, .16, .16, .03, C.CL).box(0, 0, .02 * s, .09, .09, .03, C.GO)); });
    M.on(12, [0, 1.5, .72]); cord(M, [[0, 1.4, .56], [0, 1.64, .86], [0, 1.95, 1.09], [0, 2.22, 1.19], [0, 2.36, 1.2]], [.27, .235, .185, .158, .13], (i, u) => i > 3.4 ? C.GO : col, { seg: 9, fl: 1.62, side: [1, 0, 0], open: 1 }); cord(M, [[0, 2.5, 1.2], [0, 2.43, 1.4], [0, 2.3, 1.6], [0, 2.18, 1.78]], [.07, .1, .075, .05], C.ST, { seg: 7, fl: .55, side: [1, 0, 0] }); mid(M, () => M.ball(0, 2.46, 1.42, .03, .03, .03, C.GO, { seg: 6, ring: 4 }));
  };

  let red = false; // the red side wears helmets where blue wears a turban: its men are only the other team
  const mk = (id, act, fn) => { for (const k of ['leon', 'kaze', 'surgeon', 'camel', 'water'].includes(id) ? [0, 1] : [0]) { red = !!k; const M = new Mesh(); fn(M); const big = M.n > 150 && id !== 'solo' && id !== 'dragon'; let L = null; if (big) { L = new Mesh(); L.low = 1; fn(L); } R.model(id + (k ? '_r' : ''), M, ACT[act] === undefined ? act : ACT[act], L, big && (() => { red = !!k; const H = new Mesh(); H.hi = 1; fn(H); red = false; return H; })); } red = false; };

  /* a long robe down to the shins, and a strip of cloth that hangs from the belt in front */
  const robe = (M, col, hem, y1 = .27, w = 1) => M.body(() => form(M, [[1.13, .244, .185], [.95, .292 * w, .236 * w], [.7, .336 * w, .288 * w], [.5, .36 * w, .316 * w], [y1 + .07, .384 * w, .342 * w], [y1, .39 * w, .35 * w], [y1 - .004, .35 * w, .31 * w]], i => i > 5 ? C.IN : i > 4 ? hem : col, { seg: 13, lo: [0, 2, 4, 5, 6], fold: (y, a) => (1.13 - y) * .1 * Math.cos(a * (M.hi ? 8 : 6) + y * 1.2) }));
  const loin = (M, col, hem, w = .2, y1 = .62, z = .215) => M.body(() => drape(M, [0, .12, .5, .88, 1], [0, .4, .88, 1], (u, v) => [(u - .5) * w * (1 + v * .15), 1.12 - v * (1.12 - y1), z + v * .125 + Math.cos(u * 9 + 1) * .008 * v], (u, v) => v > .88 || u < .12 || u > .88 ? hem : col, { th: .016, in: C.PD }));

  /* ---------- infantry ---------- */
  mk('levy', 'thrust', M => { // a farmer: wide straw hat, linen smock, neckerchief, hay fork
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.TR, arms: 'pole', belt: C.P, buckle: C.PD, hem: C.P, nostrap: 1 }); under(M, C.HA);
    M.head(() => { form(M, hat([[2.52, .03], [2.505, .085], [2.43, .135], [2.33, .188], [2.285, .214], [2.25, .3], [2.195, .42], [2.186, .425], [2.215, .3], [2.24, .19]]), i => i > 7 ? C.TR : C.SW, { seg: 14, lo: [0, 1, 4, 7, 9], warp: (p, a, i) => i > 4.5 && i < 8.5 ? [p[0], p[1] + Math.sin(a * 2 + .6) * .022, p[2]] : p, sh: (i, u) => (i > 7 ? -.6 : 0) + (M.hi ? Math.sin(i * 9) * .22 : 0) }); form(M, hat([[2.36, .186], [2.285, .222]]), C.P, { seg: 12 }); });
    M.body(() => form(M, [[1.94, .165, .165], [1.88, .215, .195], [1.8, .29, .23], [1.72, .3, .245]], C.P, { seg: 10, fold: (y, a) => .04 * Math.cos(a * 5 + y * 30), warp: (p, a, i) => [p[0], p[1] - Math.pow(Math.max(0, Math.cos(a)), 5) * .16 * i / 3, p[2]] }));
    pole(M, 3, -.58, .34, -.1, 2.14, { len: 0 }); M.tube([-.58, 2.0, .34], [-.58, 2.2, .34], .05, .046, C.SD, { seg: 6 }); for (const x of [-1, 0, 1]) cord(M, [[-.58, 2.16, .34], [-.58 + x * .13, 2.26, .345], [-.58 + x * .16, 2.45, .36], [-.58 + x * .15, 2.74, .33]], [.034, .03, .024, .004], x ? C.SD : C.ST, { seg: 5 });
  });

  mk('sword', 'slash', M => { // mail, a coat in the colour of the army, round shield
    const B = person(M, { plate: C.SD, sl: C.SD, gl: C.LE, boot: C.LE, sheath: 1 }); nasal(M, B); round(M, B, .47); sword(M, B);
  });

  mk('spear', 'thrust', M => { // iron hat, padded coat, small shield, long spear
    const B = person(M, { arms: 'pole', gl: C.LE, sl: C.CL }); kettle(M, B);
    M.body(() => form(M, [[1.8, .24, .165], [1.72, .325, .197], [1.62, .34, .22], [1.45, .312, .218], [1.32, .275, .2], [1.25, .262, .19]], C.P, { seg: 13, k: 2.6, lo: [0, 2, 5], fold: (y, a) => .028 * Math.cos(a * (M.hi ? 13 : 6.5)), deep: 16 })); mid(M, () => M.body(() => { for (const s of [-1, 1]) cord(M, [[.24 * s, 1.75, -.13], [.255 * s, 1.81, .02], [.2 * s, 1.68, .2]], .035, C.LE, { seg: 4, fl: .4, side: [1, 0, 0], open: 1 }); }));
    disc(M, B, .44, .9, .4, .37); pole(M, 3, -.58, .34, -.4, 2.86, { tassel: 1, len: .62, w: .17 });
  });

  mk('shield', 'slash', M => { // the wall: plates in rows, tall curved shield, short sword
    const B = person(M, { plate: C.ST, trim: C.SD, pads: C.ST, gl: C.SD, sl: C.SD, leg: C.SD, sdy: .14, sheath: 1 }); galea(M, B); tower(M, B, .16, .06, 1.74, .66, 1.16); sword(M, B, .82, .16);
  });

  mk('axe', 'over', M => { // leather over the tunic, a fur on the shoulders, wild hair and beard, a broad axe
    const B = person(M, { plate: C.LE, trim: C.TR, sl: C.P, leg: C.CK, belt: C.LE, arms: 'two', wrap: C.LE, hem: C.PD }); hair(M, C.HA, { wild: 1 }); beard(M, C.HA);
    M.head(() => { form(M, hat([[2.265, .206], [2.25, .22], [2.205, .222], [2.19, .208]]), C.P, { seg: 12, hard: 1, lo: [1, 2] }); mid(M, () => { for (const s of [-1, 1]) cord(M, [[0, 2.225, -.235], [.05 * s, 2.13, -.32], [.09 * s, 1.95, -.33]], [.03, .034, .01], C.P, { seg: 4, fl: .3 }); }); });
    M.body(() => { form(M, [[1.93, .17, .165], [1.88, .25, .215], [1.8, .37, .27], [1.7, .43, .295], [1.6, .42, .285], [1.58, .35, .24]], C.TR, { seg: 14, k: 2.4, lo: [0, 2, 3, 5], fold: (y, a) => .05 * Math.cos(a * 7 + y * 20), warp: (p, a, i) => i > 3 ? [p[0], p[1] - Math.abs(Math.sin(a * 7 + 1)) * .05, p[2]] : p, sh: (i, u) => Math.sin(u * 70 + i * 3) * .3 }); mid(M, () => { for (let i = 0; i < (M.hi ? 22 : 9); i++) { const a = i / (M.hi ? 22 : 9) * TAU + .2, s = Math.sin(a), c = Math.cos(a); cord(M, [[s * .34, 1.77, c * .24], [s * .43, 1.7, c * .3], [s * .47, 1.57 - (i % 3) * .03, c * .32]], [.06, .055, .006], i % 3 ? C.TR : C.BO, { seg: 4, fl: .6 }); } }); });
    M.on(3, [-.4, 1.1, 0]).put([-.44, .78, .42], [.42, 0, .1], () => { cord(M, [[0, -.66, -.02], [0, -.2, .012], [0, .5, 0], [0, 1.1, -.012], [0, 1.6, 0]], [.044, .036, .034, .034, .036], C.WO, { seg: 6 }); mid(M, () => { for (const y of [-.1, .02, .14, .62, .74]) M.tube([0, y, 0], [0, y + .06, 0], .046, .046, C.LE, { seg: 6, open: 1 }); });
      M.box(0, 1.37, .01, .1, .28, .14, C.SD, { tx: .8 }); cut(M, [[1.5, .05], [1.54, .24], [1.72, .5, 1], [1.56, .62, 1], [1.36, .665, 1], [1.14, .62, 1], [.9, .47, 1], [1.05, .32], [1.24, .2], [1.25, .05]], .03, C.ST, { c: [1.36, .34], k: .7 }); cut(M, [[1.46, -.05], [1.45, -.2], [1.4, -.34], [1.33, -.2], [1.28, -.05]], .034, C.SD, { edge: C.ST }); rich(M, () => cord(M, [[.034, 1.42, .1], [.034, 1.5, .3], [.034, 1.36, .42], [.034, 1.24, .32], [.034, 1.34, .22]], .008, C.GO, { seg: 3, sub: 3 })); });
  });

  mk('knight', 'over', M => { // plates from head to foot, closed helmet, long sword for two hands
    const B = person(M, { nohead: 1, plate: C.ST, trim: C.GO, sl: C.ST, gl: C.ST, wrap: C.ST, leg: C.ST, boot: C.SD, pads: C.ST, belt: C.LE, arms: 'two', goldTrim: 1 }); greathelm(M, B, C.P); loin(M, C.P, C.GO, .2, .54, .235); cape(M, B, C.P, .92, .72, 1); sword(M, B, 1.78, .19, 1);
  });

  mk('archer', 'bow', M => { // hood with a cape over the shoulders, quiver on the back
    const B = person(M, { arms: 'aim', sl: C.CL, leg: C.CK, wrap: C.LE, hem: C.PD }); hood(M, B, C.P, C.IN, { hem: C.PD }); quiver(M, B); bow(M, B);
  });

  mk('crossbow', 'xbow', M => { // iron hat, leather jerkin, a crossbow with a steel bow
    const B = person(M, { arms: 'aim', sl: C.P, gl: C.LE, leg: C.CK, plate: C.LE, trim: C.P }); kettle(M, B, C.SD, C.PS, C.P);
    M.body(() => M.put([.2, 1.02, -.2], [.1, 0, -.22], () => { form(M, [[.16, .085, .055], [.14, .095, .062], [-.14, .085, .055], [-.17, .05, .03]], C.LE, { seg: 8 }); mid(M, () => { for (const x of [-.05, 0, .05]) M.tube([x, .1, 0], [x, .25, 0], .012, .012, C.WO, { seg: 3 }).box(x, .24, 0, .008, .07, .05, C.CL); }); }));
    M.on(3, [-.4, 1.1, 0]); const x = -.26; form(M, [[1.1, .034, .075, x, .115], [1.06, .042, .095, x, .115], [.86, .036, .07, x, .105], [.66, .034, .052, x, .1], [.3, .04, .056, x, .1], [.0, .042, .058, x, .1], [-.1, .034, .05, x, .1]], C.WO, { seg: 7, cap: 1, lo: [0, 2, 4, 6] });
    cord(M, [[x - .56, .24, .12], [x - .4, .1, .12], [x - .2, .015, .12], [x, -.015, .12], [x + .2, .015, .12], [x + .4, .1, .12], [x + .56, .24, .12]], [.014, .024, .032, .036, .032, .024, .014], C.ST, { seg: 6, fl: 1.4, keep: 1, side: [0, 1, 0] }); M.box(x, .0, .115, .11, .09, .13, C.SD);
    thin(M, 0, () => { for (const s of [-1, 1]) M.tube([x + s * .55, .235, .14], [x, .44, .155], .009, .009, C.WH, { seg: 3, open: 1 }); }); M.tube([x, .46, .165], [x, -.08, .165], .012, .012, C.WO, { seg: 4 }).tube([x, -.08, .165], [x, -.17, .165], .024, .003, C.ST, { seg: 4 }); mid(M, () => { cord(M, [[x - .05, -.1, .1], [x - .055, -.2, .1], [x, -.25, .1], [x + .055, -.2, .1], [x + .05, -.1, .1]], .012, C.SD, { seg: 4 }); cord(M, [[x, .72, .05], [x, .62, -.02], [x, .46, -.03]], [.012, .012, .01], C.SD, { seg: 4 }); });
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
      M.on(21, [1.05 * s, .58, z]); wheel(M, [1.06 * s, .58, z], .58, 1.5708 * s);
    }
    M.on(20, [0, 1.0, .15])
     .tube([0, 1.0, .15], [0, 1.5, -2.5], .15, .11, C.WO, { seg: 6 })
     .tube([0, 1.36, -2.62], [0, 1.66, -2.56], .26, .42, C.LE, { seg: 8 })
     .ball(0, 1.78, -2.55, .35, .32, .34, C.RO, { seg: 6, ring: 4 });
    for (const [x, z, y] of [[-1.9, .5, .5], [1.95, -.7, -.6]]) M.put([x, 0, z], [0, y, 0], () => {
      const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; };
      person(M, { t: C.CL, sl: C.CL, belt: C.P, leg: C.LE, nostrap: 1 });
      hair(M, C.HA); M.head(() => form(M, hat([[2.265, .206], [2.25, .222], [2.195, .224], [2.18, .208]]), C.P, { seg: 11, lo: [1, 2] }));
      M.on = k; M.hand = null;
    });
  });

  /* ---------- cavalry & animals ---------- */
  const rider = (M, o, fn, at = [0, 1.2, -.08]) => M.put(at, [0, 0, 0], () => { const B = person(M, Object.assign({ ride: 1 }, o)); fn(B); }, .94);

  mk('scout', 'slash', M => { // light rider: leather cap with a feather, curved sword
    horse(M, { sock: 1 }); rider(M, { sl: C.CL, leg: C.TR, boot: C.LE, hem: C.PD }, B => { under(M, C.HA);
      M.head(() => { form(M, hat([[2.47, .012], [2.455, .075], [2.4, .15], [2.31, .204], [2.22, .224], [2.18, .226]]), C.LE, { seg: 12, lo: [0, 2, 3, 5], sh: (i, u) => (Math.floor(u * 6) & 1) * .16 }); form(M, hat([[2.235, .222], [2.23, .238], [2.165, .24], [2.16, .226]]), C.P, { seg: 12, hard: 1, lo: [1, 2] }); cord(M, [[.2, 2.21, .04], [.24, 2.42, -.02], [.25, 2.62, -.14], [.22, 2.74, -.3]], [.014, .04, .046, .004], C.WH, { seg: 5, fl: .25, side: [0, .3, 1] }); });
      cape(M, B, C.P, .8, .74); sword(M, B, 1.22, .16, 0, { sabre: 1 }); disc(M, B, .5, .85, .32, .34); }); });

  mk('rider', 'slash', M => { // heavier rider: mail, plumed helmet, round shield
    horse(M, { sock: 1, saddle: C.PD }); rider(M, { sl: C.SD, leg: C.SD, plate: C.SD, pads: C.ST }, B => { nasal(M, B, C.P); cape(M, B, C.P, .8, .74); sword(M, B, 1.32, .17, 1, { sabre: 1 }); round(M, B, .42); }); });

  mk('lancer', 'lance', M => { horse(M); caparison(M);
    rider(M, { nohead: 1, plate: C.ST, trim: C.GO, sl: C.ST, gl: C.ST, wrap: C.ST, leg: C.ST, pads: C.ST, belt: C.LE, arms: 'pole', goldTrim: 1 }, B => { greathelm(M, B, C.P); disc(M, B, .54, .95, .36, .42);
      M.on(15, [-.62, .86, .3]); cord(M, [[-.62, -.38, .3], [-.62, .1, .3], [-.62, 1.6, .3], [-.62, 3.5, .3]], [.05, .066, .056, .03], (i, u) => i > 2.6 ? C.P : C.CL, { seg: 7, open: 1 }); mid(M, () => { for (let i = 0; i < 7; i++) cord(M, [[-.62, 1.0 + i * .36, .3], [-.62, 1.06 + i * .36, .3]], .06 - i * .0028, C.P, { seg: 7, open: 1 }); });
      form(M, [[.6, .07, .07, -.62, .3], [.5, .1, .1, -.62, .3], [.36, .2, .2, -.62, .3], [.31, .215, .215, -.62, .3], [.305, .19, .19, -.62, .3]], i => i > 3 ? C.SD : i > 2 ? C.GO : C.ST, { seg: 10, lo: [0, 2, 3, 4] }); M.put([-.62, 3.46, .3], [0, .75, 0], () => { M.tube([0, -.04, 0], [0, .12, 0], .046, .03, C.GO, { seg: 6 }); blade(M, .08, .56, .15, { leaf: .4, taper: .3, tip: .5, th: .024 }); }); }); });

  mk('harcher', 'bow', M => { // a hat with a fur brim, a short bent bow
    horse(M, { saddle: C.LE }); rider(M, { arms: 'aim', leg: C.TR, boot: C.LE, belt: C.LE, hem: C.GO }, B => { under(M, C.HA);
      M.head(() => { form(M, hat([[2.6, .012], [2.58, .05], [2.48, .13], [2.36, .19], [2.27, .215]]), C.P, { seg: 10, sh: (i, u) => (Math.floor(u * 5) & 1) * .22 - .1 }); form(M, hat([[2.33, .2], [2.32, .25], [2.27, .275], [2.21, .262], [2.18, .222]]), C.TR, { seg: 13, lo: [0, 2, 4], fold: (y, a) => .035 * Math.sin(a * 11 + y * 30), sh: (i, u) => Math.sin(u * 60) * .3 }); M.ball(0, 2.62, -.008, .032, .032, .032, C.GO, { seg: 6, ring: 4 }); });
      quiver(M, B); bow(M, B, C.LE, .85); }); });

  mk('elephant', 'stomp', M => { const e = C.EL, d = C.ED;
    M.on(7); form(M, [[-2.12, .06, .1, 0, 2.62], [-2.02, .62, .72, 0, 2.5], [-1.6, 1.08, 1.12, 0, 2.42], [-.9, 1.3, 1.26, 0, 2.42], [-.1, 1.36, 1.24, 0, 2.38], [.7, 1.28, 1.2, 0, 2.46], [1.3, 1.02, 1.08, 0, 2.6], [1.75, .72, .8, 0, 2.74], [1.95, .3, .4, 0, 2.8]], e, { ax: 'z', seg: 13, sh: (i, u) => (u > .34 && u < .66 ? -.4 : 0) + (M.hi ? Math.sin(i * 11 + u * 30) * Math.sin(i * 5 - u * 60) * .12 : 0) });
    [[8, .74, 1.05, 1], [9, -.74, 1.05, 1], [10, .78, -1.25, 0], [11, -.78, -1.25, 0]].forEach(([b, x, z, f]) => { M.on(b, [x, 2.1, z]); form(M, [[2.7, .4, .5, x, z], [2.2, .52, .6, x, z], [1.6, .47, .52, x, z + (f ? .04 : .06)], [1.1, .4, .42, x, z + (f ? .05 : .02)], [.7, .37, .39, x, z + (f ? .02 : -.05)], [.3, .4, .42, x, z], [.08, .46, .5, x, z + .03], [0, .47, .51, x, z + .03]], e, { seg: 9, fold: M.hi ? (y, a) => .022 * Math.sin(y * 26 + Math.sin(a * 3) * 1.5) : null, sh: i => i > 5.5 ? -.3 : i < 1 ? -.2 : 0 }); for (const a of [-.62, -.2, .2, .62]) M.ball(x + Math.sin(a) * .43, .1, z + .03 + Math.cos(a) * .47, .1, .1, .06, C.CL, { seg: 6, ring: 3 }); });
    M.on(13, [0, 2.6, -2]); cord(M, [[0, 2.8, -2.0], [0, 2.55, -2.2], [0, 1.9, -2.32], [0, 1.45, -2.3]], [.12, .08, .05, .04], d, { seg: 6 }); cord(M, [[0, 1.5, -2.3], [.02, 1.3, -2.32], [0, 1.02, -2.28]], [.05, .1, .008], C.MA, { seg: 6 });
    /* the head: high forehead, a plate of cloth and brass on it, tusks with bands. No eyes */
    M.on(12, [0, 2.9, 1.4]); form(M, [[1.35, .7, .8, 0, 3.05], [1.7, .82, 1.0, 0, 3.2], [2.1, .86, 1.04, 0, 3.24], [2.45, .78, .92, 0, 3.14], [2.75, .58, .66, 0, 2.98], [2.98, .4, .46, 0, 2.84], [3.1, .16, .2, 0, 2.8]], e, { ax: 'z', seg: 12, warp: (p, a) => { const q = Math.cos(a); return q > .3 ? [p[0], p[1] + (1 - Math.abs(Math.sin(a) * 2 - 1)) * (Math.abs(p[0]) > .1 ? .1 : 0), p[2]] : p; }, sh: (i, u) => u > .3 && u < .7 ? -.3 : 0 });
    form(M, [[2.0, .5, .24, 0, 4.06], [2.35, .5, .2, 0, 3.93], [2.72, .4, .16, 0, 3.58], [2.98, .26, .12, 0, 3.26], [3.1, .12, .05, 0, 3.08]], (i, u) => i > 3 || u > .2 && u < .8 ? C.GO : C.P, { ax: 'z', seg: 9 }); M.ball(0, 3.86, 2.62, .13, .13, .08, C.GO, { seg: 8, ring: 4 });
    for (const s of [-1, 1]) { cord(M, [[.4 * s, 2.72, 2.72], [.56 * s, 2.4, 3.12], [.62 * s, 2.18, 3.6], [.58 * s, 2.24, 4.0], [.5 * s, 2.46, 4.32]], [.15, .145, .12, .085, .012], C.CL, { seg: 7, sh: i => i > 2.5 ? .4 : -.1 }); cord(M, [[.545 * s, 2.43, 3.08], [.585 * s, 2.32, 3.25]], [.168, .16], C.GO, { seg: 7 }); }
    for (const s of [1, -1]) { M.on(s > 0 ? 23 : 24, [.85 * s, 3.3, 1.9]); drape(M, 4, 4, (u, v) => { const a = -.5 + u * 1.0, w = Math.sin(Math.min(1, v * 1.06 + .18) * 2.75); return [s * (.72 + u * 1.12 * (.55 + .45 * w)), 4.05 - v * 1.95 + u * .16 * (1 - v) - u * u * .1, 1.95 - u * .55 - Math.sin(u * 3.1) * .16 + Math.sin(v * 7 + u * 3) * .05]; }, e, { th: .07, in: d, out: [0, 0, 1], sh: (u, v, sd) => (u < .2 ? -.3 : 0) + Math.sin(v * 16 + u * 5) * .12 }); }
    M.on(22, [0, 2.9, 2.8]); cord(M, [[0, 2.98, 2.7], [0, 2.6, 3.05], [0, 2.1, 3.2], [0, 1.5, 3.24], [0, 1.0, 3.32], [0, .72, 3.5], [0, .68, 3.7]], [.42, .38, .32, .26, .21, .18, .14], e, { seg: 9, keep: 1, sub: 4, sh: M.hi ? i => Math.sin(i * 22) * .3 : i => i & 1 ? -.12 : .05 });
    /* a cloth with a border, and the wooden tower */
    M.on(7); const bl = (u, v) => { const a = (u - .5) * 3.3; return [Math.sin(a) * 1.44, 2.42 + Math.cos(a) * 1.33, -1.35 + v * 2.25]; }; drape(M, [0, .05, .2, .35, .5, .65, .8, .95, 1], [0, .06, .35, .65, .94, 1], bl, (u, v) => u < .05 || u > .95 || v < .06 || v > .94 ? C.GO : u > .2 && u < .8 ? C.P : C.PD, { th: .06, in: C.PD, out: [0, 1, 0] }); mid(M, () => { for (const e2 of [.985, .015]) for (let i = 0; i < 7; i++) { const p = bl(e2, .06 + i * .147); M.tube(p, [p[0], p[1] - .24, p[2]], .03, .06, C.GO, { seg: 5 }); } });
    for (const z of [-.95, .55]) M.tube([0, 2.4, z - .06], [0, 2.4, z + .06], 1.42, 1.42, C.LE, { seg: 12, open: 1 }); for (const [x, z, sx, sz] of [[0, .66, 1.8, .1], [0, -1.06, 1.8, .1], [.86, -.2, .1, 1.7], [-.86, -.2, .1, 1.7]]) { M.box(x, 4.3, z, sx, .9, sz, C.WO, { tx: sx > 1 ? 1.08 : 1, tz: sz > 1 ? 1.08 : 1 }); mid(M, () => { for (const y of [4.02, 4.3, 4.58]) M.box(x * 1.01, y, z + (z > 0 ? .012 : -.012) * (sx > 1 ? 1 : 0), sx * 1.03, .025, sz * 1.03, C.TR); }); } M.box(0, 3.88, -.2, 1.9, .1, 1.9, C.TR); for (const [x, z, a, b] of [[0, .76, 2.02, .16], [0, -1.16, 2.02, .16], [.96, -.2, .16, 2.02], [-.96, -.2, .16, 2.02]]) M.box(x, 4.8, z, a, .12, b, C.GO); for (const x of [-.95, .95]) for (const z of [.74, -1.14]) M.tube([x * .92, 3.85, z * .94], [x, 5.0, z], .07, .07, C.TR, { seg: 6 }).ball(x, 5.04, z, .09, .09, .09, C.GO, { seg: 6, ring: 4 });
    for (const s of [-1, 1]) M.put([.93 * s, 4.32, -.2], [0, 1.5708 * s, 0], () => discAt(M, .36)); for (const [x, z, y] of [[-.4, .1, .2], [.42, -.4, -.3]]) M.put([x, 4.1, z], [0, y, 0], () => { crew(M, .55); M.tube([-.3, .8, .4], [-.3, 2.95, .5], .036, .032, C.WO, { seg: 5 }); M.put([-.3, 2.9, .5], [.05, .7, 0], () => { M.tube([0, -.04, 0], [0, .12, 0], .05, .03, C.SD, { seg: 6 }); blade(M, .08, .44, .14, { leaf: .4, taper: .3, tip: .5, th: .022 }); }); }, .92);
  });
  const puff = (M, x, y, z, s = 1) => { M.ball(x, y + .14 * s, z, .16 * s, .14 * s, .16 * s, C.RO, { seg: 6, ring: 4 }).ball(x + .1 * s, y + .36 * s, z - .03, .2 * s, .17 * s, .18 * s, C.ST, { seg: 6, ring: 4 }).ball(x - .03 * s, y + .62 * s, z, .13 * s, .12 * s, .13 * s, C.RO, { seg: 5, ring: 4 }); };
  const flame = (M, x, y, z, s = 1) => { const q = M.ink; M.ink = 0; M.tube([x, y, z], [x, y + .16 * s, z], .07 * s, .13 * s, C.FI, { seg: 6 }).tube([x, y + .16 * s, z], [x + .03 * s, y + .52 * s, z], .13 * s, .01, C.FI, { seg: 6 }).tube([x, y + .02, z + .07 * s], [x, y + .3 * s, z + .09 * s], .07 * s, .01, C.GO, { seg: 5 }); M.ink = q; };
  const pot = (M, x, y, z, r = .22) => { form(M, [[r * 1.35, r * .5, r * .5, 0, 0], [r * 1.28, r * .62, r * .62], [r * 1.05, r * .48, r * .48], [r * .7, r * .74, r * .74], [r * .15, r, r], [-r * .5, r * .82, r * .82], [-r * .9, r * .42, r * .42]].map(q => [q[0] + y, q[1], q[2], x, z]), i => i < 1 ? C.TR : C.PO, { seg: 8, cap: 1, lo: [1, 2, 4, 6] }); };

  mk('javelin', 'slash', M => { // pointed hood, loose sleeves, oval shield with more javelins behind it
    const B = person(M, { sl: C.CL, leg: C.TR, boot: C.LE, arms: 'throw', hem: C.PD }); hood(M, B, C.TR, C.IN, { hem: C.P }); M.head(() => form(M, hat([[2.35, .182, .194, 0, -.04], [2.29, .218, .226, 0, -.026]]), C.P, { seg: 12, open: () => .3 }));
    disc(M, B, .44, .92, .42, .42, { oval: 1.38 }); for (const [x, r] of [[.2, -.1], [.62, .12]]) { M.tube([x, .02, .32], [x + r, 2.24, .18], .024, .024, C.WO, { seg: 5 }); M.put([x + r, 2.2, .18], [-.06, .6, -r * .45], () => { M.tube([0, -.03, 0], [0, .1, 0], .036, .022, C.SD, { seg: 5 }); blade(M, .06, .34, .1, { leaf: .35, taper: .3, tip: .5, th: .018 }); }); }
    M.on(3, [-.4, 1.1, 0]).put([-.7, 1.5, -.1], [1.475, 0, 0], () => { M.tube([0, -1.1, 0], [0, 1.1, 0], .026, .024, C.WO, { seg: 5 }).tube([0, -.12, 0], [0, .14, 0], .036, .036, C.P, { seg: 6 }).tube([0, 1.05, 0], [0, 1.2, 0], .04, .024, C.SD, { seg: 5 }); blade(M, 1.16, .42, .11, { leaf: .35, taper: .3, tip: .5, th: .02 }); });
  });

  mk('pike', 'thrust', M => { // stiff linen armour, a high bronze helmet, a pike six steps long
    const B = person(M, { sl: C.CL, leg: C.TR, boot: C.LE, belt: C.LE, arms: 'pole', plate: C.CL, trim: C.P }); M.head(() => {
      form(M, hat([[2.7, .02, .03, 0, .1], [2.71, .06, .075, 0, .06], [2.66, .1, .13, 0, .02], [2.55, .13, .17, 0, -.03], [2.42, .17, .2, 0, -.03], [2.3, .212, .232, 0, -.014], [2.2, .228, .242]]), C.BR, { seg: 12, lo: [0, 2, 4, 6], sh: i => i > 4 && i < 5 ? -.3 : 0 }); form(M, hat([[2.235, .226], [2.228, .242], [2.165, .25], [2.155, .228]]), C.GO, { seg: 12, hard: 1, lo: [1, 2], sh: i => i > 2.4 ? -.5 : .2 });
      for (const s of [-1, 1]) form(M, hat([[2.18, .226, .232], [2.07, .224, .244], [1.98, .2, .236], [1.93, .17, .2]]), C.BR, { seg: 3, a0: s > 0 ? .55 : -1.55, a1: s > 0 ? 1.55 : -.55, two: 1, th: .016, in: C.IN }); form(M, hat([[2.17, .228], [2.05, .245], [1.93, .275, .27, 0, -.02], [1.925, .25, .24]]), i => i > 2 ? C.IN : C.BR, { seg: 8, a0: 1.6, a1: TAU - 1.6 }); });
    disc(M, B, .46, .95, .38, .42, { rim: C.BR }); pole(M, 3, -.58, .34, -.42, 6.6, { len: .62, w: .15, r: .038, metal: C.BR, tassel: 1 });
  });
  /* the camel, with or without a rider: deep chest, thin legs with thick knees, a neck like a bow, shaggy throat. hz: where the hump is */
  const camelBody = (M, hz = -.66) => { const c = C.CA, d = C.TR;
    M.on(7); form(M, [[-1.18, .05, .1, 0, 1.86], [-1.1, .24, .3, 0, 1.8], [-.86, .37, .42, 0, 1.8], [-.5, .42, .44, 0, 1.82], [0, .44, .47, 0, 1.76], [.42, .43, .52, 0, 1.72], [.74, .37, .5, 0, 1.76], [.95, .25, .36, 0, 1.82], [1.06, .08, .12, 0, 1.84]], c, { ax: 'z', seg: 10, sh: (i, u) => u > .36 && u < .64 ? -.45 : 0 });
    form(M, [[2.86, .03, .05, 0, hz - .02], [2.8, .12, .16, 0, hz], [2.62, .21, .28, 0, hz], [2.4, .29, .4, 0, hz], [2.1, .34, .5, 0, hz]], i => i < 1.6 ? d : c, { seg: 9, fold: (y, a) => y > 2.5 ? .06 * Math.cos(a * 6) : 0 });
    [[8, .23, .68, 1], [9, -.23, .68, 1], [10, .25, -.78, 0], [11, -.25, -.78, 0]].forEach(([b, x, z, f]) => { M.on(b, [x, 1.55, z]); form(M, [[1.92, .14, f ? .2 : .26, x, z], [1.6, .15, f ? .18 : .24, x, z], [1.25, .1, .13, x, z + (f ? .01 : -.02)], [.98, .076, .09, x, z + (f ? .03 : -.05)], [.84, .1, .115, x, z + (f ? .045 : -.05)], [.72, .066, .076, x, z + (f ? .03 : -.04)], [.4, .056, .064, x, z + .0], [.18, .066, .076, x, z + .02], [.12, .09, .12, x, z + .05], [.03, .135, .19, x, z + .07], [0, .13, .18, x, z + .07]], i => i > 8 ? d : c, { seg: 8, lo: [0, 1, 3, 4, 6, 9, 10], sh: i => i > 3.5 && i < 4.5 ? -.3 : 0 }); });
    M.on(12, [0, 1.8, .86]); cord(M, [[0, 1.86, .74], [0, 1.6, 1.12], [0, 1.58, 1.42], [0, 1.9, 1.6], [0, 2.35, 1.62], [0, 2.7, 1.62], [0, 2.9, 1.66]], [.3, .235, .19, .16, .14, .132, .125], c, { seg: 9, fl: 1.35, side: [1, 0, 0], keep: 1, sh: (i, u) => u > .5 ? -.15 : 0 });
    cord(M, [[0, 2.98, 1.52], [0, 2.98, 1.66], [0, 2.96, 1.86], [0, 2.86, 2.08], [0, 2.78, 2.26], [0, 2.74, 2.35]], [.06, .13, .142, .11, .1, .05], i => i > 3.6 ? d : c, { seg: 8, fl: 1.12, side: [1, 0, 0] });
    for (let i = 0; i < (M.hi ? 9 : M.low ? 3 : 5); i++) { const t = i / (M.hi ? 8 : M.low ? 2 : 4); cord(M, [[0, 1.5 + t * .8, 1.62 + t * .1], [.02, 1.36 + t * .8, 1.8 + t * .02], [0, 1.16 + t * .84, 1.8]], [.1, .075, .006], d, { seg: 5, fl: .6, sh: (q, u) => Math.sin(u * 14) * .35 }); } form(M, hat([[3.14, .05, .08, 0, 1.68], [3.1, .1, .14, 0, 1.68], [3.02, .12, .16, 0, 1.66]]), d, { seg: 7, fold: (y, a) => .1 * Math.cos(a * 5) });
    for (const s of [-1, 1]) cord(M, [[.1 * s, 3.02, 1.6], [.19 * s, 3.1, 1.56], [.23 * s, 3.17, 1.5]], [.03, .045, .005], c, { seg: 5, fl: .6 }); M.on(13, [0, 1.95, -1.16]); cord(M, [[0, 1.98, -1.12], [0, 1.7, -1.28], [0, 1.35, -1.33]], [.06, .045, .035], c, { seg: 5 }); cord(M, [[0, 1.4, -1.33], [.02, 1.22, -1.36], [0, .98, -1.32]], [.04, .085, .006], d, { seg: 5 });
    M.on(12, [0, 1.8, .86]); M.tube([0, 2.86, 2.06], [0, 2.83, 2.12], .128, .124, C.P, { seg: 8, open: 1, fl: 1.12 }); mid(M, () => M.tube([0, 2.4, 1.62], [0, 2.52, 1.62], .162, .158, C.P, { seg: 8, open: 1, fl: 1.35 }).ball(0, 2.34, 1.84, .045, .08, .045, C.GO, { seg: 6, ring: 4 })); };
  mk('camel', 'lance', M => { camelBody(M); for (const s of [-1, 1]) cord(M, [[.13 * s, 2.84, 2.08], [.2 * s, 2.4, 1.2], [.24 * s, 2.36, .46]], .015, C.LE, { seg: 4, open: 1 });
    M.on(7); const bl = (u, v) => { const a = (u - .5) * 3.7; return [Math.sin(a) * .5, 1.78 + Math.cos(a) * .47 - (Math.abs(a) > 1.4 ? (Math.abs(a) - 1.4) * 1.1 : 0), -.46 + v * .94]; }; drape(M, [0, .03, .1, .22, .5, .78, .9, .97, 1], [0, .06, .5, .94, 1], bl, (u, v) => u < .03 || u > .97 || v < .06 || v > .94 ? C.GO : u < .1 || u > .9 ? C.PD : C.P, { th: .03, in: C.PD, out: [0, 1, 0] }); mid(M, () => { for (const e of [.985, .015]) for (let i = 0; i < 5; i++) { const p = bl(e, .1 + i * .2); M.tube(p, [p[0], p[1] - .11, p[2]], .012, .024, C.GO, { seg: 4 }); } });
    form(M, [[-.4, .1, .06, 0, 2.42], [-.34, .24, .16, 0, 2.38], [-.2, .24, .08, 0, 2.3], [.1, .2, .07, 0, 2.29], [.3, .2, .12, 0, 2.34], [.4, .08, .1, 0, 2.44]], C.LE, { ax: 'z', seg: 9, sh: i => i < 1.6 || i > 3.6 ? .4 : -.1 }); M.tube([0, 1.76, .3], [0, 1.76, .38], .49, .49, C.LE, { seg: 11, open: 1, fl: 1.02 });
    rider(M, { t: C.CL, sl: C.CL, leg: C.CL, boot: C.LE, belt: C.P, arms: 'pole', hem: C.P, strap: C.P }, B => { if (red) cap(M); else { M.head(() => { form(M, hat([[2.42, .02], [2.405, .1], [2.35, .175], [2.25, .22], [2.12, .235], [1.99, .24, .236, 0, -.012], [1.86, .3, .262, 0, -.03], [1.72, .33, .28, 0, -.05]]), C.CL, { seg: 12, two: 1, th: .014, in: C.IN, open: steps([0, 0, .4, .85, .95, .95, .85, .8]), lo: [0, 2, 3, 5, 7], fold: (y, a) => y < 2.2 ? .03 * Math.cos(a * 8) * (2.3 - y) * 3 : 0 }); form(M, hat([[2.33, .192], [2.32, .222], [2.27, .232], [2.255, .215]]), C.P, { seg: 12, fold: (y, a) => .03 * Math.sin(a * 6 + y * 60), lo: [1, 2] }); }); }
      cape(M, B, C.P, .78, .74); disc(M, B, .5, .88, .34, .36); pole(M, 15, -.62, .3, -.5, 2.46, { grip: .86, len: .6, w: .16, tassel: 1 }); }, [0, 1.72, .04]);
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
    camelBody(M, -.1); M.on(7).box(0, 2.28, -.06, .92, .1, 1.24, C.P).box(0, 2.24, -.06, .97, .06, 1.3, C.GO);
    for (const s of [-1, 1]) { for (const [z, c] of [[.28, C.CL], [-.44, C.WO]]) form(M, [[2.34, .16, .16, .62 * s, z], [2.27, .1, .1, .62 * s, z], [2.18, .2, .24, .64 * s, z], [1.95, .31, .35, .68 * s, z], [1.62, .33, .37, .7 * s, z], [1.36, .24, .28, .68 * s, z], [1.3, .1, .12, .67 * s, z]], c, { seg: 9, fold: (y, a) => .04 * Math.cos(a * 5 + y * 9) }); cord(M, [[.3 * s, 2.32, -.08], [.72 * s, 2.2, -.08], [1.02 * s, 1.76, -.08], [.8 * s, 1.36, -.08]], .035, C.LE, { seg: 5 }); }
    M.tube([-.62, 2.5, .46], [.62, 2.5, .46], .19, .19, C.P, { seg: 10 }); for (const x of [-.63, -.3, .3, .63]) M.tube([x - .03, 2.5, .46], [x + .03, 2.5, .46], .2, .2, Math.abs(x) > .5 ? C.GO : C.PL, { seg: 10 });
  });

  mk('gunner', 'gun', M => { // long coat, tall felt cap that falls back, powder flasks across the chest, matchlock
    const B = person(M, { gl: C.LE, leg: C.CL, boot: C.LE, belt: C.CL, arms: 'pole', nostrap: 1, hem: C.GO }); under(M, C.HA); robe(M, C.P, C.GO, .36, .94);
    M.head(() => { form(M, hat([[2.82, .13, .15, 0, .01], [2.8, .175, .195, 0, .008], [2.6, .19, .21], [2.36, .205, .222], [2.3, .212, .23]]), C.CL, { seg: 12, sh: (i, u) => Math.sin(u * 38) * .14 }); form(M, hat([[2.33, .214], [2.32, .23], [2.2, .235], [2.19, .22]]), C.GO, { seg: 12, hard: 1, lo: [1, 2] }); drape(M, 2, 5, (u, v) => { const a = v * 2.1; return [(u - .5) * (.34 - v * .04), 2.82 - (1 - Math.cos(a)) * .34 - v * .28, -.12 - Math.sin(Math.min(a, 1.6)) * .22]; }, C.CL, { th: .03, out: [0, .4, -1], in: C.LI, sh: (u, v) => v > .8 ? -.2 : 0 }); M.tube([0, 2.24, .238], [0, 2.52, .222], .022, .016, C.P, { seg: 6 }); });
    M.body(() => { cord(M, [[-.22, 1.8, .12], [-.08, 1.58, .218], [.1, 1.38, .21], [.23, 1.22, .165]], .03, C.LE, { seg: 4, fl: .4, side: [.75, .66, 0], open: 1 }); mid(M, () => { for (let i = 0; i < 4; i++) { const t = (i + .5) / 4, p = lerp3([-.18, 1.74, .16], [.18, 1.28, .2], t); M.tube([p[0], p[1], p[2] + .035], [p[0], p[1] - .11, p[2] + .06], .022, .028, C.WO, { seg: 6 }).ball(p[0], p[1] + .006, p[2] + .034, .02, .016, .02, C.TR, { seg: 5, ring: 3 }); } }); }); loin(M, C.CL, C.GO, .15, .62, .225);
    M.on(3, [-.58, .9, .34]); form(M, [[.36, .04, .06, -.58, .18], [.4, .05, .1, -.58, .2], [.56, .044, .085, -.58, .26], [.74, .036, .05, -.58, .31], [1.0, .042, .058, -.58, .325], [1.6, .034, .042, -.58, .33], [2.3, .028, .034, -.58, .335]], C.WO, { seg: 7, cap: 1 }); M.tube([-.58, .92, .375], [-.58, 2.74, .375], .042, .036, C.SD, { seg: 7 }).tube([-.58, 2.66, .375], [-.58, 2.76, .375], .046, .056, C.BR, { seg: 7 }); for (const y of [1.3, 1.75, 2.2]) M.tube([-.58, y, .355], [-.58, y + .05, .355], .06, .06, C.BR, { seg: 7, open: 1 }); M.box(-.525, 1.0, .36, .03, .16, .1, C.BR); mid(M, () => cord(M, [[-.52, .94, .4], [-.5, 1.04, .46], [-.5, 1.1, .4]], .012, C.SD, { seg: 4 }));
    flame(M, -.5, 1.08, .4, .2); // lit match on the firearm (object only)
  });

  mk('wagon', 'siege', M => { // war wagon: iron-bound planks, wheels, shields, two crossbowmen
    M.on(25).box(0, .74, 0, 1.96, .16, 1.50, C.TR);
    for (const z of [.72, -.72]) for (const x of [-.56, .56]) wheel(M, [x, .5, z], .52, z > 0 ? 0 : 3.1416);
    for (let i = 0; i < 4; i++) { M.box(0, 1.0 + i * .30, .66, 1.94, .285, .12, C.WO); mid(M, () => tint(M, -.6, () => M.box(0, 1.148 + i * .30, .715, 1.94, .02, .02, C.TR))); } for (const x of [-.55, .05, .60]) M.box(x, 1.75, .715, .24, .13, .06, C.IN);
    for (const s of [-1, 1]) M.box(.9 * s, 1.42, .68, .15, 1.45, .20, C.TR).box(.92 * s, 1.05, -.02, .10, .50, 1.30, C.WO); M.box(0, 2.10, .66, 1.96, .10, .20, C.SD).box(0, .9, .74, 1.96, .07, .05, C.SD); mid(M, () => { for (const s of [-1, 1]) for (const y of [.95, 1.3, 1.65, 2.0]) M.ball(.9 * s, y, .79, .03, .03, .025, C.SD, { seg: 5, ring: 3 }); });
    for (const s of [-1, 1]) M.put([.44 * s, 1.24, .7], null, () => discAt(M, .32)); for (let i = 0; i <= 10; i++) M.ball(-1 + i * .2, .62 - Math.sin(i / 10 * 3.14) * .16, .98, .085, .06, .06, C.SD, { seg: 5, ring: 3 });
    for (const [x, y] of [[-.46, .1], [.44, -.12]]) M.put([x, .78, -.08], [0, y, 0], () => { crew(M, .45); form(M, [[1.18, .03, .05, 0, .02], [.7, .034, .045], [-.1, .035, .05]].map(q => [q[0] - .0, q[1], q[2], -.24, 1.16]), C.WO, { ax: 'z', seg: 6, cap: 1 }); cord(M, [[-.24 - .46, 1.18, .88], [-.24 - .2, 1.18, 1.06], [-.24, 1.18, 1.1], [-.24 + .2, 1.18, 1.06], [-.24 + .46, 1.18, .88]], [.016, .03, .036, .03, .016], C.ST, { seg: 5, keep: 1 }); }, .9);
    M.tube([.9, 1.9, .5], [.9, 3.5, .5], .05, .045, C.WO, { seg: 5 }).ball(.9, 3.54, .5, .09, .10, .09, C.GO, { seg: 6, ring: 3 }); M.on(19, [.9, 3.45, .5]).sheet(5, 2, (u, v) => [.9 + u * 1.15, 3.45 - v * .62 * (1 - u * .8) - u * .2, .5], C.P, .05);
  });

  mk('fire', 'over', M => { // leather apron, cloth wound around the head, a basket of smoke pots
    const B = person(M, { t: C.P, sl: C.P, gl: C.LE, leg: C.CK, boot: C.LE, belt: C.LE, nostrap: 1 }); hood(M, B, C.P, C.IN, { hem: C.PD });
    M.body(() => { drape(M, [0, .1, .5, .9, 1], [0, .08, .5, .94, 1], (u, v) => { const a = (u - .5) * (1.5 + v * .3), r = .235 + v * .15; return [Math.sin(a) * r, 1.66 - v * 1.08, Math.cos(a) * (.205 + v * .13) + .022]; }, (u, v) => u < .1 || u > .9 || v < .08 || v > .94 ? C.TR : C.LE, { th: .02, in: C.TR }); for (const s of [-1, 1]) cord(M, [[.13 * s, 1.66, .23], [.16 * s, 1.84, .1], [.12 * s, 1.82, -.12]], .02, C.LE, { seg: 4, fl: .5 }); M.box(0, .98, .315, .2, .13, .03, C.LT);
      form(M, [[1.62, .21, .21, 0, -.42], [1.6, .235, .235, 0, -.42], [1.5, .235, .235, 0, -.42], [1.1, .19, .19, 0, -.4], [1.05, .1, .1, 0, -.4]], (i, u) => i < 1.2 ? C.WO : C.SW, { seg: 10, sh: (i, u) => (Math.floor(i * 4) + Math.floor(u * 12)) & 1 ? -.35 : .15 }); for (const [x, z] of [[-.09, -.34], [.1, -.36], [0, -.52]]) pot(M, x, 1.63, z, .1); });
    M.on(3, [-.4, 1.1, 0]); pot(M, -.62, .98, .40, .2); puff(M, -.62, 1.22, .40, .8); M.on(4, [.4, 1.1, 0]); pot(M, .53, .92, .38, .16);
  });

  mk('scribe', 'slash', M => { // a man with a book, for the scenes of the story: long dark robe, hood, an open book in his left hand, a pen in his right hand
    const B = person(M, { t: C.CK, sl: C.CK, leg: C.CK, boot: C.LE, belt: C.P, hem: C.CK, strap: C.LE }); hood(M, B, C.CK, C.IN, { hem: C.P }); robe(M, C.CK, C.P, .2, 1.1);
    M.on(4, [.4, 1.1, 0]); M.put([.42, .98, .46], [.55, 0, 0], () => { M.box(0, 0, 0, .54, .045, .38, C.LE); for (const s of [-1, 1]) { M.box(.13 * s, .04, 0, .24, .045, .33, C.WH); if (!M.low) for (const z of [-.1, -.04, .02, .08]) M.box(.13 * s, .066, z, .17, .006, .013, C.IN); } });
    M.on(3, [-.4, 1.1, 0]); M.tube([-.53, .8, .42], [-.57, 1.16, .3], .011, .045, C.WH, { seg: 5 });
  });
  mk('surgeon', 'slash', M => { // long robe, wound turban (helm on red), medicine chest and bandages
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.CL, boot: C.LE, belt: C.P, hem: C.P, strap: C.LE }); turban(M, C.WH, C.P); beard(M, C.EL); robe(M, C.CL, C.P);
    M.body(() => { form(M, [[1.94, .16, .16], [1.87, .23, .2], [1.79, .33, .235], [1.72, .345, .235]], C.P, { seg: 11, fold: (y, a) => .04 * Math.cos(a * 6 + y * 24) }); M.box(0, 1.3, -.36, .5, .46, .24, C.WO); for (const y of [1.14, 1.46]) M.box(0, y, -.36, .52, .035, .26, C.SD); M.box(0, 1.54, -.36, .53, .06, .27, C.TR); mid(M, () => M.box(0, 1.42, -.485, .1, .1, .02, C.GO)); M.tube([-.27, 1.66, -.36], [.27, 1.66, -.36], .09, .09, C.WH, { seg: 9 }); for (const x of [-.16, .16]) M.tube([x - .015, 1.66, -.36], [x + .015, 1.66, -.36], .096, .096, C.P, { seg: 9 }); M.tube([.29, 1.18, -.34], [.29, 1.36, -.34], .05, .03, C.G2, { seg: 7 }).ball(.29, 1.39, -.34, .028, .028, .028, C.WO, { seg: 6, ring: 3 }); });
    M.on(3, [-.4, 1.1, 0]).tube([-.7, .82, .34], [-.5, .82, .37], .085, .085, C.WH, { seg: 9 }); drape(M, 1, 4, (u, v) => [-.66 + u * .13, .82 - v * .5, .43 + Math.sin(v * 5) * .05], C.WH, { th: .01 }); M.on(4, [.4, 1.1, 0]); form(M, [[1.12, .03, .03, .52, .34], [1.02, .035, .035, .52, .34], [.96, .09, .09, .52, .34], [.86, .11, .11, .52, .34], [.76, .07, .07, .52, .34]], i => i < 1 ? C.WO : C.G2, { seg: 8, cap: 1 });
  });

  mk('rocket', 'siege', M => { // rocket cart on two iron-rimmed wheels + crewman with lit torch (fire on torch only)
    for (const s of [-1, 1]) {
      M.on(21, [1.12 * s, .66, 0]); wheel(M, [1.16 * s, .66, 0], .66, 1.5708 * s);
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

  mk('sling', 'over', M => { // loose tunic, headband with tails, a bag of stones, a whirling sling
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.P, arms: 'throw', wrap: C.P, hem: C.P, strap: C.P }); hair(M, C.HA);
    M.head(() => { form(M, hat([[2.265, .206], [2.25, .222], [2.195, .224], [2.18, .208]]), C.P, { seg: 12, hard: 1, lo: [1, 2] }); for (const s of [-1, 1]) cord(M, [[0, 2.22, -.235], [.06 * s, 2.14, -.36], [.1 * s, 1.95, -.4]], [.034, .036, .012], C.P, { seg: 4, fl: .3 }); }); loin(M, C.P, C.PD, .17, .66);
    M.body(() => form(M, [[1.06, .04, .04, .27, .14], [1.03, .07, .06, .27, .14], [.93, .1, .09, .28, .15], [.84, .08, .07, .28, .15], [.81, .02, .02, .28, .15]], i => i < 1 ? C.LT : C.LE, { seg: 8 }));
    M.on(3, [-.4, 1.1, 0]); for (const [x, z] of [[-.03, .03], [.03, -.03]]) cord(M, [[-.7, 1.48, -.06], [-.75 + x, 1.78, -.2 + z], [-.74 + x, 2.06, -.44 + z]], .012, C.SW, { seg: 4 }); form(M, [[2.02, .02, .03, -.74, -.47], [2.05, .08, .11, -.74, -.47], [2.1, .1, .13, -.74, -.47]], C.LE, { seg: 7, two: 1, in: C.TR }); M.ball(-.74, 2.11, -.47, .065, .06, .07, C.RO, { seg: 6, ring: 4 });
  });

  mk('hook', 'thrust', M => { // quilted coat, iron cap, a long pole with point and hook
    const B = person(M, { t: C.P, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.LE, arms: 'pole', hem: C.CL, nostrap: 1 }); M.head(() => { form(M, hat([[2.44, .012], [2.425, .08], [2.37, .16], [2.29, .206], [2.21, .224], [2.18, .226]]), C.ST, { seg: 12, lo: [0, 2, 3, 5] }); form(M, hat([[2.235, .222], [2.228, .236], [2.17, .239], [2.16, .225]]), C.LE, { seg: 12, hard: 1, lo: [1, 2] }); cord(M, [[0, 2.22, .24], [0, 2.38, .16], [0, 2.455, -.01], [0, 2.38, -.18], [0, 2.22, -.255]], .017, C.SD, { seg: 4, fl: .7, open: 1, keep: 1, side: [1, 0, 0] }); curtain(M, C.PD); });
    M.body(() => { form(M, [[1.8, .24, .165], [1.72, .325, .197], [1.62, .34, .22], [1.45, .312, .218], [1.32, .275, .2], [1.25, .262, .19]], C.PD, { seg: 13, k: 2.6, lo: [0, 2, 5], fold: (y, a) => .028 * Math.cos(a * (M.hi ? 13 : 6.5)), deep: 16 }); });
    pole(M, 3, -.58, .34, -.3, 2.96, { len: .56, w: .12 }); M.put([-.58, 2.92, .34], null, () => { cut(M, [[-.02, .02], [.1, .03], [.12, .2], [.08, .36, 1], [-.02, .45, 1], [-.2, .47, 1], [-.12, .38], [-.03, .3], [.0, .18]], .02, C.ST, { c: [.05, .24], k: .6 }); cut(M, [[.06, -.02], [.03, -.16], [-.02, -.2, 1], [-.08, -.1, 1], [-.06, -.02]], .022, C.SD, { edge: C.ST }); });
  });

  mk('mantlet', 'siege', M => { // rolling wall of planks with iron straps, pushed by a soldier
    M.on(25); M.put([0, 1.28, .62], [-.16, 0, 0], () => { for (let i = 0; i < 6; i++) tint(M, i & 1 ? -.12 : .08, () => M.box(-1.085 + i * .434, (i % 3 - 1) * .02, 0, .425, 1.9, .15, C.WO)); for (const y of [-.66, .66]) { M.box(0, y, .09, 2.66, .15, .05, C.SD); mid(M, () => { for (let i = 0; i < 6; i++) M.ball(-1.085 + i * .434, y, .12, .035, .035, .025, C.GO, { seg: 5, ring: 3 }); }); } M.box(0, 0, -.12, 2.5, .14, .1, C.TR); M.put([0, 0, .08], null, () => discAt(M, .52)); });
    for (const s of [-1, 1]) { M.put([1.12 * s, .42, .2], [0, 1.5708 * s, 0], () => wheel(M, [0, 0, 0], .42, 0)); M.tube([.8 * s, .45, .50], [.6 * s, 1.00, -.90], .06, .06, C.WO, { seg: 6 }); } M.tube([-1.1, .42, .2], [1.1, .42, .2], .05, .05, C.SD, { seg: 6 });
    M.put([0, 0, -1.05], [0, 0, 0], () => { const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; }; const B = person(M, { t: C.P, sl: C.CL, belt: C.LE, leg: C.TR, boot: C.LE, nostrap: 1 }); M.head(() => { form(M, hat([[2.44, .012], [2.42, .085], [2.35, .17], [2.25, .216], [2.18, .226]]), C.LE, { seg: 11 }); curtain(M, C.PD); }); M.on = k; M.hand = null; });
  });

  mk('staker', 'over', M => { // leather apron, stakes on the back, iron-bound mallet
    const B = person(M, { t: C.P, sl: C.CL, leg: C.TR, boot: C.LE, belt: C.LE, nostrap: 1 }); under(M, C.HA); M.head(() => { form(M, hat([[2.43, .012], [2.415, .08], [2.36, .165], [2.28, .212], [2.22, .224]]), C.CL, { seg: 12, fold: (y, a) => .02 * Math.cos(a * 6 + y * 20) }); form(M, hat([[2.265, .218], [2.25, .238], [2.19, .24], [2.175, .222]]), C.P, { seg: 12, lo: [1, 2], fold: (y, a) => .02 * Math.sin(a * 5 + y * 50) }); });
    M.body(() => { drape(M, [0, .1, .5, .9, 1], [0, .08, .5, .94, 1], (u, v) => { const a = (u - .5) * (1.5 + v * .3), r = .235 + v * .15; return [Math.sin(a) * r, 1.6 - v * 1.0, Math.cos(a) * (.205 + v * .13) + .022]; }, (u, v) => u < .1 || u > .9 || v < .08 || v > .94 ? C.TR : C.LE, { th: .02, in: C.TR }); for (const s of [-1, 1]) cord(M, [[.13 * s, 1.6, .235], [.17 * s, 1.83, .1], [.14 * s, 1.8, -.12]], .02, C.LE, { seg: 4, fl: .5 }); for (const [x, r] of [[-.13, -.08], [0, .02], [.13, .1]]) { M.tube([x, .78, -.3], [x + r, 2.2, -.36], .045, .042, C.WO, { seg: 6 }).tube([x + r, 2.2, -.36], [x + r * 1.15, 2.46, -.372], .042, .004, C.SW, { seg: 6 }); } for (const y of [1.2, 1.7]) M.tube([-.24, y, -.33], [.27, y, -.35], .022, .022, C.LE, { seg: 5 }); });
    M.on(3, [-.4, 1.1, 0]).put([-.6, .8, .34], [.5, 0, .1], () => { cord(M, [[0, -.34, 0], [0, .1, .008], [0, .6, -.006], [0, 1.02, 0]], [.036, .034, .036, .04], C.WO, { seg: 6 }); form(M, [[-.37, .15, .16, 0, 1.12], [-.34, .185, .195, 0, 1.12], [-.1, .17, .18, 0, 1.12], [.1, .17, .18, 0, 1.12], [.34, .185, .195, 0, 1.12], [.37, .15, .16, 0, 1.12]], C.TR, { ax: 'z', seg: 9, cap: 1, capc: C.WO }); for (const z of [-.27, .22]) M.tube([0, 1.12, z], [0, 1.12, z + .06], .2, .2, C.SD, { seg: 9, open: 1 }); });
  });

  mk('water', 'slash', M => { // light robe, wrapped cloth head (helm on red), leather water skin, cup and bucket
    const B = person(M, { t: C.CL, sl: C.CL, leg: C.CL, boot: C.LE, belt: C.P, hem: C.P, strap: C.LE }); if (red) cap(M); else { under(M, C.HA); M.head(() => { form(M, hat([[2.44, .02], [2.425, .1], [2.37, .18], [2.28, .226], [2.2, .236]]), C.CL, { seg: 12, fold: (y, a) => .03 * Math.sin(a * 2 + y * 50) }); form(M, hat([[2.31, .222], [2.29, .248], [2.22, .25], [2.2, .23]]), C.P, { seg: 12, lo: [1, 2], fold: (y, a) => .03 * Math.sin(a * 4 + y * 50) }); }); M.raw(() => { M.on(B[3], [0, 1.86, 0]); drape(M, 2, 4, (u, v) => [(u - .5) * (.26 + v * .16), 2.2 - v * .5, -.23 - Math.sin(v * 2.4) * .06 + Math.cos(u * 6) * .012], C.CL, { th: .016, out: [0, 0, -1] }); }); } robe(M, C.CL, C.P);
    M.body(() => { form(M, [[1.72, .035, .035, .14, -.32], [1.66, .05, .05, .12, -.33], [1.6, .1, .09, .08, -.34], [1.46, .22, .15, 0, -.35], [1.22, .26, .18, -.03, -.35], [1.02, .18, .13, -.05, -.34], [.95, .05, .05, -.06, -.33]], i => i < 1 ? C.WO : C.LE, { seg: 10, fold: (y, a) => .03 * Math.sin(a * 4 + y * 20) }); });
    M.on(3, [-.4, 1.1, 0]); form(M, [[1.0, .1, .1, -.6, .38], [.99, .11, .11, -.6, .38], [.86, .085, .085, -.6, .38], [.8, .06, .06, -.6, .38]], C.WO, { seg: 9, two: 1, in: C.TR, cap: 3 }); M.tube([-.6, .955, .38], [-.6, .965, .38], .092, .092, C.PL, { seg: 9 }); M.on(4, [.4, 1.1, 0]); form(M, [[.72, .155, .155, .51, .32], [.7, .165, .165, .51, .32], [.42, .13, .13, .51, .32], [.4, .1, .1, .51, .32]], C.WO, { seg: 10, two: 1, in: C.TR, cap: 3 }); for (const y of [.62, .47]) M.tube([.51, y, .32], [.51, y + .035, .32], .163 - (.7 - y) * .1, .164 - (.7 - y) * .1, C.SD, { seg: 10, open: 1 }); M.tube([.51, .655, .32], [.51, .665, .32], .15, .15, C.PL, { seg: 10 }); cord(M, [[.355, .7, .32], [.4, .86, .32], [.51, .92, .32], [.62, .86, .32], [.665, .7, .32]], .012, C.SD, { seg: 4, keep: 1 });
  });

  /* ---------- outside the campaign: hidden men, riding guards, the great crossbow, pack horses ---------- */
  mk('ambush', 'slash', M => { // a hood and a long cloak of dry grass: a haystack with a sabre
    const B = person(M, { t: C.TR, sl: C.P, leg: C.TR, boot: C.LE, belt: C.P, hem: C.TR, nostrap: 1 }); hood(M, B, C.P, C.IN, { hem: C.SW });
    M.body(() => { strips(M, 1.2, .5, .29, .23, .2, 13, C.TR, C.SW, C.WO); strips(M, 1.52, .92, .33, .25, .16, 13, C.LT, C.SW, C.TR); strips(M, 1.84, 1.3, .27, .2, .26, 15, C.TR, C.SW, C.WO); });
    M.body(() => { for (let i = 0; i < (M.low ? 4 : 9); i++) { const a = 1.9 + i * (M.low ? .9 : .32), x = Math.sin(a) * .2, z = Math.cos(a) * .16 - .06; cord(M, [[x, 1.72, z], [x * 1.6, 2.1 + (i % 3) * .1, z * 1.5 - .06], [x * 2.6, 2.42 + (i * 7 % 4) * .09, z * 2.3 - .1]], [.026, .02, .003], i & 1 ? C.SW : C.LT, { seg: 4, fl: .5 }); } });
    M.head(() => { for (let i = 0; i < (M.low ? 3 : 6); i++) { const a = (i / 6 - .4) * 3.2 + 3.14, x = Math.sin(a) * .14, z = Math.cos(a) * .15 - .04; cord(M, [[x, 2.3, z], [x * 1.7, 2.52, z * 1.7], [x * 2.7, 2.66 + (i % 2) * .1, z * 2.8]], [.024, .018, .003], i & 1 ? C.LT : C.SW, { seg: 4, fl: .5 }); } });
    sword(M, B, 1.02, .16, 0, { sabre: 1 });
  });

  const guardsman = (M, B, y) => { nasal(M, B, C.P, C.PS, 1); tower(M, B, y ? .52 : .42, y ? .5 : .34, y ? 1.52 : 1.58, y ? .3 : .4, y ? .56 : .66, { point: 1, trim: C.GO }); sword(M, B, 1.3, .17, 1); };
  mk('mounted', 'slash', M => { // mail, a plume, a long pointed shield, and a second horse blanket for the night
    horse(M, { sock: 1, saddle: C.P }); M.on(7); M.tube([-.36, 1.8, -.6], [.36, 1.8, -.6], .15, .15, C.P, { seg: 9 }); for (const x of [-.24, .24]) M.tube([x - .03, 1.8, -.6], [x + .03, 1.8, -.6], .16, .16, C.LE, { seg: 9 });
    rider(M, { sl: C.SD, leg: C.SD, plate: C.SD, pads: C.ST, belt: C.LE, hem: C.GO }, B => guardsman(M, B, 1));
  });
  mk('landed', 'slash', M => { const B = person(M, { plate: C.SD, sl: C.SD, gl: C.LE, leg: C.CK, boot: C.LE, pads: C.ST, hem: C.GO, sheath: 1 }); cape(M, B, C.P, .62, .7); guardsman(M, B, 0); });

  mk('ballista', 'siege', M => { // two thick arms of wood and horn on a stand with small wheels, a long trough, and two men
    M.on(25); for (const s of [-1, 1]) { M.tube([.62 * s, .34, 1.0], [.16 * s, 1.35, .35], .085, .075, C.WO, { seg: 6 }).tube([.62 * s, .34, -.85], [.14 * s, 1.3, .1], .085, .075, C.WO, { seg: 6 }).box(.62 * s, .34, .08, .16, .16, 2.2, C.TR); M.box(.2 * s, 1.68, .62, .16, .82, .3, C.WO).box(.2 * s, 2.1, .62, .2, .08, .34, C.SD).box(.2 * s, 1.27, .62, .2, .08, .34, C.SD); }
    M.box(0, .36, .95, 1.3, .13, .15, C.TR).box(0, .36, -.75, 1.3, .13, .15, C.TR).tube([0, 1.0, .2], [0, 1.42, .2], .17, .15, C.SD, { seg: 8 });
    M.box(0, 1.52, -.2, .22, .15, 2.9, C.WO).box(0, 1.61, -.2, .1, .05, 2.8, C.LE); for (const z of [-1.3, -.5, .3]) M.box(0, 1.52, z, .25, .18, .08, C.SD); M.box(0, 2.18, .62, .74, .09, .2, C.P); diamond(M, 0, 2.18, .74, .17, .17, C.GO, .04);
    for (const s of [-1, 1]) { cord(M, [[.2 * s, 1.68, .66], [.62 * s, 1.7, .82], [1.12 * s, 1.72, .72], [1.62 * s, 1.74, .3], [1.78 * s, 1.75, .02]], [.12, .125, .1, .066, .036], (i) => i > 3.2 ? C.GO : i < .6 ? C.SD : C.WO, { seg: 7, fl: 1.35, side: [0, 1, 0], keep: 1 }); mid(M, () => { for (const [x, z] of [[.62, .82], [1.12, .72]]) M.ball(x * s, 1.71, z, .12, .15, .1, C.P, { seg: 7, ring: 4 }); }); M.tube([1.76 * s, 1.75, .03], [0, 1.66, -1.0], .02, .02, C.WH, { seg: 4 }); }
    M.tube([0, 1.68, -1.0], [0, 1.68, 1.1], .05, .05, C.SW, { seg: 6 }).tube([0, 1.68, 1.05], [0, 1.68, 1.55], .13, .01, C.ST, { seg: 6 }); for (const a of [0, 2.094, 4.189]) M.box(Math.sin(a) * .08, 1.68 + Math.cos(a) * .08, -.78, .016, .13, .34, C.P, { rot: [0, 0, -a], tx: .5, tz: .6 });
    M.tube([-.36, 1.46, -1.5], [.36, 1.46, -1.5], .06, .06, C.SD, { seg: 6 }); for (const s of [-1, 1]) for (const a of [.4, 2.5, 4.6]) M.tube([.36 * s, 1.46, -1.5], [.36 * s, 1.46 + Math.cos(a) * .3, -1.5 + Math.sin(a) * .3], .03, .025, C.WO, { seg: 5 });
    for (const s of [-1, 1]) for (const z of [.78, -.62]) { M.on(21, [.78 * s, .34, z]); wheel(M, [.79 * s, .34, z], .34, 1.5708 * s); }
    M.on(25); for (let i = 0; i < 3; i++) M.tube([.98 + i * .13, .08, -1.5], [1.02 + i * .13, .1, .3], .045, .045, C.SW, { seg: 5 }).tube([1.02 + i * .13, .1, .3], [1.03 + i * .13, .1, .62], .1, .01, C.ST, { seg: 5 });
    for (const [x, z, y] of [[-.86, -1.35, .75], [1.55, -.5, -.9]]) M.put([x, 0, z], [0, y, 0], () => { const k = M.on; M.on = (b, p) => { k.call(M, 25, p); M.cat = b; return M; }; const B = person(M, { t: C.P, sl: C.CL, belt: C.LE, leg: C.TR, boot: C.LE, nostrap: 1 }); kettle(M, B, C.SD, C.PS, C.P); M.on = k; M.hand = null; });
  });

  mk('supply', 'lance', M => { // two baskets as high as a man, full of arrows
    horse(M, { sock: 1, saddle: C.P }); M.on(7).box(0, 1.76, -.06, .8, .1, 1.0, C.P).box(0, 1.72, -.06, .86, .06, 1.06, C.GO);
    for (const s of [-1, 1]) {
      M.put([.68 * s, 1.5, -.06], [0, 0, -.13 * s], () => { form(M, [[.72, .33, .46], [.66, .36, .5], [.6, .33, .46], [.1, .3, .42], [-.5, .26, .37], [-.6, .22, .32], [-.62, .05, .08]], i => i < 1.5 ? C.P : C.LE, { seg: 11, lo: [0, 1, 3, 5, 6], sh: (i, u) => ((Math.floor(u * 12) + Math.floor(i * 1.4)) & 1) * .3 - .15 }); for (const y of [.3, -.2]) M.tube([0, y, 0], [0, y + .07, 0], y > 0 ? .33 : .3, y > 0 ? .335 : .31, C.GO, { seg: 11, open: 1, fl: 1.4 });
        const n = M.low ? 5 : 13; for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / n), x = Math.sin(a) * .24 * r, z = Math.cos(a) * .36 * r, h = 1.16 + (i * 5 % 4) * .07; M.tube([x * .8, .5, z * .8], [x * 1.25, h, z * 1.25], .02, .02, C.WO, { seg: 3, open: 1 }); for (const b of M.low ? [0] : [0, 2.1, 4.2]) M.put([x * 1.24, h - .12, z * 1.24], [0, b, 0], () => M.box(.045, 0, 0, .09, .28, .014, i % 3 ? C.WH : C.P, { tx: .5 })); } });
      cord(M, [[.2 * s, 1.84, -.06], [.56 * s, 1.98, -.06], [1.0 * s, 1.78, -.06]], .045, C.LE, { seg: 5 });
    }
  });

  mk('guard', 'slash', M => { const B = person(M, { plate: C.ST, trim: C.GO, sl: C.SD, gl: C.SD, leg: C.SD, belt: C.LE, pads: C.ST, goldTrim: 1, sheath: C.PD }); nasal(M, B, C.CL, C.PS, 1); loin(M, C.P, C.GO, .18, .58, .235); cape(M, B, C.PD, .95, .7, 1); round(M, B, .5, C.GO); sword(M, B, 1.32, .16, 1); });

  mk('banner', 'flag', M => { const B = person(M, { plate: C.ST, trim: C.GO, sl: C.SD, gl: C.SD, leg: C.SD, belt: C.LE, pads: C.ST, arms: 'pole', goldTrim: 1, sheath: C.PD }); nasal(M, B, C.GO, C.PS, 1); loin(M, C.P, C.GO, .18, .58, .235); cape(M, B, C.P, .98, .74, 1);
    M.on(0).tube([-.58, .10, .34], [-.58, 5.05, .34], .055, .045, C.WO, { seg: 7 }).ball(-.58, 5.14, .34, .12, .2, .12, C.GO, { seg: 8, ring: 5 }).tube([-.58, 4.86, .34], [1.45, 4.86, .34], .036, .036, C.GO, { seg: 6 }).ball(1.47, 4.86, .34, .06, .06, .06, C.GO, { seg: 6, ring: 4 }); for (const y of [.5, 1.6, 3.2]) M.tube([-.58, y, .34], [-.58, y + .08, .34], .066, .066, C.GO, { seg: 7, open: 1 }); flag(M, -.55, 4.8, .34, 2.1, 1.6); });

  /* ---------- commanders: long capes with a golden border, gilded edges, one shape each — recognizable at once ---------- */
  /* rows of small golden plates over chest and belly */
  const scales = (M, col, dark, y0 = 1.7, y1 = 1.27) => mid(M, () => M.body(() => { const n = M.hi ? 7 : 4, bx = [.254, .292, .334, .336, .28], bz = [.197, .228, .25, .23, .18], W = y => { const t = clamp((y - 1.265) / .1262, 0, 3.99), i = Math.floor(t), f = t - i; return [bx[i] + (bx[i + 1] - bx[i]) * f, bz[i] + (bz[i + 1] - bz[i]) * f]; }; for (let k = 0; k < n; k++) { const y = y0 - (y0 - y1) * k / (n - 1), h = (y0 - y1) / (n - 1) * 1.25, a = W(y), b = W(y - h); form(M, [[y, a[0] + .008, a[1] + .012], [y - h * .8, b[0] + .026, b[1] + .034], [y - h * .84, b[0] + .006, b[1] + .014]], i => i > 1 ? dark : col, { seg: 14, hard: 1, warp: (p, q, i) => i > .5 ? [p[0], p[1] - Math.abs(Math.sin(q * (M.hi ? 10 : 7) + k * 1.5708)) * h * .22, p[2]] : p, sh: (i, u) => i < .5 ? -.6 : M.hi ? Math.abs(Math.sin(u * TAU * 10 + k * 1.5708)) * .5 - .1 : .1 }); } }));

  mk('leon', 'over', M => { const B = person(M, { plate: C.GL, trim: C.GO, sl: C.GL, gl: C.LE, leg: C.SD, boot: C.LE, belt: C.LE, pads: C.ST, arms: 'two', goldTrim: 1, hem: C.GO }); scales(M, C.GL, C.GO); turban(M, C.WH, C.P, 1, 1); beard(M, C.HA); loin(M, C.P, C.GO, .24, .42, .245); robe(M, C.P, C.GO, .4, .96);
    M.body(() => { form(M, [[1.12, .262, .2], [1.1, .276, .216], [1.05, .28, .22], [1.03, .268, .208]], C.P, { seg: 12, fold: (y, a) => .03 * Math.sin(a * 3 + y * 60) }); }); cape(M, B, C.P, 1.12, 1.08, 1); sword(M, B, 2.02, .25, 1); });

  mk('ren', 'slash', M => { const B = person(M, { plate: C.ST, trim: C.GO, sl: C.ST, gl: C.ST, wrap: C.ST, leg: C.ST, boot: C.SD, belt: C.LE, pads: C.ST, goldTrim: 1, hem: C.GO, sdy: .16 });
    M.head(() => { form(M, hat([[2.7, .01], [2.64, .03], [2.52, .078], [2.42, .15], [2.32, .204], [2.22, .23], [2.17, .234]]), C.ST, { seg: 14, lo: [0, 2, 4, 6], fold: (y, a) => y < 2.5 && y > 2.2 ? .025 * Math.cos(a * 7) : 0, deep: 14 }); form(M, hat([[2.255, .232], [2.245, .25], [2.16, .254], [2.15, .236]]), C.GO, { seg: 12, hard: 1, lo: [1, 2] }); form(M, hat([[2.232, .2525], [2.18, .2555]]), C.P, { seg: 12 }); M.ball(0, 2.7, -.008, .035, .045, .035, C.GO, { seg: 7, ring: 4 }); curtain(M, C.ML, { hem: C.GO }); }); beard(M, C.HA); loin(M, C.P, C.GO, .22, .5, .24);
    M.body(() => { for (const s of [-1, 1]) M.put([.36 * s, 1.79, 0], [0, 0, -.42 * s], () => form(M, [[.16, .02, .025], [.145, .09, .11], [.09, .165, .19], [.01, .195, .225], [-.03, .2, .23], [-.035, .17, .2]], i => i > 4 ? C.IN : i > 3 ? C.GO : C.ST, { seg: 10 })); }); cape(M, B, C.PD, 1.08, 1.0, 1); tower(M, B, .46, 0, 1.72, .62, 1.24, { trim: C.GO, em: C.WH });
    M.on(3, [-.4, 1.1, 0]).put([-.6, .8, .34], [.5, 0, .1], () => { cord(M, [[0, -.44, 0], [0, 0, 0], [0, .7, 0], [0, 1.36, 0]], [.05, .044, .042, .05], C.LE, { seg: 7 }); M.ball(0, -.46, 0, .066, .066, .066, C.GO, { seg: 7, ring: 4 }); for (const y of [-.2, .2, .8]) M.tube([0, y, 0], [0, y + .05, 0], .058, .058, C.GO, { seg: 7, open: 1 }); M.box(0, 1.44, 0, .32, .36, .5, C.SD); for (const s of [-1, 1]) { form(M, [[.24, .17, .19, 0, 1.44], [.3, .2, .225, 0, 1.44], [.42, .205, .23, 0, 1.44], [.45, .18, .2, 0, 1.44]].map(q => [q[0] * s, ...q.slice(1)]), i => i > 1 && i < 2 ? C.GO : C.ST, { ax: 'z', seg: 8, cap: 1, hard: 1 }); } M.tube([0, 1.6, 0], [0, 1.84, 0], .06, .008, C.GO, { seg: 6 }); }); });

  mk('kaze', 'lance', M => { horse(M, { saddle: C.PD, sock: 1 }); caparison(M, C.P);
    rider(M, { plate: C.GL, trim: C.GO, sl: C.GL, gl: C.SD, leg: C.SD, pads: C.GO, belt: C.LE, arms: 'pole', goldTrim: 1, hem: C.GO }, B => { scales(M, C.GL, C.GO); turban(M, C.CL, C.P, 1, 1); beard(M, C.HA); cape(M, B, C.P, .98, 1.0, 1);
      M.on(15, [-.62, .86, .3]).tube([-.62, -.5, .3], [-.62, 3.05, .3], .046, .042, C.TR, { seg: 7 }).tube([-.62, -.66, .3], [-.62, -.44, .3], .008, .06, C.GO, { seg: 6 }); for (const y of [.2, .6, 1.2, 2.0, 2.9]) M.tube([-.62, y, .3], [-.62, y + .07, .3], .056, .056, C.GO, { seg: 7, open: 1 });
      M.put([-.62, 3.0, .3], [0, .25, 0], () => { M.tube([0, 0, 0], [0, .16, 0], .06, .05, C.GO, { seg: 7 }); blade(M, .12, 1.12, .26, { one: 1, bend: .3, tip: .34, taper: -.25, th: .024 }); }); M.on(19, [-.62, 2.86, .3]); drape(M, 5, [0, .8, 1], (u, v) => [-.62 - u * 1.05, 2.86 - v * .46 * (1 - u * .8), .3 - u * .28], (u, v) => v > .8 ? C.GO : C.P, { th: .02 }); }); });

  mk('haru', 'bow', M => { const B = person(M, { plate: C.LE, trim: C.GO, arms: 'aim', sl: C.CL, gl: C.LE, leg: C.CK, belt: C.LE, pads: C.LE, goldTrim: 1, hem: C.GO }); under(M, C.TR); beard(M, C.TR);
    M.head(() => { form(M, hat([[2.5, .02], [2.49, .09], [2.42, .16], [2.32, .205], [2.26, .222], [2.235, .3], [2.24, .44], [2.232, .455], [2.21, .43], [2.21, .3], [2.22, .2]]), (i) => i > 8 ? C.PD : i > 6 ? C.GO : C.P, { seg: 14, lo: [0, 2, 4, 6, 7, 10], warp: (p, a, i) => i > 4.5 && i < 9.5 ? [p[0], p[1] + Math.cos(a * 2) * -.035 + .02, p[2]] : p, sh: i => i > 8 ? -.7 : 0 }); form(M, hat([[2.325, .206], [2.27, .232], [2.25, .236]]), C.GO, { seg: 12 }); cord(M, [[.19, 2.3, -.04], [.3, 2.48, -.14], [.4, 2.6, -.32], [.44, 2.58, -.52]], [.014, .045, .055, .004], C.WH, { seg: 5, fl: .3, side: [0, .4, 1] }); cord(M, [[.19, 2.29, -.06], [.28, 2.4, -.2], [.34, 2.42, -.36]], [.012, .035, .004], C.PL, { seg: 5, fl: .3, side: [0, .4, 1] }); }); cape(M, B, C.P, 1.1, 1.02, 1); quiver(M, B); bow(M, B, C.BR, 1.2); });

  /* ---------- things that fly & stakes ---------- */
  const fly = (id, fn) => mk(id, 100, fn);
  fly('pebble', M => { M.ball(0, 0, 0, .12, .12, .12, C.SD, { seg: 5, ring: 3 }); });
  mk('stake', 100, M => { for (let i = 0; i < 6; i++) { const x = -2.9 + i * 1.16; M.tube([x, 0, -.5], [x, 1.5, .62], .13, .11, C.WO, { seg: 6 }).tube([x, 1.5, .62], [x, 1.88, .92], .11, .01, C.SW, { seg: 6 }); } M.tube([-3.2, .5, -.16], [3.2, .5, -.16], .09, .09, C.TR, { seg: 5 }); });
  fly('arrow', M => { M.tube([0, 0, -.75], [0, 0, .7], .04, .04, C.WO, { seg: 4 }).tube([0, 0, .66], [0, 0, 1.0], .1, .01, C.ST, { seg: 4 }); const ik = M.ink; M.ink = ik * .4; for (const a of [0, 2.094, 4.189]) M.box(Math.sin(a) * .062, Math.cos(a) * .062, -.56, .012, .095, .3, C.WH, { rot: [0, 0, -a], tx: .5, tz: .62 }); M.ink = ik; }); // three feathers: four would look like a cross
  fly('bolt', M => { M.tube([0, 0, -.5], [0, 0, .45], .055, .055, C.WO, { seg: 4 }).tube([0, 0, .42], [0, 0, .8], .12, .01, C.SD, { seg: 4 }).box(0, 0, -.42, .22, .04, .22, C.P); });
  fly('jav', M => { M.tube([0, 0, -1.1], [0, 0, .85], .05, .05, C.WO, { seg: 5 }).tube([0, 0, .82], [0, 0, 1.4], .1, .01, C.ST, { seg: 5 }).box(0, 0, -.1, .13, .13, .3, C.P); });
  fly('dart', M => { M.tube([0, 0, -1.3], [0, 0, 1.0], .075, .065, C.SW, { seg: 6 }).tube([0, 0, .95], [0, 0, 1.6], .16, .01, C.ST, { seg: 6 }); for (const a of [0, 2.094, 4.189]) M.box(Math.sin(a) * .11, Math.cos(a) * .11, -.95, .02, .18, .5, C.P, { rot: [0, 0, -a], tx: .5, tz: .6 }); });
  fly('ball', M => { M.ball(0, 0, 0, .13, .13, .17, C.IN, { seg: 6, ring: 4 }); M.ink = 0; M.tube([0, 0, -1.7], [0, 0, -.12], .01, .08, C.GO, { seg: 5 }); });
  fly('pot', M => { pot(M, 0, 0, 0, .27); puff(M, 0, .3, 0, 1.1); });
  fly('rkt', M => { M.tube([0, 0, -.85], [0, 0, .8], .04, .04, C.SW, { seg: 4 }).tube([0, 0, .78], [0, 0, 1.12], .1, .01, C.ST, { seg: 4 }).tube([0, 0, .05], [0, 0, .6], .1, .1, C.P, { seg: 6 }); M.ink = 0; M.tube([0, 0, .05], [0, 0, -.95], .12, .01, C.FI, { seg: 6 }).tube([0, 0, .04], [0, 0, -.5], .07, .01, C.GO, { seg: 5 }); });
  fly('stone', M => { M.ball(0, 0, 0, .82, .72, .76, C.RO, { seg: 6, ring: 4 }); });

  /* ---------- scenery ---------- */
  /* a heap of leaves: a ball with bumps, dark below and bright on top */
  const leaves = (M, x, y, z, rx, ry, rz, col, s, k = 0) => form(M, [[1, .02], [.84, .56], [.42, .92], [-.05, 1], [-.48, .84], [-.8, .52], [-.94, .02]].map(r => [y + r[0] * ry, r[1] * rx, r[1] * rz, x, z]), col, { seg: 9, lo: [0, 1, 3, 5, 6], min: 6, fold: (q, a) => .11 * Math.sin(a * 3 + q * 3.1 + s) + .08 * Math.sin(a * 7 - q * 5 + s * 2.3) * (M.low ? 0 : 1), deep: 3, sh: i => .55 - i * .24 + k });
  mk('tree', 'slash', M => {
    M.on(25); cord(M, [[0, -.1, 0], [.05, .5, .03], [-.06, 1.3, -.04], [.02, 2.3, 0]], [.5, .3, .25, .2], C.TR, { seg: 7, keep: 1 }); mid(M, () => { cord(M, [[-.03, 1.4, 0], [.5, 1.95, .25], [1.0, 2.6, .5]], [.17, .13, .08], C.TR, { seg: 5 }); cord(M, [[-.03, 1.5, 0], [-.5, 2.1, -.12], [-1.05, 2.8, -.28]], [.17, .13, .08], C.TR, { seg: 5 }); }); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .3; cord(M, [[Math.cos(a) * .22, .42, Math.sin(a) * .22], [Math.cos(a) * .5, .1, Math.sin(a) * .5], [Math.cos(a) * .92, -.08, Math.sin(a) * .92]], [.17, .13, .04], C.TR, { seg: 5 }); }
    M.on(26, [0, 1.6, 0]); leaves(M, .1, 2.75, .05, 1.95, .95, 1.85, C.G2, 1, -.35); leaves(M, 1.3, 3.25, .55, 1.15, .9, 1.1, C.G2, 2.2, .05); leaves(M, -1.25, 3.4, -.35, 1.2, .95, 1.15, C.G1, 3.7, -.05); leaves(M, -.1, 4.1, .4, 1.5, 1.1, 1.42, C.G1, 5.1, .1); if (!M.low) leaves(M, .35, 3.3, -1.1, 1.1, .85, 1.0, C.G2, 7.4, 0); leaves(M, .3, 5.05, -.1, 1.0, .8, .96, C.G1, 6.2, .35);
  });

  mk('pine', 'slash', M => { // boughs in layers that hang down at their tips
    M.on(25); M.tube([0, -.05, 0], [0, 1.6, 0], .32, .22, C.TR, { seg: 6, open: 1 }); mid(M, () => { for (let i = 0; i < 3; i++) { const a = i * 2.094; cord(M, [[Math.cos(a) * .18, .32, Math.sin(a) * .18], [Math.cos(a) * .4, .08, Math.sin(a) * .4], [Math.cos(a) * .7, -.06, Math.sin(a) * .7]], [.13, .1, .03], C.TR, { seg: 4 }); } });
    M.on(26, [0, 1.0, 0]); [[1.0, 1.78, 1.5, C.G2], [1.95, 1.45, 1.45, C.G2], [2.85, 1.12, 1.4, C.G1], [3.75, .78, 1.3, C.G1], [4.6, .44, 1.2, C.G1]].forEach(([y, r, h, col], k) => { if (M.low && k === 1) return; form(M, [[y + h, .03], [y + h * .55, r * .38], [y + h * .2, r * .76], [y, r], [y - .02, r * .8], [y + .2, .1]], (i) => i > 3.4 ? C.G2 : col, { seg: 10, lo: [0, 2, 3, 5], min: 7, fold: (q, a) => q < y + h * .5 ? .13 * Math.cos(a * (M.low ? 3.5 : 5) + k * 1.3) * (1 - (q - y) / h) : 0, deep: 3, warp: (p, a, i) => i > 2.4 && i < 4 ? [p[0], p[1] - .10 * (1 + Math.cos(a * (M.low ? 3.5 : 5) + k * 1.3)), p[2]] : p, sh: i => i > 3.4 ? -.8 : i > 2 ? .35 : -.15 }); });
  });

  mk('bush', 'slash', M => { M.on(26); leaves(M, 0, .52, 0, 1.05, .62, .95, C.G2, 1.3, -.1); leaves(M, .8, .4, .25, .66, .46, .6, C.G2, 2.9, 0); leaves(M, -.75, .42, -.12, .66, .48, .62, C.G1, 4.4, 0); if (!M.low) leaves(M, .05, .86, .05, .68, .46, .62, C.G1, 6.1, .3); });

  mk('rock', 'slash', M => { // blocks with clear edges and a lighter top
    const blk = (x, y, z, a, b, c, col, rot, s) => M.put([x, y, z], rot, () => { const P = [[-1, -1], [-.2, -1.18], [.85, -.8], [1.1, .15], [.55, 1.0], [-.5, 1.08], [-1.12, .3]], n = P.length, R = [[-1, 1.05], [.35, 1], [1, .58]], at = (i, k) => [P[i % n][0] * a * R[k][1] * (1 + .08 * Math.sin(i * 5 + k * 3 + s)), R[k][0] * b * (1 + .1 * Math.sin(i * 3 + s)), P[i % n][1] * c * R[k][1]]; for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const q = [at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1)], m = V3.norm(V3.cross(V3.sub(q[1], q[0]), V3.sub(q[3], q[0]))), o = V3.dot(m, [q[0][0] + q[1][0], .2, q[0][2] + q[1][2]]) < 0 ? V3.mul(m, -1) : m; tint(M, k ? .25 : -.25, () => M.quad(...q.map(p => M.vert(p, o, V3.norm(p), col)))); } const T = P.map((p, i) => M.vert(at(i, 2), [0, 1, 0], V3.norm(at(i, 2)), col)); for (let i = 1; i < n - 1; i++) M.tri(T[0], T[i], T[i + 1]); });
    M.on(25); tint(M, .1, () => { blk(0, .38, 0, .92, .56, .74, C.RO, [.1, .4, -.1], 1); blk(.9, .2, .36, .5, .36, .44, C.RO, [-.14, 1.1, .16], 2); if (!M.low) blk(-.78, .16, -.3, .42, .3, .38, C.SD, [.2, -.7, -.1], 3); });
  });

  mk('tent', 'slash', M => { // a pavilion: roof of coloured panels that hangs a little, a border with points, walls in folds, ropes
    M.on(25); form(M, [[3.7, .07], [3.0, .5], [2.35, 1.12], [1.78, 1.85], [1.42, 2.5], [1.36, 2.56]], (i, u) => Math.floor(u * 10) & 1 ? C.PD : C.P, { seg: 10, min: 10, lo: [0, 1, 3, 5], fold: M.low ? null : (y, a) => -.035 * Math.abs(Math.cos(a * 5)) * Math.min(1, (3.7 - y)), deep: 4 });
    form(M, [[1.38, 2.56], [1.30, 2.62], [1.12, 2.64], [1.115, 2.55]], i => i < 1 ? C.GO : i > 2 ? C.PD : C.CL, { seg: 20, min: 10, lo: [0, 1, 2], warp: (p, a, i) => i > 1.5 ? [p[0], p[1] - .14 * Math.abs(Math.sin(a * 5)), p[2]] : p });
    form(M, [[1.36, 2.12], [.9, 2.16], [.4, 2.22], [0, 2.32]], (i, u) => u > .955 || u < .045 ? C.IN : C.CL, { seg: 20, min: 10, lo: [0, 3], fold: M.low ? null : (y, a) => .022 * Math.cos(a * 10) * (1.5 - y), deep: 16 }); M.box(0, .66, 2.12, .82, 1.32, .16, C.IN); for (const s of [-1, 1]) cord(M, [[.12 * s, 1.34, 2.3], [.34 * s, .8, 2.32], [.62 * s, .42, 2.34], [.6 * s, .02, 2.38]], [.14, .15, .09, .13], C.P, { seg: 5, fl: .4, side: [1, 0, 0] });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .52, sx = Math.sin(a), cz = Math.cos(a); M.tube([sx * 2.5, 0, cz * 2.5], [sx * 2.5, 1.42, cz * 2.5], .055, .05, C.WO, { seg: 4, open: 1 }); thin(M, .4, () => M.tube([sx * 2.54, 1.34, cz * 2.54], [sx * 3.35, .08, cz * 3.35], .022, .022, C.SW, { seg: 3, open: 1 })); M.tube([sx * 3.35, 0, cz * 3.35], [sx * 3.45, .28, cz * 3.45], .05, .02, C.TR, { seg: 4 }); }
    M.tube([0, 3.55, 0], [0, 4.78, 0], .055, .045, C.WO, { seg: 5 }).ball(0, 3.72, 0, .11, .09, .11, C.GO, { seg: 6, ring: 4 }).ball(0, 4.84, 0, .1, .15, .1, C.GO, { seg: 6, ring: 4 }); M.on(19, [0, 4.72, 0]); drape(M, 4, [0, .82, 1], (u, v) => [u * 1.65, 4.72 - v * .82 * (1 - u * .85) - u * .26, 0], (u, v) => v > .8 ? C.GO : C.P, { th: .02 });
  });

  mk('pole', 'slash', M => { M.on(25).tube([0, 0, 0], [0, 6.7, 0], .1, .07, C.WO, { seg: 6, open: 1 }).tube([0, 0, 0], [0, .5, 0], .17, .12, C.SD, { seg: 6 }).tube([0, 6.42, 0], [2.78, 6.42, 0], .04, .035, C.GO, { seg: 5 }).ball(0, 6.86, 0, .15, .24, .15, C.GO, { seg: 7, ring: 4 }); for (const y of [2.1, 4.2]) M.tube([0, y, 0], [0, y + .09, 0], .12, .12, C.GO, { seg: 6, open: 1 }); flag(M, 0, 6.4, 0, 2.7, 1.78); });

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
  fieldModels(mk); // walls, bridges and camp fires: fields.js
}
