/* ================= SCENE =================
   Puts a Battle (or a plan) on screen: light, landscape, camera, men, effects. */
const LOOK = {
  // 1. Fresh morning: vivid dew-bright emerald grass, crisp sky blue, bright warm morning sun, cool blue shadows
  meadow: { g: ['#58b24c', '#3b8f44', '#a3d765', '#d6ba80'], sky: ['#1f78f5', '#c8eeff', '#ffffff', '#9eb8ec'], sun: [1.06, 1.02, .93], shade: [.50, .58, .88], L: [-.56, .76, .40], leaf: 0, dust: [.91, .84, .68], mist: [.90, .96, 1.0], mote: [1.0, .97, .76], name: 'Meadow' },
  // 2. Golden autumn: orange trees and fallen leaves on faded olive-gold grass, royal cobalt sky melting into warm apricot gold
  autumn: { g: ['#b3a24a', '#8d8a3e', '#dcc468', '#a8713f'], sky: ['#2f74d8', '#ffdca8', '#fff7e4', '#d8a492'], sun: [1.10, .96, .80], shade: [.54, .48, .78], L: [-.68, .60, .38], leaf: 1, dust: [.90, .74, .52], mist: [1.0, .90, .74], mote: [1.0, .88, .54], name: 'Autumn fields' },
  // 3. Hot steppe: sun-scorched golden ochre, arid clay earth, high blazing azure sky & dusty gold horizon
  steppe: { g: ['#e0be68', '#c69a44', '#f3da8e', '#c28d54'], sky: ['#288ee8', '#f5e8c2', '#fffdf2', '#cabfa8'], sun: [1.11, 1.02, .85], shade: [.56, .52, .80], L: [-.38, .88, .28], leaf: 1, dust: [.92, .81, .58], mist: [.98, .92, .78], mote: [1.0, .93, .66], name: 'Steppe' },
  // 4. Red evening: dramatic twilight crimson-amber sunset, deep indigo zenith, bronze-olive terrain, royal violet shadows
  dusk:   { g: ['#6c8644', '#4f6a36', '#98a44c', '#a9744d'], sky: ['#32307c', '#ff865c', '#ffc896', '#94568a'], sun: [1.14, .82, .66], shade: [.42, .38, .78], L: [-.80, .42, .42], leaf: 1, dust: [.88, .66, .52], mist: [1.0, .68, .54], mote: [1.0, .76, .46], name: 'Dusk' },
  // 5. Dark rain: deep storm-soaked emerald-slate grass, brooding thundercloud navy sky, cool silver-blue overcast light
  rain:   { g: ['#4c7a49', '#355c3c', '#6a9658', '#7d684f'], sky: ['#3a4f6c', '#8ea3b8', '#c6d3e0', '#5e7189'], sun: [.86, .93, 1.04], shade: [.46, .54, .76], L: [-.36, .92, .28], leaf: 0, wet: 1, dust: [.58, .54, .50], mist: [.76, .84, .92], mote: [.82, .90, 1.0], name: 'Rain' },
  // 6. Pink dawn: luminous rose-blossom & peach sky, dewy jade-sage meadow, soft warm rose-gold first light
  dawn:   { g: ['#7cb564', '#5c9152', '#b4d67c', '#cfa47c'], sky: ['#5274cc', '#ffb6b8', '#fff0e6', '#d898b0'], sun: [1.10, .92, .86], shade: [.52, .46, .82], L: [-.82, .38, .38], leaf: 0, dust: [.92, .80, .72], mist: [1.0, .82, .86], mote: [1.0, .86, .82], name: 'Dawn' },
  // 7. Ice-blue snow: crisp glacier snowfield, deep arctic sapphire sky, frosty cyan horizon, vivid cobalt-blue shadows
  snow:   { g: ['#dcebf8', '#bfd8f2', '#f7fbff', '#b4c6dc'], sky: ['#3c8ce0', '#d8f0ff', '#ffffff', '#a2bee4'], sun: [1.02, 1.04, 1.09], shade: [.50, .64, .95], L: [-.52, .72, .46], leaf: 0, snow: 1, dust: [.92, .96, 1.0], mist: [.86, .95, 1.0], mote: [.90, .97, 1.0], name: 'Snow' }
};
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches; // the player's setting: never shake, never flash
let STILL = CALM; // no moving camera and no flying dust. Only the film, which he starts himself, may move
const ease = t => t * t * (3 - 2 * t);

/* how the one-man army stands: right and left arm forward (-) or back (+), out to the side, wrists (blade forward -), elbows, then lean, crouch, twist of the back, sideways.
   A cut has two of them: how he winds up, and where the blade ends */
const POSE = { calm: [.12, .05, .16, .2, .4, .3, .2, .15, .03, .06, .12, 0], draw: [-1.35, -1.2, -.75, -.6, -1.3, -1.1, 1.5, 1.3, .3, .6, .5, 0], ready: [-.95, .75, .25, .85, -1.0, -.35, .75, .35, .32, .85, .55, -.08], dash: [1.15, 1.3, .3, .5, -.3, -.25, .25, .2, .95, .3, .25, .05], hold: [-1.35, 1.05, 1.0, .7, -.35, -.25, .1, .3, .42, .95, -.7, .12], low: [-.65, 1.45, .4, .95, -.95, -.2, .2, .15, .8, 1.15, .4, .1],
  coil: [1.25, 1.1, .45, .5, .5, .5, .15, .15, .95, 1.6, .15, 0], spring: [-2.2, -2.0, .35, .4, .5, .4, .2, .2, -.25, -.35, 0, 0], tuck: [-.75, -.7, .75, .75, 1.0, 1.0, 1.2, 1.2, .75, 2.5, 0, 0], arch: [-3.0, -2.85, .3, .32, -1.0, -1.0, .7, .7, -.5, -1, 0, 0], drop: [-2.0, -1.9, .16, .18, .55, .55, .15, .15, .75, -.3, 0, 0], slam: [-1.15, -1.1, .2, .22, .5, .45, .3, .3, .9, 1.5, 0, 0],
  proud: [.1, .05, .42, .4, .15, .15, .2, .2, -.05, .02, 0, 0], flick: [.35, .3, .85, .8, -.35, -.35, .05, .05, .06, .15, 0, 0], reachR: [-1.35, .3, 0, .42, 1.25, .15, .05, .35, .14, .1, 1.0, 0], homeR: [-.55, .3, -.6, .42, 1.25, .15, .6, .35, .12, .06, 1.0, 0], reachL: [.12, -1.35, .3, 0, 1.25, 1.25, .3, .05, .14, .1, -1.0, 0], homeL: [.1, -.55, .26, -.6, 1.25, 1.25, .3, .6, .16, .05, -.95, 0], still: [.08, -.6, .2, -.5, 1.25, 1.25, .25, .6, .1, .03, -.55, 0] };
