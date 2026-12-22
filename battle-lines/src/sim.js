/* ================= BATTLE RULES =================
   No drawing in here. Side 0 (blue) starts at z > 0 and marches to -z, side 1 (red) the opposite.
   new Battle({armies:[{squads:[{t,c,r,o}]}, ...], land, seed, mod}); then step(1/30) until .over
   mod: what is special about this battle. rain: 1. wind: [[second, +1 at Blue's back, -1 in Blue's face], ...].
   later: squads that come when the battle is on: [{ t: second, side, at: 'back' 'left' 'right', squads }].
   king: 1 = Red runs when its commander falls. road: the caravan that Blue has to bring through
   land: hill, wood, marsh, river + ford, pass, and wall, bridge, night + fire (see raise()). brain: [blue, red] how well a general thinks (see general()) */
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/* Two phones that play online both work out the whole battle, so it must come out the same to the last digit. Browsers disagree
   about the last digit of sin, cos and atan2. These three only use + - * / and are the same everywhere. */
const sinK = r => { const z = r * r; return r + r * z * (-1.66666666666666324348e-1 + z * (8.33333333332248946124e-3 + z * (-1.98412698298579493134e-4 + z * (2.75573137070700676789e-6 + z * (-2.50507602534068634195e-8 + z * 1.58969099521155010221e-10))))); };
const cosK = r => { const z = r * r; return 1 - z * .5 + z * z * (4.16666666666666019037e-2 + z * (-1.38888888888741095749e-3 + z * (2.48015872894767294178e-5 + z * (-2.75573143513906633035e-7 + z * (2.08757232129817482790e-9 + z * -1.13596475577881948265e-11))))); };
const dSin = x => { const k = Math.floor(x * .6366197723675814 + .5), r = x - k * 1.5707963267341256 - k * 6.077100506506192e-11, q = k & 3; return q === 0 ? sinK(r) : q === 1 ? cosK(r) : q === 2 ? -sinK(r) : -cosK(r); };
const dCos = x => { const k = Math.floor(x * .6366197723675814 + .5), r = x - k * 1.5707963267341256 - k * 6.077100506506192e-11, q = k & 3; return q === 0 ? cosK(r) : q === 1 ? -sinK(r) : q === 2 ? -cosK(r) : sinK(r); };
const atK = t => { const z = t * t; return t - t * z * (3.33333333333329318027e-1 + z * (-1.99999999998764832476e-1 + z * (1.42857142725034663711e-1 + z * (-1.11111104054623557880e-1 + z * (9.09088713343650656196e-2 + z * (-7.69187620504482999495e-2 + z * (6.66107313738753120669e-2 + z * (-5.83357013379057348645e-2 + z * (4.97687799461593236017e-2 + z * (-3.65315727442169155270e-2 + z * 1.62858201153657823623e-2)))))))))); };
const dAtan = (y, x) => { const a = Math.abs(y), b = Math.abs(x), g = a > b ? a : b; if (g === 0) return 0; const t = (a > b ? b : a) / g; let r = t > .41421356 ? .7853981633974483 + atK((t - 1) / (t + 1)) : atK(t); if (a > b) r = 1.5707963267948966 - r; if (x < 0) r = 3.141592653589793 - r; return y < 0 ? -r : r; };
const hyp = (a, b) => Math.sqrt(a * a + b * b);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrapA = a => { while (a > Math.PI) a -= 6.283185307; while (a < -Math.PI) a += 6.283185307; return a; };
const cellXZ = (side, c, r) => side ? [-(c - 3) * F.cw, -(F.gap + F.cd * (r + .5))] : [(c - 3) * F.cw, F.gap + F.cd * (r + .5)];
const landH = (land, x, z) => { let h = 0; for (const o of land.hill || []) { const d = hyp(x - o.x, z - o.z) / o.r; if (d < 1) { const k = 1 - d * d; h += o.h * k * k * (3 - 2 * k); } } if (land.bridge) for (const b of land.bridge) if (Math.abs(x - b.x) < (b.w || 2.7) + .4) { const d = Math.ceil(land.river[0].rz + .4) - Math.abs(z - land.river[0].z); h += clamp(.38 + d * .3, 0, .38); } return h; };
/* rivers: deep water is slow and dangerous, a ford is a shallow place */
const inDeep = (land, x, z) => !!land.river && !land.bridge && inSpot(land.river, x, z) && !inSpot(land.ford, x, z);
const inSpot = (list, x, z) => { for (const o of list || []) { const dx = (x - o.x) / o.r, dz = (z - o.z) / (o.rz || o.r); if (dx * dx + dz * dz < 1) return true; } return false; };

/* an order has two parts: when (nothing = now, t = when the player taps, m = when the lines meet) and what, with a side for going around.
   "reserve" is the old name of "tadvance" and stays in every save. */
const readOrder = o => { if (o === 'reserve') return { w: 't', o: 'advance', way: '' }; const m = /^([tm]?)(advance|hold|flank|lead|guard|bait)([lr]?)$/.exec(o || ''); return m ? { w: m[1], o: m[2], way: m[3] } : { w: '', o: 'advance', way: '' }; };
const HC = 4, HW = 18, HH = 28;
const WYRM = ['x', 'z', 'h', 'yaw', 'pitch', 'roll', 'ph', 'wa', 'fold', 'legs', 'neck'];

class Battle {
  constructor({ armies, land = {}, seed = 1, auto = [false, true], feint, mod = {}, brain, wit }) {
    this.wit = wit || 0; // the computer knows the newest orders too
    this.R = rng(seed); this.t = 0; this.tick = 0; this.sq = []; this.men = []; this.pr = []; this.ev = []; this.rains = []; this.q = []; this.fires = []; this.salvos = []; this.stakes = []; this.drgs = []; this.flames = []; this.cuts = [];
    this.land = land; this.over = null; this.blood = 0; this.mod = mod; this.hw = land.pass || F.hw; this.wind = mod.wind ? mod.wind[0][1] : 0; this.gust = 0;
    this.later = (mod.later || []).map(g => Object.assign({}, g, { cost: g.squads.reduce((n, q) => n + (U[q.t].cost || 180), 0) })).sort((a, b) => a.t - b.t);
    this.gs = new Int32Array(HW * HH + 2); this.gm = []; this.gc = new Int32Array(0); // the field cut into squares: who stands where
    this.side = [0, 1].map(i => ({ cmd: null, skill: null, cd: 9, uses: 0, auto: auto[i], cost: 0 }));
    if (land.wall || land.bridge) this.raise();
    if (brain) for (const i of [0, 1]) this.side[i].brain = brain[i] || 0;
    armies.forEach((a, sd) => { for (const q of a.squads) this.add(sd, q); });
    if (armies.some(a => a.squads.some(q => q.n || q.v))) this.muster(armies);
    for (const s of this.sq) { this.passives(s); if (s.u.stakes) this.stakes.push({ x: s.x0, z: -s.fwd * (F.gap - 1.4), side: s.side }); }
    if (feint !== undefined) this.side[feint].feint = 1;
    if (mod.road) { const w = mod.road; this.add(0, { t: 'caravan', c: 3, r: 3 }, [w.from[0], w.from[1], dAtan(w.to[0] - w.from[0], w.to[1] - w.from[1])]); this.cart = this.sq[this.sq.length - 1]; this.cart.cour0 = this.cart.cour; }
    this.start = [this.power(0), this.power(1)];
  }

  add(sd, { t, c, r, o, i: uid, w, f }, spot) { // w: the second at which they are ready. spot: [x, z, yaw] for squads that do not start on a square
    const u = U[t], [x, z] = spot || cellXZ(sd, c, r), yaw = spot ? spot[2] : sd ? 0 : Math.PI; if (u.drg) { this.egg(sd, c, r, u); return; }
    const s = {
      id: this.sq.length, nr: this.sq.filter(q => q.side === sd).length, side: sd, t, u, c, r, o: o || u.order || 'advance', o0: o || u.order || 'advance', state: 'ok',
      ax: x, az: z, x0: x, z0: z, yaw, fwd: sd ? 1 : -1, cx: x, cz: z, vx: 0, vz: 0, men: [], n: u.men, n0: u.men, eng: 0,
      cour: u.cour, tgt: null, goal: null, wp: null, shoot: false, ammo: u.ammo || 0, near: null, nd: 99, inAura: false, wall: 0, gal: 0, range: u.range || 0,
      w: w || 0, spd: 1, routT: 0, rallied: 0, fall: false, mess: 0, thr: false, mad: 0, fear: 0, jump: 0, back: 0, blockT: 0, flankT: 0, buffC: 0,
      st: { dealt: 0, kills: 0, lost: 0, took: {}, from: {}, rear: 0, side: 0, charge: 0, braced: 0, horseKills: 0, stone: 0, stopped: 0, first: 0, routAt: 0, blind: 0, flanks: 0, healed: 0, saved: 0, burnt: 0, own: 0, pinned: 0, over: 0, spoiled: 0, rkt: 0, shy: 0 }
    };
    const n = u.men, sl = u.slots;
    for (let i = 0; i < n; i++) {
      let a, b;
      if (sl) [a, b] = sl[i];
      else {
        const [nc, sx, sz] = formOf(u, f), rows = Math.ceil(n / nc), row = i / nc | 0, inRow = Math.min(nc, n - row * nc);
        a = (i % nc - (inRow - 1) / 2) * sx; b = ((rows - 1) / 2 - row) * sz;
      }
      const mu = i && u.mate ? U[u.mate] : u, fx = dSin(yaw), fz = dCos(yaw);
      a += (this.R() - .5) * .16; b += (this.R() - .5) * .16; // nobody stands perfectly still
      const m = {
        id: this.men.length, s, u: mu, side: sd, a, b, x: x + fz * a + fx * b, z: z - fx * a + fz * b, vx: 0, vz: 0, yaw,
        hp: mu.hp, hp0: mu.hp, cd: this.R() * 1.2 + .2, atk: 0, sk: null, foe: null, stun: 0, kx: 0, kz: 0, run: 0, plough: 0, hit: null,
        dead: false, out: false, fled: false, pin: 0, burn: -1, hl: 0, hc: 0, nx: 0.5, nz: 0.5, px: 0.5, pz: 0.5, pyaw: 0.5, fx: 0, fz: 0, hx: 0.5, hz: 0.5, hy: 0.5, wa: 0.5, aim: 0.5, pan: 0.5, ch: 0, dt: 0, still: 1, mel: 0, mv: 0, ph: this.R() * 6, fl: 0, guardT: 0, seed: Math.abs(dSin(((uid === undefined ? c * 7 + r * 31 + sd * 97 : uid) + 1) * 12.9898 + i * 78.233) * 43758.5453) % 1
      };
      m.px = x; m.pz = z; m.pyaw = yaw; m.wa = m.aim = m.pan = 0; m.hl = 1 + m.seed * 2; s.men.push(m); this.men.push(m);
    }
    if (u.fort) { this.forts = this.forts || []; for (const m of s.men) { m.hx = m.x; m.hz = m.z; m.hy = m.yaw; this.forts.push(m); } }
    { const q = readOrder(s.o); s.way = q.way; s.next = q.o; s.meet = q.w === 'm'; s.o = q.w ? 'reserve' : q.o; s.flee = 0; s.via = null; s.viaT = 0; }
    s.f = f && shapes(t) ? f : ''; s.pull = 0; s.pullAt = 0; s.mark = null; s.hid = u.hide ? 1 : 0; if (s.o === 'bait') { s.o = s.next = 'hold'; s.bait = 1; }
    s.lead = s.men[0]; s.spd = 1 + (this.R() - .5) * .04; s.off = this.R() * 8 | 0;
    this.sq.push(s);
    this.side[sd].cost += u.cost; if (this.mod.rain && u.range && (u.sk === 'arrow' || u.sk === 'bolt')) s.range *= F.rain[0];
    if (u.cmd) { this.side[sd].cmd = s; this.side[sd].skill = u.skill; }
  }

  /* the war on the map (war.js): a squad can come with fewer men (n), and men who have won together before are better (v = 1 to 3) */
  muster(armies) {
    const go = new Set(), up = (u, v) => Object.assign({}, u, { dmg: u.dmg * (1 + .07 * v), shot: u.shot && u.shot * (1 + .07 * v), hp: Math.round(u.hp * (1 + .05 * v)) });
    for (const sd of [0, 1]) { const S = this.sq.filter(s => s.side === sd); armies[sd].squads.filter(q => !U[q.t].drg).forEach((q, i) => {
      const s = S[i], n = clamp(q.n || s.n0, 1, s.n0), v = clamp(q.v || 0, 0, 3); if (n < s.n0) { for (const m of s.men.splice(n)) go.add(m); s.u = Object.assign({}, s.u, { cost: s.u.cost * n / s.n0 }); s.n = s.n0 = n; }
      if (v) { s.vet = v; s.cour += 5 * v; s.u = up(s.u, v); for (const m of s.men) { m.u = m.u.id === s.t ? s.u : up(m.u, v); m.hp = m.hp0 = m.u.hp; } } else if (go.size) for (const m of s.men) if (m.u.id === s.t) m.u = s.u;
    }); }
    if (go.size) { this.men = this.men.filter(m => !go.has(m)); if (this.forts) this.forts = this.forts.filter(m => !go.has(m)); this.men.forEach((m, i) => { m.id = i; }); }
  }

  passives(s) {
    const c = this.side[s.side].cmd; s.cour0 = s.cour; if (!c) return;
    if (c.t === 'leon') s.cour += 8;
    if (c.t === 'ren' && (s.t === 'spear' || s.t === 'sword' || s.t === 'shield')) s.cour += 10;
    if (c.t === 'kaze' && s.u.horse) { s.spd *= 1.15; s.chg = 1.2; }
    if (c.t === 'haru' && (s.t === 'archer' || s.t === 'crossbow')) s.range += 4;
    s.cour0 = s.cour;
  }

  power(sd) {
    let p = 0; for (const g of this.later) if (g.side === sd) p += g.cost;
    for (const s of this.sq) if (s.side === sd && s.n > 0 && s.state !== 'rout' && !s.u.cargo) { let h = 0, h0 = 0; for (const m of s.men) { h0 += m.hp0; if (!m.dead && !m.out) h += m.hp; } p += (s.u.cost || 180) * h / h0; }
    return p;
  }
  emit(k, o) { if (this.ev.length < 400) this.ev.push(Object.assign({ k }, o)); }
  h(x, z) { return landH(this.land, x, z); }

  step(dt = 1 / 30) {
    this.t += dt; this.tick++; if (this.later.length && this.later[0].t <= this.t) this.enter(this.later.shift());
    if (this.mod.wind) { const W = this.mod.wind; if (W[this.gust + 1] && W[this.gust + 1][0] <= this.t) { this.wind = W[++this.gust][1]; this.emit('wind', { w: this.wind }); } }
    this.sort();
    for (const s of this.sq) if (s.n) this.census(s, dt);
    const Q = this.tick & 1 ? this.sq : this.rq || (this.rq = this.sq.slice().reverse());
    for (const s of Q) if (s.n && ((this.tick + s.off) % 8 === 0 || this.tick === 1)) { this.think(s); if (this.land.river && s.goal && !this.land.bridge) this.wade(s); if (this.walls) this.through(s); }
    for (const s of Q) if (s.n) this.march(s, dt);
    // everyone decides first, then everyone moves, so neither side has an advantage
    const M = this.men; for (const m of M) if (!m.out) this.man(m, dt);
    for (const m of M) if (!m.dead && !m.out) { m.x = m.nx; m.z = m.nz; }
    // blows land at the same moment for both sides
    const q = this.q, l = q.length; this.q = []; for (let k = 0; k < l; k += 3) { const i = this.tick & 1 ? k : l - 3 - k; q[i + 2] ? this.impact(q[i], q[i + 1]) : this.strike(q[i], q[i + 1]); }
    this.apart();
    if (this.walls) this.fence(dt);
    if (this.land.fire) this.warm();
    if (this.forts) for (const m of this.forts) if (!m.out) { m.x = m.hx; m.z = m.hz; } // chained to the ground
    this.fly(dt);
    if (this.fires.length) this.burn(dt);
    if (this.salvos.length) this.barrage();
    if (this.tick % 15 === 7) for (const sd of [0, 1]) if (this.side[sd].brain && !this.over) this.general(sd);
    this.skills(dt); if (this.drgs.length) { for (const d of this.drgs) d.solo ? this.solo(d, dt) : this.wyrm(d, dt); if (this.flames.length) this.burning(dt); if (this.cuts.length) this.falling(dt); }
    if (this.tick % 10 === 0) this.check();
  }
  /* help, or a second army: they march onto the field from an edge */
  enter(g) {
    const k = this.sq.length, f = g.side ? 1 : -1, E = this.hw - 3, last = Math.max(...g.squads.map(q => q.r)); let x = 0, z = 0; for (const q of g.squads) {
      const d = g.at === 'far' ? -f : f, spot = g.at === 'left' || g.at === 'right' ? [(g.at === 'left' ? -1 : 1) * (E - (last - q.r) * 4.5), (g.z || 0) + (q.c - 3) * F.cw, g.at === 'left' ? Math.PI / 2 : -Math.PI / 2] : [(q.c - 3) * F.cw * -f, -d * (43 - (last - q.r) * 4.5), d > 0 ? 0 : Math.PI]; // left and right as the player sees it. far: behind the other army
      this.add(g.side, q, spot); x += spot[0]; z += spot[1];
    }
    for (let i = k; i < this.sq.length; i++) { const s = this.sq[i]; this.passives(s); s.came = 1; } this.rq = null;
    for (const s of this.sq) if (s.side === g.side && s.n && s.state !== 'rout') s.cour = Math.min(s.cour0, s.cour + 12); // "help is here!"
    this.emit('arrive', { side: g.side, at: g.at, x: x / g.squads.length, z: z / g.squads.length, n: this.sq.length - k });
  }
  sort() { // all men in the order of their squares, so that a whole row of squares can be read in one go
    const M = this.men, L = M.length, S = this.gs, G = this.gm; if (this.gc.length < L) this.gc = new Int32Array(L); const C = this.gc; S.fill(0); let n = 0;
    for (let i = 0; i < L; i++) { const m = M[i]; if (m.dead || m.out) { C[i] = -1; continue; } const c = this.gi(m.x, m.z); C[i] = c; S[c + 2]++; n++; }
    for (let c = 2; c < S.length; c++) S[c] += S[c - 1]; G.length = n; for (let i = 0; i < L; i++) if (C[i] >= 0) G[S[C[i] + 1]++] = M[i];
  }
  gi(x, z) { return clamp((x + 36) / HC | 0, 0, HW - 1) + HW * clamp((z + 56) / HC | 0, 0, HH - 1); }
  /* calls f(man) for everyone within r */
  around(x, z, r, f) {
    const x0 = clamp((x - r + 36) / HC | 0, 0, HW - 1), x1 = clamp((x + r + 36) / HC | 0, 0, HW - 1), z0 = clamp((z - r + 56) / HC | 0, 0, HH - 1), z1 = clamp((z + r + 56) / HC | 0, 0, HH - 1);
    const S = this.gs, G = this.gm, r2 = r * r; for (let j = z0; j <= z1; j++) for (let k = S[x0 + j * HW], e = S[x1 + 1 + j * HW]; k < e; k++) { const m = G[k], dx = m.x - x, dz = m.z - z; if (dx * dx + dz * dz < r2 && !m.dead) f(m, dx, dz); }
  }

