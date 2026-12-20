/* ================= SCENE =================
   Puts a Battle (or a plan) on screen: light, landscape, camera, men, effects. */
const LOOK = {
  meadow: { g: ['#8fce62', '#7cc053', '#abdc78', '#dcc58c'], sky: ['#3d97ff', '#cdeeff', '#ffffff', '#b7c9f0'], sun: [1.02, 1, .96], shade: [.6, .6, .84], L: [-.5, .8, .38], leaf: 0, name: 'Meadow' },
  autumn: { g: ['#dcb556', '#cfa144', '#ecd07a', '#c79a62'], sky: ['#5aa5e8', '#ffe9c4', '#fffaf0', '#e5bfa9'], sun: [1.04, .99, .9], shade: [.62, .54, .76], L: [-.62, .68, .35], leaf: 1, name: 'Autumn fields' },
  steppe: { g: ['#e2cd86', '#d6bd70', '#efe0a3', '#c9a673'], sky: ['#4aa8ea', '#f3f3dc', '#ffffff', '#cfd3e6'], sun: [1.04, 1.01, .93], shade: [.64, .58, .78], L: [-.4, .86, .3], leaf: 1, name: 'Steppe' },
  dusk:   { g: ['#7fa45e', '#6d9454', '#9dba6c', '#b79266'], sky: ['#5b5bb0', '#ffb98a', '#ffd9b0', '#b07aa6'], sun: [1.06, .93, .84], shade: [.52, .46, .78], L: [-.72, .56, .4], leaf: 1, name: 'Dusk' },
  rain:   { g: ['#7fae62', '#6f9e57', '#93bd70', '#a98f68'], sky: ['#6f86a3', '#b9c7d3', '#dfe6ee', '#8f9fb5'], sun: [.93, .96, 1], shade: [.6, .62, .8], L: [-.4, .9, .3], leaf: 0, wet: 1, name: 'Rain' },
  dawn:   { g: ['#9fc06a', '#8db25c', '#c3d686', '#d8b98a'], sky: ['#6fa0e6', '#ffd9b4', '#fff1dc', '#eab9b0'], sun: [1.06, .97, .86], shade: [.6, .52, .78], L: [-.78, .5, .36], leaf: 0, name: 'Dawn' },
  snow:   { g: ['#eaf1fa', '#d9e6f5', '#f8fbff', '#cdd3de'], sky: ['#78b4ea', '#e9f4ff', '#ffffff', '#c3cfe8'], sun: [1, 1, 1.02], shade: [.62, .68, .92], L: [-.5, .74, .45], leaf: 0, name: 'Snow' }
};
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease = t => t * t * (3 - 2 * t);

