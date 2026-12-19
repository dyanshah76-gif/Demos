/* ================= SOUND =================
   Short noises made on the spot: steel, arrows, hooves, stones. No music. */
const snd = {
  x: null, on: true, t: {}, live: 0,
  wake() { if (!this.on) return; try { if (!this.x) { const A = window.AudioContext || window.webkitAudioContext; this.x = new A(); const n = this.x.sampleRate, b = this.nb = this.x.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.out = this.x.createDynamicsCompressor(); const g = this.x.createGain(); g.gain.value = .8; this.out.connect(g); g.connect(this.x.destination); } if (this.x.state === 'suspended') this.x.resume(); } catch { this.on = false; } },
  noise(f0, f1, q, dur, g, type = 'bandpass', at = 0) { const x = this.x, t = x.currentTime + at, s = x.createBufferSource(), f = x.createBiquadFilter(), v = x.createGain(); s.buffer = this.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(g, t + Math.min(.02, dur * .2)); v.gain.exponentialRampToValueAtTime(.0006, t + dur); s.connect(f); f.connect(v); v.connect(this.out); s.start(t, Math.random() * .7); s.stop(t + dur + .02); this.hold(dur + at); },
  tone(f0, f1, dur, g, type = 'sine', at = 0) { const x = this.x, t = x.currentTime + at, o = x.createOscillator(), v = x.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(.0006, t + dur); o.connect(v); v.connect(this.out); o.start(t); o.stop(t + dur + .02); this.hold(dur + at); },
  hold(d) { this.live++; setTimeout(() => this.live--, d * 1000 + 40); },
  play(k) {
    if (!this.on || !this.x || this.x.state !== 'running' || this.live > 26) return; const now = this.x.currentTime, gap = { clash: .055, ting: .07, tok: .05, twang: .05, slam: .09, thud: .12, boom: .12, rout: .5, snap: .06, bang: .05, pop: .045, whoof: .1, whoosh: .12, throw: .05, neigh: .5 }[k] || .03; if (now - (this.t[k] || 0) < gap) return; this.t[k] = now; const r = Math.random();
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
      case 'slam': this.tone(130, 46, .18, .26); this.noise(900, 200, .6, .13, .16, 'lowpass'); break;
      case 'thud': this.tone(74, 34, .26, .34); break;
      case 'boom': this.noise(700, 70, .5, .6, .42, 'lowpass'); this.tone(66, 28, .5, .42); break;
      case 'rout': case 'shout': this.noise(620, 480, 3, .42, .16); this.noise(1150, 900, 4, .34, .08); break;
      case 'roar': this.tone(96, 52, .8, .12, 'sawtooth'); this.noise(500, 260, 1.4, .8, .22); break;
      case 'tap': this.tone(620, 520, .045, .05, 'triangle'); break;
      case 'place': this.tone(170, 80, .1, .22); this.noise(1300, 400, .7, .06, .07); break;
      case 'no': this.tone(150, 110, .12, .12, 'triangle'); break;
      case 'go': this.noise(300, 2600, 1, .3, .12); this.tone(120, 40, .3, .34, 'sine', .28); this.noise(800, 120, .5, .3, .24, 'lowpass', .28); break;
      case 'win': for (let i = 0; i < 4; i++) { this.noise(850 + i * 190, 900 + i * 150, 2.2, 1.5, .09, 'bandpass', i * .07); } break;
      case 'lose': this.noise(500, 120, .7, 1.1, .16, 'lowpass'); this.tone(90, 40, .9, .16); break;
    }
  }
};