  census(s, dt) {
    let n = 0, x = 0, z = 0, e = 0;
    for (const m of s.men) if (!m.dead && !m.out) { n++; x += m.x; z += m.z; if (m.mel > 0) e++; }
    s.n = n; if (!n) { if (s.state !== 'rout') s.state = 'dead'; return; }
    x /= n; z /= n; s.vx += ((x - s.cx) / dt - s.vx) * .1; s.vz += ((z - s.cz) / dt - s.vz) * .1; s.cx = x; s.cz = z; s.eng = e / n;
    if (s.wall > 0) s.wall -= dt; if (s.gal > 0) s.gal -= dt; if (s.mess > 0) s.mess -= dt;
    if (s.flee > 0) { s.flee -= dt; if (s.flee <= 0) this.turned(s); }
    if (s.pull > 0) { s.pull -= dt; if (s.pull <= 0 || hyp(s.pto[0] - x, s.pto[1] - z) < .8) this.stood(s); }
    s.buffC -= dt; if (s.jump > 0) s.jump -= dt; if (s.u.heal && s.state !== 'rout') this.mend(s, dt);
  }

  /* ---------- what a squad decides, about 4 times a second ---------- */
  foes(s) { return this.sq.filter(e => e.side !== s.side && e.n > 0 && e.state !== 'rout' && !e.hid); }
  pals(s) { return this.sq.filter(e => e.side === s.side && e !== s && e.n > 0 && e.state !== 'rout'); }
  between(s, e, list, w, skip) { // a squad of `list` standing between s and e
    const dx = e.cx - s.cx, dz = e.cz - s.cz, d = hyp(dx, dz) || 1;
    for (const f of list) { if (f === e || f === s || f.n < 3 && !f.u.beast) continue; const ax = f.cx - s.cx, az = f.cz - s.cz, al = (ax * dx + az * dz) / d; if (al < 2.5 || al > d - (skip || 2)) continue; if (Math.abs(ax * dz - az * dx) / d < w) return f; }
    return null;
  }
  pick(s, foes) {
    if (s.mark) return s.mark;
    let best = null, bq = 1e9;
    for (const e of foes) {
      const dx = e.cx - s.cx, dz = e.cz - s.cz, d = hyp(dx, dz); let q = d + Math.abs(dx) * .4;
      if (e === s.tgt) q -= 3.5; if (s.aid && s.aid.e === e && s.aid.t > this.t) q -= 18;
      const bl = d > 5 && this.between(s, e, foes, 3.4);
      if (bl) q += 12;
      else if ((s.u.hunt || s.flanked) && (e.u.soft || e.u.cmd && s.flanked)) q *= .55;
      if (s.u.horse && e.u.beast) q += 14; if (this.walls && this.parted(s.cx, s.cz, e.cx, e.cz)) q += 9;
      if (e.u.stink && s.u.horse && !s.u.camel) q += 9; if (e.u.fort && !s.u.breaks) q += s.u.horse ? 12 : 4; if (e.u.roll && !s.u.breaks) q += 6; if (this.stakes.length && s.u.horse && this.fenced(s, e)) q += 11;
      if (e.u.cargo) q = s.u.horse || s.flanked ? q * .5 - 8 : q * .8; if (s.held && this.cart && !s.side && hyp(e.cx - this.cart.cx, e.cz - this.cart.cz) < 12) q = q * .4 - 6;
      let crowd = 0; for (const f of this.sq) if (f !== s && f.side === s.side && f.tgt === e && f.n && !f.u.range) crowd++;
      q += crowd * 3.2; if (this.side[s.side].brain) q += this.fancy(s, e, crowd);
      if (q < bq) { bq = q; best = e; }
    }
    return best;
  }
  release(s, o) { if (s.o === 'reserve') { s.o = o || s.next || 'advance'; s.out = !this.side[s.side].auto; this.emit('go', { s }); } }