/* how the one-man army stands: arms forward (-) or back (+), arms out, wrists, lean, crouch, twist */
const POSE = { calm: [.12, .28, -.75, 0, 0, 0], draw: [-1.25, -.5, -1.3, .12, .4, 0], ready: [.75, .75, .2, .55, .8, 0], dash: [1.15, .5, .1, .95, .1, 0], hold: [-.35, 1.25, -.1, .3, .85, 0], low: [-.5, .75, .1, .5, 1, 0], right: [-.95, .95, -.15, .28, .5, .95], left: [-.95, .95, -.15, .28, .5, -.95], both: [-1.45, .3, -.1, .5, .6, 0], wide: [-.15, 1.4, 0, .2, .6, 0], raise: [-2.5, .5, -.5, 0, .25, 0], leap: [-2.7, .35, -.6, -.15, .5, 0], drop: [-.75, .4, 0, .7, .3, 0], sheath: [.55, .35, 1.9, 0, 0, 0] };
class Scene {
  constructor(gl, ov) {
    this.cv = gl; this.ov = ov; this.cx = ov.getContext('2d'); this.lite = false;
    this.t = 0; this.cam = null; this.goal = null; this.parts = []; this.rings = []; this.texts = []; this.stuck = []; this.gh = []; this.sk = []; this.white = this.near = 0; this.arr = new Float32Array(12 * 900); this.flat = new Float32Array(12 * 400); this.shake = 0; this.dpr = 1; this.slow = 0; this.q = 1; this.boot();
  }
  /* also used when the phone took the graphics memory away and gave it back */
  boot() { const n = this.ln || 'meadow', l = this.land || {}; this.R = new GLR(this.cv); buildModels(this.R); this.R.pal = new Float32Array(PALETTE.flat().flatMap(hex)); this.fb = null; this.key = null; this.look(n, l); }
  size(w, h) {
    this.w = w; this.h = h; this.dpr = Math.min(window.devicePixelRatio || 1, 2) * this.q; const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } const d2 = Math.min(window.devicePixelRatio || 1, 2); this.od = d2; this.ov.width = Math.round(w * d2); this.ov.height = Math.round(h * d2);
  }
  look(name, land) {
    const k = LOOK[name] || LOOK.meadow, key = name + JSON.stringify(land); if (this.key === key) return; this.key = key; this.lk = k; this.ln = name; this.land = land;
    this.R.env = { t: 0, L: V3.norm(k.L), shade: k.shade, sun: k.sun, fog: hex(k.sky[1]), fogD: 105, g: k.g.flatMap(hex), sky: k.sky.map(hex), wet: k.wet || 0 }; this.R.land(land); this.deco(land, k); this.stuck.length = 0;
  }
  deco(land, k) { // trees, tents and stones around the field
    const r = rng(77), D = this.dec = []; const put = (id, x, z, s, team, yaw) => D.push({ id, x, z, y: landH(land, x, z), s, team: team || 0, yaw: yaw === undefined ? r() * 6.28 : yaw, sd: r() });
    const lf = k.leaf, tree = (x, z, s) => put(this.ln === 'snow' || r() < (lf ? .25 : .35) ? 'pine' : 'tree', x, z, s, lf);
    for (const sd of [-1, 1]) { for (let i = 0; i < 26; i++) { const z = -62 + i * 5 + r() * 3; tree(sd * (36 + r() * 5), z, .85 + r() * .45); if (r() < .8) tree(sd * (43 + r() * 9), z + r() * 4, 1 + r() * .6); if (r() < .45) put('bush', sd * (33.2 + r() * 2), z + 2, .7 + r() * .6, lf); } }
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 24; i++) tree(-58 + i * 5 + r() * 3, sd * (66 + r() * 16), 1 + r() * .7);
      for (const [x, z, s] of [[-15, 55, 1.35], [15, 55, 1.35], [0, 58, 1.7], [-27, 58, 1.1], [27, 58, 1.1]]) put('tent', x, sd * z, s, sd > 0 ? 0 : 1, sd > 0 ? 3.14 : 0);
      for (const x of [-22, -8, 8, 22]) put('pole', x, sd * 49, 1.15, sd > 0 ? 0 : 1, 0);
      for (let i = 0; i < 5; i++) put('hillfar', -130 + i * 62 + r() * 20, sd * (150 + r() * 20), .9 + r() * .7, lf, 0);
    }
    for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) put('hillfar', sd * 165, -100 + i * 60, 1 + r() * .5, lf, 1.57);
    for (const o of land.wood || []) { const n = Math.round(o.r * 1.5); for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * o.r * .95; put(lf || r() < .5 ? 'tree' : 'pine', o.x + Math.cos(a) * d, o.z + Math.sin(a) * d, .62 + r() * .22, lf); } }
    for (let i = 0; i < 90; i++) { const x = (r() - .5) * 62, z = (r() - .5) * 92; if (inSpot(land.marsh, x, z) || inSpot(land.river, x, z)) continue; put(r() < .2 && this.ln === 'meadow' ? 'flower' : 'tuft', x, z, .7 + r() * .7, lf); }
    for (let i = 0; i < 9; i++) { const x = (r() < .5 ? -1 : 1) * (25 + r() * 6), z = (r() - .5) * 80; put('rock', x, z, .5 + r() * .6); }
    if (land.pass) for (const sd of [-1, 1]) for (let z = -43; z < 44; z += 2.7 + r() * 1.2) { put('rock', sd * (land.pass + 1 + r() * 1.1), z, 1 + r() * .9); if (r() < .6) put('rock', sd * (land.pass + 2.8 + r() * 1.4), z + 1, 1.3 + r()); if (r() < .4) put('pine', sd * (land.pass + 5 + r() * 5), z, .7 + r() * .4, lf); } // the walls of a narrow valley
    for (const o of land.river || []) for (let i = 0; i < 44; i++) { const x = (r() - .5) * 120, sd = r() < .5 ? -1 : 1; if (inSpot((land.ford || []).map(f => ({ x: f.x, z: f.z, r: f.r + 1, rz: 12 })), x, o.z)) continue; put(r() < .3 ? 'rock' : 'tuft', x, o.z + sd * (o.rz + .5 + r() * .9), r() < .3 ? .4 + r() * .3 : 1.2 + r() * .7, 0); }
    for (const o of land.marsh || []) for (let i = 0; i < 10; i++) { const a = r() * 6.28; put('tuft', o.x + Math.cos(a) * o.r, o.z + Math.sin(a) * (o.rz || o.r), 1.3 + r() * .6, 0); }
  }

  /* ---------- camera ---------- */
  /* box: points that must stay visible. pad: pixels kept free at [top, right, bottom, left] */
  fit(pts, yaw, pitch, fov, pad) {
    const w = this.w, h = this.h, l = pad[3], r = w - pad[1], t = pad[0], b = h - pad[2], ox = (l + r) / w - 1, oy = 1 - (t + b) / h, hw = (r - l) / w, hh = (b - t) / h, asp = w / h;
    let T = [0, 0, 0], d = 90; const f = [-Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)], k = 1 / Math.tan(fov / 2);
    const z = V3.mul(f, -1), x = V3.norm(V3.cross([0, 1, 0], z)), y = V3.cross(z, x);
    for (let it = 0; it < 40; it++) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const e = V3.sub(T, V3.mul(f, d)); for (const p of pts) { const q = V3.sub(p, e), dz = Math.max(.1, V3.dot(q, f)), u = V3.dot(q, x) / dz * k / asp, v = V3.dot(q, y) / dz * k; x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); } const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; const gx = [x[0], 0, x[2]], gy = V3.norm([f[0], 0, f[2]]); T = V3.add(T, V3.add(V3.mul(gx, mx * d * asp / k * .9), V3.mul(gy, my * d / k / Math.sin(pitch) * .8))); const s = Math.max((x1 - x0) / 2 / hw, (y1 - y0) / 2 / hh); d *= 1 + (s - 1) * .7; }
    return { T, yaw, pitch, d, fov, ox, oy };
  }
  /* steepest view between two angles that does not push the camera further away */
  best(pts, yaw, p0, p1, fov, pad) { let b = null; for (let i = 0; i <= 8; i++) { const c = this.fit(pts, yaw, p0 + (p1 - p0) * i / 8, fov, pad); if (!b || c.d < b.d * 1.012) b = c.d < (b ? b.d : 1e9) ? c : Object.assign(c, { d: c.d }); else break; } return b; }
  to(c, speed) { if (!this.cam || speed === 0) this.cam = Object.assign({}, c, { T: c.T.slice() }); this.goal = c; this.cs = speed || 3; }
  view(dt) {
    const c = this.cam, g = this.goal, k = 1 - Math.exp(-this.cs * dt); for (let i = 0; i < 3; i++) c.T[i] += (g.T[i] - c.T[i]) * k; for (const n of ['pitch', 'd', 'fov', 'ox', 'oy']) c[n] += (g[n] - c[n]) * k; c.yaw += wrapA(g.yaw - c.yaw) * k;
    let sx = 0, sy = 0; if (this.shake > 0 && !STILL) { this.shake = Math.max(0, this.shake - dt * 2.2); const a = this.shake * this.shake * .9; sx = Math.sin(this.t * 71) * a; sy = Math.cos(this.t * 83) * a; }
    const f = [-Math.sin(c.yaw) * Math.cos(c.pitch), -Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch)], T = [c.T[0] + sx, c.T[1] + sy, c.T[2]], e = V3.sub(T, V3.mul(f, c.d)); if (e[1] < 1.2) e[1] = 1.2;
    this.R.env.fogD = Math.max(110, c.d * 1.35);
    const V = M4.look(e, T), vp = M4.mul(M4.persp(c.fov, this.w / this.h, Math.max(1, c.d * .05), 700, c.ox, c.oy), V);
    this.C = { vp, eye: e, right: [V[0], V[4], V[8]], up: [V[1], V[5], V[9]], f, ink: (this.w < 600 ? 1.15 : 1.35) / this.h * 2 * Math.tan(c.fov / 2) };
  }
  px(x, y, z) { if (!this.C) return [-999, -999, -1]; const m = this.C.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 * this.w + this.w / 2, this.h / 2 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5 * this.h, w]; }
  ground(px, py) { if (!this.C) return null; const I = M4.inv(this.C.vp), P = z => { const x = px / this.w * 2 - 1, y = 1 - py / this.h * 2, w = I[3] * x + I[7] * y + I[11] * z + I[15]; return [(I[0] * x + I[4] * y + I[8] * z + I[12]) / w, (I[1] * x + I[5] * y + I[9] * z + I[13]) / w, (I[2] * x + I[6] * y + I[10] * z + I[14]) / w]; }, a = P(-1), b = P(1), t = a[1] / (a[1] - b[1]); return t > 0 ? [a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t] : null; }

  /* ---------- effects ---------- */
  part(k, x, y, z, s, c, life, o = {}) { if (this.parts.length > 760) this.parts.splice(0, 40); this.parts.push({ k, x, y, z, s, c, life, t: 0, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, r: o.r || 0, vr: o.vr || 0, asp: o.asp || 1, a: o.a === undefined ? 1 : o.a, gr: o.gr || 0 }); }
  ring(k, x, z, s, c, life, a = 1) { this.rings.push({ k, x, z, y: landH(this.land, x, z) + .08, s, c, life, t: 0, a, r: Math.random() * 6 }); }
  say(text, x, y, z, col, big) { text = tr(text); const n = this.texts.filter(q => q.t < .5 && Math.hypot(q.x - x, q.z - z) < 9).length; if (n || this.texts.length > 7) return; this.texts.push({ text, x, y, z, col, big, t: 0 }); }
  dust(x, z, n, s = 1, c) { const y = landH(this.land, x, z); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 2; this.part(0, x + Math.cos(a) * .4, y + .3, z + Math.sin(a) * .4, (.35 + Math.random() * .45) * s, c || this.dustC || [.93, .88, .78], .5 + Math.random() * .35, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1 + Math.random(), a: .85, gr: .6 }); } }
  events(list) {
    for (const e of list) {
      const y = e.x === undefined ? 0 : landH(this.land, e.x, e.z);
      switch (e.k) {
        case 'hit': { const dart = ['arrow', 'bolt', 'jav', 'ball', 'rkt'].includes(e.kind), c = dart ? [1, 1, 1] : [1, .86, .25]; this.part(1, e.x, y + e.y, e.z, e.big ? 1.15 : .62, c, .22, { r: Math.random() * 3 }); if (e.kind === 'cut' || e.kind === 'crush') { if (Math.random() < .5) this.part(2, e.x, y + e.y + .2, e.z, e.big ? 1.9 : 1.25, [1, 1, 1], .2, { r: Math.random() * 6.28 }); } break; }
        case 'block': this.part(1, e.x, y + e.y, e.z, .5, [.75, .9, 1], .16, { r: Math.random() * 3 }); break;
        case 'dead': this.dust(e.x, e.z, 3, 1.1); break;
        case 'charge': this.part(5, e.x, y + 1.4, e.z, 4.2, [1, 1, 1], .35); this.dust(e.x, e.z, 4, 1.3); for (let i = 0; i < 4; i++) this.part(1, e.x + (Math.random() - .5) * 2, y + 1 + Math.random() * 1.6, e.z + (Math.random() - .5) * 2, .9, [1, .9, .3], .25, { r: Math.random() * 3 }); this.shake = Math.min(1, this.shake + .16); if (e.s.u.charge > 60) this.say('Charge!', e.x, y + 4, e.z, e.s.side); break;
        case 'brace': this.say('Spears!', e.x, y + 4, e.z, e.s.side); for (let i = 0; i < 3; i++) this.part(1, e.x, y + 1.5, e.z, 1.2, [1, 1, 1], .3, { r: i }); break;
        case 'flanked': this.say('From behind!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 1 - e.s.side); break;
        case 'rout': this.say('They run!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 2 + e.s.side); break;
        case 'mess': this.say('Disorder!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4.6, e.s.cz, 2 + e.s.side); this.dust(e.s.cx, e.s.cz, 8, 1.4); break;
        case 'weary': this.say('Tired!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 2 + e.s.side); break;
        case 'rally': this.say('Back in line!', e.s.cx, 4, e.s.cz, e.s.side); break;
        case 'help': this.say('Help them!', e.s.cx, 4.4, e.s.cz, e.s.side); break;
        case 'go': this.say('Go!', e.s.cx, 4.4, e.s.cz, e.s.side); break;
        case 'arrive': for (let i = 0; i < 4; i++) this.dust(e.x + (Math.random() - .5) * 14, e.z + (Math.random() - .5) * 10, 6, 1.9); break;
        case 'cartlost': this.dust(e.s.cx, e.s.cz, 14, 1.8); break;
        case 'up': this.say('Ready!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'feint': { const L = []; if (e.q) for (const s of e.q) L.push(s); for (const s of L) this.dust(s.cx, s.cz, 5, 1.3); break; }
        case 'turned': this.say('Turn!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'around2': this.say('Around!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4.6, e.s.cz, e.s.side); break;
        case 'mad': this.say('Panic!', e.s.cx, 6, e.s.cz, 2 + e.s.side, 1); break;
        case 'blind': this.say('No clear shot', e.s.cx, 4, e.s.cz, 2 + e.s.side); break;
        case 'fallen': this.say(TX`${e.s.side ? e.s.u.title : e.s.u.name} has fallen!`, e.s.cx, 5, e.s.cz, 2 + e.s.side, 1); this.shake = .8; break;
        case 'flagdown': this.say('The flag is down', e.s.cx, 5, e.s.cz, 2 + e.s.side); break;
        case 'stomp': this.ring(3, e.x, e.z, 3.6, [1, .96, .85], .4, .9); this.dust(e.x, e.z, 4, 1.2); this.shake = Math.min(1, this.shake + .12); break;
        case 'boom': this.ring(3, e.x, e.z, 5.4, [1, .95, .8], .5, 1); this.ring(4, e.x, e.z, 2.8, [.25, .2, .18], 9, .5); this.dust(e.x, e.z, 11, 1.9); for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28, v = 3 + Math.random() * 5; this.part(4, e.x, y + .6, e.z, .18 + Math.random() * .16, [.42, .36, .34], .8, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 5 + Math.random() * 5, g: 16 }); } this.shake = Math.min(1, this.shake + .55); if (e.n > 4) this.say(e.n + ' hit!', e.x, y + 4, e.z, 4, 1); break;
        case 'stick': if (this.stuck.length > 130) this.stuck.splice(0, 20); this.stuck.push({ id: e.id, x: e.x, y: y + .35, z: e.z, yaw: Math.atan2(e.dx, e.dz), t: 0 }); break;
        case 'shoot': if (e.kind === 'stone') this.dust(e.x, e.z, 4, 1.2);
          if (e.kind === 'ball') { const a = Math.sin(e.yaw), b = Math.cos(e.yaw); this.part(1, e.x + a * 2.2, e.y, e.z + b * 2.2, .95, [1, .8, .2], .14, { r: Math.random() * 3 }); for (let i = 0; i < 3; i++) this.part(0, e.x + a * (2.2 + i * .5), e.y + .1, e.z + b * (2.2 + i * .5), .55 + Math.random() * .4, [.95, .95, .98], 1.5 + Math.random() * .8, { vx: a * 2.2 + .5, vz: b * 2.2, vy: .7 + Math.random() * .5, a: .8, gr: 1.3 }); } break;
        case 'flames': this.ring(4, e.x, e.z, 2.3, [.4, .4, .45], 11, .4); for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 2.4; this.part(0, e.x, y + .7, e.z, .7 + Math.random() * .6, [.62, .62, .68], .9 + Math.random() * .4, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.6, a: .85, gr: 1.3 }); } break;
        case 'salvo': this.say('Rockets!', e.x, y + 5, e.z, e.s.side, 1); this.shake = Math.min(1, this.shake + .35); for (let i = 0; i < 12; i++) this.part(0, e.x + (Math.random() - .5) * 3, y + 1.6, e.z + (Math.random() - .5) * 3, .9 + Math.random() * .7, [.95, .94, .97], 2 + Math.random(), { vx: (Math.random() - .5) * 3, vz: (Math.random() - .5) * 3, vy: 1.2, a: .85, gr: 1.6 }); break;
        case 'pop': this.part(1, e.x, y + .7, e.z, .8, [1, .75, .2], .18, { r: Math.random() * 3 }); if (Math.random() < .5) this.part(0, e.x, y + .6, e.z, .5, [.9, .88, .9], .6, { vy: 1, a: .7, gr: 1 }); break;
        case 'pin': if (e.s.pins === Math.ceil(e.s.n0 * .45)) this.say('Shields pinned!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 1 - e.s.side); break;
        case 'staked': this.say('Stakes!', e.x, y + 4, e.z, e.side); this.dust(e.x, e.z, 6, 1.3);  break;
        case 'stink': this.say('That smell!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 5, e.s.cz, 2 + e.s.side); for (let i = 0; i < 5; i++) this.part(0, e.s.cx + (Math.random() - .5) * 4, 2.4, e.s.cz + (Math.random() - .5) * 4, .5, [.72, .82, .42], 1.1, { vy: 1, a: .7, gr: 1 }); break;
        case 'jump': this.say(e.s.u.beast ? 'It shies!' : 'They shy!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + (e.s.u.beast ? 6.6 : 5), e.s.cz, 2 + e.s.side); break;
        case 'crash': this.dust(e.x, e.z, 5, 1.3); this.part(1, e.x, y + 1.4, e.z, 1.2, [1, .9, .5], .25, { r: Math.random() * 3 }); this.shake = Math.min(1, this.shake + .1); break;
        case 'heal': this.part(8, e.x, y + 2.9, e.z, .34, [.2, .78, .36], .8, { vy: 1.1 }); break;
        case 'stand': this.part(5, e.x, y + 1.2, e.z, 1.7, [.75, 1, .8], .5); for (let i = 0; i < 3; i++) this.part(8, e.x + (i - 1) * .7, y + 2.2 + (i % 2) * .5, e.z, .36, [.2, .78, .36], .9, { vy: 1.3 }); this.say('Back on his feet!', e.x, y + 4, e.z, e.side); break;
        case 'dragon': { const w = e.w; if (w === 'roar') { this.shake = 1; for (let i = 0; i < 3; i++) setTimeout(() => { this.part(5, e.d.x, e.d.h + 6, e.d.z, 9 + i * 5, [1, .8, .6], .6, { a: .8 }); this.shake = Math.max(this.shake, .8 - i * .1); }, i * 190); this.ring(3, e.x, e.z, 14, [1, .9, .7], .8, .9); } else if (w === 'off' || w === 'land') { this.shake = Math.max(this.shake, .5); this.ring(3, e.x, e.z, 10, [1, .96, .85], .5, .9); this.dust(e.x, e.z, 26, 1.3); }
          else if (w === 'slam' || w === 'sweep') { const b = w === 'slam'; this.shake = 1; this.ring(3, e.x, e.z, 10, [1, .95, .8], .45, 1); setTimeout(() => this.ring(3, e.x, e.z, 15, [1, .9, .75], .6, .8), 90); if (b) this.ring(4, e.x, e.z, 5.5, [.2, .16, .16], 14, .5); for (let i = 0; i < 44; i++) { const a = Math.random() * 6.28, v = 8 + Math.random() * 14; this.part(0, e.x + Math.cos(a) * 3, y + .3, e.z + Math.sin(a) * 3, .35 + Math.random() * .6, this.dustC || [.93, .88, .78], .5 + Math.random() * .5, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1 + Math.random() * 2.4, a: .7, gr: 1.5 }); if (b && i < 16) this.part(4, e.x + Math.cos(a) * 3, y + .6, e.z + Math.sin(a) * 3, .16 + Math.random() * .22, [.4, .33, .3], 1, { vx: Math.cos(a) * v * .6, vz: Math.sin(a) * v * .6, vy: 6 + Math.random() * 7, g: 18 }); } } break; }
        case 'blade': {
          const w = e.w, d = e.d, sd = d && d.side, star = (x, z, n, s) => { for (let i = 0; i < n; i++) this.part(1, x + (Math.random() - .5) * s, y + .8 + Math.random() * 2, z + (Math.random() - .5) * s, .6 + Math.random() * .9, [1, 1, 1], .2 + Math.random() * .12, { r: Math.random() * 3 }); for (let i = 0; i < n * .6; i++) this.part(2, x + (Math.random() - .5) * s, y + 1 + Math.random() * 1.2, z + (Math.random() - .5) * s, 1.6 + Math.random() * 1.4, [1, 1, 1], .24, { r: Math.random() * 6.28 }); };
          if (w === 'draw') { this.sum = 0; this.shake = Math.max(this.shake, .35); this.ring(3, e.x, e.z, 7, [1, 1, 1], .6, .7); this.dust(e.x, e.z, 14, .45); }
          else if (w === 'dash') { this.flash(e.x, e.z, e.x1, e.z1, sd, { w: e.first ? 1.5 : 1.1, T: e.first ? .8 : .55, n: 5 }); this.dust(e.x, e.z, 16, .55); this.shake = Math.max(this.shake, .3); }
          else if (w === 'cut') { this.flash(e.x0, e.z0, e.x1, e.z1, sd, { w: 1.15, T: .75, n: 3, c: (Math.random() - .5) * 5 }); this.shake = Math.max(this.shake, .4); }
          else if (w === 'fall') { star(e.x, e.z, e.big ? 5 : 8, 5); this.dust(e.x, e.z, 8, 1.3); this.shake = Math.max(this.shake, .5); this.ring(3, e.x, e.z, 6, [1, 1, 1], .4, .8); this.sum = (this.sum || 0) + e.n; this.texts.push({ text: '×' + this.sum, x: e.x, y: y + 4.2, z: e.z, col: 4, big: 1, t: 0 }); }
          else if (w === 'leap') { this.ring(3, e.x, e.z, 8, [1, 1, 1], .45, .9); this.dust(e.x, e.z, 22, 1.2); this.shake = Math.max(this.shake, .5); }
          else if (w === 'dive') { this.sk.push({ a: [d.x, y + 13.5, d.z], b: [d.wx, landH(this.land, d.wx, d.wz) + .5, d.wz], t: 0, T: .6, side: sd, w: 1.5, c: 0 }); this.part(1, d.x, y + 14, d.z, 2.2, [1, 1, 1], .25, { r: .5 }); }
          else if (w === 'land') { this.shake = 1; this.ring(3, e.x, e.z, 9, [1, 1, 1], .45, 1); setTimeout(() => this.ring(3, e.x, e.z, 14, [1, .97, .88], .6, .8), 90); this.ring(4, e.x, e.z, 5, [.2, .16, .16], 14, .5); this.dust(e.x, e.z, 34, 1.4); star(e.x, e.z, 10, 8); for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 8 + Math.random() * 10; this.part(4, e.x + Math.cos(a) * 2, y + .6, e.z + Math.sin(a) * 2, .14 + Math.random() * .2, [.4, .33, .3], 1, { vx: Math.cos(a) * v * .6, vz: Math.sin(a) * v * .6, vy: 6 + Math.random() * 7, g: 18 }); } }
          else if (w === 'strike') { star(e.x, e.z, 2, 1.2); this.part(2, (e.x + d.x) / 2, y + 1.9, (e.z + d.z) / 2, 2.9, [1, 1, 1], .24, { r: d.hits & 1 ? .7 : 2.6 }); this.dust(e.x, e.z, 4, .8); this.shake = Math.max(this.shake, .2); this.sum = (this.sum || 0) + 1; if (this.sum % 5 === 0) this.texts.push({ text: '×' + this.sum, x: d.x, y: y + 5, z: d.z, col: 4, big: 1, t: 0 }); }
          else if (w === 'parry') { for (let i = 0; i < 2; i++) this.part(1, e.x, y + 1.6 + Math.random(), e.z, .4 + Math.random() * .3, [1, .92, .55], .16, { r: Math.random() * 3 }); }
          else if (w === 'gone') { this.part(9, e.x, y + 2, e.z, 5, [.9, .96, 1], .3, { a: .9 }); this.dust(e.x, e.z, 12, 1.1); this.shake = Math.max(this.shake, .4); }
          else if (w === 'back') { this.ring(3, e.x, e.z, 5, [1, 1, 1], .4, .8); this.dust(e.x, e.z, 8, 1); }
          else if (w === 'sheath') { this.part(1, e.x, y + 3.2, e.z, 1.3, [1, 1, 1], .25, { r: .6 }); if (!STILL) this.white = .38; }
          break; }
        case 'blaze': this.ring(4, e.x, e.z, 3, [.13, .1, .12], 16, .62); for (let i = 0; i < 6; i++) this.flame(e.x + (Math.random() - .5) * 3, y + .6, e.z + (Math.random() - .5) * 3, .9 + Math.random() * .8); this.shake = Math.min(1, this.shake + .06); break;
        case 'wreck': for (let i = 0; i < 12; i++) this.flame(e.x + (Math.random() - .5) * 2, y + .8 + Math.random() * 1.5, e.z + (Math.random() - .5) * 2, 1 + Math.random(), { vy: 4 + Math.random() * 3 }); this.part(9, e.x, y + 2, e.z, 8, [1, .6, .2], .5, { a: .7 }); this.shake = Math.min(1, this.shake + .3); break;
        case 'skill': if (e.skill === 'rain') this.ring(5, e.x, e.z, 7, [1, 1, 1], 3.4, .9); break;
      }
    }
  }

  /* ---------- draw one man ---------- */
  man(m, al, dt) {
    const u = m.u, s = m.s, R = this.R; let x = m.px + (m.x - m.px) * al, z = m.pz + (m.z - m.pz) * al, yaw = m.pyaw + wrapA(m.yaw - m.pyaw) * al; const y = landH(this.land, x, z);
    const run = clamp(m.mv / (u.speed * .9), 0, 1.25) * (u.cargo ? .45 : 1), at = m.atk > 0 ? 1 - m.atk / .5 : 0; m.wa = (m.wa || 0) + (run - (m.wa || 0)) * Math.min(1, dt * 10);
    const want = u.range && s.ammo > 0 ? (s.shoot && !s.fall ? 1 : 0) : (m.mel > 0 || s.o === 'hold' && s.nd < 15 || s.nd < 11 || m.run > 5) && s.state !== 'rout' ? 1 : 0; m.aim = (m.aim || 0) + (want - (m.aim || 0)) * Math.min(1, dt * 7);
    const pan = s.state === 'rout' ? 1 : 0; m.pan = (m.pan || 0) + (pan - (m.pan || 0)) * Math.min(1, dt * 6);
    let d = 0; if (m.dead) { d = Math.min(1, m.dt / 1.4 + .001); const l = Math.hypot(m.fx || 0, m.fz || 0) || 1, k = Math.min(1, m.dt * 3) * (u.horse ? .4 : .9); x += (m.fx || 0) / l * k; z += (m.fz || 0) / l * k; if (!u.horse && !u.beast) yaw = Math.atan2(-(m.fx || 0), -(m.fz || 1)); }
    let up = 0; if (m.toss && m.dead) { const q = Math.min(1, m.dt / m.toss.T); x = m.x + m.toss.x * q; z = m.z + m.toss.z * q; up = m.toss.y * 4 * q * (1 - q); yaw += q * 5; d = Math.min(d, q < 1 ? .3 + q * .1 : d); }
    const pk = s.pop === undefined || s.pop >= 1 ? 1 : s.pop <= 0 ? .01 : 1 + 1.9 * Math.pow(s.pop - 1, 3) + .9 * Math.pow(s.pop - 1, 2), hop = s.pop < 1 ? (1 - s.pop) * 2.2 : 0;
    const st = m.stun > 0 && !m.dead ? Math.sin(m.stun * 9) * .25 : 0; if (s.mess > 0 && !m.dead) yaw += Math.sin(this.t * 9 + m.seed * 9) * .5;
    R.inst(u.id, x, y + st * st * 2 + hop + up, z, yaw, m.ph, m.wa * (m.dead ? 0 : 1), at, clamp(m.guardT * 3, 0, 1), d, clamp(m.fl, 0, 1) * .75, u.size * pk, m.side, m.aim, u.cmd || m === s.lead && u.aura ? ({ leon: .02, ren: .04, kaze: .14, haru: .06 })[u.id] || m.seed : m.seed, m.pan, m.ch || 0);
    if (!m.dead && m.mv > 4 && (u.horse || u.beast) && Math.random() < dt * 5) this.part(0, x, y + .25, z, .4 + Math.random() * .3, this.dustC || [.93, .88, .78], .5, { vy: .8, a: .7, gr: .8 });
  }

  /* ---------- the dragon, his fire and his storm ---------- */
  flame(x, y, z, s, o = {}) { this.part(7, x, y, z, s, [1, 1, 1], o.life || .55 + Math.random() * .35, Object.assign({ vy: 2.6 + Math.random() * 2.2, vx: (Math.random() - .5) * 1.1, vz: (Math.random() - .5) * 1.1, r: (Math.random() - .5) * .5, gr: -.35, a: .96 }, o)); }
  wyrm(d, al, dt, B) {
    const g = k => d['_' + k] + (d[k] - d['_' + k]) * al, x = g('x'), z = g('z'), h = g('h'), yaw = d._yaw + wrapA(d.yaw - d._yaw) * al, y = landH(this.land, x, z), s = Math.sin(yaw), c = Math.cos(yaw), nk = g('neck'), R = Math.random, L = { x, z, h, yaw };
    this.R.inst('dragon', x, y, z, yaw, g('ph'), g('wa'), g('pitch'), g('fold'), h, 0, 1, d.side, nk, .37, g('roll'), g('legs')); if (STILL) return;
    const hx = x + s * (nk > 0 ? 8.7 : 8.2 - nk * -2), hy = y + h + (nk > 0 ? 4.7 - nk * 3.6 : 4.7 - nk * 4.4), hz = z + c * (nk > 0 ? 8.7 : 8.2 - nk * -2), awake = d.m !== 'sit';
    if (d.fire && nk > .3) { // from the head down to the ground in front of him
      const gx = x + s * 14.5, gz = z + c * 14.5, dx = gx - hx, dy = y + .4 - hy, dz = gz - hz; this.heatT = this.t; for (let i = 0; i < 7; i++) { const T = .3 + R() * .16, a = (R() - .5) * .34, b = (R() - .5) * .3; this.part(7, hx + s * R() * 1.2, hy, hz + c * R() * 1.2, .5 + R() * .35, [1, 1, 1], T * 1.25, { vx: dx / T + d.v * s * .4 + c * a * 24, vy: dy / T + b * 11, vz: dz / T + d.v * c * .4 - s * a * 24, r: R() * 6, gr: 3.4, a: 1 }); } this.part(9, hx + dx * .5, hy + dy * .5, hz + dz * .5, 7, [1, .5, .12], .16, { a: .34 }); this.shake = Math.max(this.shake, .22);
    } else if (awake && R() < dt * 7) this.flame(hx, hy - .2, hz, .26 + R() * .2, { vx: s * 2, vz: c * 2, vy: .8 }); // small flames between two breaths
    if (awake && R() < dt * 16) this.part(4, x + (R() - .5) * 7, y + h + 1.5 + R() * 2, z + (R() - .5) * 7, .07 + R() * .08, [1, .6 + R() * .3, .2], 1 + R() * .8, { vy: -.4 - R(), vx: (R() - .5) * 2, vz: (R() - .5) * 2 }); // sparks fall out of his scales
    if (h < 6 && g('wa') > .4 && awake && R() < dt * 22) { const a = R() * 6.28, r = 4 + R() * 7; this.part(0, x + Math.cos(a) * r, y + .3, z + Math.sin(a) * r, .3 + R() * .4, this.dustC || [.93, .88, .78], .6, { vx: Math.cos(a) * 9, vz: Math.sin(a) * 9, vy: .7, a: .6, gr: 1 }); }
  }
  burning(B, dt) {
    const R = Math.random; if (!B.flames.length || STILL) return; this.heatT = this.t; for (const f of B.flames) { const k = Math.min(1, (f.T - f.t) * .7), y = landH(this.land, f.x, f.z), n = dt * (f.w ? 17 : 12) * k; if (R() < n) { const a = R() * 6.28, r = Math.sqrt(R()) * f.r * .95; this.flame(f.x + Math.cos(a) * r, y + .5 + (f.w ? R() * 1.6 : 0), f.z + Math.sin(a) * r, (.62 + R() * .75) * (.55 + .45 * k)); } if (R() < dt * 1.7) this.part(0, f.x, y + 2.2, f.z, .7 + R() * .5, [.24, .2, .25], 1.7, { vy: 2.4, vx: .7, a: .5, gr: 1.5 }); if (R() < dt * 2.4) this.part(4, f.x + (R() - .5) * 3, y + 1, f.z + (R() - .5) * 3, .06 + R() * .07, [1, .72, .25], 1.3, { vy: 3 + R() * 3, vx: (R() - .5) * 3, vz: (R() - .5) * 2 }); }
  }
  /* ---------- the one-man army ---------- */
  solo(d, al, dt, B) {
    const R = Math.random, g = k => d['_' + k] + (d[k] - d['_' + k]) * al, x = g('x'), z = g('z'), h = g('h'), yaw = d._yaw + wrapA(d.yaw - d._yaw) * al, y = landH(this.land, x, z), m = d.m;
    const goal = m === 'draw' ? d.t < .8 ? 'draw' : 'ready' : m === 'hold' ? d.low ? 'low' : 'hold' : m === 'back' ? d.t < .3 ? 'calm' : 'sheath' : m === 'end' ? 'sheath' : m === 'duel' ? d.far && !d.cut ? 'dash' : d.cut ? ['right', 'left', 'both', 'wide'][(d.hits + 3) % 4] : ['left', 'right', 'raise', 'raise'][d.hits % 4] : m, G = POSE[goal] || POSE.calm, p = d.ps || (d.ps = POSE.calm.slice()), k = 1 - Math.exp(-dt * (m === 'back' ? 5 : m === 'draw' ? 9 : 24)); for (let i = 0; i < 6; i++) p[i] += (G[i] - p[i]) * k; d.run = (d.run || 0) + ((m === 'dash' || m === 'drop' || m === 'duel' && d.far && !d.cut ? 1 : m === 'duel' ? .5 : m === 'leap' ? .6 : 0) - (d.run || 0)) * (1 - Math.exp(-dt * (m === 'dash' ? 30 : 5)));
    if (m !== 'gone') this.R.inst('solo', x, y, z, yaw, 1.2, d.run, p[0], p[1], h, 0, 1.3, d.side, p[3], p[2], p[5], p[4]); if (STILL) return;
    if (m === 'draw' && d.t > .42 && !d.gl) { d.gl = 1; this.part(1, x + Math.sin(yaw) * 1.6, y + 3.6, z + Math.cos(yaw) * 1.6, 1.5, [.8, .95, 1], .34, { r: .4 }); this.part(9, x + Math.sin(yaw) * 1.6, y + 3.4, z + Math.cos(yaw) * 1.6, 3.4, [.85, .95, 1], .4, { a: .8 }); }
  }
  /* where he has just been: pale shadows of him, and the light on his swords */
  ghosts(dt) { for (let i = this.gh.length - 1; i >= 0; i--) { const q = this.gh[i]; q.t += dt; if (q.t > q.T) { this.gh.splice(i, 1); continue; } if (q.t < 0) continue; const p = POSE.dash; this.R.inst('solo', q.x, landH(this.land, q.x, q.z), q.z, q.yaw, 1.2, 1, p[0], p[1], q.h || 0, 1.3 - q.t / q.T * .4, 1.3 * (1 - q.t / q.T * .55), q.side, p[3], p[2], 0, p[4]); } }
  streaks(dt, cx) {
    const N = 14, S = this.sk; for (let i = S.length - 1; i >= 0; i--) {
      const q = S[i]; q.t += dt; if (q.t > q.T) { S.splice(i, 1); continue; } if (q.t < 0) continue; const k = q.t / q.T, u0 = clamp((k - .3) / .7, 0, 1), u1 = clamp(k / .16, 0, 1), f = this.h / 2 / Math.tan(this.cam.fov / 2), L = [], nx = q.b[2] - q.a[2], nz = q.a[0] - q.b[0], nl = Math.hypot(nx, nz) || 1;
      for (let j = 0; j <= N; j++) { const u = u0 + (u1 - u0) * j / N, s = Math.sin(u * 3.14159) * q.c, p = this.px(q.a[0] + (q.b[0] - q.a[0]) * u + nx / nl * s, q.a[1] + (q.b[1] - q.a[1]) * u, q.a[2] + (q.b[2] - q.a[2]) * u + nz / nl * s); if (p[2] < 1) { L.length = 0; break; } L.push([p[0], p[1], Math.max(24, f / p[2]) * Math.pow(Math.sin(j / N * 3.14159), .7)]); } if (L.length < 3) continue;
      const A = 1 - k * k, lay = (w, c) => { cx.beginPath(); for (const sd of [1, -1]) for (let j = 0; j <= N; j++) { const a = L[sd > 0 ? j : N - j], i0 = sd > 0 ? j : N - j, b = L[Math.min(N, i0 + 1)], e = L[Math.max(0, i0 - 1)], dx = b[0] - e[0], dy = b[1] - e[1], l = Math.hypot(dx, dy) || 1, r = a[2] * w * q.w * sd, X = a[0] - dy / l * r, Y = a[1] + dx / l * r; sd > 0 && !j ? cx.moveTo(X, Y) : cx.lineTo(X, Y); } cx.closePath(); cx.fillStyle = c; cx.fill(); };
      lay(1.05, q.side ? `rgba(255,50,64,${.34 * A})` : `rgba(47,107,255,${.34 * A})`); lay(.5, q.side ? `rgba(255,180,170,${.7 * A})` : `rgba(150,205,255,${.7 * A})`); lay(.17, `rgba(255,255,255,${A})`);
    }
    if (this.white > .01) { cx.fillStyle = `rgba(255,255,255,${this.white})`; cx.fillRect(0, 0, this.w, this.h); this.white *= Math.exp(-dt * 7); }
  }
  flash(x0, z0, x1, z1, side, o = {}) { const n = o.n === undefined ? 4 : o.n, yaw = Math.atan2(x1 - x0, z1 - z0); this.sk.push({ a: [x0, landH(this.land, x0, z0) + 1.9, z0], b: [x1, landH(this.land, x1, z1) + 1.9, z1], t: -(o.wait || 0), T: o.T || .55, side, w: o.w || 1, c: o.c || 0 }); for (let i = 0; i < n; i++) { const u = (i + .6) / (n + .3); this.gh.push({ x: x0 + (x1 - x0) * u, z: z0 + (z1 - z0) * u, yaw, side, t: -u * .08, T: .2 + u * .12 }); } }
  /* the light changes while he is there: dark edges, and a red glow when something burns */
  gloomy(dt, B) {
    const D = B && B.drgs.find(d => !d.solo), O1 = B && B.drgs.find(d => d.solo), on = D && B.t > .75 && !(B.over && D.m === 'lord' && D.t > 2.2) ? 1 : O1 && (O1.m === 'draw' || O1.m === 'gone' || O1.m === 'back' && O1.t < .85) ? 1.25 : 0; this.gloom = (this.gloom || 0) + (on - (this.gloom || 0)) * Math.min(1, dt * (O1 ? on ? 7 : 4 : on ? 2.4 : 1.2)); const q = this.gloom; if (q < .02) return; const c = this.cx, w = this.w, h = this.h, hot = this.heatT && this.t - this.heatT < .5 ? 1 : 0; this.hot = (this.hot || 0) + (hot - (this.hot || 0)) * Math.min(1, dt * 4);
    let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(13,6,26,${.62 * q})`); g.addColorStop(.42, `rgba(20,9,30,${.3 * q})`); g.addColorStop(1, `rgba(13,6,26,${.5 * q})`); c.fillStyle = g; c.fillRect(0, 0, w, h); if (this.hot > .03) { const f = .8 + .2 * Math.sin(this.t * 17) * Math.sin(this.t * 7.3); g = c.createRadialGradient(w / 2, h * .48, 0, w / 2, h * .48, Math.max(w, h) * .62); g.addColorStop(0, `rgba(255,120,30,${.17 * this.hot * q * f})`); g.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  }

  /* ---------- one frame ---------- */
  frame(dt, o) {
    const R = this.R, gl = R.gl, cx = this.cx; this.t += dt; R.env.t = STILL ? 1 : this.t; this.view(dt); const C = this.C;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clearColor(...R.env.fog, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    if (C.f[1] > -.62) R.skyPass(C); R.ground(C, o.line === undefined ? 1 : o.line);
    // flat marks on the grass
    let n = 0; const F2 = this.flat, push = (x, y, z, s, r, k, t, asp, c, a) => { if (n >= 400) return; const i = n++ * 12; F2[i] = x; F2[i + 1] = y; F2[i + 2] = z; F2[i + 3] = s; F2[i + 4] = r; F2[i + 5] = k; F2[i + 6] = t; F2[i + 7] = asp; F2[i + 8] = c[0]; F2[i + 9] = c[1]; F2[i + 10] = c[2]; F2[i + 11] = a; };
    if (o.marks) for (const m of o.marks) push(m.x, landH(this.land, m.x, m.z) + .06, m.z, m.s, m.r || 0, m.k, m.t || 0, m.asp || 1, m.c, m.a);
    for (let i = this.rings.length - 1; i >= 0; i--) { const q = this.rings[i]; q.t += dt; const t = q.t / q.life; if (t >= 1) { this.rings.splice(i, 1); continue; } push(q.x, q.y, q.z, q.s, q.r, q.k, q.k === 3 ? t : 0, 1, q.c, q.k === 4 ? q.a * (1 - t) : q.k === 5 ? q.a * Math.min(1, (1 - t) * 4) : q.a); }
    if (o.battle) for (const f of o.battle.flames) push(f.x, landH(this.land, f.x, f.z) + .09, f.z, f.r * (f.w ? 1.5 : 1.95) * Math.min(1, f.t * 5 + .2), f.k * 6, 7, 0, 1, [1, 1, 1], Math.min(1, (f.T - f.t) * 1.3));
    if (o.battle) for (const f of o.battle.fires) push(f.x, landH(this.land, f.x, f.z) + .1, f.z, f.r * 1.18, f.x, 6, 0, 1, [1, 1, 1], Math.min(1, (f.T - f.t) * 1.2) * .95);
    R.fxPass(C, F2, n, true);
    // models
    R.begin(); const e = C.eye, f = C.f; for (const d of this.dec) { const dx = d.x - e[0], dy = d.y - e[1], dz = d.z - e[2], al = dx * f[0] + dy * f[1] + dz * f[2]; if (al < (d.id === 'tree' || d.id === 'pine' || d.id === 'tent' || d.id === 'pole' ? 34 : 4) && !(this.low && al > 6)) continue; if (o.clear && (d.id === 'tuft' || d.id === 'flower') && Math.abs(d.x) < 22 && Math.abs(d.z) > 12 && Math.abs(d.z) < 34) continue; R.inst(d.id, d.x, d.id === 'hillfar' ? -3 : d.y, d.z, d.yaw, 0, 0, 0, 0, 0, 0, d.s, d.team, 0, d.sd, 0, 0); }
    const B = o.battle; if (B) { for (const d of B.drgs) if (d.uid === undefined || d.uid !== o.hide) d.solo ? this.solo(d, o.al === undefined ? 1 : o.al, dt, B) : this.wyrm(d, o.al === undefined ? 1 : o.al, dt, B); if (this.gh.length) this.ghosts(dt); for (const k of B.stakes) R.inst('stake', k.x, landH(this.land, k.x, k.z), k.z, k.side ? 0 : Math.PI, 0, 0, 0, 0, 0, 0, 1, k.side, 0, 0, 0, 0); const nr = this.near ? this.near * this.cam.d : 0; for (const m of B.men) if (!m.out && m.s.uid !== o.hide && !(nr && Math.hypot(m.x - e[0], m.z - e[2]) < nr) && !(this.lone && m.side === this.lone.side && (m.x - this.lone.x) * (m.x - this.lone.x) + (m.z - this.lone.z) * (m.z - this.lone.z) < 330 && Math.hypot(m.x - e[0], m.z - e[2]) < this.cam.d + 7)) this.man(m, o.al === undefined ? 1 : o.al, dt);
      for (const p of B.pr) { const t = clamp((p.t + (o.al || 0) / 30) / p.T, 0, 1), h = q => p.y0 + (p.y1 - p.y0) * q + p.arc * 4 * q * (1 - q) * .55, x = p.x0 + (p.x1 - p.x0) * t, z = p.z0 + (p.z1 - p.z0) * t, y = h(t), y2 = h(Math.min(1, t + .02)), l = Math.hypot(p.x1 - p.x0, p.z1 - p.z0) * .02; const roll = p.k === 'stone' || p.k === 'pot'; R.inst(p.k, x, y, z, Math.atan2(p.x1 - p.x0, p.z1 - p.z0), roll ? this.t * 7 : Math.atan2(y - y2, l), 0, 0, 0, 0, 0, p.k === 'stone' ? .95 : 1.25, p.side, 0, 0, 0, 0); if (p.k === 'stone' && Math.random() < dt * 30) this.part(0, x, y, z, .4, [1, 1, 1], .35, { a: .5 }); if (p.k === 'pot' && Math.random() < dt * 26) this.part(0, x, y + .3, z, .34, [.66, .66, .72], .5, { a: .8, gr: 1.2 }); if (p.k === 'rkt' && Math.random() < dt * 11) this.part(0, x, y, z, .34, [.96, .95, .98], .9, { a: .7, gr: 1.4 }); }
      if (B.flames.length) this.burning(B, dt);
      for (const f of B.fires) if (Math.random() < dt * 8) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * f.r * .9, k = Math.min(1, (f.T - f.t) * .6); this.part(0, f.x + Math.cos(a) * d, landH(this.land, f.x, f.z) + .5 + .4 * k, f.z + Math.sin(a) * d, (.55 + Math.random() * .6) * k, [.64, .64, .7], 1 + Math.random() * .5, { vy: 1.3, vx: .4, a: .6, gr: 1.2 }); if (Math.random() < .12) this.part(0, f.x, landH(this.land, f.x, f.z) + 1.6, f.z, .6, [.34, .31, .36], 1.6, { vy: 2, vx: .6, a: .5, gr: 1.6 }); } }
    if (o.extra) for (const q of o.extra) R.inst(q.id, q.x, q.y === undefined ? landH(this.land, q.x, q.z) : q.y, q.z, q.yaw, q.ph || 0, q.wa || 0, q.at || 0, q.gd || 0, 0, q.fl || 0, q.s || 1, q.team, q.aim || 0, q.sd, 0, q.ch || 0);
    for (let i = this.stuck.length - 1; i >= 0; i--) { const a = this.stuck[i]; a.t += dt; if (a.t > 9) { this.stuck.splice(i, 1); continue; } R.inst(a.id, a.x, a.y - Math.max(0, a.t - 8) * .8, a.z, a.yaw, .95, 0, 0, 0, 0, 0, 1.15, 0, 0, 0, 0, 0); }
    R.toonAll(C, this.lite);
    // particles in the air
    let k = 0; const A = this.arr; if (!STILL && (this.ln === 'autumn' || this.ln === 'snow' || this.ln === 'meadow') && Math.random() < dt * (this.ln === 'snow' ? 26 : 5)) this.part(6, (Math.random() - .5) * 70, 9 + Math.random() * 8, (Math.random() - .5) * 70, this.ln === 'snow' ? .16 : .2, this.ln === 'snow' ? [1, 1, 1] : this.ln === 'autumn' ? [.9, .5, .2] : [1, .85, .9], 6, { vx: 1.4, vy: -1.6, vz: .6, vr: 2, a: .95 });
    for (let i = this.parts.length - 1; i >= 0; i--) { const p = this.parts[i]; p.t += dt; const t = p.t / p.life; if (t >= 1) { this.parts.splice(i, 1); continue; } p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.vr * dt; if (p.k === 0) { p.vx *= .94; p.vz *= .94; } if (k >= 900) continue; const j = k++ * 12; A[j] = p.x; A[j + 1] = p.y; A[j + 2] = p.z; A[j + 3] = p.s * (1 + p.gr * t); A[j + 4] = p.r; A[j + 5] = p.k; A[j + 6] = t; A[j + 7] = p.asp; A[j + 8] = p.c[0]; A[j + 9] = p.c[1]; A[j + 10] = p.c[2]; A[j + 11] = p.a; }
    R.fxPass(C, A, k, false);
    // labels
    cx.setTransform(this.od, 0, 0, this.od, 0, 0); cx.clearRect(0, 0, this.w, this.h); this.gloomy(dt, B); if (this.sk.length || this.white > .01) this.streaks(dt, cx); if (this.lk.wet) this.rainfall(dt, cx); if (B && B.wind && !STILL) this.breeze(dt, cx, B.wind); if (o.over) o.over(cx, this); this.words(dt);
  }
  /* rain on the glass side of the picture, and small rings where drops fall */
  rainfall(dt, cx) {
    const w = this.w, h = this.h, n = Math.round(Math.min(120, w * h / 3600)), t = STILL ? 0 : this.t; cx.lineWidth = 1.3; cx.strokeStyle = 'rgba(232,242,255,.42)'; cx.beginPath();
    for (let i = 0; i < n; i++) { const a = Math.sin(i * 91.7) * 43758.5, b = a - Math.floor(a), c = Math.sin(i * 12.99) * 4375.85, e = c - Math.floor(c), v = 1.5 + e * .9, y = ((b + t * v) % 1) * (h + 60) - 40, x = ((e + b * .37) % 1) * (w + 60) - y * .16 + 10, l = 13 + e * 12; cx.moveTo(x, y); cx.lineTo(x - l * .16, y + l); } cx.stroke();
    if (!STILL) for (let i = 0; i < 3; i++) if (Math.random() < dt * 22) { const x = (Math.random() - .5) * 56, z = (Math.random() - .5) * 70; this.ring(3, x, z, .55 + Math.random() * .3, [.9, .96, 1], .34, .75); }
  }
  /* the wind, drawn as long light lines over the field. dir 1: from Blue to Red */
  breeze(dt, cx, dir) {
    cx.lineCap = 'round'; for (let i = 0; i < 15; i++) { const a = Math.sin(i * 78.233) * 43758.5, b = a - Math.floor(a), c = Math.sin(i * 39.42) * 2375.8, e = c - Math.floor(c), p = (b + this.t * (.16 + e * .1)) % 1, x = (e - .5) * 54 + Math.sin(this.t * .7 + i) * 1.2, z = dir * (38 - p * 80), l = 5 + e * 4, A = Math.sin(p * 3.14) * .6; if (A < .05) continue;
      cx.beginPath(); for (let k = 0; k <= 5; k++) { const q = this.px(x + Math.sin(k * .9 + i + this.t * 2) * .35, 1.6 + e * 2, z + dir * l * k / 5); k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.lineWidth = 2; cx.strokeStyle = `rgba(255,255,255,${A.toFixed(2)})`; cx.stroke(); }
  }
  words(dt) {
    const cx = this.cx, col = [['#2f6bff', '#fff'], ['#ee2f38', '#fff'], ['#fff', '#1b3fb5'], ['#fff', '#b4131f'], ['#ffd400', '#191528']]; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round';
    for (let i = this.texts.length - 1; i >= 0; i--) { const q = this.texts[i]; q.t += dt; const T = 1.15; if (q.t > T) { this.texts.splice(i, 1); continue; } const [x, y] = this.px(q.x, q.y + q.t * 1.1, q.z), p = q.t < .12 ? .4 + q.t / .12 * .85 : q.t < .2 ? 1.25 - (q.t - .12) / .08 * .25 : 1, a = q.t > T - .25 ? (T - q.t) / .25 : 1, f = Math.round((q.big ? 21 : 16) * (this.w < 600 ? 1 : 1.25)); const c = col[q.col] || col[4];
      cx.save(); cx.globalAlpha = a; cx.font = `${f}px "Dela Gothic One", "Arial Black", sans-serif`; const hw = cx.measureText(q.text).width / 2 + 6; cx.translate(clamp(x, hw, this.w - hw), Math.max(70, y)); cx.rotate(-.06); cx.scale(p, p); cx.lineWidth = f * .34; cx.strokeStyle = q.col > 1 && q.col < 4 ? c[1] : '#191528'; cx.strokeText(q.text, 0, 0); cx.fillStyle = q.col < 2 ? '#fff' : c[0]; if (q.col < 2) { cx.lineWidth = f * .18; cx.strokeStyle = c[0]; cx.strokeText(q.text, 0, 0); } cx.fillText(q.text, 0, 0); cx.restore(); }
  }

  /* ---------- small pictures of every troop for the cards ---------- */
  thumb(id, team, size = 200, o = {}) {
    if (id === 'solo') o = Object.assign({ yaw: team ? -.4 : .4, at: -.35, gd: 1.05, seed: -.25, aim: .16, ch: .42, K: [1.5, 3.9] }, o);
    if (id === 'dragon') o = Object.assign({ yaw: team ? -.35 : .35, ph: 1.2, wa: 1, aim: -1, ch: 1 }, o);
    const gl = this.R.gl, S = size * 2; if (!this.fb || this.fs !== S) { this.fs = S; this.fb = gl.createFramebuffer(); const t = gl.createTexture(), r = gl.createRenderbuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, S, S); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, r); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindRenderbuffer(gl.RENDERBUFFER, null); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, S, S); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    const u = U[id], K = o.K || ({ catapult: [1.25, 5.6], elephant: [2.95, 8.8], dragon: [5.7, 12.5], banner: [2.35, 6.2], lancer: [2.0, 6.2], scout: [1.75, 4.7], harcher: [1.85, 4.9], kaze: [2.1, 6.2], spear: [1.5, 4.2], levy: [1.35, 3.5], javelin: [1.42, 3.5], pike: [1.85, 4.5], camel: [2.15, 5.7], gunner: [1.55, 3.7], wagon: [1.75, 4.3], fire: [1.36, 3.4], surgeon: [1.36, 3.4], rocket: [1.3, 4.7], sling: [1.36, 3.5], hook: [1.75, 4.6], mantlet: [1.25, 4], staker: [1.4, 3.7], water: [1.36, 3.4] })[id] || (u && u.cmd ? [1.35, 3.4] : [1.28, 3.2]), yaw = o.yaw === undefined ? (team ? -.5 : .5) : o.yaw, y = K[0], h = K[1], d = h / 2 / Math.tan(.17), e = [0, y + d * .16, d], V = M4.look(e, [0, y, 0]), vp = M4.mul(M4.persp(.34, 1, 1, 100, 0, 0), V), old = this.R.env;
    this.R.env = Object.assign({}, old, { t: o.t || 1.3, L: V3.norm([-.45, .75, .5]), shade: [.62, .6, .84], sun: [1, 1, 1], fogD: 900 }); this.R.begin(); this.R.inst(id, 0, 0, 0, yaw, o.ph || 0, o.wa || 0, o.at || 0, o.gd || 0, 0, 0, 1, team, o.aim === undefined ? (id === 'archer' || id === 'haru' || id === 'harcher' || id === 'crossbow' ? 1 : 0) : o.aim, ({ leon: .02, ren: .04, kaze: .14, haru: .06 })[id] || o.seed || .31, 0, o.ch || 0); this.R.toonAll({ vp, eye: e, right: [1, 0, 0], up: [0, 1, 0], ink: .0062 }, true); this.R.env = old;
    const b = new Uint8Array(S * S * 4); gl.readPixels(0, 0, S, S, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.bindFramebuffer(gl.FRAMEBUFFER, null); const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S); for (let j = 0; j < S; j++) im.data.set(b.subarray((S - 1 - j) * S * 4, (S - j) * S * 4), j * S * 4); x.putImageData(im, 0, 0); const q = document.createElement('canvas'); q.width = q.height = size; const z = q.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, size, size); return q;
  }
}
