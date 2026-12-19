/* ================= BATTLE RULES =================
   No drawing in here. Side 0 (blue) starts at z > 0 and marches to -z, side 1 (red) the opposite.
   new Battle({armies:[{squads:[{t,c,r,o}]}, ...], land, seed}); then step(1/30) until .over */
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hyp = (a, b) => Math.sqrt(a * a + b * b);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const wrapA = a => { while (a > Math.PI) a -= 6.283185307; while (a < -Math.PI) a += 6.283185307; return a; };
const cellXZ = (side, c, r) => side ? [-(c - 3) * F.cw, -(F.gap + F.cd * (r + .5))] : [(c - 3) * F.cw, F.gap + F.cd * (r + .5)];
const landH = (land, x, z) => { let h = 0; for (const o of land.hill || []) { const d = hyp(x - o.x, z - o.z) / o.r; if (d < 1) { const k = 1 - d * d; h += o.h * k * k * (3 - 2 * k); } } return h; };
const inSpot = (list, x, z) => { for (const o of list || []) { const dx = (x - o.x) / o.r, dz = (z - o.z) / (o.rz || o.r); if (dx * dx + dz * dz < 1) return true; } return false; };

const HC = 4, HW = 18, HH = 28;

class Battle {
  constructor({ armies, land = {}, seed = 1, auto = [false, true] }) {
    this.R = rng(seed); this.t = 0; this.tick = 0; this.sq = []; this.men = []; this.pr = []; this.ev = []; this.rains = []; this.q = [];
    this.land = land; this.over = null; this.blood = 0;
    this.grid = Array.from({ length: HW * HH }, () => []);
    this.side = [0, 1].map(i => ({ cmd: null, skill: null, cd: 9, uses: 0, auto: auto[i], cost: 0 }));
    armies.forEach((a, sd) => { for (const q of a.squads) this.add(sd, q); });
    for (const s of this.sq) this.passives(s);
    this.start = [this.power(0), this.power(1)];
  }

  add(sd, { t, c, r, o, i: uid }) {
    const u = U[t], [x, z] = cellXZ(sd, c, r), yaw = sd ? 0 : Math.PI;
    const s = {
      id: this.sq.length, nr: this.sq.filter(q => q.side === sd).length, side: sd, t, u, c, r, o: o || u.order || 'advance', o0: o || u.order || 'advance', state: 'ok',
      ax: x, az: z, x0: x, z0: z, yaw, fwd: sd ? 1 : -1, cx: x, cz: z, vx: 0, vz: 0, men: [], n: u.men, n0: u.men, eng: 0,
      cour: u.cour, tgt: null, goal: null, wp: null, shoot: false, ammo: u.ammo || 0, near: null, nd: 99, inAura: false, wall: 0, gal: 0, range: u.range || 0,
      spd: 1, routT: 0, rallied: 0, fall: false, mess: 0, thr: false, mad: 0, fear: 0, blockT: 0, flankT: 0, buffC: 0,
      st: { dealt: 0, kills: 0, lost: 0, took: {}, from: {}, rear: 0, side: 0, charge: 0, braced: 0, horseKills: 0, stone: 0, stopped: 0, first: 0, routAt: 0, blind: 0, flanks: 0 }
    };
    const n = u.men, sl = u.slots;
    for (let i = 0; i < n; i++) {
      let a, b;
      if (sl) [a, b] = sl[i];
      else {
        const [nc, sx, sz] = u.form, rows = Math.ceil(n / nc), row = i / nc | 0, inRow = Math.min(nc, n - row * nc);
        a = (i % nc - (inRow - 1) / 2) * sx; b = ((rows - 1) / 2 - row) * sz;
      }
      const mu = i && u.mate ? U[u.mate] : u, fx = Math.sin(yaw), fz = Math.cos(yaw);
      a += (this.R() - .5) * .16; b += (this.R() - .5) * .16; // nobody stands perfectly still
      const m = {
        id: this.men.length, s, u: mu, side: sd, a, b, x: x + fz * a + fx * b, z: z - fx * a + fz * b, vx: 0, vz: 0, yaw,
        hp: mu.hp, hp0: mu.hp, cd: this.R() * 1.2 + .2, atk: 0, sk: null, foe: null, stun: 0, kx: 0, kz: 0, run: 0, plough: 0, hit: null,
        dead: false, out: false, dt: 0, still: 1, mel: 0, mv: 0, ph: this.R() * 6, fl: 0, guardT: 0, seed: Math.abs(Math.sin(((uid === undefined ? c * 7 + r * 31 + sd * 97 : uid) + 1) * 12.9898 + i * 78.233) * 43758.5453) % 1
      };
      s.men.push(m); this.men.push(m);
    }
    s.lead = s.men[0]; s.spd = 1 + (this.R() - .5) * .04; s.off = this.R() * 8 | 0;
    this.sq.push(s);
    this.side[sd].cost += u.cost;
    if (u.cmd) { this.side[sd].cmd = s; this.side[sd].skill = u.skill; }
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
    let p = 0;
    for (const s of this.sq) if (s.side === sd && s.n > 0 && s.state !== 'rout') { let h = 0, h0 = 0; for (const m of s.men) { h0 += m.hp0; if (!m.dead && !m.out) h += m.hp; } p += (s.u.cost || 180) * h / h0; }
    return p;
  }
  emit(k, o) { if (this.ev.length < 400) this.ev.push(Object.assign({ k }, o)); }
  h(x, z) { return landH(this.land, x, z); }

