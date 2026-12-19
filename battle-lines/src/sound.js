/* ================= SOUND =================
   Short noises made on the spot: steel, arrows, hooves, stones, shouts. No music and no instruments. */
const snd = {
  x: null, on: true, t: {}, live: 0,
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
    if (!x) { const A = window.AudioContext || window.webkitAudioContext; x = new A(); } this.x = x; this.live = 0; this.t = {}; const n = x.sampleRate, b = this.nb = x.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // small speakers cannot play the deepest part: cut it, and use the room for what can be heard
    const hp = this.out = x.createBiquadFilter(), c = x.createDynamicsCompressor(), g = x.createGain(); hp.type = 'highpass'; hp.frequency.value = 55; g.gain.value = 8; c.threshold.value = -20; c.knee.value = 12; c.ratio.value = 9; c.attack.value = .002; c.release.value = .12; hp.connect(g); g.connect(c); c.connect(x.destination);
  },
  /* older iPhones: a silent clip that plays in a loop does the same as "I am a player" */
  loud() { if (this.el || !/iP(hone|ad|od)/.test(navigator.userAgent)) return; const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); const a = this.el = document.createElement('audio'); a.loop = true; a.setAttribute('playsinline', ''); a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); const p = a.play(); if (p && p.catch) p.catch(() => { this.el = null; }); },
  /* sound off: let the music of another app play again */
  sleep() { try { if (this.el) { this.el.pause(); this.el = null; } if (this.x && this.x.state === 'running') this.x.suspend(); if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { } },
  noise(f0, f1, q, dur, g, type = 'bandpass', at = 0) { const x = this.x, t = x.currentTime + at, s = x.createBufferSource(), f = x.createBiquadFilter(), v = x.createGain(); s.buffer = this.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + Math.min(.02, dur * .2)); v.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(f); f.connect(v); v.connect(this.out); s.start(t, Math.random() * .7); s.stop(t + dur + .02); this.hold(dur + at); },
  tone(f0, f1, dur, g, type = 'sine', at = 0) { const x = this.x, t = x.currentTime + at, o = x.createOscillator(), v = x.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0006, t + dur); o.connect(v); v.connect(this.out); o.start(t); o.stop(t + dur + .02); this.hold(dur + at); },
  hold(d) { this.live++; setTimeout(() => this.live--, d * 1000 + 40); },
  play(k, late) {
    if (!this.on || !this.x) return; if (this.x.state !== 'running') { if (late && this.x.state !== 'closed') setTimeout(() => this.play(k), 160); return; } if (this.live > 26) return; const now = this.x.currentTime, gap = { clash: .055, ting: .07, tok: .05, twang: .05, slam: .09, thud: .12, boom: .12, rout: .5, snap: .06, bang: .05, pop: .045, whoof: .1, whoosh: .12, throw: .05, neigh: .5 }[k] || .03; if (now - (this.t[k] || 0) < gap) return; this.t[k] = now; const r = Math.random();
    switch (k) {
      case 'clash': this.noise(3200 + r * 2200, 2400, 1.4, .07, .1); this.tone(1700 + r * 1500, 1500 + r * 1200, .13, .03, 'triangle'); break;
      case 'ting': this.tone(2500 + r * 900, 2400 + r * 800, .16, .035); break;
      case 'tok': this.noise(700, 300, .8, .06, .13, 'lowpass'); break;
      case 'twang': this.noise(1500 + r * 600, 420, 1.1, .13, .045); break;
      case 'snap': this.noise(2600, 900, .7, .05, .09); this.tone(380, 120, .06, .07, 'triangle'); break;
      case 'bang': this.noise(1500, 140, .5, .24, .34, 'lowpass'); this.tone(150, 40, .13, .26); this.noise(5200, 1800, .6, .04, .16); break;
      case 'pop': this.noise(1900 + r * 1400, 380, .7, .09, .12); break;
      case 'whoosh': this.noise(900 + r * 400, 4200, .9, .5, .13); this.noise(380, 1200, .7, .42, .1); break;
      case 'whoof': this.noise(240, 1300, .6, .34, .2, 'lowpass'); this.noise(2600, 1200, .5, .5, .035); break;
      case 'throw': this.noise(700 + r * 300, 1700, 1.3, .1, .05); break;
      case 'neigh': for (let i = 0; i < 4; i++) this.tone(980 - i * 110 + r * 60, 820 - i * 110, .09, .045, 'sawtooth', i * .075); break;
      case 'fling': this.noise(260, 900, 1.2, .34, .16); this.tone(90, 60, .2, .14); break;
      case 'slam': this.tone(190, 70, .18, .26); this.noise(1300, 320, .6, .13, .2, 'lowpass'); break;
      case 'thud': this.tone(150, 62, .24, .34); this.noise(520, 160, .6, .14, .16, 'lowpass'); break;
      case 'boom': this.noise(1500, 140, .5, .6, .42, 'lowpass'); this.tone(140, 48, .5, .36); break;
      case 'rout': case 'shout': this.noise(620, 480, 3, .42, .16); this.noise(1150, 900, 4, .34, .08); break;
      case 'roar': this.tone(96, 52, .8, .12, 'sawtooth'); this.noise(500, 260, 1.4, .8, .22); break;
      case 'ready': for (let i = 0; i < 4; i++) { this.noise(3600 + r * 900, 2400, 1.4, .09, .2, 'bandpass', i * .13); this.noise(900, 300, .7, .07, .2, 'lowpass', i * .13); } this.noise(640, 520, 3, .5, .3, 'bandpass', .5); this.noise(1200, 950, 4, .42, .16, 'bandpass', .5); break; // shields and a shout: you hear at once that the sound works
      case 'back': for (const at of [0, .28]) { this.noise(820, 560, 3, .24, .26, 'bandpass', at); this.noise(1500, 1050, 4, .2, .14, 'bandpass', at); } this.noise(500, 240, .8, .7, .12, 'lowpass', .3); break;
      case 'tap': this.tone(620, 520, .045, .05, 'triangle'); break;
      case 'place': this.tone(170, 80, .1, .22); this.noise(1300, 400, .7, .06, .07); break;
      case 'no': this.tone(150, 110, .12, .12, 'triangle'); break;
      case 'go': this.noise(300, 2600, 1, .3, .12); this.tone(120, 40, .3, .34, 'sine', .28); this.noise(800, 120, .5, .3, .24, 'lowpass', .28); break;
      case 'win': for (let i = 0; i < 4; i++) { this.noise(850 + i * 190, 900 + i * 150, 2.2, 1.5, .08, 'bandpass', i * .07); } break;
      case 'lose': this.noise(500, 120, .7, 1.1, .16, 'lowpass'); this.tone(90, 40, .9, .16); break;
    }
  }
};