  think(s) {
    if (s.state === 'rout') { this.thinkRout(s); return; } if (s.u.cargo) { s.tgt = null; s.shoot = false; s.goal = { x: this.mod.road.to[0], z: this.mod.road.to[1] }; s.stuck = null; return; }
    const foes = this.foes(s), pals = this.pals(s); let u = s.u;
    if (s.mark && (!s.mark.n || s.mark.state !== 'ok')) s.mark = null;
    let near = null, nd = 1e9; for (const e of foes) { const d = hyp(e.cx - s.cx, e.cz - s.cz) + (this.walls && this.parted(s.cx, s.cz, e.cx, e.cz) ? 12 : 0); if (d < nd) { nd = d; near = e; } }
    s.near = near; s.nd = nd; s.stuck = this.queue(s, pals);
    // presence of a commander or a banner
    s.inAura = false;
    for (const f of this.sq) if (f.side === s.side && f.n && f.u.aura && f.state !== 'rout' && !f.lead.dead && hyp(f.cx - s.cx, f.cz - s.cz) < f.u.aura) { s.inAura = true; break; }
    if (s.eng < .05 && (nd > 9 || s.rest > this.t) && s.cour < s.cour0) s.cour = Math.min(s.cour0 * (.35 + .65 * s.n / s.n0), s.cour + (s.inAura ? 1 : .4));
    // long fights wear everyone out
    s.wet = false; for (const f of this.sq) if (f.u.water && f.side === s.side && f.n && f.state !== 'rout' && hyp(f.cx - s.cx, f.cz - s.cz) < f.u.water) { s.wet = f !== s; break; }
    if (s.wet && s.cour < s.cour0) { s.cour = Math.min(s.cour0, s.cour + 2.2); } if (s.wet) for (const m of s.men) if (!m.dead && !m.out && m.hp < m.hp0) m.hp = Math.min(m.hp0, m.hp + F.drink);
    if (this.t > 45 && s.eng > .1 && !s.wet) this.scare(s, .28);
    // a man in plate cannot fight for long: his blows come slower and slower, unless somebody brings water or he gets a rest
    if (u.foot && u.arm === 'heavy' && !u.cmd) { s.work = s.wet ? Math.max(0, (s.work || 0) - .6) : s.eng > .15 ? (s.work || 0) + .27 : Math.max(0, (s.work || 0) - .2); s.slow = F.iron[2] * clamp((s.work - F.iron[0]) / F.iron[1], 0, 1); if (s.slow > F.iron[2] * .6 && !s.told) { s.told = 1; this.emit('weary', { s }); } else if (!s.slow) s.told = 0; }
    // horses fear elephants
    s.fear = 0;
    if (u.horse) for (const e of this.sq) if (e.u.beast && e.n && e.side !== s.side && hyp(e.cx - s.cx, e.cz - s.cz) < 9) { s.fear = 1; this.scare(s, 1.6); }
    if (u.horse && !u.camel) for (const e of this.sq) if (e.u.stink && e.n && e.side !== s.side && hyp(e.cx - s.cx, e.cz - s.cz) < e.u.stink) { s.fear = 1; e.st.spoiled++; for (const m of s.men) m.run = 0; this.scare(s, .9); if (e.st.spoiled === 4) this.emit('stink', { s }); }
    if (s.jump > 0) s.fear = 1;
    if (!near) { s.goal = null; s.shoot = false; return; }
    if (s.w) { // still getting ready. A fight wakes them up faster
      if (s.eng > .1) s.w = Math.min(s.w, this.t + F.wake); if (s.w > this.t) { s.goal = null; s.shoot = false; s.tgt = null; return; } s.w = 0; this.emit('up', { s });
    }
    if (s.blockT > 0) s.blockT--;
    if (s.flee > 0) { s.goal = { x: s.ax, z: s.fleeZ }; s.fall = true; s.shoot = false; s.tgt = null; s.stuck = null; return; }
    if (s.pull > 0) { s.goal = { x: s.pto[0], z: s.pto[1] }; s.fall = true; s.shoot = false; s.stuck = null; return; }
    if (s.bait) { s.bait = s.eng > .22 ? s.bait + 1 : Math.max(1, s.bait - 1); if (s.o !== 'hold') s.bait = 0; else if (s.bait > 7 && this.canPull(s)) { s.bait = 0; this.pull(s, { bait: 1 }); return; } }
    if (s.hid && this.lurk(s, foes)) { s.goal = null; s.shoot = false; s.tgt = null; return; }
    if (s.leap > this.t && (s.eng > .1 || nd < 4.5)) this.fright(s, foes);
    if (u.dis && (s.o === 'flank' ? s.eng > .3 : nd < 9.5)) { this.getoff(s); u = s.u; }
    if (u.supply) this.supply(s);
    let o = s.o;
    if (o === 'reserve') {
      if (nd < 8) { this.release(s, 'advance'); o = s.o; } else if (this.t > 55 || !pals.some(p => p.o !== 'reserve') || s.meet && pals.some(p => p.eng > .25 && !p.u.soft)) { this.release(s); o = s.o; }
      else { s.goal = null; s.shoot = u.range ? this.aim(s, foes, pals) : false; return; }
    }
    // computer only: stand until a neighbour is attacked, then help him
    if (o === 'guard') { if (nd < 9 || pals.some(p => p.eng > .25 && hyp(p.cx - s.cx, p.cz - s.cz) < 9.5)) o = s.o = 'advance'; else o = 'hold'; }
    if (u.fort) { s.goal = null; s.shoot = s.ammo > 0 && this.aim(s, foes, pals); return; }
    if (s.post && s.eng < .2) { if (s.post.t > this.t) { s.goal = s.post; s.fall = !!s.post.back; s.shoot = false; s.stuck = null; return; } if (s.post.back) s.fall = false; s.post = null; }
    if (this.walls && !s.out && (o === 'hold' || o === 'guard' || o === 'advance') && s.eng < .15 && !u.soft && !u.cmd && !u.siege && !u.roll && !u.range && s.t !== 'banner') { const g = this.watch(s); if (g) { s.shoot = false; s.tgt = near; s.goal = nd < 7.5 ? { x: near.cx, z: near.cz } : g.x === undefined ? null : g; if (s.goal && hyp(s.goal.x - s.cx, s.goal.z - s.cz) < .8) s.goal = null; return; } }
    if (u.salvo) { s.shoot = s.ammo > 0 && this.aimCrowd(s, foes); s.goal = !s.shoot && o !== 'hold' && s.ammo > 0 && nd > s.range - 6 ? { x: s.cx, z: near.cz } : null; return; }
    if (u.roll) { s.shoot = false; s.tgt = null; s.goal = o === 'hold' || nd < 5 ? null : { x: s.cx, z: near.cz }; return; }
    if (u.siege) { s.goal = null; s.shoot = u.pierce ? this.aimLine(s, foes, pals) : this.aimStone(s, foes, pals); if (!s.shoot && o !== 'hold' && nd > s.range - 4) s.goal = { x: s.cx, z: near.cz }; return; }
    if (o === 'flank') {
      if (!s.wp) {
        const right = s.way ? (s.way === 'r' ? 1 : -1) * (s.side ? -1 : 1) : s.cx > 1 ? 1 : s.cx < -1 ? -1 : foes.reduce((a, e) => a + Math.sign(e.cx), 0) > 0 ? -1 : 1, x = right * (this.hw - 3.5);
        s.wp = [{ x, z: s.z0 + s.fwd * 5 }, { x, z: s.fwd * (F.gap + 6) }, { x: right * Math.min(20, this.hw - 3.5), z: s.fwd * (F.gap + 15) }];
      }
      const w = s.wp[0];
      if (s.eng > .4) { s.flankT++; if (s.flankT > 5) { s.o = 'advance'; s.wp = null; } } else s.flankT = 0;
      if (s.wp) {
        if (hyp(w.x - s.cx, w.z - s.cz) < 4.5) s.wp.shift();
        if (!s.wp.length) { s.o = 'advance'; s.flanked = true; s.wp = null; this.emit('around', { s }); }
        else { s.goal = s.wp[0]; s.tgt = null; s.shoot = u.range && u.kite ? this.aim(s, foes, pals) : false; return; }
      }
      o = s.o;
    }
    s.thr = u.soft && !u.siege && !u.direct && nd < 22 && !near.u.range && !this.between(s, near, pals.filter(p => !p.u.soft), 4.2, .5);
    if (s.thr && nd < 13) this.scare(s, 1.3); // nobody between them and the enemy
    if (u.kite && s.ammo > 0) return this.kite(s, foes, pals);
    if (u.range && s.ammo > 0) {
      s.shoot = this.aim(s, foes, pals);
      // step back behind a friend when someone solid comes close
      const dan = foes.find(e => !e.u.range && hyp(e.cx - s.cx, e.cz - s.cz) < 8.5);
      s.fall = false;
      if (dan && u.direct && o !== 'hold') {
        let hide = null, hd = 13; for (const p of pals) if (!p.u.soft && !p.u.cmd && p.n > 2) { const d = hyp(p.cx - s.cx, p.cz - s.cz); if (d < hd && hyp(p.cx - dan.cx, p.cz - dan.cz) < 16) { hd = d; hide = p; } }
        if (hide && (hide.cz - s.cz) * s.fwd < 4.5) { s.fall = true; s.goal = { x: hide.cx * .7 + s.cx * .3, z: hide.cz - s.fwd * 6 }; return; }
      }
      if (u.cmd && o === 'lead') { s.goal = this.behind(s, pals, 9); return; }
      if (s.mark && !s.shoot && o !== 'hold') { s.goal = { x: s.mark.cx, z: s.mark.cz }; return; }
      s.goal = s.shoot || o === 'hold' ? null : { x: s.cx * .8 + near.cx * .2, z: near.cz };
      return;
    }
    s.shoot = false; s.fall = false;
    if (u.pike) { const fx = dSin(s.yaw), fz = dCos(s.yaw); s.past = pals.some(p => { if (p.u.pike || p.u.siege) return false; const ax = p.cx - s.cx, az = p.cz - s.cz, al = ax * fx + az * fz; return al > 1.2 && al < 7 && Math.abs(ax * fz - az * fx) < 4; }) ? F.over : 1; } // friends in front: they fight over their shoulders, and see less
    if (o === 'lead') {
      if (nd < 6 || !pals.some(p => !p.u.soft)) { s.tgt = near; s.goal = { x: near.cx, z: near.cz }; }
      else { s.tgt = null; s.goal = this.behind(s, pals, u.horse ? 7 : 5); }
      return;
    }
    if (o === 'advance' && s.held && s.eng < .05 && nd > 10 && !pals.some(p => this.losing(p) && hyp(p.cx - s.cx, p.cz - s.cz) < 14)) { s.o = o = 'hold'; s.ax = s.cx; s.az = s.cz; s.held = false; } // the neighbour is safe: stand again
    if (o === 'hold' && this.cart && !s.side && this.cart.n && s.eng < .1 && !u.siege && !u.cmd && s.t !== 'banner') { // somebody is after the caravan: whoever stands near it goes there
      const k = this.cart; if (foes.some(e => hyp(e.cx - k.cx, e.cz - k.cz) < 14 && hyp(e.cx - s.cx, e.cz - s.cz) < 19)) { s.o = o = 'advance'; s.held = true; s.care = 0; this.emit('help', { s }); }
    }
    if (o === 'hold' && this.needed(s, foes, pals)) { s.o = o = 'advance'; s.held = true; s.care = 0; this.emit('help', { s }); }
    if (o === 'hold') { // stands, but does not sleep through the battle when the fight has passed it by
      s.tgt = near; s.goal = null; s.idle = nd > 13 && !(this.cart && !s.side) && pals.some(p => p.eng > .25 && p.o !== 'flank' && !p.flanked) ? (s.idle || 0) + 1 : 0; if (s.idle > 15) { s.o = 'advance'; this.emit('go', { s }); } return;
    }
    s.tgt = this.pick(s, foes); if (s.tgt) s.goal = { x: s.tgt.cx, z: s.tgt.cz };
    if (u.horse && s.tgt && s.eng < .15 && this.route(s, s.mark ? [s.mark] : foes, pals)) return;
    if (this.forts && s.goal && !u.beast) this.detour(s);
  }
  /* a squad in a fight that it is losing */
  losing(p) { return p.n > 0 && p.eng > .25 && !p.flanked && !p.u.fort && (p.n < p.n0 * .75 || p.men.reduce((a, m) => a + (m.dead || m.out ? 0 : m.hp), 0) < p.n0 * p.men[0].hp0 * .7 || p.cour < p.cour0 * .55); }
  /* Hold does not mean: watch how the squad next to you is cut down. Go and help it, unless somebody is coming for you */
  needed(s, foes, pals) {
    if (s.rest > this.t || s.hid) return false; if (this.cart && !s.side && s.az > 22) return false; // the men in the last lines stay with the caravan
    const p = s.eng < .08 && !s.u.siege && !s.u.cmd && s.t !== 'banner' ? pals.find(q => hyp(q.cx - s.cx, q.cz - s.cz) < 13.5 && this.losing(q)) : null;
    const free = p && !foes.some(e => e.eng < .2 && e.flee <= 0 && !e.u.siege && !(e.u.range && e.ammo > 0) && (e.tgt === s || !e.tgt) && hyp(e.cx - s.cx, e.cz - s.cz) < (e.u.horse ? 26 : 12)); s.care = free ? (s.care || 0) + 1 : 0; return s.care > 3;
  }
  /* a new order in the middle of the battle */
  order(s, o) {
    if (this.over || s.state !== 'ok' || !s.n || s.flee > 0 || s.u.fort) return false; const q = readOrder(o); s.mark = null; s.bait = 0; if (s.pull > 0) { s.pull = 0; s.fall = false; s.pullAt = this.t + F.pull[4]; } s.o = q.o; s.out = q.o !== 'hold'; s.way = q.way; s.next = q.o; s.meet = false; s.wp = s.via = s.tgt = null; s.viaT = 0; s.flanked = false; s.flankT = -12; s.idle = s.care = 0; s.held = false; s.goal = null;
    if (q.o === 'hold') { s.ax = s.cx; s.az = s.cz; } for (const m of s.men) m.foe = q.o === 'hold' ? m.foe : null; this.emit('go', { s }); return true;
  }
  /* ---------- one squad for itself: attack that one, step back, change places ---------- */
  attack(s, e) {
    if (!e || e.side === s.side || !e.n || e.state !== 'ok' || e.hid || s.u.fort || s.u.roll || s.u.supply || s.u.heal || s.u.water || !this.order(s, 'advance')) return false;
    s.mark = e; s.tgt = e; this.emit('aim', { s, e, side: s.side }); return true;
  }
  solid(s) { return !!s.u.foot && !s.u.soft && !s.u.siege && !s.u.fort && !s.u.roll; }
  /* which way is back? Away from the men in front of them, and straight back to their own side when that is nearly the same */
  aback(s) { const x = -dSin(s.yaw), z = -dCos(s.yaw); return s.u.horse || s.u.soft ? [0, -s.fwd] : z * -s.fwd > .5 ? [0, -s.fwd] : [x, z]; }
  canPull(s) {
    if (this.over || s.state !== 'ok' || !s.n || s.flee > 0 || s.pull > 0 || s.pullAt > this.t || s.w || s.hid || s.cour < 12 || s.o === 'reserve' || s.u.fort || s.u.cargo || s.u.siege || s.u.roll || s.u.beast) return false;
    const [x, z] = this.aback(s); return !this.sq.some(e => { if (e.side === s.side || !e.n || e.state === 'rout' || e.hid) return false; const a = e.cx - s.cx, b = e.cz - s.cz, k = a * x + b * z; return k > 1.5 && k < 9 && Math.abs(a * z - b * x) < 5; }); // somebody stands behind them: no way out
  }
  /* they step back with their face to the enemy, and whoever fought them comes after them. It costs heart, and whoever walks backwards hits badly */
  pull(s, o = {}) {
    if (!this.canPull(s)) return false; const [x, z] = this.aback(s), P = F.pull, d = o.to ? 0 : this.solid(s) ? P[0] : P[1], v = s.u.speed * (this.solid(s) ? P[2] : 1), from = [s.cx, s.cz];
    s.pto = o.to || [clamp(s.cx + x * d, 3 - this.hw, this.hw - 3), clamp(s.cz + z * d, -41, 41)]; const D = hyp(s.pto[0] - s.cx, s.pto[1] - s.cz); if (D < 2) return false;
    s.pull = D / v + 1.4; s.pk = this.solid(s) ? P[2] : 1; s.o = 'hold'; s.wp = s.via = s.mark = null; s.viaT = 0; s.flanked = s.held = false; s.bait = s.idle = 0; s.tgt = null; s.ax = s.cx; s.az = s.cz; s.goal = null; s.st.pulled = (s.st.pulled || 0) + 1;
    const after = []; if (!o.to) { for (const e of this.sq) if (e.side !== s.side && e.n && e.state === 'ok' && (e.tgt === s || e.eng > .15) && e.o === 'advance' && !e.u.range && !e.u.siege && !e.u.cmd && hyp(e.cx - s.cx, e.cz - s.cz) < 9) { e.aid = { e: s, t: this.t + s.pull }; after.push(e); } this.emit('pull', { s, side: s.side, x: from[0], z: from[1], to: s.pto, bait: o.bait ? 1 : 0, after }); this.scare(s, P[3]); }
    return true;
  }
  stood(s) {
    s.pull = 0; s.fall = false; s.o = 'hold'; s.ax = s.cx; s.az = s.cz; s.goal = null; s.pullAt = this.t + F.pull[4]; s.care = -8; if (!this.solid(s) && s.near) s.yaw = dAtan(s.near.cx - s.cx, s.near.cz - s.cz); this.emit('pulled', { s, side: s.side });
  }
  /* a fresh squad close behind them that could take over */
  mate(s) {
    if (!this.solid(s) || s.u.cmd || s.t === 'banner' || s.nd > 11) return null; const [x, z] = this.aback(s); let b = null, bq = 14;
    for (const p of this.sq) { if (p.side !== s.side || p === s || !p.n || p.state !== 'ok' || !this.solid(p) || p.u.cmd || p.t === 'banner' || p.pull > 0 || p.flee > 0 || p.eng > .12 || p.o === 'flank') continue; const a = p.cx - s.cx, c = p.cz - s.cz, k = a * x + c * z, w = Math.abs(a * z - c * x), q = k + w; if (k < 1.5 || k > 13 || w > 5.5 || p.cour / p.cour0 < s.cour / s.cour0 + .08 && p.n / p.n0 <= s.n / s.n0) continue; if (q < bq) { bq = q; b = p; } }
    return b;
  }
  canSwap(s) { return this.canPull(s) && !!this.mate(s); }
  swap(s) {
    const p = this.canPull(s) && this.mate(s); if (!p) return false; const e = s.tgt && s.tgt.n ? s.tgt : s.near, [x, z] = this.aback(s), k = Math.max(3.5, (p.cx - s.cx) * x + (p.cz - s.cz) * z); if (!this.pull(s, { to: [clamp(s.cx + x * k, 3 - this.hw, this.hw - 3), clamp(s.cz + z * k, -41, 41)] })) return false;
    s.rest = this.t + 16; const m = p.o === 'hold' && s.o0 === 'hold'; p.o = 'advance'; p.bait = 0; p.wp = null; p.held = m; p.care = 0; p.hid = 0; p.out = s.out || p.out; if (e) { p.tgt = e; p.aid = { e, t: this.t + 7 }; } p.rush = this.t + 3; s.st.swapped = (s.st.swapped || 0) + 1; this.emit('swap', { s, p, side: s.side }); return true;
  }
  /* a river between me and where I want to go: look for the shallow place, unless it is too far away */
  wade(s) {
    const g = s.goal, v = this.land.river[0], R = v.rz + .6, a = s.cz - v.z, b = g.z - v.z; if (Math.abs(a) > R && a * b > 0 && Math.abs(b) > R || s.u.siege) return; let f = null, fq = 1e9;
    for (const q of this.land.ford) { const k = hyp(q.x - s.cx, v.z - s.cz) + hyp(q.x - g.x, v.z - g.z); if (k < fq) { fq = k; f = q; } } if (!f || fq > hyp(g.x - s.cx, g.z - s.cz) + F.ford) return;
    const w = Math.max(.5, f.r - 3), x = clamp(s.cx, f.x - w, f.x + w), to = Math.abs(b) > R ? Math.sign(b) : 0; // which bank, or somebody who stands in the ford
    s.goal = Math.abs(a) > R && Math.abs(s.cx - x) > 1.2 ? { x, z: v.z + Math.sign(a) * (R + 1.4) } : to ? { x, z: v.z + to * (R + 2.4) } : g;
  }
  /* Riders whose way is closed by their own men look at the whole field: which enemy can I reach, and along which free ground?
     The field is cut into squares of 3 steps, and the cheapest way to every enemy is found from there. */
  route(s, foes, pals) {
    const st = pals.filter(p => p.u.fort || p.u.siege || p.eng > .15 || this.t > 2 && hyp(p.vx, p.vz) < .5), shut = e => this.between(s, e, st, 3.5, 1.5);
    s.viaT--; if (!s.via || s.via.n < 1 || s.via.state === 'rout') s.via = null;
    if (!shut(s.tgt) && !(s.via && s.viaT > 0)) { s.via = null; return false; }
    const W = 20, H = 30, I = (x, z) => clamp((x + 30) / 3 | 0, 0, W - 1) + W * clamp((z + 45) / 3 | 0, 0, H - 1), C = this.rc || (this.rc = new Float32Array(W * H)), G = this.rg || (this.rg = new Float32Array(W * H)), P = this.rp || (this.rp = new Int16Array(W * H));
    for (let i = 0; i < W * H; i++) { const x = (i % W) * 3 - 28.5, z = (i / W | 0) * 3 - 43.5; C[i] = (inSpot(this.land.marsh, x, z) || inSpot(this.land.wood, x, z) ? 2.6 : inDeep(this.land, x, z) ? 5 : 1) + (Math.abs(x) > this.hw - 2 ? this.hw < F.hw ? 99 : .3 : 0); }
    if (this.walls) for (const w of this.walls) for (let i = 0; i < W * H; i++) { const x = (i % W) * 3 - 28.5, z = (i / W | 0) * 3 - 43.5; if (Math.abs(z - w.z) < w.th + 1.5 && !w.O.some(o => x > o[0] && x < o[1])) C[i] = 400; }
    const mark = (q, r, v) => { for (let dz = -6; dz <= 6; dz += 3) for (let dx = -6; dx <= 6; dx += 3) { if (hyp(dx, dz) > r + 1.5) continue; const x = q.cx + dx, z = q.cz + dz; if (Math.abs(x) < 30 && Math.abs(z) < 45 && hyp(x - s.cx, z - s.cz) > 2.5) C[I(x, z)] += v; } };
    for (const p of st) mark(p, 3.3, 14); for (const e of foes) mark(e, e.u.brace ? 5 : 4, e.u.brace || e.u.beast || e.u.stink && !s.u.camel ? 7 : 3.5);
    G.fill(1e9); P.fill(-1); const a = I(s.cx, s.cz), Q = [a]; G[a] = 0; const inQ = new Uint8Array(W * H); inQ[a] = 1;
    while (Q.length) { const i = Q.shift(); inQ[i] = 0; const x = i % W, z = i / W | 0; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz || x + dx < 0 || x + dx >= W || z + dz < 0 || z + dz >= H) continue; const j = i + dx + dz * W, c = G[i] + (dx && dz ? 4.24 : 3) * (C[i] + C[j]) * .5; if (c < G[j] - 1e-4) { G[j] = c; P[j] = i; if (!inQ[j]) { inQ[j] = 1; Q.push(j); } } } }
    let b = null, bq = 1e9; for (const e of foes) {
      let q = G[I(e.cx, e.cz)]; if (e === s.via) q -= 8; if (e.u.soft && !e.u.siege) q -= 12; else if (e.u.siege && !e.u.fort) q -= 9; if (e.eng > .2) q -= 4;
      if (e.u.beast || e.u.fort) q += 30; if (e.u.brace) q += dCos(dAtan(s.cx - e.cx, s.cz - e.cz) - e.yaw) > .2 ? 22 : 4; if (e.u.stink && !s.u.camel) q += 14; if (e.u.cmd) q += 5;
      for (const f of this.sq) if (f !== s && f.side === s.side && f.n && (f.via === e || f.tgt === e && !f.u.range)) q += 3.5; if (q < bq) { bq = q; b = e; }
    }
    if (!b || G[I(b.cx, b.cz)] > 170) { s.via = null; return false; }
    if (s.via !== b) { if (!s.via) this.emit('around2', { s }); s.via = b; s.viaT = 14; } s.tgt = b; s.stuck = null; s.fall = false;
    const N = []; for (let i = I(b.cx, b.cz); i >= 0 && i !== a && N.length < 80; i = P[i]) N.push(i); let g = null; // the farthest corner that can be reached in a straight line
    for (let k = 0; k < N.length; k++) { const x = k ? (N[k] % W) * 3 - 28.5 : b.cx, z = k ? (N[k] / W | 0) * 3 - 43.5 : b.cz, d = hyp(x - s.cx, z - s.cz), n = Math.ceil(d / 2); let ok = true; for (let j = 1; j < n && ok; j++) { const X = s.cx + (x - s.cx) * j / n, Z = s.cz + (z - s.cz) * j / n, c = C[I(X, Z)]; if (c > 9 || c > 4 && hyp(X - b.cx, Z - b.cz) > 6) ok = false; } if (ok) { g = { x, z }; break; } }
    if (!g && N.length) { const i = N[Math.max(0, N.length - 2)]; g = { x: (i % W) * 3 - 28.5, z: (i / W | 0) * 3 - 43.5 }; } if (g) s.goal = g; return true;
  }
  /* once per battle: the line pretends to run, the enemy comes after it and loses his order, and then it turns round */
  canBack(sd) { return !this.over && !this.side[sd].backed && this.t > 1 && this.sq.some(s => s.side === sd && s.n && this.backs(s) && s.nd < 12); }
  backs(s) { return s.u.foot && !s.u.cmd && s.state === 'ok' && (s.o === 'advance' || s.o === 'hold') && !s.flanked; }
  fallBack(sd) {
    if (!this.canBack(sd)) return false; this.side[sd].backed = 1;
    for (const s of this.sq) { if (s.side !== sd || !s.n || !this.backs(s)) continue; s.flee = 4.4; s.fleeZ = clamp(s.cz - s.fwd * 11, -41, 41); s.tgt = null; for (const m of s.men) m.foe = null; }
    for (const e of this.sq) if (e.side !== sd && e.o === 'guard' && e.nd < 18) { e.o = 'advance'; }
    this.emit('feint', { side: sd, q: this.sq.filter(s => s.flee > 0) }); return true;
  }
  turned(s) { // face them again. Whoever came running after us is out of breath and out of line
    s.flee = 0; s.fall = false; s.o = 'hold'; s.ax = s.cx; s.az = s.cz; s.yaw = s.fwd > 0 ? 0 : Math.PI; for (const m of s.men) { m.yaw = s.yaw; m.run = 0; }
    this.emit('turned', { s }); for (const e of this.sq) if (e.side !== s.side && e.n && e.state === 'ok' && !e.u.cmd && !e.u.beast && !e.u.siege && e.o !== 'hold' && hyp(e.cx - s.cx, e.cz - s.cz) < 8.5 && e.mess <= 0) { e.mess = 4; e.wall = 0; for (const m of e.men) m.run = 0; s.st.tired = (s.st.tired || 0) + 1; }
  }
  /* a friendly wagon in the way: walk around it */
  detour(s) {
    const dx = s.goal.x - s.cx, dz = s.goal.z - s.cz, d = hyp(dx, dz) || 1;
    for (const f of this.sq) { if (!f.u.fort || !f.n || f.side !== s.side) continue; const ax = f.cx - s.cx, az = f.cz - s.cz, al = (ax * dx + az * dz) / d; if (al < -1 || al > 8 || al > d || Math.abs(ax * dz - az * dx) / d > 4.6) continue; const w = s.cx >= f.cx ? 1 : -1; s.goal = { x: clamp(f.cx + w * 5.6, 3 - this.hw, this.hw - 3), z: f.cz + s.fwd * (Math.abs(s.cx - f.cx) > 4.4 ? 5 : -1.5) }; return; }
  }
  /* a friendly squad right in front of me: I have to wait behind it */
  queue(s, pals) {
    if (!s.goal || s.o === 'flank' || s.fall || s.u.kite) return null;
    const dx = s.goal.x - s.cx, dz = s.goal.z - s.cz, d = hyp(dx, dz); if (d < 4) return null;
    if (this.walls) { s.long = s.stuck ? (s.long || 0) + 1 : Math.max(0, (s.long || 0) - .5); if (s.long > 14) { s.long = 24; if (!(s.pass > this.t)) s.pass = this.t + 3; } if (s.pass > this.t) { s.long = 0; return null; } } // everybody wants through the same door: whoever has waited for too long squeezes past
    for (const p of pals) { if (p.pull > 0 || p.u.fort || this.walls && (p.u.siege || p.shoot || p.o === 'hold')) continue; const ax = p.cx - s.cx, az = p.cz - s.cz, al = (ax * dx + az * dz) / d; if (al > 1.2 && al < (s.u.horse ? 7.5 : s.u.pike ? 3.7 : 6) && al < d && Math.abs(ax * dz - az * dx) / d < 3.6 && (p.vx * dx + p.vz * dz) / d < s.u.speed * .9) return p; }
    return null;
  }
  /* a point behind the friendly line, near my own column */
  behind(s, pals, back) {
    let w = 0, x = 0, z = 0;
    for (const p of pals) { if (p.u.soft || p.u.cmd || p.t === 'banner' || p.o === 'reserve' || p.o === 'flank' || p.flanked) continue; const k = 1 / (3 + Math.abs(p.cx - s.cx)) * (p.eng > 0 ? 2 : 1) * (1 + Math.max(0, p.cz * s.fwd + 30) * .05); w += k; x += p.cx * k; z += p.cz * k; }
    if (!w) return null;
    const g = { x: s.cx * .6 + x / w * .4, z: z / w - s.fwd * back };
    return hyp(g.x - s.cx, g.z - s.cz) > 1.5 ? g : null;
  }
  aim(s, foes, pals) {
    let best = null, bq = 1e9, blind = false; const R = s.range + this.h(s.cx, s.cz) * 1.6 + (this.walls ? this.rampart(s) : 0), wd = this.wind && F.wind[s.u.sk] || 0;
    for (const e of foes) {
      const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > (wd ? R * (1 + wd * this.tail(s.cz, e.cz, d)) : R) || s.mark && e !== s.mark && d > 9) continue;
      let q = d + (e.eng > .2 ? 7 : 0); if (this.land.night && d > F.dark[0] && !this.lit(e.cx, e.cz)) continue; if (this.walls && this.parapet(e.cx, e.cz, s.cx, s.cz, e.side)) q += 7;
      if (s.u.sk === 'arrow') q += (e.u.arm === 'heavy' ? 12 : 0) + (e.t === 'shield' ? 9 : 0) - (e.u.arm === 'none' ? 4 : 0); else q -= e.u.arm === 'heavy' ? 6 : 0;
      if (s.u.sk === 'jav' && e.t === 'shield') q -= 5; if (s.u.sk === 'pot' && e.u.beast) q -= 6; if (e.u.fort) q += s.u.sk === 'pot' ? -5 : 9; if (e.u.heal) q += 7;
      if (e.u.cmd) q += 5; if (e.u.bait) q -= 13; if (e.u.roll) q += 12;
      if (e === s.tgt) q -= 3;
      if (s.u.direct && d > 4 && this.between(s, e, pals, 2.7, 1)) { blind = true; continue; }
      if (q < bq) { bq = q; best = e; }
    }
    if (best) { s.tgt = best; return true; }
    if (blind) { s.st.blind++; if (s.st.blind === 6) this.emit('blind', { s }); }
    return false;
  }
  /* 1: the wind is exactly behind this shot, -1: straight against it */
  tail(z0, z1, d) { return d > .1 ? this.wind * (z0 - z1) / d : 0; }
  aimStone(s, foes, pals) {
    if (s.ammo <= 0) return false; if (this.walls) { const q = this.brick(s); if (q) { s.tgt = q; return true; } }
    let best = null, bq = -1e9;
    for (const e of foes) {
      const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > s.range || d < s.u.minr || this.land.night && d > F.dark[0] && !this.lit(e.cx, e.cz)) continue;
      let q = s.mark === e ? 99 : 0; this.around(e.cx, e.cz, 4.4, m => { q += m.side === s.side ? -2.2 : m.u.beast ? 4 : m.u.horse ? 1.7 : m.u.fort ? 4 : 1; });
      q -= hyp(e.vx, e.vz) * .7; if (e === s.tgt) q += 1.5;
      if (q > bq) { bq = q; best = e; }
    }
    if (this.walls && bq < 5) { const q = this.brick(s, 1); if (q) { s.tgt = q; return true; } }
    if (best && bq > 0) { s.tgt = best; return true; }
    return false;
  }
  kite(s, foes, pals) {
    s.shoot = this.aim(s, foes, pals);
    let dan = null, dd = 10.5; for (const e of foes) { const k = e.u.horse && !e.u.kite ? 1.6 : 1, d = hyp(e.cx - s.cx, e.cz - s.cz) / k; if (!e.u.siege && d < dd) { dd = d; dan = e; } }
    s.fall = false;
    if (dan && s.o !== 'hold') {
      let ax = s.cx - dan.cx, az = s.cz - dan.cz; const l = hyp(ax, az) || 1; ax /= l; az /= l;
      // slide along the edges instead of getting stuck
      if (Math.abs(s.cx) > this.hw - 8 && ax * s.cx > 0) { ax *= .1; az = (Math.abs(s.cz) > 30 ? -Math.sign(s.cz) : az < 0 ? -1 : 1); }
      if (Math.abs(s.cz) > 34 && az * s.cz > 0) { az *= .1; ax = (Math.abs(s.cx) > this.hw - 12 ? -Math.sign(s.cx) : ax < 0 ? -1 : 1); }
      s.fall = true; s.goal = { x: clamp(s.cx + ax * 10, 3 - this.hw, this.hw - 3), z: clamp(s.cz + az * 10, -39, 39) };
    } else if (!s.shoot && s.o !== 'hold') { const t = s.mark || s.near; s.goal = { x: t.cx, z: t.cz }; }
    else s.goal = null;
  }
  thinkRout(s) {
    s.routT += 8 / 30; s.shoot = false;
    if (s.u.beast || s.u.soft || s.rallied || s.routT < 3) return; // shooters who ran do not come back by themselves
    let near = 99; for (const e of this.foes(s)) near = Math.min(near, hyp(e.cx - s.cx, e.cz - s.cz));
    if (near < 8) return;
    for (const f of this.sq) if (f.side === s.side && f.n && f.u.aura && f.state !== 'rout' && !f.lead.dead && hyp(f.cx - s.cx, f.cz - s.cz) < f.u.aura) { this.turn(s, 28); return; }
  }
  turn(s, c) { s.state = 'ok'; s.cour = c; s.rallied++; s.routT = 0; s.o = s.u.order || 'advance'; s.ax = s.cx; s.az = s.cz; this.emit('rally', { s }); }

  /* ---------- courage ---------- */
  scare(s, v) {
    if (s.state === 'rout' || !s.n || s.u.cmd || s.u.siege || s.u.cargo) return;
    if (s.inAura) v *= .65; if (s.wall > 0) v *= .5;
    s.cour -= v; if (s.cour <= 0) this.rout(s);
  }
  rout(s) {
    s.state = 'rout'; s.routT = 0; s.shoot = false; s.tgt = null; s.st.routAt = this.t; this.blood = this.t;
    this.emit('rout', { s });
    if (s.u.beast) { s.mad = 8; s.madYaw = (s.fwd > 0 ? Math.PI : 0) + (this.R() - .5) * 1.4; this.emit('mad', { s }); }
    for (const f of this.sq) { const d = hyp(f.cx - s.cx, f.cz - s.cz); if (f === s || !f.n || f.state === 'rout' || d > 11) continue; if (f.side === s.side) { const inWay = (f.cz - s.cz) * -s.fwd > 1.5 && Math.abs(f.cx - s.cx) < 5 && d < 10 && !f.u.beast && !f.u.cmd; const wild = s.u.soft || s.t === 'levy'; this.scare(f, s.u.cmd ? 0 : inWay ? (wild ? 20 : 9) : 7); if (inWay && f.state !== 'rout' && f.wall <= 0) { f.mess = Math.max(f.mess, wild ? 3.6 : 1.2); if (wild) { f.st.messed = s.t; this.emit('mess', { s: f }); } } } else f.cour = Math.min(f.cour0, f.cour + 4); }
  }

  /* ---------- a squad moving as one block ---------- */
  march(s, dt) {
    if (s.state === 'rout') return;
    const u = s.u; let want = s.yaw;
    if (s.goal) {
      const dx = s.goal.x - s.ax, dz = s.goal.z - s.az, d = hyp(dx, dz);
      const lag = hyp(s.ax - s.cx, s.az - s.cz);
      if (s.eng > .22 && !s.fall && s.o !== 'flank') { s.ax += (s.cx - s.ax) * Math.min(1, dt * 3); s.az += (s.cz - s.az) * Math.min(1, dt * 3); }
      else if (d > .3 && !s.stuck && (lag < 3.4 || s.fall)) { const v = Math.min(u.speed * s.spd * (s.gal > 0 ? 1.4 : 1) * (s.fear ? .7 : 1) * (s.flee > 0 ? 1.6 : 1) * (s.pull > 0 ? s.pk : 1) * (s.rush > this.t ? 1.35 : 1) * this.drag(s.cx, s.cz, u) * this.pace(s), d / dt); s.ax += dx / d * v * dt; s.az += dz / d * v * dt; }
      if (d > 1.5) want = dAtan(dx, dz);
      if (s.fall && !u.horse) want = s.yaw;
    } else if (s.tgt && s.tgt.n && s.nd < 16 || s.shoot && s.tgt) want = dAtan(s.tgt.cx - s.cx, s.tgt.cz - s.cz);
    const t = wrapA(want - s.yaw), k = (u.horse ? 2.6 : u.pike ? (s.eng > .15 ? .1 : .4) : 1.6) * (s.f === 'd' ? F.deep[1] : 1) * dt; s.yaw = wrapA(s.yaw + clamp(t, -k, k));
    s.ax = clamp(s.ax, 1.5 - this.hw, this.hw - 1.5); s.az = clamp(s.az, -44, 44);
  }
  /* foot soldiers of one line wait for the slowest squad beside them, until the enemy is near */
  pace(s) {
    if (this.flames.length) { const x = s.cx + dSin(s.yaw) * 3, z = s.cz + dCos(s.yaw) * 3; for (const f of this.flames) if (!f.w && hyp(f.x - x, f.z - z) < f.r + 3.4) return 0; }
    if (!s.u.foot || s.nd < 11 || s.o !== 'advance' || s.u.soft || s.rush > this.t || s.gate && Math.abs(s.cz - s.gate.w.z) < 13) return 1;
    for (const p of this.sq) if (p.side === s.side && p !== s && p.n && p.r === s.r && p.state === 'ok' && p.o === 'advance' && p.u.foot && !p.u.soft && p.eng < .1 && Math.abs(p.c - s.c) <= 2 && (s.cz - p.cz) * s.fwd > 1.6) return .3;
    return 1;
  }
  drag(x, z, u) { let k = 1; if (inSpot(this.land.marsh, x, z)) k *= u.horse ? .42 : .6; if (inSpot(this.land.wood, x, z)) k *= u.horse || u.beast ? .5 : .85; if (this.land.river && inDeep(this.land, x, z)) k *= u.beast ? .6 : u.horse ? .34 : .4; return k; }

  /* ---------- walls and deep water ----------
     A line right across the field that nobody can cross, except where a gate, a gap or a bridge is.
     land.wall: [{ z, side: who stands behind it (1 Red, 0 Blue, 2 nobody), gate: [x], gap: [x], k: 'stone' or 'wood', hp }]. land.bridge: [{ x, k }] over land.river[0].
     walls: [{ z, side, k, th: half as thick as it is, P: [{ x, w: half as wide, gate, hp, hp0, open, hit }], O: [[from, to]] what is open }] */
  raise() {
    const L = this.land; this.walls = (L.wall || []).map(w => {
      const P = [], K = (w.hp || 1) * (w.k === 'wood' ? F.wall[2] : 1); for (let c = -5; c <= 5; c++) { const x = c * 6, gate = (w.gate || []).includes(x) ? 1 : 0, open = (w.gap || []).includes(x) ? 1 : 0, hp = K * F.wall[gate ? 0 : 1]; P.push({ x, w: gate ? 2.7 : 3, gate, hp: open ? 0 : hp, hp0: hp, open, hit: 0 }); }
      return { z: w.z, side: w.side === undefined ? 2 : w.side, k: w.k || 'stone', th: .7, P, O: [] };
    });
    if (L.bridge) this.walls.push({ z: L.river[0].z, side: 2, k: 'water', th: L.river[0].rz + .4, P: L.bridge.map(b => ({ x: b.x, w: b.w || 2.7, gate: 0, hp: 0, hp0: 1, open: 1, hit: 0 })), O: [] });
    for (const w of this.walls) this.opened(w);
  }
  opened(w) { w.O = []; for (const p of w.P) if (p.open) { const l = w.O[w.O.length - 1]; if (l && p.x - p.w - l[1] < .1) l[1] = p.x + p.w; else w.O.push([p.x - p.w, p.x + p.w]); } }
  /* is there a closed piece of wall, or water, between two points? */
  parted(x0, z0, x1, z1) { for (const w of this.walls) { const a = z0 - w.z, b = z1 - w.z; if (a * b >= 0) continue; const x = x0 + (x1 - x0) * a / (a - b); let o = false; for (const I of w.O) if (x > I[0] && x < I[1]) { o = true; break; } if (!o) return w; } return null; }
  /* do they stand close behind their own wall, seen from (fx, fz)? */
  parapet(x, z, fx, fz, side) { for (const w of this.walls) { const a = z - w.z, b = fz - w.z; if (w.side !== side || a * b >= 0 || Math.abs(a) > 8.5) continue; const X = x + (fx - x) * a / (a - b); let o = false; for (const I of w.O) if (X > I[0] && X < I[1]) o = true; if (!o) return true; } return false; }
  rampart(s) { for (const w of this.walls) if (w.side === s.side && (s.cz - w.z) * s.fwd < 0 && Math.abs(s.cz - w.z) < 8.5) return 3; return 0; }
  /* engines aim at the gate first, as long as there is no way in. more: there is one, and nobody good to shoot at: open a second one, away from the first */
  brick(s, more) {
    for (const w of this.walls) {
      if (w.side !== 1 - s.side || w.O.length > (more ? 1 : 0)) continue; let b = null, bq = 1e9;
      for (const p of w.P) { const d = hyp(p.x - s.cx, w.z - s.cz), q = d - (p.gate ? 40 : 0) - (p.hp0 - p.hp) * .02; if (p.open || Math.abs(p.x) > 25 || d > s.range || d < s.u.minr || more && Math.abs(p.x - (w.O[0][0] + w.O[0][1]) / 2) < 9) continue; if (q < bq) { bq = q; b = p; } }
      if (b) return b.T || (b.T = { cx: b.x, cz: w.z, vx: 0, vz: 0, n: 1, men: [{ x: b.x, z: w.z, vx: 0, vz: 0 }], u: {}, side: w.side, state: 'ok', eng: 0, brick: 1 });
    }
    return null;
  }
  nearest(z) { const W = this.walls; return W.length < 2 ? W : W.slice().sort((p, q) => Math.abs(z - p.z) - Math.abs(z - q.z)); } // first the one in front of me
  /* one man on his way through: first to the opening, then straight on */
  door(m, gx, gz) {
    for (const w of this.nearest(m.z)) {
      const a = m.z - w.z, b = gz - w.z, t = w.th + .3; if (a > t && b > t || a < -t && b < -t) continue;
      const r = .35 + m.u.r * .6; let o = 0, q = 1e9; for (const I of w.O) { const x = I[1] - I[0] > 2 * r ? clamp(m.x, I[0] + r, I[1] - r) : (I[0] + I[1]) / 2, k = Math.abs(x - m.x) + Math.abs(x - gx) * .5; if (k < q) { q = k; o = x; } }
      if (q === 1e9) continue; const s = a < 0 ? -1 : 1;
      if (Math.abs(a) > t && Math.abs(o - m.x) > .5) return [o, w.z + s * (t + .8 + m.u.r * .5)];
      return [o, Math.abs(b) < t ? gz : w.z + (b < 0 ? -1 : 1) * (t + 1.4)];
    }
    return null;
  }
  /* a squad on its way through: which opening, and if there is none, which gate? Only two squads at a time go in, the others wait in their own column */
  through(s) {
    const at = s.ram && s.ram.p; s.at = at || null; s.ram = s.gate = null; if (!s.goal || s.state !== 'ok' || !s.n) return;
    for (const w of this.nearest(s.cz)) {
      const g = s.goal, a = s.cz - w.z, b = g.z - w.z, t = w.th; if (a * b > 0 && Math.abs(a) > t + .6 && Math.abs(b) > t) continue;
      const from = a < 0 ? -1 : 1, own = w.side === s.side; let x = 0, P = null, bq = 1e9;
      const crowd = x => { let n = 0; for (const f of this.sq) if (f !== s && f.n && f.side === s.side && f.gate && f.gate.w === w && Math.abs(f.gate.x - x) < 3) n++; return n * 5; };
      for (const I of w.O) { const c = (I[0] + I[1]) / 2, h = Math.max(0, (I[1] - I[0]) / 2 - 2.7), X = clamp(s.cx, c - h, c + h), q = Math.abs(X - s.cx) + Math.abs(X - g.x) * .7 + crowd(X); if (q < bq) { bq = q; x = X; P = null; } }
      for (const p of w.P) if (p.gate && !p.open) { const q = Math.abs(p.x - s.cx) + Math.abs(p.x - g.x) * .7 + crowd(p.x) + (own ? 0 : 14 + 10 * p.hp / p.hp0); if (q < bq) { bq = q; x = p.x; P = p; } }
      if (bq === 1e9) { s.goal = null; return; }
      const D = f => hyp(f.cx - x, f.cz - w.z) - (P && !own ? (f.at === P ? 5 : 0) + (f.u.breaks || f.u.beast ? 7 : 0) : 0), d = D(s); let n = 0; for (const f of this.sq) if (f !== s && f.n && f.side === s.side && f.gate && f.gate.w === w && Math.abs(f.gate.x - x) < 3 && (f.cz - w.z) * from > 0) { const k = D(f); if (k < d - .4 || k <= d + .4 && f.id < s.id) n++; }
      s.gate = { w, x }; const far = Math.abs(a), off = Math.abs(s.cx - x), wait = z => { s.goal = far > z + 1 ? { x: s.cx, z: w.z + from * z } : null; };
      if (P && own) { // our own gate: only whoever got the order to go out during the battle opens it
        if (!s.out) { s.goal = null; return; }
        if (far < t + 4.6 && off < 2.6) { P.open = 1; this.opened(w); this.emit('gate', { x: P.x, z: w.z, w: 'open', side: w.side }); }
        s.goal = { x, z: w.z + from * (t + (off > 2 ? 4 : 2.4)) }; return;
      }
      if (P) { // a closed gate
        const weak = f => f.u.soft || f.u.cmd || f.u.siege || f.t === 'banner'; if (weak(s) && this.sq.some(f => f.side === s.side && f.n && f.state === 'ok' && !weak(f))) { wait(14); return; }
        if (n) { wait(n < 3 ? 8.5 : 13); return; }
        if (far < t + 5.4 && off < 3) s.ram = { w, p: P }; s.goal = { x, z: w.z + from * (t + (off > 2 ? 4.2 : 2.3)) }; return;
      }
      if (n > 1 && far > t + 3) { wait(t + 8); return; }
      s.goal = far > t + 1 && off > 1.7 ? { x, z: w.z + from * (t + 3.4) } : Math.abs(b) < t ? { x, z: g.z } : { x, z: w.z + (b < 0 ? -1 : 1) * (t + 4.6) }; return;
    }
  }
  /* behind their own wall men do not stand about: the three nearest squads go where somebody is breaking in, and wait for him in a half circle.
     null: not behind their own wall, {}: nothing to do, { x, z }: the place */
  watch(s) {
    for (const w of this.walls) {
      if (w.side !== s.side || (s.cz - w.z) * s.fwd > 0) continue; let b = null, bq = 1e9;
      if (this.t > 20 && !this.later.some(g => g.side !== s.side) && !this.sq.some(f => f.side !== s.side && f.n && f.state !== 'rout' && !f.u.soft && !f.u.cmd && !f.u.siege && f.t !== 'banner')) { s.out = 1; s.o = 'advance'; return null; } // only shooters and engines are left out there: go and get them
      for (const p of w.P) {
        if (!p.open && !(p.gate && p.hp < p.hp0)) continue; const d = hyp(p.x - s.cx, w.z - s.cz); if (d > 32 || d > bq || !this.sq.some(f => f.side !== s.side && f.n && f.state !== 'rout' && hyp(f.cx - p.x, f.cz - w.z) < 11)) continue;
        let k = 0; for (const f of this.sq) if (f !== s && f.side === s.side && f.n && f.state === 'ok' && !f.u.soft && !f.u.cmd && !f.u.siege && !f.u.range && f.t !== 'banner') { const q = hyp(p.x - f.cx, w.z - f.cz); if (q < d - .3 || q <= d + .3 && f.id < s.id) k++; } if (k < 3) { bq = d; b = p; }
      }
      return b ? { x: b.x + clamp(s.cx - b.x, -5.6, 5.6), z: w.z - s.fwd * (Math.abs(s.cx - b.x) < 2.6 ? 6.4 : 4.8) } : {};
    }
    return null;
  }
  /* a blow against a gate or a piece of wall */
  batter(w, p, v, a) {
    if (p.open) return; p.hp -= v; p.hit = .4; this.blood = this.t; if (a) a.s.st.gate = (a.s.st.gate || 0) + v;
    if (p.hp > 0) { if (!(p.em > this.t)) { p.em = this.t + .25; this.emit('gate', { x: p.x, z: w.z, w: 'hit', side: w.side }); } return; }
    p.hp = 0; p.open = 1; this.opened(w); this.emit(p.gate ? 'gate' : 'breach', { x: p.x, z: w.z, w: 'down', side: w.side });
  }
  /* after everybody has moved and pushed: nobody ends up inside a wall or in deep water */
  fence(dt) {
    for (const w of this.walls) {
      for (const p of w.P) if (p.hit > 0) p.hit -= dt;
      for (const m of this.men) {
        if (m.dead || m.out) continue; const th = w.th + Math.min(1, m.u.r) * .55, a = m.z - w.z, b = (m.wz === undefined ? m.z : m.wz) - w.z, s = b < 0 ? -1 : 1; if (a * s >= th || m.s.state === 'rout' && !w.O.length) continue; // whoever runs and finds no way out climbs over it
        let I = null, q = 1e9; for (const o of w.O) { const k = m.x < o[0] ? o[0] - m.x : m.x > o[1] ? m.x - o[1] : 0; if (k < q) { q = k; I = o; } }
        if (I && (q === 0 || Math.abs(b) < th && q < 2)) { const r = Math.min(.25 + m.u.r * .5, (I[1] - I[0]) / 2); m.x = clamp(m.x, I[0] + r, I[1] - r); } else { m.z = w.z + s * th; m.vz = 0; }
      }
    }
    for (const m of this.men) m.wz = m.z;
  }
  /* ---------- night: shooters see what is close to them, and what stands near a fire ---------- */
  lit(x, z) { for (const f of this.land.fire || []) if (hyp(x - f.x, z - f.z) < F.dark[1]) return true; return false; }
  warm() { for (const m of this.men) { if (m.dead || m.out) continue; for (const f of this.land.fire) { const dx = m.x - f.x, dz = m.z - f.z, q = dx * dx + dz * dz; if (q < 5.3) { const l = Math.sqrt(q) || .1; m.x = f.x + dx / l * 2.3; m.z = f.z + dz / l * 2.3; } } } } // nobody ever stands in a fire

  /* ---------- a general who thinks (brain 1 and 2) ----------
     Twice a second he looks at the field. He knows nothing that the player cannot see, and he tells what he does ('mind'), so that the player can answer.
     1: stands still when he has more bows, keeps something back for the place where it is needed, puts spears between riders and his shooters or takes the shooters away.
     2: also goes around a strong middle, lets his riders wait until the lines are locked, and takes a losing squad out once */
  general(sd) {
    const G = this.side[sd], M = this.sq.filter(s => s.side === sd && s.n && s.state === 'ok' && !s.u.cargo && !s.u.fort && s.flee <= 0), E = this.sq.filter(e => e.side !== sd && e.n && e.state !== 'rout' && !e.hid); if (!M.length || !E.length || this.t < 1) return;
    const D = (a, b) => hyp(a.cx - b.cx, a.cz - b.cz), solid = s => !s.u.soft && !s.u.cmd && !s.u.siege && !s.u.roll && s.t !== 'banner', tell = (s, w) => this.emit('mind', { s, w, side: sd }), S = M.filter(solid), F = E.filter(solid), shut = this.walls && this.walls.some(w => w.k !== 'water' && !w.O.length);
    if (!G.saw) { // the first look at the other army
      G.saw = 1; const go = S.filter(s => s.o === 'advance' && !s.w), all = F.reduce((n, e) => n + e.u.cost, 0) || 1, mid = F.reduce((n, e) => n + (Math.abs(e.cx) < 8 ? e.u.cost : 0), 0); let left = go.length;
      if (G.brain > 1 && !shut && left > 4 && mid > all * .42) { let n = 0; for (const s of go.slice().sort((a, b) => b.u.speed - a.u.speed || Math.abs(b.cx) - Math.abs(a.cx) || a.id - b.id)) { if (n > 1 || Math.abs(s.cx) < 9 || s.u.beast || s.u.pike || F.some(e => e.u.brace && Math.abs(e.cx - s.cx) < 9)) continue; s.o = 'flank'; s.way = ''; s.wp = null; n++; left--; tell(s, 'round'); } }
      // more bows than they have: stand still and let them walk through the arrows. Riders wait until the lines are locked, and then go round
      const bows = L => L.reduce((n, s) => n + (s.u.range && s.ammo > 0 && s.u.sk !== 'jav' ? s.u.cost || 180 : 0), 0), a = bows(M), c = bows(E);
      if (a > c * 1.3 && a > 150) { let n = 0; for (const s of go) if (s.u.foot && s.o === 'advance' && s.u.speed < 3) { s.o = 'hold'; s.ax = s.cx; s.az = s.cz; n++; } if (n) tell(go.find(s => s.o === 'hold'), 'stand'); }
      if (G.brain > 1 && !shut) for (const s of go) if (s.u.horse && !s.u.kite && s.o === 'advance' && go.length > 4) { s.o = 'reserve'; s.next = 'flank'; s.way = ''; s.meet = true; s.kept = 1; }
      const rest = go.filter(s => s.o === 'advance').sort((a, b) => b.r - a.r || b.u.cost - a.u.cost || Math.abs(a.cx) - Math.abs(b.cx) || a.id - b.id); for (let i = 0; i < (left > 7 ? 2 : left > 3 ? 1 : 0); i++) { const s = rest[i]; if (s) { s.o = 'reserve'; s.next = 'advance'; s.meet = false; } }
    }
    if (!G.lockT && M.some(s => s.eng > .3)) G.lockT = this.t;
    // riders are coming for the shooters
    for (const s of M) {
      if (!s.u.soft || s.u.siege || !s.u.foot || s.eng > .2 || s.post) continue; let r = null, rd = 19; for (const e of F) { const d = D(e, s), v = hyp(e.vx, e.vz); if (e.u.horse && d < rd && e.eng < .2 && (e.tgt === s || v > 2 && ((s.cx - e.cx) * e.vx + (s.cz - e.cz) * e.vz) / (d * v) > .75)) { rd = d; r = e; } } if (!r || this.between(s, r, S, 3.6, 1)) continue;
      let p = null, q = 15; for (const f of S) { const d = D(f, s) + (f.u.brace ? 0 : 6) + (f.eng > .15 ? 9 : 0); if (!f.u.horse && !f.post && d < q) { q = d; p = f; } } if (!p) continue;
      const x = (r.cx - s.cx) / rd, z = (r.cz - s.cz) / rd;
      if (p.u.brace && p.eng < .1 && D(p, s) < rd * .62) { p.post = { x: s.cx + x * 4.6, z: s.cz + z * 4.6, t: this.t + 3 }; p.o = p.o === 'reserve' ? 'advance' : p.o; tell(p, 'help'); }
      else { const dx = p.cx - r.cx, dz = p.cz - r.cz, l = hyp(dx, dz) || 1; s.post = { x: clamp(p.cx + dx / l * 4.8, 3 - this.hw, this.hw - 3), z: clamp(p.cz + dz / l * 4.8, -41, 41), t: this.t + 2.4, back: 1 }; tell(s, 'away'); }
    }
    // the men he kept back: where the line breaks, or where the enemy is open
    for (const s of M) if (s.o === 'reserve' && !s.kept) {
      let e = null, bq = 0, w = 'help'; const near = (p, L) => L.reduce((n, f) => n + (D(f, p) < 8 ? f.n / f.n0 * (f.u.cost || 180) : 0), 0);
      for (const p of M) { if (p === s || p.eng < .2 || D(p, s) > 30) continue; const a = near(p, M), b = near(p, E); let q = (this.losing(p) ? 60 : 0) + Math.max(0, b - a) * .4 - D(p, s); if (q > bq) { let f = null, fd = 9; for (const e of E) if (D(e, p) < fd) { fd = D(e, p); f = e; } if (f) { bq = q; e = f; w = 'help'; } } }
      if (s.u.horse || s.u.speed > 3) for (const f of E) if ((f.u.soft || f.u.siege) && D(f, s) < 34 && !F.some(g => D(g, f) < 7.5) && !this.between(s, f, F, 4.2)) { const q = 55 - D(f, s); if (q > bq) { bq = q; e = f; w = 'round'; } }
      if (!e && G.lockT && this.t - G.lockT > 9) e = F.concat(E).find(f => f.eng > .1) || E[0]; if (!e) continue;
      s.o = 'advance'; s.aid = { e, t: this.t + 8 }; tell(s, w); break; // one after the other
    }
    if (this.wit && !shut && this.wits(G, sd, S, tell)) return;
    // out of a fight that is lost, once, as long as somebody can take over
    if (G.brain > 1 && !shut && (G.pulls || 0) < 2) for (const s of S) if (!s.pulled && s.u.foot && s.eng > .25 && s.cour > 6 && s.cour < s.cour0 * .4 && this.losing(s) && S.some(p => p !== s && p.cour > p.cour0 * .6 && D(p, s) < 12)) { s.pulled = 1; G.pulls = (G.pulls || 0) + 1; s.flee = 2.6; s.fleeZ = clamp(s.cz - s.fwd * 7, -41, 41); s.tgt = null; for (const m of s.men) m.foe = null; tell(s, 'back'); break; }
  }
  /* who should fight whom: those they are made for, not those who beat them, and gladly somebody who is busy with a friend of ours */
  fancy(s, e, crowd) { const g = s.u.good || [], b = s.u.bad || []; return (g.includes(e.t) ? -7 : b.includes(e.t) && !(e.eng > .2) ? 6 : 0) - (e.eng > .2 && e.tgt !== s && crowd === 1 ? 5 : 0); }
  /* is this the moment for the commander's order? */
  moment(sd, p, mine, eng) {
    const low = mine.filter(s => s.cour < s.cour0 * .45).length, run = this.sq.filter(s => s.side === sd && s.n && s.state === 'rout' && !s.u.beast).length, lost = mine.filter(s => this.losing(s)).length, since = p.lockT ? this.t - p.lockT : 0;
    if (p.skill === 'rally') return run >= 2 || run + low >= 3 || run && lost > 1 || run && this.t > 40;
    if (p.skill === 'wall') return mine.filter(s => s.u.foot && s.eng > .25).length >= Math.min(3, mine.length) && (since > 2 || lost > 0);
    if (p.skill === 'gallop') return this.t > 3 && mine.some(s => s.u.horse && !s.w && s.nd < 16 && s.eng < .3 && s.near && !s.near.u.brace && !s.near.u.beast) || this.t > 40 && mine.some(s => s.u.horse && s.eng < .3 && s.nd < 17);
    return this.cluster(sd).q >= (this.t < 14 ? 13 : 9);
  }

  /* ---------- one man ---------- */
  seek(m, rad, cone) {
    let b = null, bq = rad; const fx = dSin(m.yaw), fz = dCos(m.yaw);
    const x = m.x, z = m.z, S = this.gs, G = this.gm, r2 = rad * rad, side = m.side, x0 = clamp((x - rad + 36) / HC | 0, 0, HW - 1), x1 = clamp((x + rad + 36) / HC | 0, 0, HW - 1), z0 = clamp((z - rad + 56) / HC | 0, 0, HH - 1), z1 = clamp((z + rad + 56) / HC | 0, 0, HH - 1);
    for (let j = z0; j <= z1; j++) for (let k = S[x0 + j * HW], w = S[x1 + 1 + j * HW]; k < w; k++) {
      const e = G[k]; if (e.side === side || e.dead || e.s.hid) continue; const dx = e.x - x, dz = e.z - z, d2 = dx * dx + dz * dz; if (!(d2 < r2)) continue; const d = Math.sqrt(d2) || .01; let q = d - e.u.r * .6;
      if (e === m.foe) q -= .5; if (e.s.state === 'rout') q += 2;
      if (this.walls && this.parted(x, z, e.x, e.z)) continue; const c = (dx * fx + dz * fz) / d; if (cone && c < .35 && d > 2.4) continue; if (c < 0) q += 1;
      if (q < bq) { bq = q; b = e; }
    }
    return b;
  }
  man(m, dt) {
    const s = m.s, u = m.u;
    if (m.dead) { m.dt += dt; if (m.dt > 1.5) m.out = true; return; }
    m.cd -= s.mess > 0 ? dt * .45 : s.wet ? dt * 1.28 : s.slow ? dt * (1 - s.slow) : dt; if (m.atk > 0) m.atk -= dt; if (m.fl > 0) m.fl -= dt * 6; if (m.guardT > 0) m.guardT -= dt; if (m.mel > 0) m.mel -= dt; if (m.plough > 0) m.plough -= dt;
    if (m.sk) { m.sk.t -= dt; if (m.sk.t <= 0) { this.q.push(m, m.sk.e, 0); m.sk = null; } }
    m.nx = m.x; m.nz = m.z;
    if (m.kx || m.kz) { m.nx += m.kx * dt; m.nz += m.kz * dt; m.kx *= .87; m.kz *= .87; if (Math.abs(m.kx) + Math.abs(m.kz) < .2) m.kx = m.kz = 0; }
    if (m.stun > 0) { m.stun -= dt; m.vx *= .8; m.vz *= .8; m.mv = 0; m.run = 0; return; }
    const dr = this.drag(m.x, m.z, u);
    let gx = m.x, gz = m.z, sp = u.speed * s.spd * dr * (s.gal > 0 ? 1.4 : 1) * (s.fear ? .7 : 1) * (s.flee > 0 ? 1.6 : 1) * (s.pull > 0 ? s.pk : 1) * (s.rush > this.t ? 1.35 : 1) * (s.mess > 0 ? .55 : 1), face = null, go = false;

    if (s.state === 'rout') {
      if (s.mad > 0) { // panicking elephant
        s.mad -= dt; gx = m.x + dSin(s.madYaw) * 5; gz = m.z + dCos(s.madYaw) * 5; sp *= 1.35; go = true;
        if (Math.abs(m.x) > this.hw - 3) s.madYaw = -s.madYaw;
        if (m.cd <= 0) { m.cd = .7; m.atk = .5; this.around(m.x, m.z, 3.4, (e, dx, dz) => { if (e !== m) this.hit(m, e, 40, 'crush', { knock: 7, wild: 1 }); }); this.emit('stomp', { x: m.x, z: m.z }); }
      } else { gx = m.x + clamp(m.x, -1, 1); gz = -s.fwd * 60; sp *= 1.28; go = true; }
      if (Math.abs(m.z) > F.hl - 1) { m.out = true; m.fled = true; return; }
    } else {
      const shooter = u.range && s.ammo > 0, hold = s.o === 'hold' || s.o === 'reserve' || s.o === 'guard', transit = s.o === 'flank' || s.o === 'lead' || s.via;
      let rad = shooter ? 2.4 : hold ? u.reach + 3.1 : transit ? (u.horse ? 3.4 : 3.8) : u.beast ? 6 : 5.2;
      if (s.fall) rad = u.horse ? 0 : 1.9; else if (u.pike) rad = Math.max(rad, u.reach + 1.1); if (u.fort || u.roll || u.cargo || s.flee > 0 || s.hid || s.rest > this.t && s.pull > 0) rad = 0; else if (s.pull > 0) rad = this.solid(s) ? u.reach + .8 : 0; else if (s.w) rad = u.reach + .7;
      if ((this.tick + m.id) % 4 === 0 || m.foe && (m.foe.dead || m.foe.out)) m.foe = rad ? this.seek(m, rad, u.horse && s.eng < .5) : null;
      let e = m.foe; if (e && (e.dead || e.out || e.side === m.side)) e = m.foe = null;
      const fx = dSin(s.yaw), fz = dCos(s.yaw), sx = s.ax + fz * m.a + fx * m.b, sz = s.az - fx * m.a + fz * m.b;
      if (e && hold && hyp(e.x - sx, e.z - sz) > (u.pike ? u.reach + .8 : 5)) e = null;
      if (e) {
        const dx = e.x - m.x, dz = e.z - m.z, d = hyp(dx, dz) || .01, rch = u.reach + Math.max(0, u.r - .95) + e.u.r; face = dAtan(dx, dz);
        if (u.charge && m.run > 6 && d < rch + .5) this.q.push(m, e, 1);
        if (u.pike) { // stays in its rank, and only fights what is straight ahead
          if (d <= rch && dSin(m.yaw) * dx + dCos(m.yaw) * dz > d * .8) { m.mel = .9; if (!m.sk && m.cd <= 0) { m.cd = u.every * (.88 + this.R() * .24); m.atk = .5; m.sk = { e, t: .18 }; } }
          gx = sx; gz = sz; go = hyp(gx - m.x, gz - m.z) > .2; if (go) sp = Math.min(sp, hyp(gx - m.x, gz - m.z) * 3);
        } else if (d <= rch) { m.mel = .9; if (!m.sk && m.cd <= 0) { m.cd = u.every * (.88 + this.R() * .24); m.atk = .5; m.sk = { e, t: .18 }; } if (d < rch * .62 && u.reach > 2) { gx = m.x - dx / d; gz = m.z - dz / d; go = true; sp *= .4; } }
        else { gx = e.x - dx / d * rch * .8; gz = e.z - dz / d * rch * .8; go = true; }
        if (m.plough > 0) { gx = m.x + m.vx; gz = m.z + m.vz; go = true; }
      } else if (shooter && s.shoot && s.tgt && s.tgt.n) {
        face = dAtan(s.tgt.cx - m.x, s.tgt.cz - m.z);
        if (m.cd <= 0 && (u.kite || m.mv < 1.2) && (u.kite || !s.fall) && !(s.flee > 0)) this.fire(m, s);
        gx = sx; gz = sz; go = hyp(gx - m.x, gz - m.z) > .5;
      } else { gx = sx; gz = sz; const d = hyp(gx - m.x, gz - m.z); go = d > .15; if (go) sp = Math.min(sp * 1.3, d * 3.2); if (d < .9) face = s.yaw; }
      if (s.pull > 0 && this.solid(s)) { gx = sx; gz = sz; const d = hyp(gx - m.x, gz - m.z); go = d > .15; sp = Math.min(u.speed * s.spd * dr * (s.pk + .12), d * 3.2); face = e ? dAtan(e.x - m.x, e.z - m.z) : s.yaw; } // backwards, the face to the enemy
      if (s.ram && !e && !u.siege) { // break the gate down
        const { w, p } = s.ram, k = m.z > w.z ? 1 : -1; gx = clamp(m.x, p.x - p.w + .5, p.x + p.w - .5); gz = w.z + k * (w.th + Math.min(1, u.r) * .55 + .1); const d = hyp(gx - m.x, gz - m.z); go = d > .2; sp = u.speed; face = dAtan(gx - m.x, w.z - m.z);
        if (d < (u.beast ? 1.6 : 2.4) && m.cd <= 0) { m.cd = u.every * (.88 + this.R() * .24); m.atk = .5; this.batter(w, p, u.dmg * ARM[u.kind].wood * (u.beast ? 6 : u.breaks ? 1.2 : u.horse ? .5 : 1), m); }
      }
    }
    if (this.walls && go) { const q = this.door(m, gx, gz); if (q) { gx = q[0]; gz = q[1]; } }
    let tx = 0, tz = 0;
    if (go) { const dx = gx - m.x, dz = gz - m.z, d = hyp(dx, dz) || 1; tx = dx / d * sp; tz = dz / d * sp; }
    if (tx || tz) { const h0 = this.h(m.x, m.z); if (h0 || this.land.hill) { const g = this.h(m.x + tx * .2, m.z + tz * .2) - h0, k = clamp(1 - g * .8, .65, 1.12); tx *= k; tz *= k; } }
    if (this.stakes.length && !u.beast) for (const k of this.stakes) { const ex = Math.abs(m.x - k.x), ez = Math.abs(m.z - k.z); if (ex > 3.3 || ez > 1.3) continue; tx *= u.horse ? .3 : .72; tz *= u.horse ? .3 : .72; if (u.horse && !(m.stk > this.t) && m.mv > 2.4) { m.stk = this.t + 2.5; this.hit(null, m, 34 + Math.min(m.run, 14) * 6, 'spike', { fx: k.x, fz: k.z + Math.sign(k.z - m.z) * .5, wild: 1 }); m.run = 0; m.stun = .5; m.vx *= .1; m.vz *= .1; k.hits = (k.hits || 0) + 1; this.emit('staked', { x: m.x, z: m.z, side: k.side, s }); } }
    const ac = Math.min(1, (u.horse ? 3.4 : u.beast ? 2.2 : 9) * dt); m.vx += (tx - m.vx) * ac; m.vz += (tz - m.vz) * ac;
    m.nx += m.vx * dt; m.nz += m.vz * dt; m.mv = hyp(m.vx, m.vz);
    m.ph += m.mv * dt * (u.horse ? 1.25 : u.beast ? 1.1 : 2.5);
    if (m.mv < .5) m.still += dt; else m.still = 0;
    if (u.charge) { if (m.mv > u.speed * .55 && m.mel <= 0 && dr > .7 && !s.fear) m.run += m.mv * dt; else if (m.mv < u.speed * .3) m.run = 0; }
    if (face === null && m.mv > .4) face = dAtan(m.vx, m.vz);
    if (u.pike && face !== null && s.state !== 'rout') face = s.yaw + clamp(wrapA(face - s.yaw), -.4, .4); // the whole block has to turn
    if (face !== null && !u.fort) { const t = wrapA(face - m.yaw), k = (u.horse ? 5 : u.beast ? 2 : u.pike ? 1.7 : 8) * dt; m.yaw = wrapA(m.yaw + clamp(t, -k, k)); }
    m.nx = clamp(m.nx, .5 - this.hw, this.hw - .5); if (s.state !== 'rout') m.nz = clamp(m.nz, -F.hl + 2, F.hl - 2);
  }

  apart() {
    const M = this.men, L = M.length, S = this.gs, G = this.gm;
    for (let i = 0; i < L; i++) {
      const m = M[this.tick & 1 ? i : L - 1 - i]; if (m.dead || m.out) continue;
      const x = m.x, z = m.z, r = m.u.r + 2.2, r2 = r * r, x0 = clamp((x - r + 36) / HC | 0, 0, HW - 1), x1 = clamp((x + r + 36) / HC | 0, 0, HW - 1), z0 = clamp((z - r + 56) / HC | 0, 0, HH - 1), z1 = clamp((z + r + 56) / HC | 0, 0, HH - 1);
      for (let j = z0; j <= z1; j++) for (let k = S[x0 + j * HW], w = S[x1 + 1 + j * HW]; k < w; k++) {
        const e = G[k]; if (e.id <= m.id || e.dead) continue; const dx = e.x - x, dz = e.z - z, d2 = dx * dx + dz * dz; if (!(d2 < r2)) continue; const min = m.u.r + e.u.r, d = Math.sqrt(d2); if (d >= min) continue;
        const same = e.side === m.side, run = m.s.state === 'rout' || e.s.state === 'rout' || m.s.fall || e.s.fall;
        const f = (min - d) * (same ? (run ? .1 : .32) : run ? .3 : .85), ma = m.u.mass * (m.plough > 0 ? 4 : 1) * (m.s.f === 'd' ? F.deep[2] : 1), mb = e.u.mass * (e.plough > 0 ? 4 : 1) * (e.s.f === 'd' ? F.deep[2] : 1), t = mb / (ma + mb);
        const ux = d > .01 ? dx / d : .7, uz = d > .01 ? dz / d : .7; m.x -= ux * f * t; m.z -= uz * f * t; e.x += ux * f * (1 - t); e.z += uz * f * (1 - t);
      }
    }
  }

  /* ---------- blows ---------- */
  facing(d, x, z) { const dx = x - d.x, dz = z - d.z, l = hyp(dx, dz) || 1; return (dSin(d.yaw) * dx + dCos(d.yaw) * dz) / l; }
  strike(m, e) {
    const u = m.u;
    if (u.area) {
      const x = m.x + dSin(m.yaw) * 1.8, z = m.z + dCos(m.yaw) * 1.8; let n = 0;
      this.around(x, z, u.area, q => { if (q.side !== m.side) { n++; this.hit(m, q, u.dmg, u.kind, { knock: 5 }); } });
      this.emit('stomp', { x, z }); return;
    }
    if (!e || e.dead || e.out || hyp(e.x - m.x, e.z - m.z) > (u.reach + Math.max(0, u.r - .95) + e.u.r) * 1.4) return;
    if (u.pike) { const far = hyp(e.x - m.x, e.z - m.z), v = this.hit(m, e, u.dmg * (far < 2.3 ? .45 : m.s.past || 1), u.kind, { knock: far > 2.3 && this.R() < F.push ? 4.5 : 0 }); if (far > 3.8) m.s.st.over += v; return; }
    this.hit(m, e, u.dmg, u.kind, { knock: u.cmd ? 4 : 0 });
  }
  impact(m, e) {
    const u = m.u, eu = e.u, f = this.facing(e, m.x, m.z), ready = e.s.o === 'hold' || e.still > .45;
    if (eu.brace && f > (eu.pike ? .82 : .45) && e.stun <= 0) { // ridden into spears
      m.run = 0; m.plough = 0; m.vx *= .1; m.vz *= .1; m.stun = .55; m.kx = -dSin(m.yaw) * 4; m.kz = -dCos(m.yaw) * 4;
      m.s.st.braced++; this.hit(e, m, eu.brace * (ready ? 1 : .5), 'spike', {}); this.scare(m.s, 5); this.emit('brace', { x: e.x, z: e.z, s: e.s, v: m.s }); e.atk = .5; return;
    }
    if (eu.fort) { m.run = 0; m.plough = 0; m.vx *= .1; m.vz *= .1; m.stun = .5; this.scare(m.s, 3); this.emit('crash', { x: e.x, z: e.z }); return; }
    if (eu.beast) { m.run = 0; m.vx *= .2; m.vz *= .2; return; }
    const k = clamp(m.run / 13, .5, 1) * (this.mod.rain ? F.rain[2] : 1) * (m.s.gal > 0 ? 1.5 : 1) * (m.s.chg || 1) * (this.h(m.x, m.z) - this.h(e.x, e.z) > .8 ? 1.2 : 1);
    m.atk = .5; if (m.plough <= 0) { m.plough = .5; this.emit('charge', { x: e.x, z: e.z, s: m.s, v: e.s }); this.scare(e.s, u.charge / 130 * 3.2); }
    e.s.st.charge++;
    this.hit(m, e, u.charge * k, u.kind, { knock: 9, charge: 1 }); m.run *= .62; m.cd = Math.max(m.cd, .35);
  }
  hit(a, d, base, kind, o) {
    if (d.dead || d.out) return 0;
    const s = d.s, u = d.u, fx = o.fx === undefined ? a.x : o.fx, fz = o.fz === undefined ? a.z : o.fz, c = this.facing(d, fx, fz);
    const pos = c > .25 ? 0 : c > -.5 ? 1 : 2, shot = kind === 'arrow' || kind === 'bolt' || kind === 'jav' || kind === 'ball' || kind === 'rkt' || kind === 'pebble', area = kind === 'stone' || kind === 'fire', st = s.st;
    let v = base * (.86 + this.R() * .28) * (kind === 'spike' ? 1 : ARM[kind][u.arm]);
    if (a && !o.wild && !o.charge && kind !== 'spike' && a.u.vs) for (const k in a.u.vs) if (u.id === k || u[k]) v *= a.u.vs[k];
    if (!shot && !area) v *= (pos === 2 ? 1.65 : pos === 1 ? 1.25 : 1) * (u.pike && pos ? 1.3 : 1);
    if (a && !shot) { const dh = this.h(a.x, a.z) - this.h(d.x, d.z); if (dh > .5) v *= 1.2; else if (dh < -.5) v *= .85; }
    if (a && a.s.inAura && !o.wild) v *= 1.1; if (s.w) v *= 1.4; if (a && a.s.w && !o.wild) v *= .5; const deep = this.land.river && inDeep(this.land, d.x, d.z); if (deep) v *= 1.3;
    if (kind === 'arrow' && pos === 0 && s.eng > .2) v *= F.mix; // over the heads of friends into a hand fight: they have to take care
    if (u.foot) { if (s.wall > 0) v *= .45; else if (s.o === 'hold') v *= .8; }
    if (u.fort) v *= kind === 'cut' || kind === 'pierce' ? .6 : kind === 'stone' ? 2 : 1; // planks
    if (d.pin && !shot && !area) v *= 1.3; // a shield with a javelin in it only gets in the way
    if (u.soft && !u.siege && !shot && !area) v *= 2; // a bow is no use in a hand fight
    if (s.state === 'rout') v *= 1.2; else if (s.flee > 0) v *= .5; // they run on purpose, with their shields on their backs
    if (s.f && !shot && !area) v *= s.f === 'd' ? pos ? F.deep[4] : F.deep[3] : pos ? F.wide[3] : F.wide[2]; // in deep ranks the next man closes the gap
    if (a && a.s.pull > 0 && !shot && !area) v *= F.pull[5]; if (a && a.s.sprung > this.t && !shot && !area) v *= F.spring[1]; // walking backwards nobody hits well. Out of hiding every blow sits
    let blk = shot ? u.block[1] : area || kind === 'spike' ? 0 : u.block[0];
    if (u.dodge && shot) blk = kind === 'rkt' || kind === 'ball' ? .3 : .66; else if (pos === 1) blk *= .45; else if (pos === 2) blk = 0; if (o.charge) blk *= .5; if (a && a.u.breaks) blk *= .35; if (kind === 'bolt') blk *= .82; else if (kind === 'ball') blk *= .12; if (d.stun > 0 || d.pin || s.w) blk = 0; else if (deep) blk *= .5;
    if (a && a.u.hook && !shot && !o.wild) { if (u.horse) { if (this.R() < .3) d.stun = Math.max(d.stun, .6); d.run = 0; } else if (u.foot && u.block[0] > .15 && !d.pin && this.R() < a.u.hook) { d.pin = 1; s.pins = (s.pins || 0) + 1; a.s.st.hooked = (a.s.st.hooked || 0) + 1; blk = 0; this.emit('pin', { x: d.x, z: d.z, s }); } }
    let stop = this.R() < blk; if (stop && kind === 'jav') { d.pin = 1; s.pins = (s.pins || 0) + 1; if (a) a.s.st.pinned++; this.emit('pin', { x: d.x, z: d.z, s }); }
    if (shot && !stop) { // behind a wall of big shields, or under trees
      if (s.t !== 'shield' && kind !== 'ball' && this.cover(d, fx, fz) && this.R() < (this.rolled ? .92 : .65)) { stop = true; }
      else if (inSpot(this.land.wood, d.x, d.z) && this.R() < .55) stop = true;
      if (!stop && this.walls && this.parapet(d.x, d.z, fx, fz, d.side) && this.R() < (kind === 'bolt' || kind === 'ball' ? .9 : .78)) stop = true; // behind the wall
      if (stop) v = 0;
    } else if (stop) v *= shot ? .06 : .14;
    if (stop) { d.guardT = .35; st.stopped += base; if (this.R() < .4) this.emit('block', { x: d.x, z: d.z, y: 1.2 * u.size, shot, board: u.block[0] > .3 }); }
    if (v < .5) return 0;
    if (o.knock && !u.beast && !u.fort && s.wall <= 0) { const dx = d.x - fx, dz = d.z - fz, l = hyp(dx, dz) || 1, k = o.knock / Math.sqrt(u.mass); if (!stop || o.charge) { d.kx += dx / l * k; d.kz += dz / l * k; d.stun = Math.max(d.stun, o.knock > 6 ? .55 : .25); } }
    v = Math.min(v, d.hp + 20); d.hp -= v; d.fl = kind === 'fire' ? Math.max(d.fl, .35) : 1; this.blood = this.t;
    st.took[kind] = (st.took[kind] || 0) + v; if (!st.first) st.first = this.t;
    if (kind !== 'fire') { if (pos === 2 && !shot) st.rear += v; else if (pos === 1 && !shot) st.side += v; }
    if (a) { if (kind !== 'fire' || a.side !== d.side) a.s.st.dealt += v; st.from[a.s.id] = (st.from[a.s.id] || 0) + v; }
    if (!stop && kind !== 'fire') this.emit('hit', { x: d.x, z: d.z, y: (u.horse ? 2 : u.beast ? 2.6 : 1.3) * u.size, kind, big: v > 60, pos, side: d.side });
    let fear = v / (s.n0 * (s.u.mate ? U[s.u.mate].hp : s.u.hp)) * 100;
    if (!shot && !area && !o.charge) { fear *= pos === 2 ? 2 : pos === 1 ? 1.3 : 1; if (pos === 2 && s.state !== 'rout') { st.flanks++; if (st.flanks === 5) this.emit('flanked', { s }); } }
    if (s.f) fear *= s.f === 'd' ? F.deep[0] : pos && !shot ? F.wide[1] : F.wide[0]; // deep ranks hold longer, a thin line breaks, most of all from the side
    if (kind === 'stone') fear *= 1.4; else if (kind === 'ball') fear *= 1.35; else if (kind === 'rkt' || kind === 'fire') fear *= 1.5;
    if (d.hp <= 0) this.kill(d, a, kind);
    this.scare(s, fear);
    return v;
  }
  /* sharpened stakes between a rider and his target */
  fenced(s, e) { for (const k of this.stakes) { const dz = e.cz - s.cz; if ((k.z - s.cz) * (k.z - e.cz) >= 0 || Math.abs(dz) < 1) continue; const x = s.cx + (e.cx - s.cx) * (k.z - s.cz) / dz; if (Math.abs(x - k.x) < 4.2) return true; } return false; }
  cover(d, fx, fz) {
    const dx = fx - d.x, dz = fz - d.z, l = hyp(dx, dz) || 1;
    for (const f of this.sq) { if (f.t !== 'shield' && !f.u.fort && !f.u.roll || f.side !== d.side || f.n < (f.u.fort || f.u.roll ? 1 : 3) || f.state === 'rout' || f.pins > f.n * .6) continue; const ax = f.cx - d.x, az = f.cz - d.z, al = (ax * dx + az * dz) / l; if (al > .5 && al < 8.5 && Math.abs(ax * dz - az * dx) / l < 3.6) { this.rolled = !!f.u.roll; return true; } }
    return false;
  }
  kill(d, a, kind) { if (d.doom && kind !== 'blade') return; /* he is already cut, he only does not know it yet */
    d.dead = true; d.dt = 0; d.s.st.lost++; d.hp = 0;
    if (a) { d.fx = d.x - a.x; d.fz = d.z - a.z; if (a.side !== d.side) { a.s.st.kills++; if (d.u.horse) a.s.st.horseKills++; if (a.s.cour < a.s.cour0) a.s.cour += d.u.soft ? 2.5 : 1; } }
    this.emit('dead', { x: d.x, z: d.z, m: d, kind });
    const s = d.s;
    if (d === s.lead && (s.u.cmd || s.t === 'banner')) {
      this.emit(s.u.cmd ? 'fallen' : 'flagdown', { s });
      for (const f of this.sq) if (f.side === s.side && f !== s && f.n && (s.u.cmd || hyp(f.cx - s.cx, f.cz - s.cz) < 13)) this.scare(f, s.u.cmd ? 20 : 9);
      if (s.u.cmd && s.side && this.mod.king && !this.over) { this.emit('headless', {}); for (const f of this.sq) if (f.side && f.n && f !== s && f.state !== 'rout') { f.state = 'rout'; f.routT = 0; f.shoot = false; f.rallied = 9; } this.side[1].fallen = this.t; this.end(0); }
      if (s.u.cmd) { this.side[s.side].fallen = this.t; s.u = Object.assign({}, s.u, { cmd: 0, aura: 0 }); s.cour = 25; }
    }
  }

  /* ---------- arrows, bolts, stones ---------- */
  fire(m, s) {
    const u = m.u, tg = s.tgt; let e = null; if (u.salvo) { m.cd = u.load; m.atk = .5; s.ammo--; this.salvos.push({ a: m, side: m.side, x: tg.cx + tg.vx * 1.1, z: tg.cz + tg.vz * 1.1, t: 0, n: 0 }); this.emit('salvo', { x: m.x, z: m.z, s }); this.startle(tg.cx, tg.cz, m.side, 13, 5); return; } for (let i = 0; i < 4 && !e; i++) { const q = tg.men[this.R() * tg.men.length | 0]; if (!q.dead && !q.out) e = q; } if (!e) return;
    m.cd = u.load * (.9 + this.R() * .2) * (s.thr ? 1.6 : 1) * (s.fed > this.t ? F.fed[1] : 1); m.atk = .5; s.ammo -= 1 / s.n0;
    const d = hyp(e.x - m.x, e.z - m.z), T = d / u.pv, wd = this.wind && F.wind[u.sk] ? 1 + F.wind[u.sk] * .8 * this.tail(m.z, e.z, d) : 1, g = () => (this.R() + this.R() + this.R() - 1.5) * 1.15, sc = u.acc * (.45 + d * .045) * (s.thr ? 1.7 : 1);
    let x1 = e.x + e.vx * T * .85 + g() * sc, z1 = e.z + e.vz * T * .85 + g() * sc; const y0 = this.h(m.x, m.z) + (u.horse ? 2.6 : u.fort ? 2.3 : u.pierce ? 1.5 : u.siege ? 4 : 1.5 * u.size);
    if (u.sk === 'pot') { x1 += (e.x - m.x) / d * 1.1; z1 += (e.z - m.z) / d * 1.1; } // a little behind their first rank, to spare your own men
    if (u.bang) { m.cd = u.load * (.985 + this.R() * .04); this.startle(tg.cx, tg.cz, m.side, 10, .18); }
    this.pr.push({ k: u.sk, side: m.side, a: m, x0: m.x, z0: m.z, y0, x1, z1, y1: this.h(x1, z1) + (u.siege && !u.fort && !u.pierce || u.sk === 'pot' ? .2 : .9), t: 0, T, arc: d * u.arc, dmg: u.shot * wd * (this.mod.rain && (u.sk === 'arrow' || u.sk === 'bolt') ? F.rain[1] : 1), sp: u.splash || 0 });
    this.emit('shoot', { x: m.x, z: m.z, y: y0, kind: u.sk, yaw: m.yaw });
  }
  fly(dt) {
    for (let i = this.pr.length - 1; i >= 0; i--) {
      const p = this.pr[i]; p.t += dt; if (p.t < p.T) continue; this.pr.splice(i, 1);
      if (p.sp) {
        let n = 0; this.around(p.x1, p.z1, p.sp, (e, dx, dz) => { const d = hyp(dx, dz); n++; if (e.side !== p.side) e.s.st.stone++; this.hit(p.a, e, p.dmg * (1 - d / p.sp * .55), 'stone', { fx: p.x1, fz: p.z1, knock: 8, wild: 1 }); });
        if (this.walls) for (const w of this.walls) if (w.side === 1 - p.side && Math.abs(p.z1 - w.z) < p.sp) for (const q of w.P) if (!q.open && Math.abs(p.x1 - q.x) < q.w + .6) this.batter(w, q, p.dmg * F.wall[3], p.a);
        this.emit('boom', { x: p.x1, z: p.z1, n }); continue;
      }
      if (p.k === 'dart') { this.skewer(p); continue; }
      if (p.k === 'pot') {
        if (this.walls) for (const w of this.walls) if (w.side === 1 - p.side && Math.abs(p.z1 - w.z) < 2.6) for (const q of w.P) if (q.gate && !q.open && Math.abs(p.x1 - q.x) < q.w + 1) this.batter(w, q, F.wall[4], p.a);
        this.around(p.x1, p.z1, 1.8, e => { const v = this.hit(p.a, e, p.dmg, 'fire', { fx: p.x1, fz: p.z1, wild: 1 }); p.a.s.st[e.side === p.side ? 'own' : 'burnt'] += v; });
        this.fires.push({ x: p.x1, z: p.z1, t: 0, T: 6.5, r: 1.9, side: p.side, a: p.a }); this.emit('flames', { x: p.x1, z: p.z1 }); continue;
      }
      let b = null, bq = 9; this.around(p.x1, p.z1, 2.6, (e, dx, dz) => { if (e.side === p.side) return; const q = hyp(dx, dz) - e.u.r; if (q < .42 && q < bq) { bq = q; b = e; } });
      if (p.k === 'rkt') this.emit('pop', { x: p.x1, z: p.z1 });
      if (b) { const v = this.hit(p.a, b, p.dmg, p.k, { fx: p.x0, fz: p.z0 }); if (p.k === 'rkt') p.a.s.st.rkt += v; } else if (p.k === 'ball' || p.k === 'rkt') continue; else this.emit('stick', { x: p.x1, z: p.z1, dx: p.x1 - p.x0, dz: p.z1 - p.z0, id: p.k });
    }
  }

  /* ---------- four crafts that nobody else has ---------- */
  /* hidden men: nobody sees them until they jump up. true: still waiting. They wait for a back that is turned to them, or for somebody who nearly steps on them */
  lurk(s, foes) {
    let go = s.o !== 'hold' && s.o !== 'reserve' && s.o !== 'guard', at = null, bd = F.spring[0]; for (const e of foes) { const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d < 4.8 || d < bd && !e.u.cmd && (e.eng > .2 || e.shoot || d < 10 && dSin(e.yaw) * (s.cx - e.cx) + dCos(e.yaw) * (s.cz - e.cz) < d * .15)) { bd = d; at = e; } }
    if (!at && !go) { s.wait = 0; return true; } if (!go && bd > 4.8 && (s.wait = (s.wait || 0) + 1) < 5) return true; // one breath longer, until they are busy
    s.hid = 0; s.o = 'advance'; s.leap = this.t + 8; s.rush = this.t + 5; if (at) s.aid = { e: at, t: this.t + 7 }; this.emit('spring', { s, side: s.side, x: s.cx, z: s.cz }); return false;
  }
  /* the moment they arrive: nobody had counted on them */
  fright(s, foes) { s.leap = 0; s.sprung = this.t + F.spring[3]; let n = 0; for (const e of foes) if (hyp(e.cx - s.cx, e.cz - s.cz) < 7) { n++; e.mess = Math.max(e.mess, F.spring[4]); this.scare(e, F.spring[2]); } s.st.sprung = n; this.emit('fright', { s, side: s.side, x: s.cx, z: s.cz, n }); }
  /* riders who get off their horses and go on as foot soldiers */
  getoff(s) {
    const D = U[s.u.dis], k = s.u.dmg / U[s.t].dmg, h = s.u.hp / U[s.t].hp, [nc, sx, sz] = D.form, n = s.men.length, rows = Math.ceil(n / nc); if (this.side[s.side].cmd && this.side[s.side].cmd.t === 'kaze') s.spd /= 1.15; s.chg = 0; s.u = Object.assign({}, D, { cost: s.u.cost, dmg: D.dmg * k, hp: D.hp * h });
    s.men.forEach((m, i) => { const row = i / nc | 0, ir = Math.min(nc, n - row * nc); m.u = s.u; m.hp *= s.u.hp / m.hp0; m.hp0 = s.u.hp; m.a = (i % nc - (ir - 1) / 2) * sx; m.b = ((rows - 1) / 2 - row) * sz; m.run = 0; m.vx *= .2; m.vz *= .2; if (!m.dead) m.stun = Math.max(m.stun, .5); });
    if (s.o === 'flank') { s.o = 'advance'; s.wp = null; } s.fear = 0; s.via = null; s.viaT = 0; s.gal = 0; s.ax = s.cx; s.az = s.cz; this.emit('getoff', { s, side: s.side, x: s.cx, z: s.cz });
  }
  /* pack horses full of arrows: whoever shoots near them does not run out, and loads faster */
  supply(s) { for (const f of this.sq) if (f.side === s.side && f.n && f.state === 'ok' && f.u.range && hyp(f.cx - s.cx, f.cz - s.cz) < s.u.supply) { f.fed = this.t + .6; const a = Math.min(f.u.ammo - f.ammo, f.u.ammo * F.fed[0]); if (a > 0 && f.u.sk !== 'jav') { f.ammo += a; s.st.fed = (s.st.fed || 0) + a * f.n; } } }
  /* the great bolt looks for the longest row of men, one behind the other */
  file(x0, z0, x1, z1, side) { const dx = x1 - x0, dz = z1 - z0, l = hyp(dx, dz) || 1, L = []; for (const m of this.men) { if (m.dead || m.out || m.side === side || m.s.hid) continue; const a = m.x - x0, b = m.z - z0, k = (a * dx + b * dz) / l; if (k > l - 2.2 && k < l + F.dart[0] && Math.abs(a * dz - b * dx) / l < m.u.r + F.dart[1]) L.push([k, m]); } return L.sort((p, q) => p[0] - q[0] || p[1].id - q[1].id); }
  aimLine(s, foes, pals) {
    if (s.ammo <= 0) return false; let best = null, bq = 0; for (const e of foes) {
      const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > s.range || d < 3 || this.land.night && d > F.dark[0] && !this.lit(e.cx, e.cz) || this.walls && this.parted(s.cx, s.cz, e.cx, e.cz) || this.between(s, e, pals.filter(p => !p.hid), 2.3, 1)) continue;
      let q = 0; for (const [, m] of this.file(s.cx, s.cz, e.cx, e.cz, s.side)) q += m.u.beast ? 5 : m.u.horse ? 1.6 : m.u.arm === 'heavy' ? 1.5 : 1; if (e === s.mark) q += 50; if (e === s.tgt) q += .6; q -= d * .02; if (q > bq) { bq = q; best = e; }
    } if (best) s.tgt = best; return !!best;
  }
  skewer(p) {
    let v = p.dmg, n = 0; const dx = p.x1 - p.x0, dz = p.z1 - p.z0, l = hyp(dx, dz) || 1; let end = l; for (const [k, m] of this.file(p.x0, p.z0, p.x1, p.z1, p.side)) { if (v < 25) break; const w = this.hit(p.a, m, v, 'bolt', { fx: p.x0, fz: p.z0, knock: 7, dart: 1 }); n++; end = k; v = m.u.beast || m.u.siege ? 0 : v * F.dart[2] - (w ? 0 : 20); }
    p.a.s.st.skewer = Math.max(p.a.s.st.skewer || 0, n); this.emit('skewer', { x0: p.x1, z0: p.z1, x: p.x0 + dx / l * (end + 1.5), z: p.z0 + dz / l * (end + 1.5), n, side: p.side });
  }
  /* quick battle only: the computer uses the orders for one squad, once or twice. First the change of places, and only when nobody can take over, a step back */
  wits(G, sd, S, tell) {
    if ((G.tricks || 0) >= G.brain || this.t < 6) return false; for (const s of S) { if (s.eng < .25 || s.st.pulled || !(s.cour < s.cour0 * .5 || s.n < s.n0 * .6)) continue; if (this.swap(s) || G.brain > 1 && S.some(p => p !== s && p.o === 'hold' && hyp(p.cx - s.cx, p.cz - s.cz) < 13) && this.pull(s)) { G.tricks = (G.tricks || 0) + 1; tell(s, 'back'); return true; } }
    return false;
  }

  /* ---------- noise, fire, rockets and bandages ---------- */
  /* a loud bang near (x, z): men lose heart, animals jump */
  startle(x, z, side, r, v) {
    for (const e of this.sq) if (e.side !== side && e.n && e.state !== 'rout' && !e.u.fort && hyp(e.cx - x, e.cz - z) < r) { if (e.u.horse || e.u.beast) { if (e.jump <= 0) { this.emit('jump', { s: e }); this.sq.find(s => s.side === side && s.u.bang).st.shy++; } e.jump = 1.6; for (const m of e.men) m.run = 0; this.scare(e, v * (e.u.beast ? 2.2 : 1.5)); } else this.scare(e, v); }
  }
  burn(dt) {
    for (const f of this.fires) { f.t += dt; if (this.wind) f.z -= this.wind * dt * 1.2; } this.fires = this.fires.filter(f => f.t < f.T); if (this.tick % 6) return;
    for (const f of this.fires) this.around(f.x, f.z, f.r + .3, e => { if (e.burn === this.tick) return; e.burn = this.tick; const v = this.hit(f.a, e, 3.2, 'fire', { fx: f.x, fz: f.z, wild: 1 }); f.a.s.st[e.side === f.side ? 'own' : 'burnt'] += v; });
    for (const s of this.sq) if (s.n && (s.u.horse || s.u.beast) && s.state !== 'rout') for (const f of this.fires) if (hyp(s.cx - f.x, s.cz - f.z) < 7) { if (s.jump <= 0) this.emit('jump', { s }); s.jump = Math.max(s.jump, .5); this.scare(s, s.u.beast ? 2.3 : .6); break; }
  }
  barrage() {
    for (const b of this.salvos) {
      const u = b.a.u; b.t += 1 / 30; while (b.n < u.salvo && b.n < b.t * 42) { b.n++; const a = this.R() * 6.283, w = Math.sqrt(this.R()) * u.wide, x1 = b.x + dCos(a) * w, z1 = b.z + dSin(a) * w, d = hyp(x1 - b.a.x, z1 - b.a.z); this.pr.push({ k: 'rkt', side: b.side, a: b.a, x0: b.a.x + (this.R() - .5) * 1.6, z0: b.a.z, y0: this.h(b.a.x, b.a.z) + 2.6, x1, z1, y1: this.h(x1, z1) + .6, t: 0, T: d / u.pv * (.9 + this.R() * .25), arc: d * u.arc, dmg: u.shot, sp: 0 }); }
    }
    this.salvos = this.salvos.filter(b => b.n < b.a.u.salvo && !b.a.dead);
  }
  /* waits for a crowd, and gets less picky as time goes by */
  aimCrowd(s, foes) {
    let best = null, bq = 0; const need = Math.max(7, 17 - this.t * .25);
    for (const e of foes) { const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > s.range || d < s.u.minr || this.land.night && d > F.dark[0] && !this.lit(e.cx, e.cz)) continue; let q = d > 30 ? -3 : 0; this.around(e.cx, e.cz, s.u.wide, m => { if (m.side !== s.side && m.s.state !== 'rout') q += m.u.arm === 'heavy' ? .4 : m.s.t === 'shield' ? .5 : 1; }); if (q > bq) { bq = q; best = e; } }
    if (best && bq >= need) { s.tgt = best; return true; } return false;
  }
  mend(s, dt) {
    const R = s.u.heal; for (const m of s.men) {
      if (m.dead || m.out || m.mel > 0) continue; m.hl -= dt; if (m.hl > 0) continue; m.hl = .6; m.hc++;
      if (m.hc % 2 === 0 && this.lift(s, m, R)) { m.hl = 2.4; m.atk = .5; continue; }
      let b = null, bq = .82; this.around(m.x, m.z, R, e => { if (e.side !== m.side || e === m || e.u.siege || e.u.beast || e.s.state === 'rout') return; const q = e.hp / e.hp0; if (q < bq) { bq = q; b = e; } });
      if (b) { const v = Math.min(Math.max(24, b.hp0 * .16), b.hp0 - b.hp); b.hp += v; s.st.healed += v; m.hl = 1.7; m.atk = .5; this.emit('heal', { x: b.x, z: b.z }); } else if (this.lift(s, m, R)) { m.hl = 2.4; m.atk = .5; }
    }
  }
  lift(s, m, R) { // one of the fallen stands up again
    if (s.back >= 12) return false; let w = null, wq = 1;
    for (const f of this.sq) if (f.side === s.side && f !== s && f.n > 0 && f.n < f.n0 && f.state === 'ok' && !f.u.siege && !f.u.beast && f.u.cmd === U[f.t].cmd && hyp(f.cx - m.x, f.cz - m.z) < R + 2) { const q = f.n / f.n0; if (q < wq) { wq = q; w = f; } }
    const d = w && w.men.find(q => q.dead && q.out && !q.fled && q !== w.lead || q.dead && q.out && !q.fled && w.t === 'banner'); if (!d) return false;
    d.dead = d.out = false; d.dt = 0; d.hp = d.hp0 * .5; d.x = d.px = d.nx = w.cx * .6 + m.x * .4; d.z = d.pz = d.nz = w.cz * .6 + m.z * .4; d.vx = d.vz = d.kx = d.kz = d.run = d.mel = d.plough = 0; d.stun = .7; d.foe = d.sk = null; d.yaw = d.pyaw = w.yaw; w.st.lost--; w.n++; w.cour = Math.min(w.cour0, w.cour + 3); s.back++; s.st.saved++; this.emit('stand', { x: d.x, z: d.z }); return true;
  }

  /* ---------- commander's order ---------- */
  ready(sd) { const p = this.side[sd]; return !!(p.cmd && p.skill && p.cd <= 0 && !p.fallen && !this.over); }
  skill(sd, x, z) {
    const p = this.side[sd]; if (!this.ready(sd)) return false; p.cd = SKILL[p.skill].cd; p.uses++;
    const mine = this.sq.filter(s => s.side === sd && s.n);
    if (p.skill === 'rally') for (const s of mine) { if (s.state === 'rout' && !s.u.beast) this.turn(s, 40); else s.cour = Math.min(s.cour0 + 10, s.cour + 30); s.buffC = 2; }
    if (p.skill === 'wall') for (const s of mine) if (s.u.foot && s.state !== 'rout') { s.wall = 7; s.cour += 8; }
    if (p.skill === 'gallop') for (const s of mine) if (s.u.horse && s.state !== 'rout') { this.release(s); if (s.o === 'lead') s.o = 'advance'; s.gal = 6; s.ammo = s.u.kite ? s.ammo : 0; for (const m of s.men) { m.run = Math.max(m.run, 5); m.stun = 0; } }
    if (p.skill === 'rain') { if (x === undefined) { const q = this.cluster(sd); x = q.x; z = q.z; } this.rains.push({ side: sd, x, z, t: 0, n: 0, a: p.cmd.lead }); }
    this.emit('skill', { side: sd, skill: p.skill, x, z }); return true;
  }
  cluster(sd) {
    let b = { x: 0, z: 0, q: 0 };
    for (const e of this.sq) if (e.side !== sd && e.n && e.state !== 'rout') { let q = 0; const x = e.cx + e.vx * 1.4, z = e.cz + e.vz * 1.4; this.around(e.cx, e.cz, 6, m => { if (m.side !== sd) q += (m.u.arm === 'heavy' ? .3 : m.u.arm === 'none' ? 1.5 : 1) * (m.s.t === 'shield' ? .3 : 1); }); if (q > b.q) b = { x, z, q }; }
    return b;
  }
  skills(dt) {
    for (const r of this.rains) {
      r.t += dt; while (r.n < 84 && r.n < r.t * 28) { r.n++; const a = this.R() * 6.283, d = Math.sqrt(this.R()) * 6.8, x1 = r.x + dCos(a) * d, z1 = r.z + dSin(a) * d, zz = r.side ? -1 : 1; this.pr.push({ k: 'arrow', side: r.side, a: r.a, x0: x1 + (this.R() - .5) * 6, z0: z1 + zz * 22, y0: 34, x1, z1, y1: this.h(x1, z1) + .9, t: 0, T: .75, arc: 0, dmg: 40, sp: 0 }); }
    }
    this.rains = this.rains.filter(r => r.n < 84);
    for (const sd of [0, 1]) {
      const p = this.side[sd]; if (p.cd > 0) p.cd -= dt; if (!p.auto || !this.ready(sd) || this.tick % 12) continue;
      const mine = this.sq.filter(s => s.side === sd && s.n && s.state !== 'rout' && !s.u.cmd), eng = mine.filter(s => s.eng > .2).length;
      if (p.brain) { if (this.moment(sd, p, mine, eng)) this.skill(sd); continue; }
      if (p.skill === 'rally') { const run = this.sq.filter(s => s.side === sd && s.n && s.state === 'rout' && !s.u.beast).length, low = mine.filter(s => s.cour < s.cour0 * .4).length; if (run >= 2 || run + low >= 3 || run && this.t > 40) this.skill(sd); }
      if (p.skill === 'wall' && mine.filter(s => s.u.foot && s.eng > .25).length >= Math.min(3, mine.length)) this.skill(sd);
      if (p.skill === 'gallop' && mine.some(s => s.u.horse && !s.w && s.nd < 17 && s.eng < .3) && this.t > 3) this.skill(sd);
      if (p.skill === 'rain' && this.cluster(sd).q >= 9) this.skill(sd);
    }
    for (const sd of [0, 1]) if (this.side[sd].feint && this.tick % 15 === 0 && this.sq.filter(s => s.side === sd && s.eng > .25 && this.backs(s)).length >= 2) { this.side[sd].lock = (this.side[sd].lock || 0) + 1; if (this.side[sd].lock > 5) this.fallBack(sd); } // only where a battle asks for it
    // the computer sends its reserves when the lines are locked
    if (this.tick % 15 === 0) for (const sd of [0, 1]) if (this.side[sd].auto && !this.side[sd].brain) { const locked = this.sq.some(s => s.side === sd && s.eng > .4) ; if (locked) { this.side[sd].lockT = this.side[sd].lockT || this.t; if (this.t - this.side[sd].lockT > 4) for (const s of this.sq) if (s.side === sd) this.release(s); } }
  }
  /* ================= the dragon =================
     A guest from outside the rules (U.dragon). Nobody can touch him. He burns the ground, engines and wagons, and he never burns a man:
     men run away from the fire, and the storm of his wings throws them over. d.m: what he is doing, d.t: for how long */
  egg(side, c, r, u) { const [x, z] = cellXZ(side, c, r), d = { solo: u.solo ? 1 : 0, side, c, r, m: u.solo ? 'calm' : 'sit', t: 0, n: 0, v: 0, beat: 3, x, z, h: 0, yaw: side ? 0 : Math.PI, pitch: 0, roll: 0, ph: 0, wa: 0, fold: 1, legs: 1, neck: 0 }; for (const k of WYRM) d['_' + k] = d[k]; this.drgs.push(d); }
  prey(d) { return this.sq.filter(s => s.side !== d.side && s.n && s.state !== 'rout' && !s.u.cargo); }
  wyrm(d, dt) {
    for (const k of WYRM) d['_' + k] = d[k]; // for the picture: where he was one step ago
    const go = m => { d.m = m; d.t = 0; }, to = (k, v, s) => { const q = v - d[k], w = s * dt; d[k] += q > w ? w : q < -w ? -w : q; }, cry = (w, o) => this.emit('dragon', Object.assign({ w, d, x: d.x, z: d.z }, o)), up = 9.5;
    const steer = (x, z, rate) => { const q = wrapA(dAtan(x - d.x, z - d.z) - d.yaw), w = rate * dt, k = clamp(q, -w, w); d.yaw = wrapA(d.yaw + k); to('roll', clamp(-k / dt * .34, -.85, .85), 2.6); return Math.abs(q); };
    d.t += dt; d.fire = 0; const b0 = Math.floor(d.ph / 6.283185307); d.ph += dt * d.beat; if (d.wa > .4 && d.h > 1 && Math.floor(d.ph / 6.283185307) > b0) cry('flap');
    if (d.m === 'sit') { if (d.t > .8) { go('wake'); cry('roar', { big: 1 }); for (const s of this.prey(d)) s.cour = Math.max(12, s.cour - 12); } }
    else if (d.m === 'wake') { d.beat = 4.2; to('fold', 0, 2.2); to('neck', -1, 3.4); to('wa', .42, 1.6); if (d.t > 2.1) { go('rise'); cry('off'); } }
    else if (d.m === 'rise') { d.beat = 9; to('fold', 0, 3); to('wa', 1, 4); to('neck', 0, 2.4); if (d.t > .25) to('legs', 0, 1.8); const k = clamp(d.t / 1.25, 0, 1); d.h = up * k * k * (3 - 2 * k); to('pitch', d.t < .8 ? -.4 : 0, 1.6); to('v', 15, 13); to('roll', 0, 2); if (d.t > 1.25) this.scheme(d); }
    else if (d.m === 'near') { d.beat = 6.2; to('v', steer(d.wx, d.wz, 3.4) > .9 ? 15 : 25, 22); to('h', up, 5); to('pitch', 0, 1); to('neck', 0, 2); to('wa', .62, 2); if (hyp(d.wx - d.x, d.wz - d.z) < 6 || d.t > 3.4) { go('burn'); cry('breath'); } }
    else if (d.m === 'burn') { // along a line in front of their men
      const a = (d.x - d.ax) * d.ux, g = a + 8.5; d.beat = 4.4; to('wa', .34, 2); to('h', 7.2, 4); to('v', 21, 10); to('neck', g > -7 && g < d.L + 3 ? 1 : 0, 4.5); to('pitch', .1, .8); steer(d.x + d.ux * 9, d.az, 3.4); d.fire = g > -4 && g < d.L + 2 ? 1 : 0;
      while (d.nf <= g && d.nf <= d.L) { this.blaze1(d.ax + d.ux * d.nf, d.az + (this.R() - .5) * 1.6, d.side, 1.9 + this.R() * .7, 3.4 + this.R() * 1.5); d.nf += 2.1; } if (a > d.L + 3 || d.t > 4.5) { go('climb'); cry('flap'); }
    } else if (d.m === 'climb') { d.beat = 7.5; to('wa', .85, 3); to('neck', 0, 3); to('h', up, 6); to('pitch', -.14, .9); to('roll', 0, 2); if (d.t > .5) this.scheme(d); }
    else if (d.m === 'dive') { // down among them
      const D = hyp(d.wx - d.x, d.wz - d.z); d.beat = 5; to('v', steer(d.wx, d.wz, D > 9 ? 4.2 : 2.4) > .8 ? 12 : 27, 34); if (D < 19) { to('h', Math.max(0, (D - 2) * .52), 30); to('pitch', D > 7 ? .34 : -.3, 4); to('wa', D > 8 ? .12 : 1, 5); to('fold', D > 8 ? .34 : 0, 4); to('legs', D < 12 ? 1 : 0, 4); to('neck', .35, 3); }
      if (D < 2.6 || d.t > 4.2) { d.h = 0; d.v = 0; go('stand'); d.k = 0; cry('slam'); this.storm(d, 7.2, 15); }
    } else if (d.m === 'stand') { // he strikes with the tail, and shouts once more
      d.v = 0; to('roll', 0, 4); to('pitch', 0, 3); to('fold', 0, 5); to('legs', 1, 5); to('wa', .55, 3); d.beat = 6; to('neck', d.t > .45 && d.t < 1.7 ? -1 : 0, 5); const f = this.prey(d).sort((a, b) => hyp(a.cx - d.x, a.cz - d.z) - hyp(b.cx - d.x, b.cz - d.z))[0]; if (f) { const q = wrapA(dAtan(f.cx - d.x, f.cz - d.z) - d.yaw); d.yaw = wrapA(d.yaw + clamp(q, -2.2 * dt, 2.2 * dt)); }
      if (d.k === 0 && d.t > .5) { d.k = 1; cry('roar'); } if (d.k === 1 && d.t > 1.15) { d.k = 2; cry('sweep'); this.storm(d, 8.6, 17); } if (d.t > 1.9) { if (!this.over && this.prey(d).length) { go('rise'); cry('off'); } else go('lord'); }
    } else if (d.m === 'home') { // nobody left: he comes down in the middle of the field
      const D = hyp(d.wx - d.x, d.wz - d.z); steer(d.wx, d.wz, D > 8 ? 3 : 1.4); d.beat = 6; to('wa', .8, 2); to('v', clamp(D * 1.5, 5, 20), 18); if (D < 15) { to('h', Math.max(0, (D - 1.5) * .6), 12); to('legs', 1, 2); to('pitch', D > 6 ? .1 : -.25, 1.4); } if (D < 2 || d.t > 5) { d.h = 0; d.v = 0; go('lord'); cry('land'); }
    } else if (d.m === 'lord') { d.v = 0; to('roll', 0, 3); to('pitch', 0, 2); to('legs', 1, 4); to('fold', d.t > 2.4 ? .75 : 0, 1.6); to('wa', d.t < 1 ? .5 : .16, 2); d.beat = 3; to('neck', d.t > .3 && d.t < 2 ? -1 : -.25, 3.4); if (d.t > .4 && !d.sung) { d.sung = 1; cry('roar', { last: 1 }); } if (!this.over && d.t > 2.2 && this.prey(d).length) { go('rise'); cry('off'); } }
    d.x += dSin(d.yaw) * d.v * dt; d.z += dCos(d.yaw) * d.v * dt;
  }
  /* where next? A line of fire in front of those who are furthest forward, then down into the thickest crowd, and so on */
  scheme(d) {
    const L = this.over ? [] : this.prey(d); d.n++; d.t = 0; if (!L.length) { d.m = 'home'; d.wx = this.drgs.length < 2 ? 0 : d.side ? 11 : -11; d.wz = d.side ? 4 : -4; return; }
    let b = null, bq = 0; for (const s of L) { let q = 0; for (const e of L) { const k = hyp(e.cx - s.cx, e.cz - s.cz); if (k < 11) q += (1 - k / 16) * e.n / e.n0; } if (q > bq) { bq = q; b = s; } }
    if (d.n % 2 === 0 || L.length < 2) { d.m = 'dive'; d.wx = clamp(b.cx, -24, 24); d.wz = clamp(b.cz, -38, 38); return; }
    let f = L[0]; for (const s of L) if (s.cz * s.fwd > f.cz * f.fwd) f = s; let x0 = 99, x1 = -99, z = 0, n = 0; for (const s of L) if ((f.cz - s.cz) * f.fwd < 6) { x0 = Math.min(x0, s.cx); x1 = Math.max(x1, s.cx); z += s.cz; n++; }
    x0 = Math.max(-26, x0 - 4); x1 = Math.min(26, x1 + 4); d.ux = Math.abs(d.x - x0) < Math.abs(d.x - x1) ? 1 : -1; d.ax = d.ux > 0 ? x0 : x1; d.az = clamp(z / n + f.fwd * 2.8, -40, 40); d.L = x1 - x0; d.nf = 0; d.m = 'near'; d.wx = d.ax - d.ux * 12; d.wz = d.az;
  }
  /* one patch of burning ground. Squads near it run, engines and wagons burn */
  blaze1(x, z, sd, r, T) {
    if (this.flames.length > 70) this.flames.shift(); this.flames.push({ x, z, r, t: 0, T, k: this.R() }); this.emit('blaze', { x, z });
    for (const s of this.sq) if (s.side !== sd && s.n && s.state !== 'rout' && !s.u.siege && !s.u.fort && hyp(s.cx - x, s.cz - z) < 8) { s.rallied = 9; this.rout(s); }
    for (const m of this.men) if (m.side !== sd && !m.dead && !m.out && (m.u.siege || m.u.fort) && hyp(m.x - x, m.z - z) < r + 4) this.wreck(m);
    if (this.stakes.length) this.stakes = this.stakes.filter(k => k.side === sd || hyp(k.x - x, k.z - z) > r + 3);
  }
  wreck(m) { this.kill(m, null, 'blaze'); this.flames.push({ x: m.x, z: m.z, r: 1.9, t: 0, T: 9, k: this.R(), w: 1 }); this.emit('wreck', { x: m.x, z: m.z }); }
  /* the storm of his wings */
  storm(d, R, far) {
    for (const m of this.men) { if (m.side === d.side || m.dead || m.out) continue; const dx = m.x - d.x, dz = m.z - d.z, l = hyp(dx, dz) || .1; if (l > R) continue; if (m.u.siege || m.u.fort) { this.wreck(m); continue; } const k = (1.3 - l / R) * (m.u.mass > 4 ? .3 : 1), w = 7 + this.R() * 6; this.kill(m, null, 'gust'); m.fx = dx; m.fz = dz; m.toss = { x: dx / l * w * k, z: dz / l * w * k, y: (3 + this.R() * 4.5) * k, T: .7 + this.R() * .4 }; }
    for (const s of this.sq) if (s.side !== d.side && s.n && s.state !== 'rout' && !s.u.siege && !s.u.fort && hyp(s.cx - d.x, s.cz - d.z) < far) { s.rallied = 9; this.rout(s); }
  }
  /* ---------- the other guest: one man with two swords ----------
     No magic. He is only faster than the eye: first he is past you, and then you fall. He is no squad, nobody can aim at him, and nothing hurts him */
  solo(d, dt) {
    for (const k of WYRM) d['_' + k] = d[k]; d.t += dt; if (!this.over) for (const s of this.sq) if (s.side !== d.side && s.n && s.state === 'ok' && s.cour < 30) s.cour = 30; // it is over before anybody can think of running
    const go = m => { d.m = m; d.t = 0; }, cry = (w, o) => this.emit('blade', Object.assign({ w, d, x: d.x, z: d.z }, o)), up = 12.5;
    if (d.m === 'calm') { if (d.t > 1) { go('draw'); cry('draw', { big: 1 }); } }
    else if (d.m === 'draw') { if (d.t > 1.25) this.plot(d); }
    else if (d.m === 'dash') { const k = Math.min(1, d.t / d.T); d.x = d.x0 + (d.wx - d.x0) * k; d.z = d.z0 + (d.wz - d.z0) * k; if (k === 1) go('hold'); }
    else if (d.m === 'hold') { if (d.t > d.H) this.plot(d); }
    else if (d.m === 'coil') { d.yaw = wrapA(d.yaw + clamp(wrapA(dAtan(d.wx - d.x, d.wz - d.z) - d.yaw), -12 * dt, 12 * dt)); if (d.t > .42) { go('leap'); d.x0 = d.x; d.z0 = d.z; cry('leap'); } } // deep down, and then
    else if (d.m === 'leap') { const k = Math.min(1, d.t / .72), e = 1 - (1 - k) * (1 - k), k2 = Math.min(1, d.t / 1.1); d.h = up * e; d.x = d.x0 + (d.wx - d.x0) * .8 * k2; d.z = d.z0 + (d.wz - d.z0) * .8 * k2; if (d.t > 1.1) { go('drop'); d.x0 = d.x; d.z0 = d.z; cry('dive'); } }
    else if (d.m === 'drop') { const k = Math.min(1, d.t / .2); d.h = up * (1 - k * k); d.x = d.x0 + (d.wx - d.x0) * k; d.z = d.z0 + (d.wz - d.z0) * k; if (k === 1) { d.h = 0; go('hold'); d.H = .95; d.low = 1; this.burst(d, 7.2); cry('land'); } }
    else if (d.m === 'duel') this.duel(d, dt);
    else if (d.m === 'gone') { // he is nowhere, and everywhere
      const Q = d.Q; while (d.q < Q.length && d.t > .3 + d.Qs * d.q) { const a = d.q ? Q[d.q - 1] : [d.x0, d.z0], b = Q[d.q], l = hyp(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l * 4, z = (b[1] - a[1]) / l * 4; cry('cut', { x0: d.q ? a[0] - x : a[0], z0: d.q ? a[1] - z : a[1], x1: b[0] + x, z1: b[1] + z, x: b[0], z: b[1] }); d.q++; }
      if (d.t > .6 + d.Qs * Q.length) { go('back'); d.x = d.bx; d.z = d.bz; d.yaw = d.side ? Math.PI : 0; for (const k of WYRM) d['_' + k] = d[k]; cry('back'); } }
    else if (d.m === 'back') { if (!d.k && d.t > 1.02) { d.k = 1; cry('slide'); } if (d.k === 1 && d.t > 2.5) { d.k = 2; cry('sheath'); } if (d.t > 3.9) this.plot(d); } // one sword goes home, then the other, slowly. Only after that do they fall
  }
  /* what next? */
  plot(d) {
    const L = this.over ? [] : this.prey(d).filter(s => s.men.some(m => !m.dead && !m.out && !m.doom)), go = m => { d.m = m; d.t = 0; d.x0 = d.x; d.z0 = d.z; }, cry = (w, o) => this.emit('blade', Object.assign({ w, d, x: d.x, z: d.z }, o)); d.low = 0; if (!L.length) { go('end'); return; }
    const n = ++d.n; // 1 one by one, 2 the jump, 3 one by one, 4 the last move
    const left = L.reduce((a, s) => a + s.men.filter(m => !m.dead && !m.out && !m.doom).length, 0); if (n === 1) d.all = left;
    if (n === 1 || n === 3) { const goal = Math.max(2, Math.round(d.all * (n === 1 ? .66 : .34))); d.goal = goal; d.lim = n === 1 ? 7 : 6.8; d.beat = clamp(d.lim / Math.max(1, left - goal), .21, .55); d.e = null; d.hits = 0; d.vx = d.vz = 0; go('duel'); return; }
    if (n === 2) { let b = L[0], bq = 0; for (const s of L) { let q = 0; for (const e of L) if (hyp(e.cx - s.cx, e.cz - s.cz) < 8) q += e.n; if (q > bq) { bq = q; b = s; } } d.wx = clamp(b.cx, -26, 26); d.wz = clamp(b.cz, -42, 42); go('coil'); cry('coil'); return; }
    // the last move: he cuts all who are left, comes back, puts his swords away, and only then do they fall
    const Q = []; let x = d.x, z = d.z; while (L.length) { let b = 0, bl = 1e9; L.forEach((s, i) => { const l = hyp(s.cx - x, s.cz - z); if (l < bl) { bl = l; b = i; } }); const s = L.splice(b, 1)[0]; Q.push([s.cx, s.cz, s]); x = s.cx; z = s.cz; }
    d.Qs = Math.min(.12, 1.4 / Q.length); const T = .6 + d.Qs * Q.length + 2.95; for (const m of this.men) if (m.side === d.side && !m.dead) m.stun = Math.max(m.stun, T); // nobody moves
    let mx = 0, mz = d.side ? 99 : -99; for (const q of Q) { mx += q[0] / Q.length; mz = d.side ? Math.min(mz, q[1]) : Math.max(mz, q[1]); const M = q[2].men.filter(m => !m.dead && !m.out && !m.doom); for (const m of M) { m.doom = 1; m.stun = T + .2; } this.cuts.push({ t: T + this.R() * .12, L: M, dx: 0, dz: d.side ? -1 : 1, x: q[0], z: q[1], big: 1 }); }
    let c = Q[0], cq = 0; for (const q of Q) { let k = 0; for (const e of Q) if (hyp(e[0] - q[0], e[1] - q[1]) < 11) k += e[2].n; if (k > cq) { cq = k; c = q; } } const N = Q.filter(e => hyp(e[0] - c[0], e[1] - c[1]) < 11); mx = N.reduce((a, e) => a + e[0], 0) / N.length; mz = d.side ? Math.min(...N.map(e => e[1])) : Math.max(...N.map(e => e[1])); // he comes back in front of the thickest crowd
    d.Q = Q; d.q = d.k = 0; d.bx = clamp(mx, -22, 22); d.bz = clamp(mz + (d.side ? -7.5 : 7.5), -42, 42); go('gone'); cry('gone');
  }
  /* man against man, one after the other. Those around him turn to him and strike, and hit only steel */
  duel(d, dt) {
    const cry = (w, o) => this.emit('blade', Object.assign({ w, d, x: d.x, z: d.z }, o)), ok = m => !m.dead && !m.out && !m.doom && m.s.state !== 'rout' && !m.s.u.cargo;
    for (const m of this.men) { if (m.side === d.side || !ok(m) || m.u.siege || m.u.fort) continue; const dx = d.x - m.x, dz = d.z - m.z, l = hyp(dx, dz); if (l > 6.5) continue; m.stun = Math.max(m.stun, .12); m.yaw = wrapA(m.yaw + clamp(wrapA(dAtan(dx, dz) - m.yaw), -9 * dt, 9 * dt)); if (l < 3.4 && m !== d.e && this.R() < dt * 1.6) { m.atk = .5; cry('parry', { x: (d.x + m.x) / 2, z: (d.z + m.z) / 2 }); } }
    // He never stands still: every way leads through one man and past him, and the next one begins with the speed of the last
    if (!d.e) {
      const v = hyp(d.vx, d.vz); let e = null, q = 1e9, n = 0; for (const m of this.men) if (m.side !== d.side && ok(m)) { n++; const dx = m.x - d.x, dz = m.z - d.z, r = hyp(dx, dz) || .1, l = r + (m.s.id === d.cs ? 0 : 3.5) + (v > 1 ? (1 - (dx * d.vx + dz * d.vz) / (r * v)) * 1.3 : 0); if (l < q) { q = l; e = m; } }
      if (!e || d.hits > 2 && (d.t > d.lim || n <= d.goal)) { this.plot(d); return; }
      d.beat = clamp((d.lim - d.t) / Math.max(1, n - d.goal), .19, .5); // others take some of them too: he does not hurry because of that
      const dx = e.x - d.x, dz = e.z - d.z, l = hyp(dx, dz) || 1, ux = dx / l, uz = dz / l, big = e.u.beast || e.u.siege || e.u.fort ? 1 : 0, w = d.hits & 1 ? 1 : -1, by = big ? 2.4 : .55, on = 1.5 + big; d.e = e; d.cs = e.s.id; d.x0 = d.x; d.z0 = d.z; d.wx = clamp(e.x + ux * on + uz * w * by, -29, 29); d.wz = clamp(e.z + uz * on - ux * w * by, -43, 43);
      d.far = l > 8 ? 1 : 0; d.T = d.far ? clamp(l / 70, .15, .36) : d.beat * (1.3 - .6 * Math.min(1, d.t / d.lim)); const L = hyp(d.wx - d.x, d.wz - d.z) || 1, V = L / d.T, c = v > V * 1.8 ? V * 1.8 / v : 1; d.vx *= c; d.vz *= c; d.ux = (d.wx - d.x) / L * V; d.uz = (d.wz - d.z) / L * V; d.f = clamp((l - 1.2) / (l + on), .2, .8); d.b = 0; d.cut = 0; e.stun = Math.max(e.stun, .6);
      if (d.far) cry('dash', { x1: d.wx, z1: d.wz, first: d.hits || d.n > 1 ? 0 : 1 });
    }
    d.b += dt; const k = Math.min(1, d.b / d.T), k2 = k * k, k3 = k2 * k, h0 = 2 * k3 - 3 * k2 + 1, h1 = (k3 - 2 * k2 + k) * d.T, h2 = 3 * k2 - 2 * k3, h3 = (k3 - k2) * d.T, X = h0 * d.x0 + h1 * d.vx + h2 * d.wx + h3 * d.ux, Z = h0 * d.z0 + h1 * d.vz + h2 * d.wz + h3 * d.uz, mx = X - d.x, mz = Z - d.z;
    if (mx * mx + mz * mz > 1e-6) d.yaw = wrapA(d.yaw + clamp(wrapA(dAtan(mx, mz) - d.yaw), -26 * dt, 26 * dt)); d.x = X; d.z = Z;
    if (k >= d.f && !d.cut) { const m = d.e, w = d.hits++ & 1 ? 1 : -1, v = 1.6 + this.R() * 1.8, a = dSin(d.yaw), b = dCos(d.yaw), g = m.u.mass > 4 ? .3 : 1; d.cut = 1; if (!m.dead && !m.out) { this.kill(m, null, 'blade'); const x = (a * 1.3 + b * w) * v * g, z = (b * 1.3 - a * w) * v * g; m.fx = x; m.fz = z; m.toss = { x, z, y: (.5 + this.R() * .9) * g, T: .4 + this.R() * .15 }; cry('strike', { x: m.x, z: m.z }); } }
    if (k === 1) { d.vx = d.ux; d.vz = d.uz; d.e = null; }
  }
  /* those who were cut fall, all at the same moment */
  falling(dt) {
    for (const c of this.cuts) { c.t -= dt; if (c.t > 0) continue; let k = 0; for (const m of c.L) { if (m.dead || m.out) continue; const w = k++ & 1 ? 1 : -1, v = 1.4 + this.R() * 3; this.kill(m, null, 'blade'); const x = c.dz * w * v + c.dx * 1.6, z = -c.dx * w * v + c.dz * 1.6; m.fx = x; m.fz = z; m.toss = { x, z, y: .7 + this.R() * 1.7, T: .4 + this.R() * .3 }; } if (k) this.emit('blade', { w: 'fall', x: c.x, z: c.z, n: k, big: c.big || 0 }); }
    this.cuts = this.cuts.filter(c => c.t > 0);
  }
  /* everybody round him flies */
  burst(d, R) { for (const m of this.men) { if (m.side === d.side || m.dead || m.out) continue; const dx = m.x - d.x, dz = m.z - d.z, l = hyp(dx, dz) || .1; if (l > R) continue; const v = 5 + this.R() * 5, k = m.u.mass > 4 ? .35 : 1, x = (dx / l + dz / l * .5) * v * k, z = (dz / l - dx / l * .5) * v * k; this.kill(m, null, 'blade'); m.fx = x; m.fz = z; m.toss = { x, z, y: (2 + this.R() * 3) * k, T: .55 + this.R() * .4 }; } }
  /* nobody stays in the fire, not even his own men */
  burning(dt) {
    for (const f of this.flames) f.t += dt; this.flames = this.flames.filter(f => f.t < f.T);
    for (const m of this.men) { if (m.dead || m.out || m.u.fort || m.u.siege) continue; for (const f of this.flames) { const dx = m.x - f.x, dz = m.z - f.z, q = dx * dx + dz * dz, R = f.r + 1.1; if (q < R * R) { const l = Math.sqrt(q) || .1, p = Math.min(R - l, 9 * dt); m.x += dx / l * p; m.z += dz / l * p; } } }
  }

  check() {
    if (this.over) return;
    const drg = sd => this.drgs.some(d => d.side === sd), up = [0, 1].map(sd => this.sq.some(s => s.side === sd && s.n > 0 && s.state !== 'rout' && !s.u.cargo) || drg(sd) && !drg(1 - sd));
    if (this.cart) { const k = this.cart, w = this.mod.road.to; if (k.n < 2) { this.emit('cartlost', { s: k }); this.end(1); return; } if (hyp(k.cx - w[0], k.cz - w[1]) < 3) { this.emit('through', { s: k }); this.end(0); return; } }
    if (!up[1]) { const i = this.later.findIndex(g => g.side); if (i >= 0) { this.enter(this.later.splice(i, 1)[0]); return; } } // the first army is gone: the next one comes at once
    if (!up[0] || !up[1]) { this.end(up[0] ? 0 : up[1] ? 1 : this.power(0) >= this.power(1) ? 0 : 1); return; }
    // an army that is clearly beaten leaves the field instead of dying to the last man
    const pw = [this.power(0), this.power(1)];
    for (const sd of [0, 1]) if (this.t > 8 && !drg(sd) && !this.drgs.some(d => d.solo) && pw[sd] < this.start[sd] * .22 && pw[1 - sd] > pw[sd] * 2.4) { this.emit('collapse', { side: sd }); for (const s of this.sq) if (s.side === sd && s.n && s.state !== 'rout') { s.state = 'rout'; s.routT = 0; s.shoot = false; s.rallied = 9; } this.end(1 - sd); return; }
    // two armies, each behind its own wall: after a while they have to come out
    if (this.walls && this.t > 40 && !this.tired && [0, 1].every(sd => this.walls.some(w => w.side === sd))) { this.tired = 1; this.emit('patience', {}); for (const s of this.sq) if (s.o0 === 'advance' || s.o0 === 'guard') { s.out = 1; if (s.o === 'guard') s.o = 'advance'; } }
    // both sides waiting: patience runs out
    if (this.t - this.blood > 22) { this.blood = this.t; this.emit('patience', {}); for (const s of this.sq) if (s.n && s.state !== 'rout') { if (!s.u.siege) s.o = 'advance'; if (s.u.kite) s.ammo = 0; } }
    if (this.t > (this.mod.long || 170)) { const a = this.power(0) / this.start[0] + (drg(0) ? 9 : 0), b = this.power(1) / this.start[1] + (drg(1) ? 9 : 0); this.end(a >= b ? 0 : 1, true); }
  }
  end(win, late) { this.over = { win, t: this.t, late: !!late }; this.emit('end', { win }); }
}