  step(dt = 1 / 30) {
    this.t += dt; this.tick++;
    for (const g of this.grid) g.length = 0;
    for (const m of this.men) if (!m.dead && !m.out) this.grid[this.gi(m.x, m.z)].push(m);
    for (const s of this.sq) if (s.n) this.census(s, dt);
    const Q = this.tick & 1 ? this.sq : this.rq || (this.rq = this.sq.slice().reverse());
    for (const s of Q) if (s.n && ((this.tick + s.off) % 8 === 0 || this.tick === 1)) this.think(s);
    for (const s of Q) if (s.n) this.march(s, dt);
    // everyone decides first, then everyone moves, so neither side has an advantage
    const M = this.men; for (const m of M) if (!m.out) this.man(m, dt);
    for (const m of M) if (!m.dead && !m.out) { m.x = m.nx; m.z = m.nz; }
    // blows land at the same moment for both sides
    const q = this.q, l = q.length; this.q = []; for (let k = 0; k < l; k += 3) { const i = this.tick & 1 ? k : l - 3 - k; q[i + 2] ? this.impact(q[i], q[i + 1]) : this.strike(q[i], q[i + 1]); }
    this.apart();
    this.fly(dt);
    this.skills(dt);
    if (this.tick % 10 === 0) this.check();
  }
  gi(x, z) { return clamp((x + 36) / HC | 0, 0, HW - 1) + HW * clamp((z + 56) / HC | 0, 0, HH - 1); }
  /* calls f(man) for everyone within r */
  around(x, z, r, f) {
    const x0 = clamp((x - r + 36) / HC | 0, 0, HW - 1), x1 = clamp((x + r + 36) / HC | 0, 0, HW - 1), z0 = clamp((z - r + 56) / HC | 0, 0, HH - 1), z1 = clamp((z + r + 56) / HC | 0, 0, HH - 1);
    for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) { const g = this.grid[i + j * HW]; for (let k = 0; k < g.length; k++) { const m = g[k], dx = m.x - x, dz = m.z - z; if (dx * dx + dz * dz < r * r && !m.dead) f(m, dx, dz); } }
  }

  census(s, dt) {
    let n = 0, x = 0, z = 0, e = 0;
    for (const m of s.men) if (!m.dead && !m.out) { n++; x += m.x; z += m.z; if (m.mel > 0) e++; }
    s.n = n; if (!n) { if (s.state !== 'rout') s.state = 'dead'; return; }
    x /= n; z /= n; s.vx += ((x - s.cx) / dt - s.vx) * .1; s.vz += ((z - s.cz) / dt - s.vz) * .1; s.cx = x; s.cz = z; s.eng = e / n;
    if (s.wall > 0) s.wall -= dt; if (s.gal > 0) s.gal -= dt; if (s.mess > 0) s.mess -= dt;
    s.buffC -= dt;
  }

  /* ---------- what a squad decides, about 4 times a second ---------- */
  foes(s) { return this.sq.filter(e => e.side !== s.side && e.n > 0 && e.state !== 'rout'); }
  pals(s) { return this.sq.filter(e => e.side === s.side && e !== s && e.n > 0 && e.state !== 'rout'); }
  between(s, e, list, w, skip) { // a squad of `list` standing between s and e
    const dx = e.cx - s.cx, dz = e.cz - s.cz, d = hyp(dx, dz) || 1;
    for (const f of list) { if (f === e || f === s || f.n < 3 && !f.u.beast) continue; const ax = f.cx - s.cx, az = f.cz - s.cz, al = (ax * dx + az * dz) / d; if (al < 2.5 || al > d - (skip || 2)) continue; if (Math.abs(ax * dz - az * dx) / d < w) return f; }
    return null;
  }
  pick(s, foes) {
    let best = null, bq = 1e9;
    for (const e of foes) {
      const dx = e.cx - s.cx, dz = e.cz - s.cz, d = hyp(dx, dz); let q = d + Math.abs(dx) * .4;
      if (e === s.tgt) q -= 3.5;
      const bl = d > 5 && this.between(s, e, foes, 3.4);
      if (bl) q += 12;
      else if ((s.u.hunt || s.flanked) && (e.u.soft || e.u.cmd && s.flanked)) q *= .55;
      if (s.u.horse && e.u.beast) q += 14;
      let crowd = 0; for (const f of this.sq) if (f !== s && f.side === s.side && f.tgt === e && f.n && !f.u.range) crowd++;
      q += crowd * 3.2;
      if (q < bq) { bq = q; best = e; }
    }
    return best;
  }
  release(s, o) { if (s.o === 'reserve') { s.o = o || 'advance'; this.emit('go', { s }); } }

  think(s) {
    if (s.state === 'rout') { this.thinkRout(s); return; }
    const foes = this.foes(s), pals = this.pals(s), u = s.u;
    let near = null, nd = 1e9; for (const e of foes) { const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d < nd) { nd = d; near = e; } }
    s.near = near; s.nd = nd; s.stuck = this.queue(s, pals);
    // presence of a commander or a banner
    s.inAura = false;
    for (const f of this.sq) if (f.side === s.side && f.n && f.u.aura && f.state !== 'rout' && !f.lead.dead && hyp(f.cx - s.cx, f.cz - s.cz) < f.u.aura) { s.inAura = true; break; }
    if (s.eng < .05 && nd > 9 && s.cour < s.cour0) s.cour = Math.min(s.cour0 * (.35 + .65 * s.n / s.n0), s.cour + (s.inAura ? 1 : .4));
    // long fights wear everyone out
    if (this.t > 45 && s.eng > .1) this.scare(s, .28);
    // horses fear elephants
    s.fear = 0;
    if (u.horse) for (const e of this.sq) if (e.u.beast && e.n && e.side !== s.side && hyp(e.cx - s.cx, e.cz - s.cz) < 9) { s.fear = 1; this.scare(s, 1.6); }
    if (!near) { s.goal = null; s.shoot = false; return; }
    if (s.blockT > 0) s.blockT--;
    let o = s.o;
    if (o === 'reserve') {
      if (nd < 8 || this.t > 55 || !pals.some(p => p.o !== 'reserve')) { this.release(s); o = s.o; }
      else { s.goal = null; s.shoot = u.range ? this.aim(s, foes, pals) : false; return; }
    }
    // computer only: stand until a neighbour is attacked, then help him
    if (o === 'guard') { if (nd < 9 || pals.some(p => p.eng > .25 && hyp(p.cx - s.cx, p.cz - s.cz) < 9.5)) o = s.o = 'advance'; else o = 'hold'; }
    if (u.siege) { s.goal = null; s.shoot = this.aimStone(s, foes, pals); if (!s.shoot && o !== 'hold' && nd > s.range - 4) s.goal = { x: s.cx, z: near.cz }; return; }
    if (o === 'flank') {
      if (!s.wp) {
        const right = s.cx > 1 ? 1 : s.cx < -1 ? -1 : foes.reduce((a, e) => a + Math.sign(e.cx), 0) > 0 ? -1 : 1, x = right * 26.5;
        s.wp = [{ x, z: s.z0 + s.fwd * 5 }, { x, z: s.fwd * (F.gap + 6) }, { x: right * 20, z: s.fwd * (F.gap + 15) }];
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
      s.goal = s.shoot || o === 'hold' ? null : { x: s.cx * .8 + near.cx * .2, z: near.cz };
      return;
    }
    s.shoot = false; s.fall = false;
    if (o === 'lead') {
      if (nd < 6 || !pals.some(p => !p.u.soft)) { s.tgt = near; s.goal = { x: near.cx, z: near.cz }; }
      else { s.tgt = null; s.goal = this.behind(s, pals, u.horse ? 7 : 5); }
      return;
    }
    if (o === 'hold') { // stands, but does not sleep through the battle when the fight has passed it by
      s.tgt = near; s.goal = null; s.idle = nd > 13 && pals.some(p => p.eng > .25 && p.o !== 'flank' && !p.flanked) ? (s.idle || 0) + 1 : 0; if (s.idle > 15) { s.o = 'advance'; this.emit('go', { s }); } return;
    }
    s.tgt = this.pick(s, foes); if (s.tgt) s.goal = { x: s.tgt.cx, z: s.tgt.cz };
  }
  /* a friendly squad right in front of me: I have to wait behind it */
  queue(s, pals) {
    if (!s.goal || s.o === 'flank' || s.fall || s.u.kite) return null;
    const dx = s.goal.x - s.cx, dz = s.goal.z - s.cz, d = hyp(dx, dz); if (d < 4) return null;
    for (const p of pals) { const ax = p.cx - s.cx, az = p.cz - s.cz, al = (ax * dx + az * dz) / d; if (al > 1.2 && al < (s.u.horse ? 7.5 : 6) && al < d && Math.abs(ax * dz - az * dx) / d < 3.6 && (p.vx * dx + p.vz * dz) / d < s.u.speed * .9) return p; }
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
    let best = null, bq = 1e9, blind = false; const R = s.range + this.h(s.cx, s.cz) * 1.6;
    for (const e of foes) {
      const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > R) continue;
      let q = d + (e.eng > .2 ? 7 : 0);
      if (s.u.sk === 'arrow') q += (e.u.arm === 'heavy' ? 12 : 0) + (e.t === 'shield' ? 9 : 0) - (e.u.arm === 'none' ? 4 : 0); else q -= e.u.arm === 'heavy' ? 6 : 0;
      if (e.u.cmd) q += 5;
      if (e === s.tgt) q -= 3;
      if (s.u.direct && d > 4 && this.between(s, e, pals, 2.7, 1)) { blind = true; continue; }
      if (q < bq) { bq = q; best = e; }
    }
    if (best) { s.tgt = best; return true; }
    if (blind) { s.st.blind++; if (s.st.blind === 6) this.emit('blind', { s }); }
    return false;
  }
  aimStone(s, foes, pals) {
    if (s.ammo <= 0) return false;
    let best = null, bq = -1e9;
    for (const e of foes) {
      const d = hyp(e.cx - s.cx, e.cz - s.cz); if (d > s.range || d < s.u.minr) continue;
      let q = 0; this.around(e.cx, e.cz, 4.4, m => { q += m.side === s.side ? -2.2 : m.u.beast ? 4 : m.u.horse ? 1.7 : 1; });
      q -= hyp(e.vx, e.vz) * .7; if (e === s.tgt) q += 1.5;
      if (q > bq) { bq = q; best = e; }
    }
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
      if (Math.abs(s.cx) > 22 && ax * s.cx > 0) { ax *= .1; az = (Math.abs(s.cz) > 30 ? -Math.sign(s.cz) : az < 0 ? -1 : 1); }
      if (Math.abs(s.cz) > 34 && az * s.cz > 0) { az *= .1; ax = (Math.abs(s.cx) > 18 ? -Math.sign(s.cx) : ax < 0 ? -1 : 1); }
      s.fall = true; s.goal = { x: clamp(s.cx + ax * 10, -27, 27), z: clamp(s.cz + az * 10, -39, 39) };
    } else if (!s.shoot && s.o !== 'hold') { const t = s.near; s.goal = { x: t.cx, z: t.cz }; }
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
    if (s.state === 'rout' || !s.n || s.u.cmd || s.u.siege) return;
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
      else if (d > .3 && !s.stuck && (lag < 3.4 || s.fall)) { const v = Math.min(u.speed * s.spd * (s.gal > 0 ? 1.4 : 1) * (s.fear ? .7 : 1) * this.drag(s.cx, s.cz, u) * this.pace(s), d / dt); s.ax += dx / d * v * dt; s.az += dz / d * v * dt; }
      if (d > 1.5) want = Math.atan2(dx, dz);
      if (s.fall && !u.horse) want = s.yaw;
    } else if (s.tgt && s.tgt.n && s.nd < 16 || s.shoot && s.tgt) want = Math.atan2(s.tgt.cx - s.cx, s.tgt.cz - s.cz);
    const t = wrapA(want - s.yaw), k = (u.horse ? 2.6 : 1.6) * dt; s.yaw = wrapA(s.yaw + clamp(t, -k, k));
    s.ax = clamp(s.ax, -28.5, 28.5); s.az = clamp(s.az, -44, 44);
  }
  /* foot soldiers of one line wait for the slowest squad beside them, until the enemy is near */
  pace(s) {
    if (!s.u.foot || s.nd < 11 || s.o !== 'advance' || s.u.soft) return 1;
    for (const p of this.sq) if (p.side === s.side && p !== s && p.n && p.r === s.r && p.state === 'ok' && p.o === 'advance' && p.u.foot && !p.u.soft && p.eng < .1 && Math.abs(p.c - s.c) <= 2 && (s.cz - p.cz) * s.fwd > 1.6) return .3;
    return 1;
  }
  drag(x, z, u) { let k = 1; if (inSpot(this.land.marsh, x, z)) k *= u.horse ? .42 : .6; if (inSpot(this.land.wood, x, z)) k *= u.horse || u.beast ? .5 : .85; return k; }

  /* ---------- one man ---------- */
  seek(m, rad, cone) {
    let b = null, bq = rad; const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
    this.around(m.x, m.z, rad, (e, dx, dz) => {
      if (e.side === m.side) return; const d = hyp(dx, dz) || .01; let q = d - e.u.r * .6;
      if (e === m.foe) q -= .5; if (e.s.state === 'rout') q += 2;
      const c = (dx * fx + dz * fz) / d; if (cone && c < .35 && d > 2.4) return; if (c < 0) q += 1;
      if (q < bq) { bq = q; b = e; }
    });
    return b;
  }
  man(m, dt) {
    const s = m.s, u = m.u;
    if (m.dead) { m.dt += dt; if (m.dt > 1.5) m.out = true; return; }
    m.cd -= s.mess > 0 ? dt * .45 : dt; if (m.atk > 0) m.atk -= dt; if (m.fl > 0) m.fl -= dt * 6; if (m.guardT > 0) m.guardT -= dt; if (m.mel > 0) m.mel -= dt; if (m.plough > 0) m.plough -= dt;
    if (m.sk) { m.sk.t -= dt; if (m.sk.t <= 0) { this.q.push(m, m.sk.e, 0); m.sk = null; } }
    m.nx = m.x; m.nz = m.z;
    if (m.kx || m.kz) { m.nx += m.kx * dt; m.nz += m.kz * dt; m.kx *= .87; m.kz *= .87; if (Math.abs(m.kx) + Math.abs(m.kz) < .2) m.kx = m.kz = 0; }
    if (m.stun > 0) { m.stun -= dt; m.vx *= .8; m.vz *= .8; m.mv = 0; m.run = 0; return; }
    const dr = this.drag(m.x, m.z, u);
    let gx = m.x, gz = m.z, sp = u.speed * s.spd * dr * (s.gal > 0 ? 1.4 : 1) * (s.fear ? .7 : 1) * (s.mess > 0 ? .55 : 1), face = null, go = false;

    if (s.state === 'rout') {
      if (s.mad > 0) { // panicking elephant
        s.mad -= dt; gx = m.x + Math.sin(s.madYaw) * 5; gz = m.z + Math.cos(s.madYaw) * 5; sp *= 1.35; go = true;
        if (Math.abs(m.x) > 27) s.madYaw = -s.madYaw;
        if (m.cd <= 0) { m.cd = .7; m.atk = .5; this.around(m.x, m.z, 3.4, (e, dx, dz) => { if (e !== m) this.hit(m, e, 40, 'crush', { knock: 7, wild: 1 }); }); this.emit('stomp', { x: m.x, z: m.z }); }
      } else { gx = m.x + clamp(m.x, -1, 1); gz = -s.fwd * 60; sp *= 1.28; go = true; }
      if (Math.abs(m.z) > F.hl - 1) { m.out = true; m.fled = true; return; }
    } else {
      const shooter = u.range && s.ammo > 0, hold = s.o === 'hold' || s.o === 'reserve' || s.o === 'guard', transit = s.o === 'flank' || s.o === 'lead';
      let rad = shooter ? 2.4 : hold ? u.reach + 3.1 : transit ? (u.horse ? 3.4 : 3.8) : u.beast ? 6 : 5.2;
      if (s.fall) rad = u.horse ? 0 : 1.9;
      if ((this.tick + m.id) % 4 === 0 || m.foe && (m.foe.dead || m.foe.out)) m.foe = rad ? this.seek(m, rad, u.horse && s.eng < .5) : null;
      let e = m.foe; if (e && (e.dead || e.out || e.side === m.side)) e = m.foe = null;
      const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw), sx = s.ax + fz * m.a + fx * m.b, sz = s.az - fx * m.a + fz * m.b;
      if (e && hold && hyp(e.x - sx, e.z - sz) > 5) e = null;
      if (e) {
        const dx = e.x - m.x, dz = e.z - m.z, d = hyp(dx, dz) || .01, rch = u.reach + Math.max(0, u.r - .95) + e.u.r; face = Math.atan2(dx, dz);
        if (u.charge && m.run > 6 && d < rch + .5) this.q.push(m, e, 1);
        if (d <= rch) { m.mel = .9; if (!m.sk && m.cd <= 0) { m.cd = u.every * (.88 + this.R() * .24); m.atk = .5; m.sk = { e, t: .18 }; } if (d < rch * .62 && u.reach > 2) { gx = m.x - dx / d; gz = m.z - dz / d; go = true; sp *= .4; } }
        else { gx = e.x - dx / d * rch * .8; gz = e.z - dz / d * rch * .8; go = true; }
        if (m.plough > 0) { gx = m.x + m.vx; gz = m.z + m.vz; go = true; }
      } else if (shooter && s.shoot && s.tgt && s.tgt.n) {
        face = Math.atan2(s.tgt.cx - m.x, s.tgt.cz - m.z);
        if (m.cd <= 0 && (u.kite || m.mv < 1.2) && (u.kite || !s.fall)) this.fire(m, s);
        gx = sx; gz = sz; go = hyp(gx - m.x, gz - m.z) > .5;
      } else { gx = sx; gz = sz; const d = hyp(gx - m.x, gz - m.z); go = d > .15; if (go) sp = Math.min(sp * 1.3, d * 3.2); if (d < .9) face = s.yaw; }
    }
    let tx = 0, tz = 0;
    if (go) { const dx = gx - m.x, dz = gz - m.z, d = hyp(dx, dz) || 1; tx = dx / d * sp; tz = dz / d * sp; }
    if (tx || tz) { const h0 = this.h(m.x, m.z); if (h0 || this.land.hill) { const g = this.h(m.x + tx * .2, m.z + tz * .2) - h0, k = clamp(1 - g * .8, .65, 1.12); tx *= k; tz *= k; } }
    const ac = Math.min(1, (u.horse ? 3.4 : u.beast ? 2.2 : 9) * dt); m.vx += (tx - m.vx) * ac; m.vz += (tz - m.vz) * ac;
    m.nx += m.vx * dt; m.nz += m.vz * dt; m.mv = hyp(m.vx, m.vz);
    m.ph += m.mv * dt * (u.horse ? 1.25 : u.beast ? 1.1 : 2.5);
    if (m.mv < .5) m.still += dt; else m.still = 0;
    if (u.charge) { if (m.mv > u.speed * .55 && m.mel <= 0 && dr > .7 && !s.fear) m.run += m.mv * dt; else if (m.mv < u.speed * .3) m.run = 0; }
    if (face === null && m.mv > .4) face = Math.atan2(m.vx, m.vz);
    if (face !== null) { const t = wrapA(face - m.yaw), k = (u.horse ? 5 : u.beast ? 2 : 8) * dt; m.yaw = wrapA(m.yaw + clamp(t, -k, k)); }
    m.nx = clamp(m.nx, -F.hw + .5, F.hw - .5); if (s.state !== 'rout') m.nz = clamp(m.nz, -F.hl + 2, F.hl - 2);
  }

  apart() {
    const M = this.men, L = M.length;
    for (let i = 0; i < L; i++) {
      const m = M[this.tick & 1 ? i : L - 1 - i]; if (m.dead || m.out) continue;
      this.around(m.x, m.z, m.u.r + 2.2, (e, dx, dz) => {
        if (e.id <= m.id) return; const min = m.u.r + e.u.r, d = hyp(dx, dz); if (d >= min) return;
        const same = e.side === m.side, run = m.s.state === 'rout' || e.s.state === 'rout' || m.s.fall || e.s.fall;
        let k = (min - d) * (same ? (run ? .1 : .32) : run ? .3 : .85); const ma = m.u.mass * (m.plough > 0 ? 4 : 1), mb = e.u.mass * (e.plough > 0 ? 4 : 1), w = mb / (ma + mb);
        const ux = d > .01 ? dx / d : .7, uz = d > .01 ? dz / d : .7; m.x -= ux * k * w; m.z -= uz * k * w; e.x += ux * k * (1 - w); e.z += uz * k * (1 - w);
      });
    }
  }

  /* ---------- blows ---------- */
  facing(d, x, z) { const dx = x - d.x, dz = z - d.z, l = hyp(dx, dz) || 1; return (Math.sin(d.yaw) * dx + Math.cos(d.yaw) * dz) / l; }
  strike(m, e) {
    const u = m.u;
    if (u.area) {
      const x = m.x + Math.sin(m.yaw) * 1.8, z = m.z + Math.cos(m.yaw) * 1.8; let n = 0;
      this.around(x, z, u.area, q => { if (q.side !== m.side) { n++; this.hit(m, q, u.dmg, u.kind, { knock: 5 }); } });
      this.emit('stomp', { x, z }); return;
    }
    if (!e || e.dead || e.out || hyp(e.x - m.x, e.z - m.z) > (u.reach + Math.max(0, u.r - .95) + e.u.r) * 1.4) return;
    this.hit(m, e, u.dmg, u.kind, { knock: u.cmd ? 4 : 0 });
  }
  impact(m, e) {
    const u = m.u, eu = e.u, f = this.facing(e, m.x, m.z), ready = e.s.o === 'hold' || e.still > .45;
    if (eu.brace && f > .45 && e.stun <= 0) { // ridden into spears
      m.run = 0; m.plough = 0; m.vx *= .1; m.vz *= .1; m.stun = .55; m.kx = -Math.sin(m.yaw) * 4; m.kz = -Math.cos(m.yaw) * 4;
      m.s.st.braced++; this.hit(e, m, eu.brace * (ready ? 1 : .5), 'spike', {}); this.scare(m.s, 5); this.emit('brace', { x: e.x, z: e.z, s: e.s, v: m.s }); e.atk = .5; return;
    }
    if (eu.beast) { m.run = 0; m.vx *= .2; m.vz *= .2; return; }
    const k = clamp(m.run / 13, .5, 1) * (m.s.gal > 0 ? 1.5 : 1) * (m.s.chg || 1) * (this.h(m.x, m.z) - this.h(e.x, e.z) > .8 ? 1.2 : 1);
    m.atk = .5; if (m.plough <= 0) { m.plough = .5; this.emit('charge', { x: e.x, z: e.z, s: m.s, v: e.s }); this.scare(e.s, u.charge / 130 * 3.2); }
    e.s.st.charge++;
    this.hit(m, e, u.charge * k, u.kind, { knock: 9, charge: 1 }); m.run *= .62; m.cd = Math.max(m.cd, .35);
  }
  hit(a, d, base, kind, o) {
    if (d.dead || d.out) return 0;
    const s = d.s, u = d.u, fx = o.fx === undefined ? a.x : o.fx, fz = o.fz === undefined ? a.z : o.fz, c = this.facing(d, fx, fz);
    const pos = c > .25 ? 0 : c > -.5 ? 1 : 2, shot = kind === 'arrow' || kind === 'bolt', st = s.st;
    let v = base * (.86 + this.R() * .28) * (kind === 'spike' ? 1 : ARM[kind][u.arm]);
    if (a && !o.wild && !o.charge && kind !== 'spike' && a.u.vs) for (const k in a.u.vs) if (u.id === k || u[k]) v *= a.u.vs[k];
    if (!shot && kind !== 'stone') v *= pos === 2 ? 1.65 : pos === 1 ? 1.25 : 1;
    if (a && !shot) { const dh = this.h(a.x, a.z) - this.h(d.x, d.z); if (dh > .5) v *= 1.2; else if (dh < -.5) v *= .85; }
    if (a && a.s.inAura && !o.wild) v *= 1.1;
    if (u.foot) { if (s.wall > 0) v *= .45; else if (s.o === 'hold') v *= .8; }
    if (u.soft && !u.siege && !shot && kind !== 'stone') v *= 2; // a bow is no use in a hand fight
    if (s.state === 'rout') v *= 1.2;
    let blk = shot ? u.block[1] : kind === 'stone' || kind === 'spike' ? 0 : u.block[0];
    if (pos === 1) blk *= .45; else if (pos === 2) blk = 0; if (o.charge) blk *= .5; if (a && a.u.breaks) blk *= .35; if (kind === 'bolt') blk *= .82; if (d.stun > 0) blk = 0;
    let stop = this.R() < blk;
    if (shot && !stop) { // behind a wall of big shields, or under trees
      if (s.t !== 'shield' && this.cover(d, fx, fz) && this.R() < .65) { stop = true; }
      else if (inSpot(this.land.wood, d.x, d.z) && this.R() < .55) stop = true;
      if (stop) v = 0;
    } else if (stop) v *= shot ? .06 : .14;
    if (stop) { d.guardT = .35; st.stopped += base; if (this.R() < .4) this.emit('block', { x: d.x, z: d.z, y: 1.2 * u.size }); }
    if (v < .5) return 0;
    if (o.knock && !u.beast && s.wall <= 0) { const dx = d.x - fx, dz = d.z - fz, l = hyp(dx, dz) || 1, k = o.knock / Math.sqrt(u.mass); if (!stop || o.charge) { d.kx += dx / l * k; d.kz += dz / l * k; d.stun = Math.max(d.stun, o.knock > 6 ? .55 : .25); } }
    v = Math.min(v, d.hp + 20); d.hp -= v; d.fl = 1; this.blood = this.t;
    st.took[kind] = (st.took[kind] || 0) + v; if (!st.first) st.first = this.t;
    if (pos === 2 && !shot) st.rear += v; else if (pos === 1 && !shot) st.side += v;
    if (a) { a.s.st.dealt += v; st.from[a.s.id] = (st.from[a.s.id] || 0) + v; }
    if (!stop) this.emit('hit', { x: d.x, z: d.z, y: (u.horse ? 2 : u.beast ? 2.6 : 1.3) * u.size, kind, big: v > 60, pos, side: d.side });
    let fear = v / (s.n0 * (s.u.mate ? U[s.u.mate].hp : s.u.hp)) * 100;
    if (!shot && kind !== 'stone' && !o.charge) { fear *= pos === 2 ? 2 : pos === 1 ? 1.3 : 1; if (pos === 2 && s.state !== 'rout') { st.flanks++; if (st.flanks === 5) this.emit('flanked', { s }); } }
    if (kind === 'stone') fear *= 1.4;
    if (d.hp <= 0) this.kill(d, a, kind);
    this.scare(s, fear);
    return v;
  }
  cover(d, fx, fz) {
    const dx = fx - d.x, dz = fz - d.z, l = hyp(dx, dz) || 1;
    for (const f of this.sq) { if (f.t !== 'shield' || f.side !== d.side || f.n < 3 || f.state === 'rout') continue; const ax = f.cx - d.x, az = f.cz - d.z, al = (ax * dx + az * dz) / l; if (al > .5 && al < 8.5 && Math.abs(ax * dz - az * dx) / l < 3.6) return true; }
    return false;
  }
  kill(d, a, kind) {
    d.dead = true; d.dt = 0; d.s.st.lost++; d.hp = 0;
    if (a) { d.fx = d.x - a.x; d.fz = d.z - a.z; if (a.side !== d.side) { a.s.st.kills++; if (d.u.horse) a.s.st.horseKills++; if (a.s.cour < a.s.cour0) a.s.cour += d.u.soft ? 2.5 : 1; } }
    this.emit('dead', { x: d.x, z: d.z, m: d, kind });
    const s = d.s;
    if (d === s.lead && (s.u.cmd || s.t === 'banner')) {
      this.emit(s.u.cmd ? 'fallen' : 'flagdown', { s });
      for (const f of this.sq) if (f.side === s.side && f !== s && f.n && (s.u.cmd || hyp(f.cx - s.cx, f.cz - s.cz) < 13)) this.scare(f, s.u.cmd ? 20 : 9);
      if (s.u.cmd) { this.side[s.side].fallen = this.t; s.u = Object.assign({}, s.u, { cmd: 0, aura: 0 }); s.cour = 25; }
    }
  }

  /* ---------- arrows, bolts, stones ---------- */
  fire(m, s) {
    const u = m.u, tg = s.tgt; let e = null; for (let i = 0; i < 4 && !e; i++) { const q = tg.men[this.R() * tg.men.length | 0]; if (!q.dead && !q.out) e = q; } if (!e) return;
    m.cd = u.load * (.9 + this.R() * .2) * (s.thr ? 1.6 : 1); m.atk = .5; s.ammo -= 1 / s.n0;
    const d = hyp(e.x - m.x, e.z - m.z), T = d / u.pv, g = () => (this.R() + this.R() + this.R() - 1.5) * 1.15, sc = u.acc * (.45 + d * .045) * (s.thr ? 1.7 : 1);
    const x1 = e.x + e.vx * T * .85 + g() * sc, z1 = e.z + e.vz * T * .85 + g() * sc, y0 = this.h(m.x, m.z) + (u.horse ? 2.6 : u.siege ? 4 : 1.5 * u.size);
    this.pr.push({ k: u.sk, side: m.side, a: m, x0: m.x, z0: m.z, y0, x1, z1, y1: this.h(x1, z1) + (u.siege ? .2 : .9), t: 0, T, arc: d * u.arc, dmg: u.shot, sp: u.splash || 0 });
    this.emit('shoot', { x: m.x, z: m.z, y: y0, kind: u.sk });
  }
  fly(dt) {
    for (let i = this.pr.length - 1; i >= 0; i--) {
      const p = this.pr[i]; p.t += dt; if (p.t < p.T) continue; this.pr.splice(i, 1);
      if (p.sp) {
        let n = 0; this.around(p.x1, p.z1, p.sp, (e, dx, dz) => { const d = hyp(dx, dz); n++; if (e.side !== p.side) e.s.st.stone++; this.hit(p.a, e, p.dmg * (1 - d / p.sp * .55), 'stone', { fx: p.x1, fz: p.z1, knock: 8, wild: 1 }); });
        this.emit('boom', { x: p.x1, z: p.z1, n }); continue;
      }
      let b = null, bq = 9; this.around(p.x1, p.z1, 2.6, (e, dx, dz) => { if (e.side === p.side) return; const q = hyp(dx, dz) - e.u.r; if (q < .42 && q < bq) { bq = q; b = e; } });
      if (b) this.hit(p.a, b, p.dmg, p.k, { fx: p.x0, fz: p.z0 }); else this.emit('stick', { x: p.x1, z: p.z1, dx: p.x1 - p.x0, dz: p.z1 - p.z0, k: p.k });
    }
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
      r.t += dt; while (r.n < 84 && r.n < r.t * 28) { r.n++; const a = this.R() * 6.283, d = Math.sqrt(this.R()) * 6.8, x1 = r.x + Math.cos(a) * d, z1 = r.z + Math.sin(a) * d, zz = r.side ? -1 : 1; this.pr.push({ k: 'arrow', side: r.side, a: r.a, x0: x1 + (this.R() - .5) * 6, z0: z1 + zz * 22, y0: 34, x1, z1, y1: this.h(x1, z1) + .9, t: 0, T: .75, arc: 0, dmg: 40, sp: 0 }); }
    }
    this.rains = this.rains.filter(r => r.n < 84);
    for (const sd of [0, 1]) {
      const p = this.side[sd]; if (p.cd > 0) p.cd -= dt; if (!p.auto || !this.ready(sd) || this.tick % 12) continue;
      const mine = this.sq.filter(s => s.side === sd && s.n && s.state !== 'rout' && !s.u.cmd), eng = mine.filter(s => s.eng > .2).length;
      if (p.skill === 'rally') { const run = this.sq.filter(s => s.side === sd && s.n && s.state === 'rout' && !s.u.beast).length, low = mine.filter(s => s.cour < s.cour0 * .4).length; if (run >= 2 || run + low >= 3 || run && this.t > 40) this.skill(sd); }
      if (p.skill === 'wall' && mine.filter(s => s.u.foot && s.eng > .25).length >= Math.min(3, mine.length)) this.skill(sd);
      if (p.skill === 'gallop' && mine.some(s => s.u.horse && s.nd < 17 && s.eng < .3) && this.t > 3) this.skill(sd);
      if (p.skill === 'rain' && this.cluster(sd).q >= 9) this.skill(sd);
    }
    // the computer sends its reserves when the lines are locked
    if (this.tick % 15 === 0) for (const sd of [0, 1]) if (this.side[sd].auto) { const locked = this.sq.some(s => s.side === sd && s.eng > .4) ; if (locked) { this.side[sd].lockT = this.side[sd].lockT || this.t; if (this.t - this.side[sd].lockT > 4) for (const s of this.sq) if (s.side === sd) this.release(s); } }
  }

  check() {
    if (this.over) return;
    const up = [0, 1].map(sd => this.sq.some(s => s.side === sd && s.n > 0 && s.state !== 'rout'));
    if (!up[0] || !up[1]) { this.end(up[0] ? 0 : up[1] ? 1 : this.power(0) >= this.power(1) ? 0 : 1); return; }
    // an army that is clearly beaten leaves the field instead of dying to the last man
    const pw = [this.power(0), this.power(1)];
    for (const sd of [0, 1]) if (this.t > 8 && pw[sd] < this.start[sd] * .22 && pw[1 - sd] > pw[sd] * 2.4) { this.emit('collapse', { side: sd }); for (const s of this.sq) if (s.side === sd && s.n && s.state !== 'rout') { s.state = 'rout'; s.routT = 0; s.shoot = false; s.rallied = 9; } this.end(1 - sd); return; }
    // both sides waiting: patience runs out
    if (this.t - this.blood > 22) { this.blood = this.t; this.emit('patience', {}); for (const s of this.sq) if (s.n && s.state !== 'rout') { if (!s.u.siege) s.o = 'advance'; if (s.u.kite) s.ammo = 0; } }
    if (this.t > 170) { const a = this.power(0) / this.start[0], b = this.power(1) / this.start[1]; this.end(a >= b ? 0 : 1, true); }
  }
  end(win, late) { this.over = { win, t: this.t, late: !!late }; this.emit('end', { win }); }
}