const CUTS = [ // from left above to right, the other way round, both from above, a turn with both arms wide, a low one upwards, a thrust through
  [[-2.15, .7, -.85, .55, -1.35, -.5, 1.5, .5, .1, .35, .95, .1], [-.85, 1.15, 1.35, .7, -.25, -.3, .08, .35, .5, .7, -1.05, -.15]],
  [[.8, -2.15, .6, -.85, -.5, -1.35, .5, 1.5, .1, .35, -.95, -.1], [1.2, -.85, .75, 1.35, -.3, -.25, .35, .08, .5, .7, 1.05, .15]],
  [[-2.95, -2.85, .1, .15, -1.3, -1.2, 1.35, 1.3, -.28, .1, .1, 0], [-.55, -.5, .25, .3, -.35, -.35, .05, .05, .85, .9, 0, 0]],
  [[-.9, -.9, -.6, -.6, -1.0, -1.0, 1.4, 1.4, .3, .7, .5, 0], [-.25, -.25, 1.5, 1.5, -.3, -.3, .05, .05, .18, .75, 0, 0]],
  [[.95, -.9, .7, .3, -.4, -1.2, .3, 1.1, .75, 1.1, -.8, .15], [-2.35, 1.0, .75, .6, -.3, -.4, .15, .3, -.12, .2, .7, -.1]],
  [[.6, -.7, .25, .4, -1.5, -.9, 1.7, .8, .25, .8, -.75, 0], [-1.55, 1.25, .08, .8, .02, -.3, 0, .2, .62, .95, .65, 0]]
];
const slow = t => t < .82 ? .8 * ease(t / .82) : t < .93 ? .8 : .8 + .2 * (t - .93) / .07; // nearly in, a short wait, and click
const mixP = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const pack = (a, b) => Math.round((clamp(a, -5.1, 5.1) + 5.12) * 400) * 4096 + Math.round((clamp(b, -5.1, 5.1) + 5.12) * 400);
class Scene {
  constructor(gl, ov) {
    this.cv = gl; this.ov = ov; this.cx = ov.getContext('2d'); this.lite = false;
    this.t = 0; this.cam = null; this.goal = null; this.parts = []; this.rings = []; this.texts = []; this.stuck = []; this.gh = []; this.sk = []; this.white = this.near = 0; this.arr = new Float32Array(12 * 1400); this.flat = new Float32Array(12 * 480); this.shake = 0; this.dpr = 1; this.slow = 0; this.q = 1; this.boot();
  }
  /* also used when the phone took the graphics memory away and gave it back */
  boot() { const n = this.ln || 'meadow', l = this.land || {}; this.R = new GLR(this.cv); buildModels(this.R); this.R.pal = new Float32Array(PALETTE.flat().flatMap(hex)); this.fb = null; this.key = null; this.look(n, l); }
  size(w, h) {
    this.w = w; this.h = h; this.dpr = Math.min(window.devicePixelRatio || 1, 2) * this.q; const W = Math.round(w * this.dpr), H = Math.round(h * this.dpr); if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } const d2 = Math.min(window.devicePixelRatio || 1, 2); this.od = d2; this.ov.width = Math.round(w * d2); this.ov.height = Math.round(h * d2);
  }
  look(name, land) {
    const k = LOOK[name] || LOOK.meadow, key = name + JSON.stringify(land); if (this.key === key) return; this.key = key; this.lk = k; this.ln = name; this.land = land;
    this.dustC = k.dust || [.93, .88, .78];
    this.R.env = { t: 0, L: V3.norm(k.L), shade: k.shade, sun: k.sun, fog: hex(k.sky[1]), fogD: 105, g: k.g.flatMap(hex), sky: k.sky.map(hex), wet: k.wet || 0, snow: k.snow || 0, leaf: name === 'autumn' ? 1 : name === 'dusk' ? .35 : 0, pic: [name === 'rain' || name === 'night' ? '' : name === 'dusk' || name === 'dawn' ? 'evening' : 'day', k.snow ? 'snow' : name === 'autumn' || name === 'steppe' ? 'dry' : 'grass'] };
    this.R.land(land); this.deco(land, k); this.stuck.length = 0; this.slabs = [];
  }
  deco(land, k) { // trees, rocks, tents and flags around the field — full and varied, never blocking the soldiers
    const r = rng(77), D = this.dec = [];
    const put = (id, x, z, s, team, yaw) => D.push({ id, x, z, y: landH(land, x, z), s, team: team || 0, yaw: yaw === undefined ? r() * 6.28 : yaw, sd: r() });
    const lf = k.leaf, sn = this.ln === 'snow';
    const tree = (x, z, s) => put(sn || r() < (lf ? .28 : .42) ? 'pine' : 'tree', x, z, s, lf);

    /* rich layered forest flanking both sides of the battlefield (strictly outside x: -30..30) */
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 32; i++) {
        const z = -66 + i * 4.3 + r() * 2.6;
        tree(sd * (35.5 + r() * 5.5), z, .72 + r() * .68);
        if (r() < .85) tree(sd * (42.5 + r() * 10), z + (r() - .5) * 4, .95 + r() * .75);
        if (r() < .55) tree(sd * (54 + r() * 14), z + (r() - .5) * 5, 1.2 + r() * .85);
        if (r() < .62) put('bush', sd * (32.8 + r() * 3.5), z + (r() - .5) * 3, .62 + r() * .78, lf);
        if (r() < .34) put('rock', sd * (32.4 + r() * 5.2), z + (r() - .5) * 3.5, .42 + r() * .85);
      }
      /* rocky flank outcrops & outer sentry flags along the outer sidelines */
      for (let i = 0; i < 6; i++) {
        const z = -34 + i * 13.6 + (r() - .5) * 4;
        if (r() < .65) put('rock', sd * (33.5 + r() * 4.5), z, .75 + r() * .75);
        if (r() < .5) put('bush', sd * (34.5 + r() * 3), z + 1.8, .85 + r() * .5, lf);
      }
    }

    /* both army camps behind the lines (z > 48 and z < -48): varied pavilions, side tents, flags, rocks & backdrop trees */
    for (const sd of [-1, 1]) {
      const tm = sd > 0 ? 0 : 1, face = sd > 0 ? 3.14 : 0;
      for (let i = 0; i < 30; i++) {
        const x = -68 + i * 4.7 + r() * 2.8;
        tree(x, sd * (65 + r() * 14), .9 + r() * .85);
        if (r() < .65) tree(x + (r() - .5) * 4, sd * (80 + r() * 14), 1.15 + r() * .8);
        if (r() < .35) put('bush', x, sd * (61 + r() * 5), .75 + r() * .7, lf);
      }
      /* main command pavilion + wing pavilions + smaller supply tents at varied angles */
      const campTents = [
        [0, 58.5, 1.85, face],
        [-14.5, 55.2, 1.42, face + .18], [14.5, 55.2, 1.42, face - .18],
        [-25.5, 57.5, 1.18, face + .34], [25.5, 57.5, 1.18, face - .34],
        [-7.2, 62.5, 1.12, face - .22], [7.2, 62.5, 1.12, face + .22],
        [-20.5, 63.2, .95, face + .45], [20.5, 63.2, .95, face - .45],
        [-33.5, 59.5, 1.05, face + .52], [33.5, 59.5, 1.05, face - .52]
      ];
      for (const [x, z, s, yw] of campTents) put('tent', x, sd * z, s, tm, yw);
      /* camp banner poles at varied heights & positions flanking the camp line */
      const campPoles = [
        [-28, 51, 1.02], [-21.5, 49.2, 1.24], [-11, 50.2, 1.12], [-4.5, 53.5, 1.38],
        [4.5, 53.5, 1.38], [11, 50.2, 1.12], [21.5, 49.2, 1.24], [28, 51, 1.02]
      ];
      for (const [x, z, s] of campPoles) put('pole', x, sd * z, s, tm, (r() - .5) * .35);
      /* scattered boulders & bushes framing the camp edges */
      for (let i = 0; i < 8; i++) {
        const x = -34 + i * 9.8 + (r() - .5) * 4;
        put(r() < .5 ? 'rock' : 'bush', x, sd * (52.5 + r() * 7), .55 + r() * .7, lf);
      }
      /* layered distant horizon hills */
      for (let i = 0; i < 6; i++) put('hillfar', -145 + i * 56 + r() * 18, sd * (148 + r() * 26), .85 + r() * .95, lf, (r() - .5) * .3);
    }
    for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) put('hillfar', sd * (162 + r() * 18), -118 + i * 56 + r() * 14, .9 + r() * .75, lf, 1.57 + (r() - .5) * .25);

    /* woods on the battlefield */
    for (const o of land.wood || []) {
      const n = Math.round(o.r * 1.85);
      for (let i = 0; i < n; i++) {
        const a = r() * 6.28, d = Math.sqrt(r()) * o.r * .95;
        put(lf || r() < .5 ? 'tree' : 'pine', o.x + Math.cos(a) * d, o.z + Math.sin(a) * d, .54 + r() * .34, lf);
      }
      for (let i = 0; i < Math.round(o.r * .8); i++) {
        const a = r() * 6.28, d = (.5 + r() * .5) * o.r;
        put('bush', o.x + Math.cos(a) * d, o.z + Math.sin(a) * d, .5 + r() * .45, lf);
      }
    }

    /* ground-level grass tufts & wildflowers across the meadow (never obscuring soldiers) */
    for (let i = 0; i < 120; i++) {
      const x = (r() - .5) * 64, z = (r() - .5) * 94;
      if (inSpot(land.marsh, x, z) || inSpot(land.river, x, z)) continue;
      const flChance = this.ln === 'meadow' ? .26 : this.ln === 'dawn' ? .18 : 0;
      put(r() < flChance ? 'flower' : 'tuft', x, z, .65 + r() * .75, sn ? 1 : lf); // dry grass in the snow
    }
    /* low edge rocks near the sidelines */
    for (let i = 0; i < 14; i++) {
      const x = (r() < .5 ? -1 : 1) * (27.2 + r() * 5.2), z = (r() - .5) * 84;
      put('rock', x, z, .38 + r() * .68);
    }
    /* narrow valley pass cliffs */
    if (land.pass) for (const sd of [-1, 1]) for (let z = -43; z < 44; z += 2.5 + r() * 1.1) {
      put('rock', sd * (land.pass + 1 + r() * 1.1), z, .95 + r() * 1.0);
      if (r() < .68) put('rock', sd * (land.pass + 2.8 + r() * 1.4), z + 1, 1.3 + r() * 1.1);
      if (r() < .48) put('pine', sd * (land.pass + 5 + r() * 5), z, .7 + r() * .55, lf);
    }
    /* river banks */
    for (const o of land.river || []) for (let i = 0; i < 52; i++) {
      const x = (r() - .5) * 124, sd = r() < .5 ? -1 : 1;
      if (inSpot((land.ford || []).map(f => ({ x: f.x, z: f.z, r: f.r + 1, rz: 12 })), x, o.z)) continue;
      put(r() < .35 ? 'rock' : 'tuft', x, o.z + sd * (o.rz + .5 + r() * 1.0), r() < .35 ? .35 + r() * .42 : 1.1 + r() * .75, 0);
    }
    /* marsh reeds */
    for (const o of land.marsh || []) for (let i = 0; i < 14; i++) {
      const a = r() * 6.28;
      put('tuft', o.x + Math.cos(a) * o.r, o.z + Math.sin(a) * (o.rz || o.r), 1.2 + r() * .7, 0);
    }
    this.fieldDeco(land, put); // walls, bridges, fires
  }

  /* ---------- camera (kept exactly as original) ---------- */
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
  to(c, speed) { if (!(c.d > 0)) return; /* a window too small to show anything */ if (!this.cam || speed === 0) this.cam = Object.assign({}, c, { T: c.T.slice() }); this.goal = c; this.cs = speed || 3; }
  view(dt) {
    const c = this.cam, g = this.goal, k = 1 - Math.exp(-this.cs * dt); for (let i = 0; i < 3; i++) c.T[i] += (g.T[i] - c.T[i]) * k; for (const n of ['pitch', 'd', 'fov', 'ox', 'oy']) c[n] += (g[n] - c[n]) * k; c.yaw += wrapA(g.yaw - c.yaw) * k;
    let sx = 0, sy = 0; if (this.shake > 0 && !CALM) { this.shake = Math.max(0, this.shake - dt * 2.2); const a = this.shake * this.shake * .9; sx = Math.sin(this.t * 71) * a; sy = Math.cos(this.t * 83) * a; }
    const f = [-Math.sin(c.yaw) * Math.cos(c.pitch), -Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch)], T = [c.T[0] + sx, c.T[1] + sy, c.T[2]], e = V3.sub(T, V3.mul(f, c.d)); if (e[1] < 1.2) e[1] = 1.2;
    this.R.env.fogD = Math.max(110, c.d * 1.35);
    const V0 = M4.look(e, T), ro = c.roll || 0, V = ro ? M4.mul(new Float32Array([Math.cos(ro), Math.sin(ro), 0, 0, -Math.sin(ro), Math.cos(ro), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), V0) : V0, vp = M4.mul(M4.persp(c.fov, this.w / this.h, Math.max(1, c.d * .05), 700, c.ox, c.oy), V);
    this.C = { vp, eye: e, right: [V[0], V[4], V[8]], up: [V[1], V[5], V[9]], f, ink: (this.w < 600 ? 1.15 : 1.35) / this.h * 2 * Math.tan(c.fov / 2) };
  }
  px(x, y, z) { if (!this.C) return [-999, -999, -1]; const m = this.C.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 * this.w + this.w / 2, this.h / 2 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5 * this.h, w]; }
  ground(px, py) { if (!this.C) return null; const I = M4.inv(this.C.vp), P = z => { const x = px / this.w * 2 - 1, y = 1 - py / this.h * 2, w = I[3] * x + I[7] * y + I[11] * z + I[15]; return [(I[0] * x + I[4] * y + I[8] * z + I[12]) / w, (I[1] * x + I[5] * y + I[9] * z + I[13]) / w, (I[2] * x + I[6] * y + I[10] * z + I[14]) / w]; }, a = P(-1), b = P(1), t = a[1] / (a[1] - b[1]); return t > 0 ? [a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t] : null; }

  /* ---------- effects ---------- */
  part(k, x, y, z, s, c, life, o = {}) { if (this.rich && k === 0) { if (Math.random() < .4) return; s *= .5; o = Object.assign({}, o, { a: (o.a === undefined ? 1 : o.a) * .55 }); } // the camera is close: finer dust
    if (this.parts.length > 1280) this.parts.splice(0, 60); this.parts.push({ k, x, y, z, s, c, life, t: 0, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, r: o.r || 0, vr: o.vr || 0, asp: o.asp || 1, a: o.a === undefined ? 1 : o.a, gr: o.gr || 0 }); }
  ring(k, x, z, s, c, life, a = 1) { this.rings.push({ k, x, z, y: landH(this.land, x, z) + .08, s, c, life, t: 0, a, r: Math.random() * 6 }); }
  say(text, x, y, z, col, big) { if (this.rich && !big) return; /* the film tells it without words */ text = tr(text); const n = this.texts.filter(q => q.t < .5 && Math.hypot(q.x - x, q.z - z) < 9).length; if (big !== 2 && (n || this.texts.length > 5)) return; this.texts.push({ text, x, y, z, col, big, t: 0 }); }
  dust(x, z, n, s = 1, c) { const y = landH(this.land, x, z); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 2.2; this.part(0, x + Math.cos(a) * .45, y + .32, z + Math.sin(a) * .45, (.36 + Math.random() * .48) * s, c || this.dustC || [.93, .88, .78], .52 + Math.random() * .38, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1 + Math.random() * 1.1, a: .86, gr: .68, r: Math.random() * 6.28, vr: (Math.random() - .5) * 1.4 }); } }
  /* steel-on-steel spark burst: white & orange flashes + small bright falling points */
  sparks(x, y, z, n, s = 1) {
    if (this.rich) s *= .36;
    this.part(1, x, y, z, .72 * s, [1, .98, .92], .19, { r: Math.random() * 3.14 });
    this.part(1, x + (Math.random() - .5) * .25, y + (Math.random() - .5) * .2, z + (Math.random() - .5) * .25, .56 * s, [1, .60, .14], .23, { r: Math.random() * 3.14 });
    const pts = this.lite ? Math.min(2, n) : n;
    for (let i = 0; i < pts; i++) {
      const a = Math.random() * 6.283, v = 2.6 + Math.random() * 4.4, warm = Math.random() < .58;
      this.part(4, x, y, z, (.075 + Math.random() * .07) * s, warm ? [1, .64, .18] : [1, .97, .82], .28 + Math.random() * .26, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 2.4 + Math.random() * 3.6, g: 15, a: .98 });
    }
  }
  /* bits of turf and earth. v: how hard they fly, dx dz: where to */
  clods(x, y, z, n, v, dx = 0, dz = 0, s = 1) { if (STILL) return; const sn = this.ln === 'snow', R = Math.random; for (let i = 0; i < n; i++) this.part(4, x + (R() - .5) * .5, y + .12, z + (R() - .5) * .5, (.045 + R() * .07) * s, sn ? [.93, .97, 1] : i % 3 ? [.36, .27, .19] : this.R.env.g || [.3, .5, .2], .45 + R() * .35, { vx: dx + (R() - .5) * v, vz: dz + (R() - .5) * v, vy: v * (.8 + R() * .9), g: 15 }); }
  events(list) {
    for (const e of list) {
      const y = e.x === undefined ? 0 : landH(this.land, e.x, e.z);
      switch (e.k) {
        case 'hit': {
          const dart = ['arrow', 'bolt', 'jav', 'ball', 'rkt', 'pebble'].includes(e.kind);
          if (dart) {
            this.part(1, e.x, y + e.y, e.z, e.big ? 1.15 : .62, [1, .97, .88], .20, { r: Math.random() * 3 });
            for (let i = 0; i < (e.big ? 3 : 2); i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 3; this.part(4, e.x, y + e.y, e.z, .07, [1, .9, .62], .26, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 2 + Math.random() * 2.5, g: 14 }); }
          } else {
            /* steel on steel: white and orange sparks with small falling points */
            this.sparks(e.x, y + e.y, e.z, e.big ? 6 : 4, e.big ? 1.35 : .95);
          }
          if (e.kind === 'cut' || e.kind === 'crush') {
            if (Math.random() < .65) this.part(2, e.x, y + e.y + .2, e.z, e.big ? 2.1 : 1.38, [1, .98, .92], .22, { r: Math.random() * 6.28 });
          }
          break;
        }
        case 'block': {
          /* steel/shield clash: crisp white & orange sparks with falling points */
          this.sparks(e.x, y + e.y, e.z, e.shot ? 3 : 5, e.shot ? .75 : .95);
          if (!e.shot) { this.part(5, e.x, y + e.y + .1, e.z, .62, [1, .96, .84], .17, { a: .8 }); if (this.rich) this.clods(e.x, y, e.z, 3, 1.6); } // the shield rings, his feet dig in
          break;
        }
        case 'dead': this.dust(e.x, e.z, 2, .8); break; // the real dust comes when he hits the ground, see man()
        case 'charge': {
          /* cavalry charge: a wall of dust, flying earth, white-orange sparks & short camera shake */
          this.part(5, e.x, y + 1.4, e.z, this.rich ? 2.2 : 4.8, [1, .98, .92], this.rich ? .2 : .38, { a: this.rich ? .45 : 1 });
          this.ring(3, e.x, e.z, 4.4, [1, .95, .82], .38, .85);
          const dc = this.dustC || [.93, .88, .78], earth = this.ln === 'snow' ? [.86, .92, .98] : [.38, .30, .23];
          const wallN = this.lite ? 5 : this.rich ? 8 : 10; if (this.rich) this.clods(e.x, y, e.z, 16, 5, 0, 0, 1.5);
          for (let i = 0; i < wallN; i++) {
            const sp = (i / Math.max(1, wallN - 1) - .5) * 4.4, a = Math.random() * 6.28, v = 1.8 + Math.random() * 3.4;
            this.part(0, e.x + sp + (Math.random() - .5) * .6, y + .35 + Math.random() * .5, e.z + (Math.random() - .5) * 1.4, (.55 + Math.random() * .55) * 1.35, dc, .65 + Math.random() * .42, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.5 + Math.random() * 1.8, a: .9, gr: .95, r: Math.random() * 6 });
          }
          for (let i = 0; i < (this.lite ? 4 : 9); i++) {
            const a = Math.random() * 6.28, v = 2.6 + Math.random() * 4.4;
            this.part(4, e.x + (Math.random() - .5) * 2.2, y + .45, e.z + (Math.random() - .5) * 1.6, .13 + Math.random() * .13, earth, .62 + Math.random() * .26, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 4.5 + Math.random() * 4.2, g: 17, r: Math.random() * 6 });
          }
          for (let i = 0; i < 4; i++) this.sparks(e.x + (Math.random() - .5) * 2, y + 1 + Math.random() * 1.6, e.z + (Math.random() - .5) * 2, 2, 1.05);
          this.shake = Math.min(1, this.shake + .24);
          if (e.s.u.charge > 60) this.say('Charge!', e.x, y + 4, e.z, e.s.side);
          break;
        }
        case 'brace': this.say('Spears!', e.x, y + 4, e.z, e.s.side); for (let i = 0; i < 3; i++) this.sparks(e.x + (Math.random() - .5) * .8, y + 1.5, e.z + (Math.random() - .5) * .8, 3, 1.15); this.dust(e.x, e.z, 5, 1.2); break;
        case 'flanked': if (!e.mute) this.say('From behind!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 1 - e.s.side); break;
        case 'rout': this.say('They run!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 2 + e.s.side); break;
        case 'mess': this.say('Disorder!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4.6, e.s.cz, 2 + e.s.side); this.dust(e.s.cx, e.s.cz, 8, 1.4); break;
        case 'weary': this.say('Tired!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 2 + e.s.side); break;
        case 'rally': this.say('Back in line!', e.s.cx, 4, e.s.cz, e.s.side); break;
        case 'gate': case 'breach': case 'mind': this.fieldEvent(e); break;
        case 'help': this.say('Help them!', e.s.cx, 4.4, e.s.cz, e.s.side); break;
        case 'go': this.say('Go!', e.s.cx, 4.4, e.s.cz, e.s.side); break;
        case 'arrive': for (let i = 0; i < 4; i++) this.dust(e.x + (Math.random() - .5) * 14, e.z + (Math.random() - .5) * 10, 6, 1.9); break;
        case 'cartlost': this.dust(e.s.cx, e.s.cz, 14, 1.8); break;
        case 'up': this.say('Ready!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'feint': { const L = []; if (e.q) for (const s of e.q) L.push(s); for (const s of L) this.dust(s.cx, s.cz, 5, 1.3); break; }
        case 'turned': this.say('Turn!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'pull': this.say('Step back!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); this.dust(e.s.cx, e.s.cz, 6, 1.2); break;
        case 'pulled': this.say('Stand!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'swap': this.say('Fresh men!', e.p.cx, landH(this.land, e.p.cx, e.p.cz) + 4, e.p.cz, e.side); this.dust(e.p.cx, e.p.cz, 5, 1.1); break;
        case 'aim': this.say('That one!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, e.s.side); break;
        case 'spring': this.say('Now!', e.x, landH(this.land, e.x, e.z) + 4, e.z, e.side, 1); this.clods(e.x, landH(this.land, e.x, e.z) + .3, e.z, 14, 4.2); this.dust(e.x, e.z, 12, 1.7); this.shake = Math.min(1, this.shake + .2); break;
        case 'fright': if (e.n) this.say('From the grass!', e.x, landH(this.land, e.x, e.z) + 4.6, e.z, e.side); break;
        case 'getoff': this.say('Off the horses!', e.x, landH(this.land, e.x, e.z) + 4, e.z, e.side); this.dust(e.x, e.z, 14, 1.8); break;
        case 'skewer': { const y = landH(this.land, e.x, e.z), n = 6; for (let i = 0; i < n; i++) this.sparks(e.x0 + (e.x - e.x0) * i / n, y + 1.2, e.z0 + (e.z - e.z0) * i / n, e.n > 1 ? 3 : 1, 1.1); this.dust(e.x, e.z, 4, 1.1); if (e.n > 2) { this.say(TX`${e.n} with one bolt!`, e.x, y + 4, e.z, e.side); this.shake = Math.min(1, this.shake + .16); } break; }
        case 'around2': this.say('Around!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4.6, e.s.cz, e.s.side); break;
        case 'mad': this.say('Panic!', e.s.cx, 6, e.s.cz, 2 + e.s.side, 1); break;
        case 'blind': this.say('No clear shot', e.s.cx, 4, e.s.cz, 2 + e.s.side); break;
        case 'fallen': this.say(TX`${e.s.side ? e.s.u.title : e.s.u.name} has fallen!`, e.s.cx, 5, e.s.cz, 2 + e.s.side, 1); this.shake = .8; break;
        case 'flagdown': this.say('The flag is down', e.s.cx, 5, e.s.cz, 2 + e.s.side); break;
        case 'stomp': this.ring(3, e.x, e.z, 3.9, [1, .96, .85], .42, .92); this.dust(e.x, e.z, 6, 1.35); this.shake = Math.min(1, this.shake + .15); break;
        case 'boom': {
          /* heavy stones: earth flying up, a ring of dust, a dark mark on the ground */
          this.ring(3, e.x, e.z, 6.2, [1, .95, .82], .52, 1);
          this.ring(4, e.x, e.z, 3.2, [.18, .15, .13], 13, .65);
          const dc = this.dustC || [.93, .88, .78], earth = this.ln === 'snow' ? [.78, .86, .95] : [.36, .29, .24];
          const ringN = this.lite ? 8 : 14;
          for (let i = 0; i < ringN; i++) {
            const a = i / ringN * 6.283 + (Math.random() - .5) * .25, v = 4.2 + Math.random() * 3.2;
            this.part(0, e.x + Math.cos(a) * 1.15, y + .38, e.z + Math.sin(a) * 1.15, .68 + Math.random() * .55, dc, .72 + Math.random() * .42, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.2 + Math.random() * 1.4, a: .9, gr: 1.15, r: Math.random() * 6 });
          }
          /* central plume of dust */
          this.dust(e.x, e.z, this.lite ? 5 : 9, 1.9);
          /* flying earth clods and stone chips shooting high up */
          for (let i = 0; i < (this.lite ? 8 : 18); i++) {
            const a = Math.random() * 6.283, v = 2.8 + Math.random() * 6.2;
            this.part(4, e.x + Math.cos(a) * .5, y + .6, e.z + Math.sin(a) * .5, .15 + Math.random() * .20, i % 3 === 0 ? [.52, .48, .44] : earth, .85 + Math.random() * .35, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 6.2 + Math.random() * 6.4, g: 18, r: Math.random() * 6 });
          }
          this.shake = Math.min(1, this.shake + .6);
          if (e.n > 4) this.say(e.n + ' hit!', e.x, y + 4, e.z, 4, 1);
          break;
        }
        case 'stick': if (this.stuck.length > 130) this.stuck.splice(0, 20); this.stuck.push({ id: e.id, x: e.x, y: y + .35, z: e.z, yaw: Math.atan2(e.dx, e.dz), t: 0 }); break;
        case 'shoot': if (e.kind === 'stone') this.dust(e.x, e.z, 5, 1.25);
          if (e.kind === 'ball') { const a = Math.sin(e.yaw), b = Math.cos(e.yaw); this.sparks(e.x + a * 2.2, e.y, e.z + b * 2.2, 4, 1.1); for (let i = 0; i < 4; i++) this.part(0, e.x + a * (2.2 + i * .5), e.y + .1, e.z + b * (2.2 + i * .5), .55 + Math.random() * .45, [.95, .95, .98], 1.5 + Math.random() * .8, { vx: a * 2.2 + .5, vz: b * 2.2, vy: .7 + Math.random() * .5, a: .82, gr: 1.35, r: Math.random() * 6 }); } break;
        case 'flames': this.ring(4, e.x, e.z, 2.3, [.38, .38, .44], 11, .42); for (let i = 0; i < 7; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 2.4; this.part(0, e.x, y + .7, e.z, .7 + Math.random() * .6, [.62, .62, .68], .95 + Math.random() * .4, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1.6, a: .86, gr: 1.35, r: Math.random() * 6 }); } break;
        case 'salvo': this.say('Rockets!', e.x, y + 5, e.z, e.s.side, 1); this.shake = Math.min(1, this.shake + .35); for (let i = 0; i < 14; i++) this.part(0, e.x + (Math.random() - .5) * 3, y + 1.6, e.z + (Math.random() - .5) * 3, .9 + Math.random() * .7, [.95, .94, .97], 2 + Math.random(), { vx: (Math.random() - .5) * 3, vz: (Math.random() - .5) * 3, vy: 1.2, a: .85, gr: 1.6, r: Math.random() * 6 }); break;
        case 'pop': this.sparks(e.x, y + .7, e.z, 3, .85); if (Math.random() < .5) this.part(0, e.x, y + .6, e.z, .5, [.9, .88, .9], .6, { vy: 1, a: .7, gr: 1 }); break;
        case 'pin': if (e.s.pins === Math.ceil(e.s.n0 * .45)) this.say('Shields pinned!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 4, e.s.cz, 1 - e.s.side); break;
        case 'staked': this.say('Stakes!', e.x, y + 4, e.z, e.side); this.dust(e.x, e.z, 7, 1.35); break;
        case 'stink': this.say('That smell!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + 5, e.s.cz, 2 + e.s.side); for (let i = 0; i < 5; i++) this.part(0, e.s.cx + (Math.random() - .5) * 4, 2.4, e.s.cz + (Math.random() - .5) * 4, .5, [.72, .82, .42], 1.1, { vy: 1, a: .7, gr: 1 }); break;
        case 'jump': this.say(e.s.u.beast ? 'It shies!' : 'They shy!', e.s.cx, landH(this.land, e.s.cx, e.s.cz) + (e.s.u.beast ? 6.6 : 5), e.s.cz, 2 + e.s.side); break;
        case 'crash': this.dust(e.x, e.z, 6, 1.35); this.sparks(e.x, y + 1.4, e.z, 4, 1.1); this.shake = Math.min(1, this.shake + .12); break;
        case 'heal': this.part(8, e.x, y + 2.9, e.z, .34, [.2, .78, .36], .8, { vy: 1.1 }); break;
        case 'stand': this.part(5, e.x, y + 1.2, e.z, 1.7, [.75, 1, .8], .5); for (let i = 0; i < 3; i++) this.part(8, e.x + (i - 1) * .7, y + 2.2 + (i % 2) * .5, e.z, .36, [.2, .78, .36], .9, { vy: 1.3 }); this.say('Back on his feet!', e.x, y + 4, e.z, e.side); break;
        case 'dragon': { const w = e.w; if (w === 'roar') { this.shake = 1; for (let i = 0; i < 3; i++) setTimeout(() => { this.part(5, e.d.x, e.d.h + 6, e.d.z, 9 + i * 5, [1, .8, .6], .6, { a: .8 }); this.shake = Math.max(this.shake, .8 - i * .1); }, i * 190); this.ring(3, e.x, e.z, 14, [1, .9, .7], .8, .9); } else if (w === 'off' || w === 'land') { this.shake = Math.max(this.shake, .5); this.ring(3, e.x, e.z, 10, [1, .96, .85], .5, .9); this.dust(e.x, e.z, 26, 1.3); }
          else if (w === 'slam' || w === 'sweep') { const b = w === 'slam'; this.shake = 1; this.ring(3, e.x, e.z, 10, [1, .95, .8], .45, 1); setTimeout(() => this.ring(3, e.x, e.z, 15, [1, .9, .75], .6, .8), 90); if (b) this.ring(4, e.x, e.z, 5.5, [.2, .16, .16], 14, .5); for (let i = 0; i < 44; i++) { const a = Math.random() * 6.28, v = 8 + Math.random() * 14; this.part(0, e.x + Math.cos(a) * 3, y + .3, e.z + Math.sin(a) * 3, .35 + Math.random() * .6, this.dustC || [.93, .88, .78], .5 + Math.random() * .5, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 1 + Math.random() * 2.4, a: .7, gr: 1.5 }); if (b && i < 16) this.part(4, e.x + Math.cos(a) * 3, y + .6, e.z + Math.sin(a) * 3, .16 + Math.random() * .22, [.4, .33, .3], 1, { vx: Math.cos(a) * v * .6, vz: Math.sin(a) * v * .6, vy: 6 + Math.random() * 7, g: 18 }); } } break; }
        case 'blade': {
          const w = e.w, d = e.d, sd = d && d.side, star = (x, z, n, s) => { if (this.rich) { n = 1; s *= .5; } for (let i = 0; i < n; i++) this.part(1, x + (Math.random() - .5) * s, y + .8 + Math.random() * 2, z + (Math.random() - .5) * s, (.6 + Math.random() * .9) * (this.rich ? .5 : 1), [1, 1, 1], .2 + Math.random() * .12, { r: Math.random() * 3 }); for (let i = 0; i < n * .6; i++) this.part(2, x + (Math.random() - .5) * s, y + 1 + Math.random() * 1.2, z + (Math.random() - .5) * s, 1.6 + Math.random() * 1.4, [1, 1, 1], .24, { r: Math.random() * 6.28 }); };
          if (w === 'draw') { this.sum = 0; this.shake = Math.max(this.shake, .35); this.ring(3, e.x, e.z, 7, [1, 1, 1], .6, .7); this.dust(e.x, e.z, 14, .45); }
          else if (w === 'dash') { this.flash(e.x, e.z, e.x1, e.z1, sd, { w: e.first ? 1.5 : 1.1, T: e.first ? .8 : .55, n: this.rich ? 0 : 5 }); this.dust(e.x, e.z, 16, .55); this.shake = Math.max(this.shake, .3); }
          else if (w === 'cut') { this.flash(e.x0, e.z0, e.x1, e.z1, sd, { w: 1.15, T: .75, n: this.rich ? 0 : 3, c: (Math.random() - .5) * 5 }); this.shake = Math.max(this.shake, .4); }
          else if (w === 'slide') this.part(1, e.x, y + 1.7, e.z, .5, [1, 1, 1], .16, { r: .3 });
          else if (w === 'fall') { if (e.big) { const a = .5 + Math.random() * 2.1, l = 5; this.sk.push({ a: [e.x - Math.cos(a) * l, y + 2.2, e.z - Math.sin(a) * l], b: [e.x + Math.cos(a) * l, y + 1.2, e.z + Math.sin(a) * l], t: 0, T: .3, side: 0, w: .5, c: 0 }); } star(e.x, e.z, e.big ? 5 : 8, 5); this.dust(e.x, e.z, 8, 1.3); this.shake = Math.max(this.shake, .5); this.ring(3, e.x, e.z, 6, [1, 1, 1], .4, .8); this.sum = (this.sum || 0) + e.n; if (!this.rich) this.texts.push({ text: '×' + this.sum, x: e.x, y: y + 4.2, z: e.z, col: 4, big: 1, t: 0 }); }
          else if (w === 'leap') { this.ring(3, e.x, e.z, 8, [1, 1, 1], .45, .9); this.dust(e.x, e.z, 22, 1.2); this.shake = Math.max(this.shake, .5); }
          else if (w === 'dive') { this.sk.push({ a: [d.x + (d.wx > 0 ? -9 : 9), y + 13.5, d.z], /* slanting: straight down it would make a cross with his last cut */ b: [d.wx, landH(this.land, d.wx, d.wz) + .5, d.wz], t: 0, T: .6, side: sd, w: 1.5, c: 0 }); this.part(1, d.x, y + 14, d.z, .8, [1, 1, 1], .2, { r: .5 }); }
          else if (w === 'coil') { this.dust(e.x, e.z, 10, .7); this.ring(3, e.x, e.z, 4, [1, 1, 1], .4, .6); }
          else if (w === 'land') { // both blades go into the ground, and the ground breaks
            if (!STILL) { this.ring(8, e.x, e.z, 8.5, [.1, .07, .07], 70, .95); const S1 = this.slabs || (this.slabs = []); if (S1.length > 40) S1.splice(0, 16); for (let i = 0; i < 15; i++) { const in1 = i < 6, a = i / (in1 ? 6 : 9) * 6.283 + Math.random() * .45, r = in1 ? 1.9 + Math.random() * .5 : 3.7 + Math.random() * 2.2; S1.push({ id: Math.random() < .55 ? 'slab' : 'slab2', x: e.x + Math.sin(a) * r, z: e.z + Math.cos(a) * r, yaw: a, s: (in1 ? .75 : .5) + Math.random() * .4, t: 0, w: r * .018, k: Math.random() }); }
              for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, v = 3 + Math.random() * 7; this.part(4, e.x + Math.cos(a) * 1.5, y + .4, e.z + Math.sin(a) * 1.5, .16 + Math.random() * .3, i & 1 ? [.42, .3, .2] : [.3, .22, .17], 1.3, { vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: 9 + Math.random() * 9, g: 21, r: Math.random() * 6 }); } }
            this.shake = 1; this.ring(3, e.x, e.z, 9, [1, 1, 1], .45, 1); setTimeout(() => this.ring(3, e.x, e.z, 14, [1, .97, .88], .6, .8), 90); this.ring(4, e.x, e.z, 5, [.2, .16, .16], 14, .5); this.dust(e.x, e.z, 34, 1.4); star(e.x, e.z, 10, 8); for (let i = 0; i < 18; i++) { const a = Math.random() * 6.28, v = 8 + Math.random() * 10; this.part(4, e.x + Math.cos(a) * 2, y + .6, e.z + Math.sin(a) * 2, .14 + Math.random() * .2, [.4, .33, .3], 1, { vx: Math.cos(a) * v * .6, vz: Math.sin(a) * v * .6, vy: 6 + Math.random() * 7, g: 18 }); } }
          else if (w === 'strike') { star(e.x, e.z, this.rich ? 1 : 2, 1.2); if (!STILL && d.x0 !== undefined) this.flash(d.x0, d.z0, d.wx, d.wz, sd, { w: this.rich ? .3 : .5, T: this.rich ? .22 : .34, n: this.rich ? 0 : 2, c: d.hits & 1 ? 1.5 : -1.5 }); this.part(2, (e.x + d.x) / 2, y + 1.9, (e.z + d.z) / 2, this.rich ? 1.7 : 2.9, [1, 1, 1], this.rich ? .16 : .24, { r: d.hits & 1 ? .7 : 2.6 }); this.dust(e.x, e.z, 4, .8); this.shake = Math.max(this.shake, .2); this.sum = (this.sum || 0) + 1; if (this.sum % 5 === 0 && !this.rich) this.texts.push({ text: '×' + this.sum, x: d.x, y: y + 5, z: d.z, col: 4, big: 1, t: 0 }); }
          else if (w === 'parry') { this.sparks(e.x, y + 1.6 + Math.random(), e.z, 3, .8); }
          else if (w === 'gone') { this.part(9, e.x, y + 2, e.z, 5, [.9, .96, 1], .3, { a: .9 }); this.dust(e.x, e.z, 12, 1.1); this.shake = Math.max(this.shake, .4); }
          else if (w === 'back') { this.ring(3, e.x, e.z, 5, [1, 1, 1], .4, .8); this.dust(e.x, e.z, 8, 1); }
          else if (w === 'sheath') { this.part(1, e.x, y + 3.2, e.z, 1.3, [1, 1, 1], .25, { r: .6 }); if (!CALM) this.white = .38; }
          break; }
        case 'blaze': this.ring(4, e.x, e.z, 3, [.13, .1, .12], 16, .62); for (let i = 0; i < 6; i++) this.flame(e.x + (Math.random() - .5) * 3, y + .6, e.z + (Math.random() - .5) * 3, .9 + Math.random() * .8); this.shake = Math.min(1, this.shake + .06); break;
        case 'wreck': for (let i = 0; i < 12; i++) this.flame(e.x + (Math.random() - .5) * 2, y + .8 + Math.random() * 1.5, e.z + (Math.random() - .5) * 2, 1 + Math.random(), { vy: 4 + Math.random() * 3 }); this.part(9, e.x, y + 2, e.z, 8, [1, .6, .2], .5, { a: .7 }); this.shake = Math.min(1, this.shake + .3); break;
        case 'skill': if (e.skill === 'rain') this.ring(5, e.x, e.z, 7, [1, 1, 1], 3.4, .9); break;
      }
    }
  }

  /* ---------- ambient atmosphere: drifting mist, floating sunlit dust, wind-borne grass & leaves ---------- */
  atmosphere(dt) {
    if (STILL) return;
    const k = this.lk || LOOK.meadow, ln = this.ln, R = Math.random, q = this.lite ? .38 : 1;
    /* 1. drifting low mist wisps */
    const mistRate = (ln === 'dawn' || ln === 'rain' ? 2.4 : ln === 'meadow' || ln === 'snow' ? 1.5 : .85) * q;
    if (R() < dt * mistRate) {
      const x = (R() - .5) * 90, z = (R() - .5) * 110, y = landH(this.land, x, z);
      this.part(10, x, y + 1.4 + R() * 2.2, z, 5.5 + R() * 5.5, k.mist || [.92, .96, 1], 7.5 + R() * 4.5, { vx: 1.2 + R() * 1.4, vz: (R() - .5) * .8, vy: .08, a: ln === 'dawn' || ln === 'rain' ? .24 : .16, asp: .42, r: (R() - .5) * .4, gr: .25 });
    }
    /* 2. floating dust motes catching the sunlight */
    if (ln !== 'rain' && R() < dt * (ln === 'steppe' || ln === 'dusk' || ln === 'autumn' ? 10 : 7) * q) {
      const x = (R() - .5) * 66, z = (R() - .5) * 86, y = landH(this.land, x, z);
      this.part(11, x, y + 1.2 + R() * 7.5, z, .09 + R() * .09, k.mote || [1, .95, .75], 3.2 + R() * 2.8, { vx: .5 + R() * .9, vz: (R() - .5) * .7, vy: .15 + R() * .35, a: .72, r: R() * 6 });
    }
    /* 3. wind-carried grass blades, petals, autumn leaves & snow */
    const leafRate = (ln === 'snow' ? 30 : ln === 'autumn' ? 10 : ln === 'meadow' || ln === 'dawn' ? 6.5 : ln === 'steppe' ? 4.5 : 2.5) * q;
    if (R() < dt * leafRate) {
      let col = [.55, .86, .42], sz = .16, asp = .42;
      if (ln === 'snow') { col = [1, 1, 1]; sz = .15 + R() * .08; asp = 1; }
      else if (ln === 'autumn') { col = R() < .5 ? [.94, .46, .14] : R() < .8 ? [.96, .74, .18] : [.82, .24, .14]; sz = .22; asp = .72; }
      else if (ln === 'dawn') { col = R() < .55 ? [1, .82, .88] : [.62, .86, .48]; sz = .17; asp = .65; }
      else if (ln === 'meadow') { col = R() < .42 ? [1, .94, .88] : [.48, .84, .38]; sz = .17; asp = R() < .5 ? .38 : .75; }
      else if (ln === 'steppe' || ln === 'dusk') { col = [.88, .74, .42]; sz = .16; asp = .34; }
      else { col = [.44, .68, .42]; sz = .15; asp = .45; }
      this.part(6, (R() - .5) * 76, 6 + R() * 10, (R() - .5) * 84, sz, col, 5.2 + R() * 2.5, { vx: 1.6 + R() * 1.4, vy: ln === 'snow' ? -1.4 - R() * .7 : -1.1 - R() * .8, vz: .4 + R() * .8, vr: 1.8 + R() * 2.2, asp, a: .92 });
    }
  }

  /* ---------- the film only: small things that you see when the camera is close ---------- */
  micro(m, x, y, z, yaw, at, dt) {
    const T = this.cam.T, q = (x - T[0]) ** 2 + (z - T[2]) ** 2; if (q > 260) return; const R = Math.random, u = m.u, sn = this.ln === 'snow', big = u.beast ? 2.2 : u.horse ? 1.5 : 1, a = Math.sin(yaw), b = Math.cos(yaw);
    if (m.mv > 2 && R() < dt * 5 * big) { this.part(0, x - a * .3, y + .12, z - b * .3, (.16 + R() * .16) * big, this.dustC, .5 + R() * .3, { vx: -a * (1 + R()), vz: -b * (1 + R()), vy: .6 + R() * .7, a: .7, gr: 1.1, r: R() * 6 }); if (R() < .5) for (let i = 0; i < 2; i++) this.part(4, x, y + .1, z, .035 + R() * .04, sn ? [.95, .98, 1] : [.4, .32, .22], .5, { vx: -a * 2 + (R() - .5) * 2, vz: -b * 2 + (R() - .5) * 2, vy: 1.8 + R() * 2.2, g: 13 }); }
    if (u.horse && m.wa > .6) { const h = Math.floor((m.ph - 1.1) / 6.2832); if (h !== m.sw.q) { m.sw.q = h; this.clods(x - a * .9, y, z - b * .9, 6, 2.6, -a * 3.2, -b * 3.2, 1.25); for (let i = 0; i < 2; i++) this.part(0, x - a * 1.1, y + .15, z - b * 1.1, .3 + R() * .25, this.dustC, .5 + R() * .3, { vx: -a * 2.5 + (R() - .5), vz: -b * 2.5 + (R() - .5), vy: .9, a: .7, gr: 1.2, r: R() * 6 }); } } // his hind hooves tear the turf out
    if (sn && R() < dt * .7) this.part(0, x + a * .6, y + 2.0 * u.size, z + b * .6, .14, [1, 1, 1], 1, { vx: a * .7, vz: b * .7, vy: .3, a: .45, gr: 1.8 }); // breath in the cold
    if (at > .27 && at < .62) { if (!m.arcd) { m.arcd = 1; if (!u.range && !u.beast) { this.part(2, x + a * 1.05, y + 1.5 * u.size + (u.horse ? 1.1 : 0), z + b * 1.05, 1.25 * u.size, [1, .99, .95], .2, { r: (m.seed * 7 % 1 - .5) * 1.6, a: .85 }); } } } else m.arcd = 0;
  }
  /* real grass around the place the camera looks at. Every square metre always gets the same blades */
  grass() {
    const T = this.cam.T, k = this.ln === 'snow' ? .1 : this.ln === 'steppe' ? .4 : this.ln === 'autumn' ? .6 : 1, s = .72, N = 19, cx = Math.round(T[0] / s), cz = Math.round(T[2] / s), L = this.land, wet = [].concat(L.river || [], L.marsh || []);
    for (let j = -N; j <= N; j++) for (let i = -N; i <= N; i++) { const q = i * i + j * j; if (q > N * N) continue; const X = cx + i, Z = cz + j, h = Math.sin(X * 127.1 + Z * 311.7) * 43758.5453, r = h - Math.floor(h), h2 = r * 91.7 % 1, z = (Z + h2 - .5) * s, lane = clamp(1.25 - Math.abs(z) / 13, 0, .75); if (r > k * (1 - lane)) continue; const x = (X + (r * 53.3 % 1) - .5) * s; if (wet.length && inSpot(wet, x, z)) continue; this.R.inst('blade', x, landH(L, x, z), z, r * 40, 0, 0, 0, 0, 0, 0, (.7 + h2 * .6) * Math.min(1, (1 - q / (N * N)) * 3), 0, 0, h2, 0, 0); }
  }
  /* lines that run to the middle of the picture, new ones every few pictures. v: how strong */
  lines(cx, v) {
    const w = this.w, h = this.h, R = Math.hypot(w, h) / 2, f = Math.floor((this.lf = (this.lf || 0) + 1) / 3), rn = i => { const a = Math.sin(i * 78.23 + f * 37.7) * 43758.5; return a - Math.floor(a); }; cx.fillStyle = `rgba(255,255,255,${(.62 * v).toFixed(2)})`; cx.beginPath();
    for (let i = 0; i < 46; i++) { const a = (i + rn(i)) / 46 * 6.2832, r = R * (.66 + .3 * rn(i + 99) + .25 * (1 - v)), t = .004 + .012 * rn(i + 55); cx.moveTo(w / 2 + Math.cos(a) * r, h * .5 + Math.sin(a) * r); cx.lineTo(w / 2 + Math.cos(a - t) * R * 1.1, h * .5 + Math.sin(a - t) * R * 1.1); cx.lineTo(w / 2 + Math.cos(a + t) * R * 1.1, h * .5 + Math.sin(a + t) * R * 1.1); } cx.fill();
  }

  /* A body is a pendulum on two feet: blows, starts, stops and turns push it, and it swings back. Everybody also knows who is about to hit him,
     so his shield is up before the blow lands. s left, f forward, t twist; g his guard, b his own blow bounces off, e bow and machine, p his steps */
  sway(m, dt, yaw, run, at, x, z) {
    const w = m.sw || (m.sw = { s: 0, f: 0, t: 0, vs: 0, vf: 0, vt: 0, g: 0, b: 0, e: 0, at: 0, p: undefined, lp: 0, fl: 0, gt: 0, till: -9, by: null, sk: null, q: -1 }), u = m.u, foot = !u.horse && !u.beast && !u.siege, H = Math.min(dt, .05); w.at = at;
    const ph = m.ph; if (w.p === undefined) { w.p = w.lp = ph; } const st = ph - w.lp; w.lp = ph; w.p += Math.abs(st) > 3 ? 0 : st * (foot ? 1 + .5 * (1 - Math.min(1, m.wa || 0)) : 1); // short steps when he walks: the feet do not slide
    if (m.dead) { w.g = w.b = w.e = 0; w.s *= .8; w.f *= .8; return w; }
    if (m.sk && m.sk !== w.sk) { w.sk = m.sk; const e = m.sk.e, q = e && e.sw; if (q) { q.till = this.t + .3; q.by = m; } }
    const cy = Math.cos(yaw), sy = Math.sin(yaw), hurt = m.fl > w.fl + .3, stop = m.guardT > w.gt + .1; w.fl = m.fl; w.gt = m.guardT;
    if (hurt || stop) { // which way does the blow push him?
      const b = this.t - w.till < .25 ? w.by : null; let dx = -sy, dz = -cy, k = hurt ? 4.6 : 3.2; if (b) { dx = x - b.x; dz = z - b.z; const l = Math.hypot(dx, dz) || 1, c = b.u.act === 'slash' ? [.8, 1.1, -1.1, .3][b.kd & 3] : b.u.act === 'over' ? .35 : 0, bs = Math.sin(b.yaw), bc = Math.cos(b.yaw); dx = dx / l + bc * c; dz = dz / l - bs * c; if (hurt) k *= b.u.kind === 'crush' ? 1.5 : 1.1; else if (b.sw) b.sw.b = 1; }
      const kk = Math.hypot(m.kx, m.kz); if (kk > 2) { dx = m.kx / kk; dz = m.kz / kk; k = Math.min(9, 4 + kk); } if (u.horse) k *= .5; else if (u.beast) k *= .15; const ds = dx * cy - dz * sy, df = dx * sy + dz * cy; w.vs += ds * k; w.vf += df * k; w.vt += (hurt ? ds * 1.3 + (m.seed - .5) : ds * .5) * k;
    }
    let ts = 0, tf = 0; const tr = wrapA(m.yaw - m.pyaw) * 30; if (u.horse) { ts = clamp(tr * run * .1, -.34, .34); tf = clamp((run - (m.wa || 0)) * .8, -.35, .22); if (m.stun > .2 && m.fl < .9) tf -= .5; } else if (foot) { ts = clamp(tr * run * .03, -.16, .16); tf = clamp((run - (m.wa || 0)) * .5, -.2, .28); }
    const K = foot ? 130 : 70, D = foot ? 9.5 : 8.5; w.vs += ((ts - w.s) * K - w.vs * D) * H; w.vf += ((tf - w.f) * K - w.vf * D) * H; w.vt += (-w.t * K - w.vt * D) * H; w.s = clamp(w.s + w.vs * H, -.7, .7); w.f = clamp(w.f + w.vf * H, -.8, .7); w.t = clamp(w.t + w.vt * H, -.9, .9);
    const guard = m.guardT > 0 ? 1 : this.t < w.till && !(at > 0) ? .85 : 0; w.g += (guard - w.g) * Math.min(1, dt * (guard > w.g ? 17 : 6)); w.b = Math.max(0, w.b - dt * 3.4);
    // shooters and machines. since: seconds after the last shot, r: until the next
    let e = 0; w.thr = false; if (u.range && m.s.ammo > 0 && m.mel <= 0 && (u.siege || m.aim > .2)) {
      const r = m.cd, L = u.load, n = Math.max(0, L - r), a = u.act, hump = (p, q) => { const t = clamp((n - p) / Math.max(.3, q - p), 0, 1); return Math.min(1, Math.sin(t * Math.PI) * 1.5); };
      if (a === 'siege') { if (!u.fort && !u.roll && at !== 0 | n > .2) e = n < .2 ? 0 : 1 - clamp((n - .8) / (L * .62), 0, 1); }
      else { const over = a !== 'bow' && a !== 'xbow' && a !== 'gun', slowA = a === 'xbow' || a === 'gun', pre = over ? .42 : slowA ? .8 : .95; if (r < pre) e = ease(clamp((pre - r) / (pre * .66), 0, 1)); else if (m.mv < 1.5 || u.horse) e = -hump(.32, L - pre - .1) * (a === 'xbow' ? .74 + .26 * Math.sin(n * 6 + m.seed * 9) : 1); if (over) { w.thr = true; if (at > 0) w.at = .3 + at * .7; } }
    }
    w.e += (e - w.e) * Math.min(1, dt * (u.siege ? 30 : e < w.e && at > 0 ? 40 : 14)); if (u.siege && e === 0) w.e = 0;
    return w;
  }

  /* how near a squad is to running: 0 to 1, once in every picture */
  fear(s, dt) { s.feT = this.t; const v = s.state === 'ok' && s.n && s.cour0 > 0 && !s.u.cmd && !s.u.siege && !s.u.cargo ? clamp((.46 - s.cour / s.cour0) / .3, 0, 1) : 0; return s.fe = (s.fe || 0) + (v - (s.fe || 0)) * Math.min(1, dt * 3); }

  /* ---------- draw one man ---------- */
  /* hidden men: whoever fights against them only sees grass. Their own side sees them lying in it */
  inGrass(m) {
    const x = m.x, z = m.z, y = landH(this.land, x, z), k = m.seed, R = this.R, pop = m.s.pop === undefined ? 1 : Math.max(.01, m.s.pop); if (!this.sees || this.sees(m.side) || this.rich) R.inst(m.u.id, x, y - .98, z, m.yaw + (k - .5) * .5, 0, 0, 0, .6, 0, 0, m.u.size * pop, m.side, 0, k, 0, 0, 0, .5, 0, 0);
    if (!STILL || !this.lite) R.inst('tuft', x + (k - .5) * .5, y, z + .3, k * 6.28 + (STILL ? 0 : Math.sin(this.t * 1.7 + k * 9) * .08), 0, 0, 0, 0, 0, 0, 1.7 + k * .8, 0, 0, k, 0, 0);
  }
  man(m, al, dt) {
    const u = m.u, s = m.s, R = this.R; if (s.hid && !m.dead) { this.inGrass(m); return; } let x = m.px + (m.x - m.px) * al, z = m.pz + (m.z - m.pz) * al, yaw = m.pyaw + wrapA(m.yaw - m.pyaw) * al; const y = landH(this.land, x, z);
    const run = clamp(m.mv / (u.speed * .9), 0, 1.25) * (u.cargo || u.supply ? .45 : 1), at = m.atk > 0 ? Math.max(0, 1 - m.atk / .5 - (1 - al) * .0667) : 0; if (m.lph !== m.ph) { m.oph = m.lph === undefined || Math.abs(m.ph - m.lph) > 2 ? m.ph : m.lph; m.lph = m.ph; m.lt = this.tk; } const ph = m.lt === this.tk && m.oph !== undefined ? m.oph + (m.ph - m.oph) * al : m.ph, late = (1 - al) / 30; m.wa = (m.wa || 0) + (run - (m.wa || 0)) * Math.min(1, dt * 10);
    const want = u.range && s.ammo > 0 ? (s.shoot && !s.fall ? 1 : 0) : (m.mel > 0 || s.o === 'hold' && s.nd < 15 || s.nd < 11 || m.run > 5) && s.state !== 'rout' ? 1 : 0; m.aim = (m.aim || 0) + (want - (m.aim || 0)) * Math.min(1, dt * 7);
    const pan = s.state === 'rout' ? 1 : 0; m.pan = (m.pan || 0) + (pan - (m.pan || 0)) * Math.min(1, dt * 6);
    let d = 0; if (m.dead) { d = Math.min(.73, Math.max(0, m.dt - late) / 1.4 + .001); if (m.out) { const T = (this.rich ? 7 : 1.6) + m.seed * 2.4; m.dn = (m.dn === undefined ? this.rich && m.lph === undefined ? (m.seed * 31 % 1) * T * 1.7 : 0 : m.dn) + dt; if (m.dn > T) { d = .73 + (m.dn - T) * .4; if (d > .99) { m.gone = true; return; } } } // he stays on the ground for a while
      const l = Math.hypot(m.fx || 0, m.fz || 0) || 1, k = Math.min(1, Math.max(0, m.dt - late) * 3) * (u.horse ? .4 : .9); x += (m.fx || 0) / l * k; z += (m.fz || 0) / l * k; if (!u.horse && !u.beast) yaw = Math.atan2(-(m.fx || 0), -(m.fz || 1)); }
    let up = 0; if (m.toss && m.dead) { const q = clamp((m.dt - late) / m.toss.T, 0, 1); x = m.x + m.toss.x * q; z = m.z + m.toss.z * q; up = m.toss.y * 4 * q * (1 - q); yaw += q * 5; d = Math.min(d, q < 1 ? .3 + q * .1 : d); }
    const pk = s.pop === undefined || s.pop >= 1 ? 1 : s.pop <= 0 ? .01 : 1 + 1.9 * Math.pow(s.pop - 1, 3) + .9 * Math.pow(s.pop - 1, 2), hop = s.pop < 1 ? (1 - s.pop) * 2.2 : 0;
    const st = 0, w = this.sway(m, dt, yaw, run, at, x, z), foot = !u.horse && !u.beast && !u.siege; if (s.mess > 0 && !m.dead) yaw += Math.sin(this.t * 9 + m.seed * 9) * .5;
    // close to running: the ranks get loose, they shake, lean back, and some look over their shoulder
    let fs = 0, ff = 0, ft = 0; const fe = s.feT === this.t ? s.fe : this.fear(s, dt); if (fe > .02 && !m.dead && (foot || u.horse)) { const q = m.seed, c = Math.sin(q * 91), lk = q > .45 && !STILL ? ease(clamp(Math.sin(this.t * (1 + q * .8) + q * 60) * 2.2 - .7, 0, 1)) * (m.mel > 0 ? .25 : 1) : 0, sd = c > 0 ? 1 : -1; x += c * .4 * fe; z -= s.fwd * (.15 + Math.abs(Math.sin(q * 57)) * .5) * fe * (m.mel > 0 ? .3 : 1); yaw += sd * lk * fe * .9; ft = sd * lk * fe * .85; if (!STILL) fs = Math.sin(this.t * (27 + q * 9) + q * 50) * .05 * fe; ff = (u.id === 'banner' ? .34 : -.12) * fe; }
    if (at > 0 && !(m.lat > 0) || at < m.lat - .2) m.kd = (m.kd === undefined ? m.seed * 97 | 0 : m.kd + 1 + (m.seed * 13 & 1)) % 4; m.lat = at; // not always the same strike
    if (this.talk === m && !STILL) { const q = this.t; w.vt += (Math.sin(q * 1.7) + .5 * Math.sin(q * 4.1)) * 26 * dt; w.vf += (.6 + Math.sin(q * 3.3)) * 13 * dt; w.vs += Math.sin(q * 1.1) * 7 * dt; } // he speaks: he turns a little, nods and shifts his weight (story.js)
    if (foot && w.p !== undefined) { const lg = (m.seed * 7.7 % 1 - .5) * .26 * Math.min(1, m.wa); if (!m.dead && m.mel <= 0) { x -= m.vx * lg; z -= m.vz * lg; } } // nobody starts and stops exactly with his neighbour
    R.inst(u.id, x, y + st * st * 2 + hop + up, z, yaw, foot ? w.p : ph, m.wa * (m.dead ? 0 : 1), at > 0 && (foot || u.horse) ? w.at * .99 + (w.thr ? 0 : 2 * m.kd) : w.at, w.b > w.g ? -w.b : w.g, d, clamp(m.dead ? m.fl - m.dt * 6 : m.fl, 0, 1) * (this.rich ? .32 : .75), u.size * pk, m.side, m.aim, u.cmd || m === s.lead && u.aura ? ({ leon: .02, ren: .04, kaze: .14, haru: .06 })[u.id] || m.seed : m.seed, m.pan, m.ch || 0, w.s + fs, w.f + ff, w.t + ft, (u.id === 'shield' || u.id === 'ren') && !this.tell ? 3 : w.e); // 3: a tall shield, it stays upright while he runs
    if (u.beast && !m.dead && m.wa > .2) { const n = Math.floor((ph * 2 + 1) / 1.5708); if (n !== w.q) { w.q = n; const i = ((n % 4) + 4) % 4, a = i > 1 ? -.8 : .8, b = i & 1 ? 1.1 : -1.25, cy = Math.cos(yaw), sy = Math.sin(yaw), X = x + (cy * a + sy * b) * u.size, Z = z + (cy * b - sy * a) * u.size, Y = landH(this.land, X, Z); if (!STILL) { for (let j = 0; j < 4; j++) { const q = Math.random() * 6.28; this.part(0, X + Math.cos(q) * .5, Y + .2, Z + Math.sin(q) * .5, .26 + Math.random() * .3, this.dustC, .5 + Math.random() * .3, { vx: Math.cos(q) * 2.2, vz: Math.sin(q) * 2.2, vy: .5, a: .75, gr: 1 }); } this.ring(3, X, Z, 1.9, [1, .97, .88], .3, .5); if (this.rich) this.shake = Math.max(this.shake, .12); } } }
    if (!m.dead && m.mv > 4 && (u.horse || u.beast) && Math.random() < dt * 6) this.part(0, x, y + .25, z, .42 + Math.random() * .35, this.dustC || [.93, .88, .78], .55, { vy: .85, a: .74, gr: .85, r: Math.random() * 6 });
    if (m.dead && !m.thud && d > (u.horse ? .3 : .33) && !m.toss) { m.thud = true; const big = u.horse ? 1.5 : u.beast ? 3 : 1; this.dust(x, z, this.rich ? 5 * big | 0 : u.foot ? 2 : 4, .75 * big); if (this.rich) { this.clods(x, y, z, 5 * big | 0, 2.4 * big); if (big > 1) this.shake = Math.max(this.shake, .16 * big); } } // he hits the ground
    if (this.rich && !m.dead) this.micro(m, x, y, z, yaw, at, dt);
  }

  /* ---------- the dragon, his fire and his storm ---------- */
  /* Fire burns only on the ground or on objects. Never on a person or an animal. The dragon's fire falls on the ground in front of people. */
  flame(x, y, z, s, o = {}) { this.part(7, x, y, z, s, [1, 1, 1], o.life || .55 + Math.random() * .35, Object.assign({ vy: 2.6 + Math.random() * 2.2, vx: (Math.random() - .5) * 1.1, vz: (Math.random() - .5) * 1.1, r: (Math.random() - .5) * .5, gr: -.35, a: .96 }, o)); }
  wyrm(d, al, dt, B) {
    const g = k => d['_' + k] + (d[k] - d['_' + k]) * al, x = g('x'), z = g('z'), h = g('h'), yaw = d._yaw + wrapA(d.yaw - d._yaw) * al, y = landH(this.land, x, z), s = Math.sin(yaw), c = Math.cos(yaw), nk = g('neck'), R = Math.random;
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
  hero(x, y, z, yaw, ph, run, lag, h, fl, sz, side, p, flip = 0) { this.R.inst('solo', x, y, z, yaw, pack(wrapA(ph), wrapA(flip)), pack(run, lag), pack(p[0], p[1]), pack(p[2], p[3]), h / sz, fl, sz, side, pack(p[8], p[9]), pack(p[4], p[5]), pack(p[10], p[11]), pack(p[6], p[7])); }
  solo(d, al, dt, B) {
    const g = k => d['_' + k] + (d[k] - d['_' + k]) * al, x = g('x'), z = g('z'), h = g('h'), yaw = d._yaw + wrapA(d.yaw - d._yaw) * al, y = landH(this.land, x, z), m = d.m, late = (1 - al) / 30, tt = Math.max(0, d.t - late); let G, sp = 24, turn = 0, flip = 0, rs = -2, ls = -2, bow = 0;
    if (m === 'duel') { // wind up on the way, cut, and let the arms swing out: the end of one is the beginning of the next
      const f = d.f || .5, u = clamp((d.b - late) / (d.T || 1), 0, 1), n = Math.max(0, d.hits - (d.cut ? 1 : 0)), c = CUTS[[0, 1, 4, 3, 5, 1, 0, 2, 3, 1, 4][n % 11]], spin = c === CUTS[3]; if (d.far && u < f * .55) { G = POSE.dash; sp = 30; } else if (u < f * .82) { G = c[0]; sp = 19; } else { G = c[1]; sp = u < f + .22 ? 38 : 9; }
      if (spin) turn = -6.2832 * ease(clamp((u - f * .45) / (1 - f * .45), 0, 1));
    } else if (m === 'calm') { G = POSE.still; rs = ls = 1; bow = .5 * (1 - ease(clamp(tt / .9, 0, 1))); } // both swords at home, his head low. Then he looks up
    else if (m === 'draw') { rs = 1 - tt / .09; ls = 1 - (tt - .16) / .09; G = tt < .09 ? POSE.homeR : tt < .25 ? POSE.homeL : tt < .6 ? POSE.draw : POSE.ready; sp = tt < .25 ? 45 : tt < .6 ? 16 : 20; }
    else if (m === 'back') { // he stands with his back to them, lowers his head, flicks the dust off the blades, and puts one sword away, then the other, slowly
      G = tt < .6 ? POSE.proud : tt < .78 ? POSE.flick : tt < 1.02 ? POSE.reachR : tt < 1.42 ? mixP(POSE.reachR, POSE.homeR, ease((tt - 1.02) / .4)) : tt < 1.72 ? POSE.reachL : tt < 2.5 ? mixP(POSE.reachL, POSE.homeL, slow((tt - 1.72) / .78)) : tt < 2.62 ? POSE.homeL : POSE.still; sp = tt < .6 ? 8 : tt < .78 ? 34 : tt < 2.62 ? 17 : 4;
      rs = tt < .8 ? -2 : tt < 1.02 ? (tt - .8) / .22 - 1 : ease(clamp((tt - 1.02) / .4, 0, 1)); ls = tt < 1.48 ? -2 : tt < 1.72 ? (tt - 1.48) / .24 - 1 : slow(clamp((tt - 1.72) / .78, 0, 1)); bow = .72 * ease(clamp((tt - .15) / .8, 0, 1));
    } else if (m === 'end') { G = POSE.still; sp = 4; if (d.k > 1) { rs = ls = 1; bow = .72; } else G = POSE.calm; }
    else if (m === 'leap') { // off the ground, two somersaults with a turn around himself, and then he hangs there like a bow
      G = tt < .1 ? POSE.spring : tt < .74 ? POSE.tuck : POSE.arch; sp = tt < .1 ? 40 : tt < .74 ? 26 : 17; const q = clamp((tt - .05) / .8, 0, 1); flip = 12.566 * (q * q * (3 - 2 * q) * .55 + q * .45); turn = 6.2832 * ease(clamp((tt - .3) / .52, 0, 1));
      if (!STILL && tt > .1 && tt < .8 && Math.floor(flip / 1.57) !== d.fq) { d.fq = Math.floor(flip / 1.57); this.part(2, x, y + h + 2.2, z, 3.1, [1, 1, 1], .17, { r: d.fq * 1.57 + .5, a: .9 }); }
    } else if (m === 'hold') G = d.low ? d.t > .74 ? POSE.ready : POSE.slam : POSE.hold; else { G = POSE[m] || POSE.calm; if (m === 'drop') sp = 34; else if (m === 'coil') sp = 13; } if (d.low && m === 'hold') sp = d.t > .74 ? 12 : 60;
    const p = d.ps || (d.ps = POSE.calm.slice()), k = 1 - Math.exp(-dt * sp); for (let i = 0; i < 12; i++) p[i] += (G[i] - p[i]) * k; const Q = p.slice(), ws = s => s <= -1 ? 0 : s < 0 ? 2.5 + (s + 1) * .5 : 3 + Math.min(1, s); if (m === 'draw') { if (rs < 0) rs = Math.max(rs / 1.2, -2); if (ls < 0) ls = Math.max(ls / 1.2, -2); } if (rs > -1) Q[4] = ws(rs); if (ls > -1) Q[5] = ws(ls);
    const sx = d.lx === undefined ? 0 : Math.hypot(x - d.lx, z - d.lz) / Math.max(dt, .001), yr = d.ly === undefined ? 0 : wrapA(yaw + turn - d.ly) / Math.max(dt, .001); d.lx = x; d.lz = z; d.ly = yaw + turn; const want = m === 'leap' || m === 'drop' ? 0 : clamp(sx / 9, 0, 1.1); d.run = (d.run || 0) + (want - (d.run || 0)) * (1 - Math.exp(-dt * 9)); d.lag = (d.lag || 0) + ((m === 'leap' ? 0 : clamp(-yr * .12, -1.6, 1.6)) - (d.lag || 0)) * (1 - Math.exp(-dt * 7)); d.leg = (d.leg || 1.2) + dt * clamp(sx * 1.25, 0, 17); const ph = m === 'leap' || m === 'drop' ? 1.2 : d.leg;
    if (m !== 'gone') this.hero(x, y, z, yaw + turn, ph, bow > .01 ? -bow : d.run, d.lag, h, 0, 1.36, d.side, Q, flip); if (STILL) return;
    if (m === 'drop' || m === 'hold' && d.low && d.t < .1) this.part(5, x, y + h + 1.4, z, 1.6, [.85, .93, 1], .14, { a: .3 });
    if (m === 'draw' && d.t > .42 && !d.gl) { d.gl = 1; this.part(1, x + Math.sin(yaw) * 1.6, y + 3.4, z + Math.cos(yaw) * 1.6, 1.3, [.8, .95, 1], .34, { r: .4 }); this.part(9, x + Math.sin(yaw) * 1.6, y + 3.2, z + Math.cos(yaw) * 1.6, 2.6, [.85, .95, 1], .4, { a: .6 }); }
    if (d.run > .5 && h < .5 && Math.random() < dt * 26) { const a = Math.sin(yaw), b = Math.cos(yaw); this.part(0, x - a * .5, y + .15, z - b * .5, .22 + Math.random() * .25, this.dustC, .5, { vx: -a * 3 + (Math.random() - .5) * 2, vz: -b * 3 + (Math.random() - .5) * 2, vy: .9, a: .75, gr: 1.4, r: Math.random() * 6 }); }
  }
  /* where he has just been: pale shadows of him, and the light on his swords */
  ghosts(dt) { for (let i = this.gh.length - 1; i >= 0; i--) { const q = this.gh[i]; q.t += dt; if (q.t > q.T) { this.gh.splice(i, 1); continue; } if (q.t < 0) continue; this.hero(q.x, landH(this.land, q.x, q.z), q.z, q.yaw, 1.2, 1, 0, q.h || 0, 1.3 - q.t / q.T * .4, 1.36 * (1 - q.t / q.T * .55), q.side, POSE.dash); } }
  streaks(dt, cx) {
    const N = 14, S = this.sk; for (let i = S.length - 1; i >= 0; i--) {
      const q = S[i]; q.t += dt; if (q.t > q.T) { S.splice(i, 1); continue; } if (q.t < 0) continue; const k = q.t / q.T, u0 = clamp((k - .3) / .7, 0, 1), u1 = clamp(k / .16, 0, 1), f = this.h / 2 / Math.tan(this.cam.fov / 2), L = [], nx = q.b[2] - q.a[2], nz = q.a[0] - q.b[0], nl = Math.hypot(nx, nz) || 1;
      for (let j = 0; j <= N; j++) { const u = u0 + (u1 - u0) * j / N, s = Math.sin(u * 3.14159) * q.c, p = this.px(q.a[0] + (q.b[0] - q.a[0]) * u + nx / nl * s, q.a[1] + (q.b[1] - q.a[1]) * u, q.a[2] + (q.b[2] - q.a[2]) * u + nz / nl * s); if (p[2] < 1) { L.length = 0; break; } L.push([p[0], p[1], (this.rich ? Math.min(30, .42 * f / p[2]) : Math.max(24, f / p[2])) * Math.pow(Math.sin(j / N * 3.14159), .7)]); } if (L.length < 3) continue;
      const A = 1 - k * k, lay = (w, c) => { cx.beginPath(); for (const sd of [1, -1]) for (let j = 0; j <= N; j++) { const a = L[sd > 0 ? j : N - j], i0 = sd > 0 ? j : N - j, b = L[Math.min(N, i0 + 1)], e = L[Math.max(0, i0 - 1)], dx = b[0] - e[0], dy = b[1] - e[1], l = Math.hypot(dx, dy) || 1, r = a[2] * w * q.w * sd, X = a[0] - dy / l * r, Y = a[1] + dx / l * r; sd > 0 && !j ? cx.moveTo(X, Y) : cx.lineTo(X, Y); } cx.closePath(); cx.fillStyle = c; cx.fill(); };
      lay(1.05, q.side ? `rgba(255,50,64,${.34 * A})` : `rgba(47,107,255,${.34 * A})`); lay(.5, q.side ? `rgba(255,180,170,${.7 * A})` : `rgba(150,205,255,${.7 * A})`); lay(.17, `rgba(255,255,255,${A})`);
    }
    if (this.white > .01) { cx.fillStyle = `rgba(255,255,255,${this.white})`; cx.fillRect(0, 0, this.w, this.h); this.white *= Math.exp(-dt * 7); }
  }
  flash(x0, z0, x1, z1, side, o = {}) { const n = o.n === undefined ? 4 : o.n, yaw = Math.atan2(x1 - x0, z1 - z0); this.sk.push({ a: [x0, landH(this.land, x0, z0) + 1.9, z0], b: [x1, landH(this.land, x1, z1) + 1.9, z1], t: -(o.wait || 0), T: o.T || .55, side, w: o.w || 1, c: o.c || 0 }); for (let i = 0; i < n; i++) { const u = (i + .6) / (n + .3); this.gh.push({ x: x0 + (x1 - x0) * u, z: z0 + (z1 - z0) * u, yaw, side, t: -u * .08, T: .2 + u * .12 }); } }
  /* the light changes while he is there: dark edges, and a red glow when something burns */
  gloomy(dt, B) {
    const D = B && B.drgs.find(d => !d.solo), O1 = B && B.drgs.find(d => d.solo), on = D && B.t > .75 && !(B.over && D.m === 'lord' && D.t > 2.2) ? 1 : O1 && (O1.m === 'draw' || O1.m === 'gone' || O1.m === 'back' && O1.t < 2.5) ? 1.25 : 0; this.gloom = (this.gloom || 0) + (on - (this.gloom || 0)) * Math.min(1, dt * (O1 ? on ? 7 : 4 : on ? 2.4 : 1.2)); const q = this.gloom * (this.rich ? .45 : 1); if (q < .02) return; const c = this.cx, w = this.w, h = this.h, hot = this.heatT && this.t - this.heatT < .5 ? 1 : 0; this.hot = (this.hot || 0) + (hot - (this.hot || 0)) * Math.min(1, dt * 4);
    let g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(13,6,26,${.62 * q})`); g.addColorStop(.42, `rgba(20,9,30,${.3 * q})`); g.addColorStop(1, `rgba(13,6,26,${.5 * q})`); c.fillStyle = g; c.fillRect(0, 0, w, h); if (this.hot > .03) { const f = .8 + .2 * Math.sin(this.t * 17) * Math.sin(this.t * 7.3); g = c.createRadialGradient(w / 2, h * .48, 0, w / 2, h * .48, Math.max(w, h) * .62); g.addColorStop(0, `rgba(255,120,30,${.17 * this.hot * q * f})`); g.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  }

  /* ---------- one frame ---------- */
  frame(dt, o) {
    const R = this.R, gl = R.gl, cx = this.cx; this.t += dt; R.env.t = STILL ? 1 : this.t; this.view(dt); const C = this.C;
    if (R.beginPost) R.beginPost(this.lite);
    else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.cv.width, this.cv.height); }
    gl.clearColor(...R.env.fog, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    R.ground(C, o.line === undefined ? 1 : o.line);
    // flat marks on the grass
    let n = 0; const F2 = this.flat, push = (x, y, z, s, r, k, t, asp, c, a) => { if (n >= 480) return; const i = n++ * 12; F2[i] = x; F2[i + 1] = y; F2[i + 2] = z; F2[i + 3] = s; F2[i + 4] = r; F2[i + 5] = k; F2[i + 6] = t; F2[i + 7] = asp; F2[i + 8] = c[0]; F2[i + 9] = c[1]; F2[i + 10] = c[2]; F2[i + 11] = a; };
    if (o.marks) for (const m of o.marks) push(m.x, landH(this.land, m.x, m.z) + .06, m.z, m.s, m.r || 0, m.k, m.t || 0, m.asp || 1, m.c, m.a);
    for (let i = this.rings.length - 1; i >= 0; i--) { const q = this.rings[i]; q.t += dt; const t = q.t / q.life; if (t >= 1) { this.rings.splice(i, 1); continue; } push(q.x, q.y, q.z, q.s, q.r, q.k, q.k === 3 ? t : q.k === 8 ? 1 - Math.pow(1 - Math.min(1, q.t / .3), 3) : 0, 1, q.c, q.k === 4 ? q.a * (1 - t) : q.k === 5 || q.k === 8 ? q.a * Math.min(1, (1 - t) * 4) : q.a); }
    if (o.battle) for (const f of o.battle.flames) push(f.x, landH(this.land, f.x, f.z) + .09, f.z, f.r * (f.w ? 1.5 : 1.95) * Math.min(1, f.t * 5 + .2), f.k * 6, 7, 0, 1, [1, 1, 1], Math.min(1, (f.T - f.t) * 1.3));
    if (o.battle) for (const f of o.battle.fires) push(f.x, landH(this.land, f.x, f.z) + .1, f.z, f.r * 1.18, f.x, 6, 0, 1, [1, 1, 1], Math.min(1, (f.T - f.t) * 1.2) * .95);
    R.fxPass(C, F2, n, true);
    // models
    R.rich = this.rich ? 1 : 0; R.begin(C.eye, C.f); const e = C.eye, f = C.f;
    for (const d of this.dec) {
      const dx = d.x - e[0], dy = d.y - e[1], dz = d.z - e[2], al = dx * f[0] + dy * f[1] + dz * f[2];
      if (al < (d.id === 'tree' || d.id === 'pine' || d.id === 'tent' || d.id === 'pole' ? 34 : 4) && !(this.low && al > 6)) continue;
      if (o.clear && (d.id === 'tuft' || d.id === 'flower') && Math.abs(d.x) < 22 && Math.abs(d.z) > 12 && Math.abs(d.z) < 34) continue;
      R.inst(d.id, d.x, d.id === 'hillfar' ? -3 : d.y, d.z, d.yaw, 0, 0, 0, 0, 0, 0, d.s, d.team, 0, d.sd, 0, 0);
    }
    const B = o.battle; if (this.rich) this.grass();
    this.field(B, dt); // walls, gates, camp fires
    if (B) { this.tk = B.tick;
      for (const d of B.drgs) if (d.uid === undefined || d.uid !== o.hide) d.solo ? this.solo(d, o.al === undefined ? 1 : o.al, dt, B) : this.wyrm(d, o.al === undefined ? 1 : o.al, dt, B);
      if (this.gh.length) this.ghosts(dt);
      for (const k of B.stakes) R.inst('stake', k.x, landH(this.land, k.x, k.z), k.z, k.side ? 0 : Math.PI, 0, 0, 0, 0, 0, 0, 1, k.side, 0, 0, 0, 0);
      const nr = this.near ? this.near * this.cam.d : 0;
      const v = this.see, vx = v ? v[0] - e[0] : 0, vz = v ? v[1] - e[2] : 0, vl = Math.hypot(vx, vz) || 1, hid = m => { const t = m.dead && m.toss ? clamp(m.dt / m.toss.T, 0, 1) : 0, X = m.x + (t ? m.toss.x * t : 0) - e[0], Z = m.z + (t ? m.toss.z * t : 0) - e[2], a = (X * vx + Z * vz) / vl; return a > 0 && a < vl - .7 && Math.abs(X * vz - Z * vx) / vl < 1.3 + a * .07; }; // the film: nobody stands in the way
      for (const m of B.men) if ((!m.out || m.dead && !m.fled && !m.gone) && (this.keep && this.keep.includes(m) || !(v && hid(m)) && !(nr && Math.hypot(m.x - e[0], m.z - e[2]) < nr)) && m.s.uid !== o.hide && !(this.lone && m.side === this.lone.side && (m.x - this.lone.x) * (m.x - this.lone.x) + (m.z - this.lone.z) * (m.z - this.lone.z) < 330 && Math.hypot(m.x - e[0], m.z - e[2]) < this.cam.d + 7)) this.man(m, o.al === undefined ? 1 : o.al, dt);
      const S1 = e; for (const p of B.pr) {
        const t = clamp((p.t + (o.al || 0) / 30) / p.T, 0, 1), h = q => p.y0 + (p.y1 - p.y0) * q + p.arc * 4 * q * (1 - q) * .55, x = p.x0 + (p.x1 - p.x0) * t, z = p.z0 + (p.z1 - p.z0) * t, y = h(t), t2 = Math.min(1, t + .02), y2 = h(t2), dx = (p.x1 - p.x0) * .02, dy = y2 - y, dz = (p.z1 - p.z0) * .02, l = Math.hypot(dx, dz);
        const roll = p.k === 'stone' || p.k === 'pot'; if (this.rich && !this.follow && (x - S1[0]) ** 2 + (y - S1[1]) ** 2 + (z - S1[2]) ** 2 < 14) continue; // the film: nothing flies through the glass of the camera
        R.inst(p.k, x, y, z, Math.atan2(p.x1 - p.x0, p.z1 - p.z0), roll ? this.t * 7 : Math.atan2(-dy, l), 0, 0, 0, 0, 0, p.k === 'stone' ? .95 : 1.25, p.side, 0, 0, 0, 0);
        if (p.k === 'stone' && Math.random() < dt * 34) this.part(0, x, y, z, .46, [.96, .94, .90], .42, { a: .52, gr: .8, r: Math.random() * 6 });
        if (p.k === 'pot' && Math.random() < dt * 26) this.part(0, x, y + .3, z, .34, [.66, .66, .72], .5, { a: .8, gr: 1.2 });
        if (p.k === 'rkt' && Math.random() < dt * 14) this.part(0, x, y, z, .36, [.96, .95, .98], .9, { a: .72, gr: 1.4 });
      }
      if (B.flames.length) this.burning(B, dt);
      for (const f of B.fires) if (Math.random() < dt * 8) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * f.r * .9, k = Math.min(1, (f.T - f.t) * .6); this.part(0, f.x + Math.cos(a) * d, landH(this.land, f.x, f.z) + .5 + .4 * k, f.z + Math.sin(a) * d, (.55 + Math.random() * .6) * k, [.64, .64, .7], 1 + Math.random() * .5, { vy: 1.3, vx: .4, a: .6, gr: 1.2 }); if (Math.random() < .12) this.part(0, f.x, landH(this.land, f.x, f.z) + 1.6, f.z, .6, [.34, .31, .36], 1.6, { vy: 2, vx: .6, a: .5, gr: 1.6 }); }
    }
    if (o.extra) for (const q of o.extra) if (q.id === 'solo') this.hero(q.x, q.y === undefined ? landH(this.land, q.x, q.z) : q.y, q.z, q.yaw, q.ph || 0, .5, 0, 0, 0, q.s || 1, q.team, POSE.calm); else R.inst(q.id, q.x, q.y === undefined ? landH(this.land, q.x, q.z) : q.y, q.z, q.yaw, q.ph || 0, q.wa || 0, q.at || 0, q.gd || 0, 0, q.fl || 0, q.s || 1, q.team, q.aim || 0, q.sd, 0, q.ch || 0);
    for (const q of this.slabs || []) { q.t += dt; const k = clamp((q.t - q.w) / .13, 0, 1), up = k < 1 ? k * 1.25 : 1 + .25 * Math.max(0, 1 - (q.t - q.w - .13) / .12); if (k > 0) R.inst(q.id, q.x, landH(this.land, q.x, q.z) - (1 - up) * q.s * 1.1 - .12, q.z, q.yaw, 0, 0, 0, 0, 0, 0, q.s, 0, 0, q.k, 0, 0); }
    for (let i = this.stuck.length - 1; i >= 0; i--) { const a = this.stuck[i]; a.t += dt; if (a.t > 9) { this.stuck.splice(i, 1); continue; } R.inst(a.id, a.x, a.y - Math.max(0, a.t - 8) * .8, a.z, a.yaw, .95, 0, 0, 0, 0, 0, 1.15, 0, 0, 0, 0, 0); }
    R.toonAll(C, this.lite);
    if (C.f[1] > -.62) R.skyPass(C); // last, and only where nothing stands in front of it
    // particles in the air + thin light trails behind arrows/bolts/javelins
    this.atmosphere(dt);
    let k = 0; const A = this.arr;
    if (B && B.pr.length && !STILL) {
      const cr = C.right, cu = C.up;
      for (const p of B.pr) {
        if (k >= 1400) break;
        if (p.k !== 'arrow' && p.k !== 'bolt' && p.k !== 'jav' && p.k !== 'pebble' && p.k !== 'dart') continue;
        const t = clamp((p.t + (o.al || 0) / 30) / p.T, 0, 1), h = q => p.y0 + (p.y1 - p.y0) * q + p.arc * 4 * q * (1 - q) * .55;
        const x = p.x0 + (p.x1 - p.x0) * t, z = p.z0 + (p.z1 - p.z0) * t, y = h(t);
        const t0 = Math.max(0, t - .055), x0 = p.x0 + (p.x1 - p.x0) * t0, z0 = p.z0 + (p.z1 - p.z0) * t0, y0 = h(t0);
        const dx = x - x0, dy = y - y0, dz = z - z0, dl = Math.hypot(dx, dy, dz);
        if (dl < .12) continue;
        const vx = dx * cr[0] + dy * cr[1] + dz * cr[2], vy = dx * cu[0] + dy * cu[1] + dz * cu[2];
        const ang = Math.atan2(vy, vx), len = Math.min(2.1, dl * .82);
        const j = k++ * 12;
        A[j] = (x + x0) * .5; A[j + 1] = (y + y0) * .5; A[j + 2] = (z + z0) * .5;
        A[j + 3] = len; A[j + 4] = ang; A[j + 5] = 3; A[j + 6] = .15;
        A[j + 7] = p.k === 'jav' ? .095 : .065;
        A[j + 8] = p.k === 'bolt' ? 1.0 : .98; A[j + 9] = p.k === 'bolt' ? .93 : .97; A[j + 10] = p.k === 'bolt' ? .76 : .92;
        A[j + 11] = p.k === 'pebble' ? .35 : .68;
      }
    }
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i]; p.t += dt; const t = p.t / p.life; if (t >= 1) { this.parts.splice(i, 1); continue; }
      p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.vr * dt;
      if (p.k === 0) { p.vx *= .94; p.vz *= .94; }
      if (k >= 1400) continue;
      const j = k++ * 12; if (this.rich && p.k === 0) p.y = Math.max(p.y, landH(this.land, p.x, p.z) + p.s * (1 + p.gr * t) * .62);
      A[j] = p.x; A[j + 1] = p.y; A[j + 2] = p.z; A[j + 3] = p.s * (1 + p.gr * t); A[j + 4] = p.r; A[j + 5] = p.k; A[j + 6] = t; A[j + 7] = p.asp; A[j + 8] = p.c[0]; A[j + 9] = p.c[1]; A[j + 10] = p.c[2]; A[j + 11] = p.a;
    }
    R.fxPass(C, A, k, false);
    if (R.endPost) R.endPost();
    // labels
    cx.setTransform(this.od, 0, 0, this.od, 0, 0); cx.clearRect(0, 0, this.w, this.h); this.gloomy(dt, B); if (this.speed > .02) this.lines(cx, Math.min(1, this.speed)); if (this.sk.length || this.white > .01) this.streaks(dt, cx); if (this.lk.wet) this.rainfall(dt, cx); if (B && B.wind && !STILL) this.breeze(dt, cx, B.wind); if (o.over) o.over(cx, this); this.words(dt);
  }
  /* rain on the glass side of the picture, and small rings where drops fall */
  rainfall(dt, cx) {
    const w = this.w, h = this.h, n = Math.round(Math.min(130, w * h / 3400)), t = STILL ? 0 : this.t; cx.lineWidth = 1.3; cx.strokeStyle = 'rgba(220,236,255,.45)'; cx.beginPath();
    for (let i = 0; i < n; i++) { const a = Math.sin(i * 91.7) * 43758.5, b = a - Math.floor(a), c = Math.sin(i * 12.99) * 4375.85, e = c - Math.floor(c), v = 1.5 + e * .9, y = ((b + t * v) % 1) * (h + 60) - 40, x = ((e + b * .37) % 1) * (w + 60) - y * .16 + 10, l = 13 + e * 12; cx.moveTo(x, y); cx.lineTo(x - l * .16, y + l); } cx.stroke();
    if (!STILL) for (let i = 0; i < 3; i++) if (Math.random() < dt * 22) { const x = (Math.random() - .5) * 56, z = (Math.random() - .5) * 70; this.ring(3, x, z, .55 + Math.random() * .3, [.9, .96, 1], .34, .75); }
  }
  /* the wind, drawn as long light lines over the field. dir 1: from Blue to Red */
  breeze(dt, cx, dir) {
    cx.lineCap = 'round'; for (let i = 0; i < 15; i++) { const a = Math.sin(i * 78.233) * 43758.5, b = a - Math.floor(a), c = Math.sin(i * 39.42) * 2375.8, e = c - Math.floor(c), p = (b + this.t * (.16 + e * .1)) % 1, x = (e - .5) * 54 + Math.sin(this.t * .7 + i) * 1.2, z = dir * (38 - p * 80), l = 5 + e * 4, A = Math.sin(p * 3.14) * .6; if (A < .05) continue;
      cx.beginPath(); for (let k = 0; k <= 5; k++) { const q = this.px(x + Math.sin(k * .9 + i + this.t * 2) * .35, 1.6 + e * 2, z + dir * l * k / 5); k ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]); } cx.lineWidth = 2; cx.strokeStyle = `rgba(255,255,255,${A.toFixed(2)})`; cx.stroke(); }
  }
  words(dt) {
    const cx = this.cx, col = [['#2f6bff', '#fff'], ['#ee2f38', '#fff'], ['#fff', '#1b3fb5'], ['#fff', '#b4131f'], ['#ffd400', '#191528']]; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round'; this.texts.sort((a, b) => (a.big | 0) - (b.big | 0) || a.t - b.t); // the big ones first, then the older ones: who comes later has to make room
    const box = []; if (this.sayT > 0) { this.sayT -= dt; const f = clamp(this.w * .09, 30, 60); box.push([this.w / 2, this.h * .34 + f * .6, this.sayN * f * .36, f * 1.15]); }
    for (let i = this.texts.length - 1; i >= 0; i--) { const q = this.texts[i]; q.t += dt; const T = q.big === 2 ? 1.9 : 1.15; if (q.t > T) { this.texts.splice(i, 1); continue; } const [x, y] = this.px(q.x, q.y + q.t * 1.1, q.z), p = q.t < .12 ? .4 + q.t / .12 * .85 : q.t < .2 ? 1.25 - (q.t - .12) / .08 * .25 : 1, a = q.t > T - .25 ? (T - q.t) / .25 : 1, f = Math.round((q.big === 2 ? 27 : q.big ? 21 : 16) * (this.w < 600 ? 1 : 1.25)); const c = col[q.col] || col[4];
      cx.save(); cx.globalAlpha = a; cx.font = `${f}px "Dela Gothic One", "Arial Black", sans-serif`; const hw = cx.measureText(q.text).width / 2 + 6, X = clamp(x, hw, this.w - hw); let Y = Math.max(70, y) + (q.dy || 0), hit; for (let k = 0; k < 4 && (hit = box.find(b => Math.abs(b[0] - X) < b[2] + hw && Math.abs(b[1] - Y) < (b[3] + f) * .76)); k++) { const to = hit[1] - (hit[3] + f) * .78; q.dy = (q.dy || 0) + to - Y; Y = to; } if (hit || Y < 60) { cx.restore(); if (q.big !== 2) this.texts.splice(i, 1); continue; } box.push([X, Y, hw, f]); cx.translate(X, Y); cx.rotate(-.06); cx.scale(p, p); cx.lineWidth = f * .34; cx.strokeStyle = q.col > 1 && q.col < 4 ? c[1] : '#191528'; cx.strokeText(q.text, 0, 0); cx.fillStyle = q.col < 2 ? '#fff' : c[0]; if (q.col < 2) { cx.lineWidth = f * .18; cx.strokeStyle = c[0]; cx.strokeText(q.text, 0, 0); } cx.fillText(q.text, 0, 0); cx.restore(); }
  }

  /* ---------- small pictures of every troop for the cards ---------- */
  thumb(id, team, size = 200, o = {}) {
    if (id === 'solo') o = Object.assign({ yaw: team ? -.45 : .45, K: [1.18, 3.1] }, o);
    if (id === 'dragon') o = Object.assign({ yaw: team ? -.35 : .35, ph: 1.2, wa: 1, aim: -1, ch: 1 }, o);
    const gl = this.R.gl, S = size * 2; if (!this.fb || this.fs !== S) { this.fs = S; this.fb = gl.createFramebuffer(); const t = gl.createTexture(), r = gl.createRenderbuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH24_STENCIL8, S, S); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, r); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindRenderbuffer(gl.RENDERBUFFER, null); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, S, S); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    const u = U[id], K = o.K || ({ catapult: [1.25, 5.6], elephant: [2.95, 8.8], dragon: [5.7, 12.5], banner: [2.35, 6.2], lancer: [2.0, 6.2], scout: [1.75, 4.7], harcher: [1.85, 4.9], kaze: [2.1, 6.2], spear: [1.5, 4.2], levy: [1.35, 3.5], javelin: [1.42, 3.5], pike: [1.85, 4.5], camel: [2.15, 5.7], gunner: [1.55, 3.7], wagon: [1.75, 4.3], fire: [1.36, 3.4], surgeon: [1.36, 3.4], rocket: [1.3, 4.7], sling: [1.36, 3.5], hook: [1.75, 4.6], mantlet: [1.25, 4], staker: [1.4, 3.7], water: [1.36, 3.4], ambush: [1.5, 3.7], mounted: [1.85, 5], landed: [1.42, 3.5], ballista: [1.25, 4.4], supply: [1.6, 4.9] })[id] || (u && u.cmd ? [1.35, 3.4] : [1.28, 3.2]), yaw = o.yaw === undefined ? (team ? -.5 : .5) : o.yaw, y = K[0], h = K[1], d = h / 2 / Math.tan(.17), e = [0, y + d * .16, d], V = M4.look(e, [0, y, 0]), vp = M4.mul(M4.persp(.34, 1, 1, 100, 0, 0), V), old = this.R.env;
    this.R.env = Object.assign({}, old, { t: o.t || 1.3, L: V3.norm([-.45, .75, .5]), shade: [.54, .58, .88], sun: [1.04, 1.01, .95], fogD: 900 }); const rq = this.R.rich; this.R.rich = size > 200 ? 1 : 0; this.R.begin(); if (id === 'solo') this.hero(0, 0, 0, yaw, 1.2, .3, .2, 0, 0, 1, team, POSE.ready); else this.R.inst(id, 0, 0, 0, yaw, o.ph || 0, o.wa || 0, o.at || 0, o.gd || 0, 0, 0, 1, team, o.aim === undefined ? (id === 'archer' || id === 'haru' || id === 'harcher' || id === 'crossbow' ? 1 : 0) : o.aim, ({ leon: .02, ren: .04, kaze: .14, haru: .06 })[id] || o.seed || .31, 0, o.ch || 0); this.R.toonAll({ vp, eye: e, right: [1, 0, 0], up: [0, 1, 0], ink: size > 200 ? .0050 : .0050 }, true); this.R.rich = rq; this.R.env = old;
    const b = new Uint8Array(S * S * 4); gl.readPixels(0, 0, S, S, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.bindFramebuffer(gl.FRAMEBUFFER, null); const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S); for (let j = 0; j < S; j++) im.data.set(b.subarray((S - 1 - j) * S * 4, (S - j) * S * 4), j * S * 4); x.putImageData(im, 0, 0); const q = document.createElement('canvas'); q.width = q.height = size; const z = q.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, size, size); return q;
  }
}
