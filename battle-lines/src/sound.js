/* ================= SOUND =================
   Real recordings of steel, bows, horses and men: cut and layered by audio/make.py, see audio/CREDITS.md. No music, no instruments.
   Two kinds. Single sounds: something happens on the field and you hear it where it happens. Beds: long sounds that go round
   without a seam, as loud as the number of men who fight, run or ride at that moment. */
const MIX = { // loudness of single sounds and beds, and how long a group of sounds takes a breath (seconds)
  g: { clash: 2, cut: .42, stab: .5, shield: .36, arrowhit: .3, arrowdirt: .25, rain: .32, bow: .6, volley: .95, xbow: .6, throw: .6, sling: .6, fall: .95, roar: 1.65, crash: 1.25, quake: .8, neigh: .9, thunder: .8, drg_roar: 3, drg_call: 2.2, drg_fire: 2.1, drg_wing: 1.5, drg_slam: 2.1, solo_draw: 2, solo_dash: 1.7, solo_cut: 2, solo_sheath: 2.1 },
  gap: { arms: .42, land: .85, bows: .75, throws: .45, powder: .14, men: .66, horse: .8, charge: .32, weight: .35, wood: .4, calls: .9, smoke: .5, blades: .07 },
  bed: { few: .35, many: 1, men: .8, feet: .19, hooves: .54, field: .22, wet: .32, gale: .3, blaze: .6 }, top: .42, make: .95
};
const snd = {
  x: null, on: true, map: null, one: null, two: null, v: [], q: {}, pick: {}, bed: {}, heat: 0, tk: 0, S: null,

  /* ---------- the recordings ---------- */
  /* called by the last script of the page, when they have arrived */
  data(map, a, b) { this.map = map; this.raw = [a, b]; const c = document.currentScript; if (c) c.remove(); setTimeout(() => this.open(), 80); },
  open() {
    const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!this.raw || !O) return; const raw = this.raw; this.raw = null;
    const bytes = s => { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; };
    let c; try { c = new O(1, 1, 32000); } catch { c = new O(1, 1, 44100); }
    const read = s => new Promise((ok, no) => { const p = c.decodeAudioData(bytes(s), ok, no); if (p && p.catch) p.catch(no); });
    // every phone's decoder begins a little earlier or later: a mark at the start tells how much
    const off = b => { const d = b.getChannelData(0), n = b.sampleRate * .24 | 0; let i = 0, m = 0; for (let k = 0; k < n; k++) { const v = Math.abs(d[k]); if (v > m) { m = v; i = k; } } return m > .3 ? i / b.sampleRate - this.map.mark : 0; };
    read(raw[0]).then(b => { this.o1 = off(b); this.one = b; return read(raw[1]); }).then(b => { this.o2 = off(b); this.two = b; }).catch(() => { this.bad = 1; });
  },

  /* ---------- waking up ---------- */
  /* Called on every tap. Three iPhone traps: (1) the silent switch mutes web sounds unless the page says it is a player,
     (2) after a call or another app the sound engine is "interrupted", not "suspended", (3) sometimes it never comes back and has to be made again */
  wake() {
    if (!this.on) { this.sleep(); return; }
    try {
      if (navigator.audioSession) { if (navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } else this.loud();
      if (!this.x || this.x.state === 'closed') this.make(); const x = this.x;
      if (x.state !== 'running') { const p = x.resume(); if (p && p.catch) p.catch(() => { }); clearTimeout(this.w); this.w = setTimeout(() => { if (this.on && this.x === x && x.state !== 'running') { this.stale = 1; } }, 700); if (this.stale) { this.stale = 0; try { x.close(); } catch { } this.make(); this.x.resume(); } }
    } catch { this.bad = 1; }
  },
  make(x) {
    if (!x) { const A = window.AudioContext || window.webkitAudioContext; x = new A(); } this.x = x; this.v = []; this.q = {}; this.bed = {}; this.sl = false;
    const gain = v => { const g = x.createGain(); g.gain.value = v; return g; }, filt = (t, f) => { const q = x.createBiquadFilter(); q.type = t; q.frequency.value = f; return q; };
    this.fx = gain(1); this.beds = gain(1); this.slow = filt('lowpass', 19000); this.slow.Q.value = .4; this.top = gain(MIX.top);
    const hp = filt('highpass', 95), e = filt('peaking', 2300), c = x.createDynamicsCompressor(), m = gain(MIX.make), l = x.createDynamicsCompressor(); e.Q.value = .6; e.gain.value = 1; // a phone's small speaker has no depth: leave that out, and use the room for what it can play
    c.threshold.value = -20; c.knee.value = 14; c.ratio.value = 3; c.attack.value = .008; c.release.value = .2; l.threshold.value = -4; l.knee.value = 0; l.ratio.value = 20; l.attack.value = .001; l.release.value = .08;
    this.end = l; this.fx.connect(this.slow); this.beds.connect(this.slow); this.slow.connect(this.top); let a = this.top; for (const b of [hp, e, c, m, l, this.lvl = gain(this.level()), x.destination]) { a.connect(b); a = b; }
  },
  /* older iPhones: a silent clip that plays in a loop does the same as "I am a player" */
  loud() { if (this.el || !/iP(hone|ad|od)/.test(navigator.userAgent)) return; const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); const a = this.el = document.createElement('audio'); a.loop = true; a.setAttribute('playsinline', ''); a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); const p = a.play(); if (p && p.catch) p.catch(() => { this.el = null; }); },
  /* the player's own loudness, 1 to 10. A video of the film is recorded before it, always at full */
  vol: 5, level() { return Math.pow(this.vol / 10, 1.5); },
  setVol(v) { this.vol = v; if (this.x && this.lvl) this.lvl.gain.setTargetAtTime(this.level(), this.x.currentTime, .03); },
  /* the sound of the field for a video of the film */
  tap() { if (!this.ready() || !this.x.createMediaStreamDestination) return []; if (!this.out || this.out.context !== this.x) { this.out = this.x.createMediaStreamDestination(); this.end.connect(this.out); } return this.out.stream.getAudioTracks(); },
  /* sound off, or the game is out of sight: silence, and another app may play again */
  sleep() { try { if (this.el) { this.el.pause(); this.el = null; } if (this.x && this.x.state === 'running') this.x.suspend(); if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { } },

  /* ---------- single sounds ---------- */
  ready() { return this.on && this.x && this.x.state === 'running' && this.one; },
  /* how loud and how far left or right a place on the field is */
  where(x, z) { const S = this.S, C = S && S.C; if (!C || z === undefined) return [1, 0]; const d = Math.hypot(C.eye[0] - x, C.eye[1], C.eye[2] - z), p = S.px(x, 1, z); return [clamp(Math.pow(S.cam.d / d, 1.4) * clamp(62 / S.cam.d, .85, 1.4), .3, 1.5), p[2] > 0 ? clamp(p[0] / S.w * 2 - 1, -1, 1) * .7 : 0]; },
  /* k: which recording. o: place x, z; loudness g; speed r; at = seconds from now; ui = a button, not the field */
  hit(k, o = {}) {
    const L = this.map && this.map.one[k]; if (!L || !this.ready()) return false; const x = this.x, now = x.currentTime, t = now + (o.at || 0); let g = (o.g || 1) * (MIX.g[k] === undefined ? 1 : MIX.g[k]), pan = 0; if (o.x !== undefined) { const q = this.where(o.x, o.z); g *= o.must ? clamp(q[0], .85, 1.2) : q[0]; pan = q[1]; }
    this.v = this.v.filter(e => e > now); if (!o.ui && !o.must && (this.v.length > 26 || this.v.length > 16 && g < .4)) return false; let i = Math.random() * L.length | 0; if (i === this.pick[k] && L.length > 1) i = (i + 1) % L.length; this.pick[k] = i;
    const s = x.createBufferSource(), v = x.createGain(), r = (o.r || 1) * (1 + (Math.random() - .5) * .12); s.buffer = this.one; s.playbackRate.value = r; v.gain.value = g * (o.must ? 1 : .7 + Math.random() * .6); s.connect(v); let e = v; if (pan && x.createStereoPanner) { e = x.createStereoPanner(); e.pan.value = pan; v.connect(e); } e.connect(o.ui || o.must ? this.top : this.fx);
    this.v.push(t + L[i][1] / r); s.onended = () => e.disconnect(); s.start(t, Math.max(0, L[i][0] + this.o1 - .003), L[i][1] + .02); return true;
  },
  /* when he opens his mouth, everybody else falls silent for a moment */
  hush(T, v = .22) { const now = this.x.currentTime; for (const g of [this.fx.gain, this.beds.gain]) { g.cancelScheduledValues(now); g.setTargetAtTime(v, now, .035); g.setTargetAtTime(1, now + T, .45); } },
  /* A battle is not a machine: of all that happens at once you only make out the nearest. Every group of sounds takes a breath
     of uneven length after each one, and what happened meanwhile makes the next one louder (or turns arrows into a volley) */
  group(n, k, o) {
    const now = this.x.currentTime, q = this.q[n] || (this.q[n] = { t: 0, n: 0 }); q.n++; if (now < q.t) return false; const c = q.n; q.n = 0; q.t = now + MIX.gap[n] * (.55 + Math.random() * 1.1); if (typeof k === 'function') k = k(c); return this.hit(k, Object.assign(o, { g: (o.g || 1) * Math.min(1.35, .8 + c * .05) }));
  },
  /* buttons and messages. late: the sound was switched on this very moment, try again until it is awake */
  play(k, late) {
    if (!this.on) return; if (!this.ready()) { late = late === true || late === 1 ? 12 : late || 0; if (late > 1) setTimeout(() => this.play(k, late - 1), 150); return; }
    const [n, g, r] = { tap: ['tap', 5], place: ['place', 1.5], no: ['no', 1.3], steps: ['place', 1.2, .92], win: ['cheer', 1.9], lose: ['lost', 1.7], shout: ['order', 1.7], roar: ['roar', 1.1], ready: ['ready', 1.7] }[k] || [k, 1]; this.hit(n, { g, r, ui: 1 });
  },

  /* ---------- what happens on the field ---------- */
  hear(list) {
    if (!this.ready()) return; const R = Math.random;
    for (const e of list) {
      const s = e.s, p = e.x === undefined ? s ? [s.cx, s.cz] : [0, 0] : [e.x, e.z], o = (g, r, at) => ({ x: p[0], z: p[1], g, r, at }), h = (k, g = 1, r = 1, at = 0) => this.hit(k, o(g, r, at)), q = (n, k, g = 1, r = 1) => this.group(n, k, o(g, r));
      switch (e.k) {
        case 'hit': { const b = e.big ? 1.2 : 1, u = e.kind; if (u === 'cut') q('arms', R() < .45 ? 'clash' : 'cut', b); else if (u === 'pierce' || u === 'spike') q('arms', R() < .25 ? 'clash' : 'stab', b); else if (u === 'crush') { if (e.big) q('weight', 'quake', .9); q('arms', 'shield', b); } else if (u === 'ball') q('land', 'arrowhit', 1, .8); else if (u !== 'rkt' && u !== 'stone') q('land', c => c > 4 ? 'rain' : 'arrowhit', u === 'pebble' ? .7 : 1); break; }
        case 'block': if (e.shot) q('land', c => c > 4 ? 'rain' : 'arrowhit', .9, 1.05); else q('arms', R() < (e.board ? .55 : .15) ? 'shield' : 'clash'); break;
        case 'stick': q('land', c => c > 4 ? 'rain' : 'arrowdirt', .8); break;
        case 'shoot': { const u = e.kind; if (u === 'stone') h('fling', 1.1); else if (u === 'ball') q('powder', 'gun', 1.1); else if (u === 'bolt') q('bows', c => c > 5 ? 'volley' : 'xbow', .9, .92); else if (u === 'jav' || u === 'pot') q('throws', 'throw'); else if (u === 'pebble') q('throws', 'sling'); else q('bows', c => c > 3 ? 'volley' : 'bow'); break; }
        case 'dead': { const u = e.m.u; if (u.beast) { h('trumpet', 1.3); h('quake', 1.2, .8, .6); this.heat += .2; } else if (u.horse) { if (R() < .5) q('horse', 'neigh', .9, .95); else q('men', 'fall', .8); } else if (u.siege || u.fort) h('crack', 1.2); else if (R() < .7) q('men', 'fall'); break; }
        case 'charge': q('charge', 'crash', 1.2); this.heat = Math.min(1, this.heat + .2); break;
        case 'brace': q('charge', 'crash', 1.1); q('wood', 'crack', .9); q('horse', 'neigh', .9); break;
        case 'crash': q('charge', 'crash'); q('wood', 'crack', .9); break;
        case 'staked': q('wood', 'crack', 1.2); q('horse', 'neigh', 1.1); break;
        case 'rout': q('calls', 'panic'); this.heat = Math.min(1, this.heat + .3); break;
        case 'gate': if (e.w === 'hit') q('wood', 'crack', .8); else { h('crack', e.w === 'open' ? .7 : 1.4); if (e.w === 'down') h('quake', 1, .9, .1); } break;
        case 'breach': h('quake', 1.4); h('crack', 1.1); this.heat = Math.min(1, this.heat + .3); break;
        case 'mind': q('calls', 'order'); break;
        case 'help': case 'go': case 'turned': case 'rally': case 'patience': case 'pull': case 'swap': case 'aim': case 'pulled': q('calls', 'order'); break;
        case 'spring': case 'fright': h('order', 1.15); q('steps2', 'throw'); break; case 'getoff': q('calls', 'order'); h('throw', .8, .8); break; case 'skewer': if (e.n) h('crack', .7, 1.2); break;
        case 'feint': h('order', 1.1); h('order', 1, .95, .36); break;
        case 'mad': h('trumpet', 1.4); break;
        case 'stink': q('horse', 'neigh'); break;
        case 'jump': s.u.beast ? q('horse', 'trumpet', 1.2) : q('horse', 'neigh'); break;
        case 'stomp': q('weight', 'quake', 1.1); break;
        case 'boom': h('boom', 1.25); break;
        case 'fallen': h('panic', 1.1); h('fall', 1.2, .9); break;
        case 'flagdown': q('calls', 'panic', .7); break;
        case 'flames': q('smoke', 'smoke', .9); break;
        case 'salvo': for (let i = 0; i < 4; i++) h('rocket', 1, 1, i * .42 + .001); break;
        case 'pop': q('powder', 'cracker', .9); break;
        case 'collapse': h('panic', 1.2); break;
        case 'dragon': {
          const w = e.w, m = (k, g, r = 1, at = 0) => this.hit(k, { x: p[0], z: p[1], g, r, at, must: 1 });
          if (w === 'roar') { const big = e.big || e.last; this.hush(big ? 2.3 : 1.3); m(big ? 'drg_roar' : 'drg_call', big ? 1.15 : 1); if (e.big) { h('panic', 1.5, 1, 2.2); this.heat = 1; } }
          else if (w === 'off') m('drg_wing', 1.7, .78); else if (w === 'flap') m('drg_wing', 1, .9);
          else if (w === 'breath') { this.hush(1.6, .4); m('drg_fire', 1.25, 1, .08); m('drg_call', .5, .82); q('calls', 'panic', 1.2); }
          else if (w === 'slam') { this.hush(.7, .45); m('drg_slam', 1.3); h('panic', 1.2, 1, .25); this.heat = 1; } else if (w === 'sweep') { m('drg_wing', 1.9, .68); m('drg_slam', .55, 1.2, .07); } else if (w === 'land') m('drg_slam', .7, .85);
          break; }
        case 'blade': {
          const w = e.w, m = (k, g, r = 1, at = 0) => this.hit(k, { x: p[0], z: p[1], g, r, at, must: 1 });
          if (w === 'draw') { this.hush(1.4, .25); m('solo_draw', 1.2, .96); } else if (w === 'dash') m('solo_dash', e.first ? 1.4 : 1.1, e.first ? .86 : 1); else if (w === 'cut') m('solo_dash', .85, 1.02 + R() * .2);
          else if (w === 'fall') { if (e.big) { q('blades', 'solo_cut', 1.3); q('charge', 'crash', 1.5); } else m('solo_cut', 1.05); q('men', 'fall', 1.3); this.heat = 1; }
          else if (w === 'leap') { m('solo_dash', 1.1, .66); h('panic', 1.1, 1, .3); } else if (w === 'dive') m('solo_dash', 1.4, .84); else if (w === 'land') { this.hush(.7, .4); m('drg_slam', 1.35, 1.02); m('solo_cut', .8, .8, .03); q('charge', 'crash', 1.2); }
          else if (w === 'strike') { m('solo_cut', .62, .95 + R() * .12); q('men', 'fall', 1); } else if (w === 'parry') q('arms', 'clash', 1);
          else if (w === 'gone') { this.hush(3.6, .16); m('solo_dash', 1.1, .72); } else if (w === 'slide') m('solo_sheath', .7, 1.12); else if (w === 'sheath') { this.hush(.45, .08); m('solo_sheath', 1.6, .92); }
          break; }
        case 'blaze': q('smoke', 'smoke', 1.1, .8); break;
        case 'wreck': h('crack', 1.5, .8); h('boom', .8, .8, .05); break;
      }
    }
  },
  /* the beds follow the battle. o: scr, paused, slow (time nearly stands still) */
  frame(dt, B, S, o) {
    this.S = S; if ((this.tk -= dt) > 0) return; this.tk = .11; if (!this.ready() || !this.two) return; const now = this.x.currentTime, K = MIX.bed, T = { few: 0, many: 0, men: 0, feet: 0, hooves: 0, field: 0, wet: 0, gale: 0, blaze: 0 }, P = {};
    if (B !== this.B) { this.B = B; this.heat = this.el = 0; } this.heat *= .945; const live = !o.paused;
    if (live && (o.scr === 'battle' || o.scr === 'deploy') && (S.ln === 'meadow' || S.ln === 'autumn' || S.ln === 'steppe')) T.field = K.field * (o.scr === 'battle' ? .4 : 1); // wind and birds while you think
    const out = live && (o.scr === 'battle' || o.scr === 'deploy'); if (out && S.lk && S.lk.wet) { T.wet = K.wet; if (now > (this.bolt || 0)) { if (this.bolt) this.hit('thunder', { g: .55 + Math.random() * .45, r: .95 }); this.bolt = now + (this.bolt ? 16 + Math.random() * 22 : 5); } } else this.bolt = 0;
    if (out && B && B.wind) { T.gale = K.gale * (.75 + .25 * Math.sin(now * .37) + .2 * Math.sin(now * .9 + 2)); T.field = 0; }
    if (live && o.scr === 'battle' && B && B.flames.length) { let n = 0, a = 0; for (const f of B.flames) { const [g, p] = this.where(f.x, f.z), k = g * clamp(f.T - f.t, 0, 1) * (f.w ? 1.6 : 1); n += k; a += k * p; } T.blaze = K.blaze * Math.pow(Math.min(1, n / 12), .6); P.blaze = n ? a / n : 0; } // the ground burns
    if (live && o.scr === 'battle' && B) {
      let F = 0, W = 0, H = 0, f = 0, w = 0, h = 0, big = null; for (const m of B.men) { if (m.dead || m.out) continue; const u = m.u, mv = m.mv || 0; if (!(m.mel > 0) && mv < 1.2) continue; const [g, p] = this.where(m.x, m.z); if (m.mel > 0) { F += g; f += g * p; } if (mv < 1.2) continue; if (u.beast) big = m; else if (u.horse) { const k = g * Math.min(1, mv / 6); H += k; h += k * p; } else { const k = g * Math.min(1, mv / 3.4); W += k; w += k * p; } }
      for (const s of B.sq) if (!s.cry && s.n > 2 && s.nd < 13 && s.state === 'ok' && !s.u.soft && !s.u.siege && !s.u.beast && s.o !== 'hold' && Math.hypot(s.vx || 0, s.vz || 0) > 1) { s.cry = 1; this.group('calls', 'roar', { x: s.cx, z: s.cz, r: s.side ? .96 : 1.04 }); this.heat = Math.min(1, this.heat + .3); } // the lines shout before they meet
      if (big && (this.el -= .11) <= 0) { this.el = .5; this.hit('quake', { x: big.x, z: big.z, g: .42, r: .85 }); }
      const over = B.over ? .35 : 1; T.few = Math.min(1, F / 7) * (1 - .55 * clamp((F - 14) / 30, 0, 1)) * K.few * over; T.many = Math.pow(clamp((F - 4) / 34, 0, 1), .75) * K.many * over; T.men = (.5 * Math.min(1, F / 34) + .6 * this.heat) * K.men * (B.over ? .6 : 1); T.feet = K.feet * Math.pow(Math.min(1, W / 34), .65); T.hooves = K.hooves * Math.pow(Math.min(1, H / 11), .6);
      const tide = .72 + .28 * Math.sin(now * .83) * Math.sin(now * .31 + 1.7) + .16 * Math.sin(now * 2.1 + .6); T.many *= tide; T.men *= 1.45 - .75 * tide; P.few = P.many = F ? f / F : 0; // shouting swells and falls, it is never one even noise
      P.feet = W ? w / W : 0; P.hooves = H ? h / H : 0;
    }
    if (!Object.keys(this.bed).length) { if (!Object.values(T).some(v => v > 0)) return; for (const k in this.map.loop) { const [a, l] = this.map.loop[k], g = this.x.createGain(), p = this.x.createStereoPanner ? this.x.createStereoPanner() : null; g.gain.value = 0; if (p) { g.connect(p); p.connect(this.beds); } else g.connect(this.beds); for (const r of k === 'many' || k === 'men' || k === 'blaze' ? [1, .94] : [1]) { const s = this.x.createBufferSource(); s.buffer = this.two; s.loop = true; s.loopStart = a + this.o2; s.loopEnd = a + this.o2 + l; s.playbackRate.value = r; s.connect(g); s.start(now, a + this.o2 + Math.random() * l * .9); } this.bed[k] = { g, p, v: 0 }; } } // the crowd goes round twice at different speeds, so it never repeats itself
    for (const k in this.bed) { const b = this.bed[k], v = T[k] || 0; if (Math.abs(v - b.v) > .004 || v === 0 && b.v) { b.g.gain.setTargetAtTime(v, now, v > b.v ? .12 : .3); b.v = v; } if (b.p && P[k] !== undefined) b.p.pan.setTargetAtTime(P[k], now, .3); }
    const sl = !!o.slow && live; if (sl !== this.sl) { this.sl = sl; this.slow.frequency.setTargetAtTime(sl ? 900 : 19000, now, .06); this.beds.gain.setTargetAtTime(sl ? .55 : 1, now, .1); }
  },
  /* no battle on the screen */
  rest() { if (!this.x || !this.two) return; for (const k in this.bed) { const b = this.bed[k]; if (b.v) { b.v = 0; b.g.gain.setTargetAtTime(0, this.x.currentTime, .2); } } }
};
