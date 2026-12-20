/* ================= ONLINE =================
   Two phones, one room. There is no server of our own: the messages go through free public relays, through several at the same
   time, so it does not matter if one of them is down. Everything is locked with a key that is made from the room code: the relays
   and everybody else only see noise. No names, no chat, and nothing is kept.
   Both phones work out the battle themselves (see sim.js), so only the armies and the orders have to travel. */
const Net = (() => {
  const RELAYS = window.RELAYS || ['wss://nos.lol', 'wss://offchain.pub', 'wss://relay.snort.social', 'wss://nostr.mom', 'wss://relay.primal.net', 'wss://nostr.sathoarder.com', 'mqtt+wss://broker.emqx.io:8084/mqtt', 'mqtt+wss://broker.hivemq.com:8884/mqtt'];
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', enc = new TextEncoder(), dec = new TextDecoder(); // no I, O, 0 and 1: they look alike
  const CAN = typeof WebSocket === 'function' && typeof BigInt === 'function' && !!(window.crypto && crypto.subtle);
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), unhex = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16)), rnd = n => crypto.getRandomValues(new Uint8Array(n)), sha = async b => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
  const code = () => [...rnd(6)].map(x => ABC[x & 31]).join('');
  const tidy = t => { const c = (t || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, 'Q').replace(/[01I]/g, 'L'); return c.length === 6 && [...c].every(x => ABC.includes(x)) ? c : null; };
  const cat = (...L) => { const o = new Uint8Array(L.reduce((n, l) => n + l.length, 0)); let i = 0; for (const l of L) { o.set(l, i); i += l.length; } return o; };
  const b64 = b => { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s); }, unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

  /* ---- relays of the first kind (Nostr) want every message signed. The key is made up for this one game (secp256k1, BIP 340) ---- */
  const sign = (() => {
    let T = null, d = 0n, pub = null; const P = 2n ** 256n - 4294968273n, N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n, m = x => { x %= P; return x < 0n ? x + P : x; };
    const inv = a => { let r = 1n, e = P - 2n, b = m(a); while (e) { if (e & 1n) r = r * b % P; b = b * b % P; e >>= 1n; } return r; };
    const add = (A, B) => { if (!A) return [B[0], B[1], 1n]; const [x, y, z] = A, zz = z * z % P, h = m(B[0] * zz - x), r = m(B[1] * zz % P * z - y); if (!h) return r ? null : dbl(A); const hh = h * h % P, hc = hh * h % P, v = x * hh % P, X = m(r * r - hc - 2n * v); return [X, m(r * (v - X) - y * hc), h * z % P]; }; // B is a plain point
    const dbl = ([x, y, z]) => { const a = y * y % P, s = 4n * x * a % P, k = 3n * x * x % P, X = m(k * k - 2n * s); return [X, m(k * (s - X) - 8n * a * a), 2n * y * z % P]; };
    const flat = L => { const c = [1n]; for (const p of L) c.push(c[c.length - 1] * p[2] % P); let i = inv(c[L.length]); const o = []; for (let k = L.length - 1; k >= 0; k--) { const z = i * c[k] % P, zz = z * z % P; i = i * L[k][2] % P; o[k] = [L[k][0] * zz % P, L[k][1] * zz % P * z % P]; } return o; };
    const mul = k => { let r = null, i = 0; for (; k; k >>= 1n, i++) if (k & 1n) r = add(r, T[i]); return flat([r])[0]; }, big = b => BigInt('0x' + hex(b)), by = x => unhex(x.toString(16).padStart(64, '0')), key = () => big(rnd(32)) % (N - 1n) + 1n;
    const start = () => { if (T) return; let g = [0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n, 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n, 1n]; const L = []; for (let i = 0; i < 256; i++) { L.push(g); g = dbl(g); } T = flat(L); d = key(); const p = mul(d); if (p[1] & 1n) d = N - d; pub = by(p[0]); };
    return async (kind, tags, content) => {
      start(); const at = Math.floor(Date.now() / 1000), pk = hex(pub), id = await sha(enc.encode(JSON.stringify([0, pk, at, kind, tags, content]))); let k = key(); const r = mul(k); if (r[1] & 1n) k = N - k;
      const t = await sha(enc.encode('BIP0340/challenge')), e = big(await sha(cat(t, t, by(r[0]), pub, id))) % N; return { id: hex(id), pubkey: pk, created_at: at, kind, tags, content, sig: hex(by(r[0])) + hex(by((k + e * d) % N)) };
    };
  })();
  const nostr = (topic, got) => { const kind = 20000 + parseInt(topic.slice(0, 6), 16) % 10000, sub = topic.slice(0, 12); return { // numbers from 20000 on are passed on and never stored
    hello: s => s(JSON.stringify(['REQ', sub, { kinds: [kind], '#x': [topic], since: Math.floor(Date.now() / 1000) - 5 }])), ready: 1,
    read: (d, L) => { let m; try { m = JSON.parse(d); } catch { return; } if (m[0] === 'EVENT' && m[2] && typeof m[2].content === 'string') { L.no = 0; try { got(unb64(m[2].content), L); } catch { } } else if (m[0] === 'OK') { if (m[2]) L.no = 0; else if (!/^duplicate/.test(m[3] || '')) { L.no++; L.why = m[3]; } } else if (m[0] === 'CLOSED') { L.no = 9; L.why = m[2]; } else if (m[0] === 'NOTICE') L.why = m[1]; },
    pack: async b => JSON.stringify(['EVENT', await sign(kind, [['x', topic]], b64(b))]), ping: s => s(JSON.stringify(['REQ', 'ping', { kinds: [kind], '#x': ['ping'], limit: 1 }]))
  }; };

  /* ---- relays of the second kind (MQTT 3.1.1): only the few pieces that are needed ---- */
  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pack = (type, body) => { const l = []; let n = body.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; l.push(d); } while (n); return cat([type], l, body); };
  const mqtt = (topic, got) => { const name = 'battle-lines/' + topic; let buf = new Uint8Array(0); return {
    hello: s => { buf = new Uint8Array(0); s(pack(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('bl' + hex(rnd(8)))])); }, ready: 0, pack: async b => pack(0x30, cat(str(name), b)), ping: s => s(pack(0xC0, [])),
    read: (data, L, s) => { buf = cat(buf, new Uint8Array(data)); for (;;) {
      let n = 0, k = 1, m = 1; for (; ; k++) { if (k >= buf.length) return; n += (buf[k] & 127) * m; m *= 128; if (!(buf[k] & 128)) break; if (k > 4) return L.drop(); }
      const a = k + 1; if (n > 60000) return L.drop(); if (buf.length < a + n) return; const t = buf[0] >> 4, b = buf.slice(a, a + n); buf = buf.slice(a + n);
      if (t === 2) { if (b[1]) return L.drop(); s(pack(0x82, [0, 1, ...str(name), 0])); } else if (t === 9) L.up(); else if (t === 3) got(b.slice(2 + (b[0] << 8 | b[1])), L);
    } }
  }; };

  /* one line to one relay, which comes back by itself when it breaks */
  const line = (u, topic, got, changed) => {
    const mq = u.startsWith('mqtt+'), url = u.replace('mqtt+', ''); let ws = null, ok = false, tries = 0, dead = false, tm = 0, tick = 0, heard = 0;
    const raw = b => { if (ws && ws.readyState === 1) ws.send(b); };
    const L = { url, no: 0, why: '', last: 0, first: 0, get ok() { return ok && L.no < 3; }, up: () => { if (ok) return; ok = true; changed(); },
      drop: () => { clearInterval(tick); const w = ws; ws = null; if (ok) { ok = false; changed(); } if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch { } } if (!dead) { clearTimeout(tm); tm = setTimeout(open, Math.min(15000, 700 * 1.8 ** tries++) * (.7 + Math.random() * .6)); } },
      send: (b, m) => { const x = mq ? m : b; if (ok && x) raw(x); }, wake: away => { if (ws && (away > 4000 || Date.now() - heard > 25000)) L.drop(); if (!ws) { tries = 0; open(); } }, close: () => { dead = true; clearTimeout(tm); L.drop(); } };
    const K = (mq ? mqtt : nostr)(topic, got);
    const open = () => {
      clearTimeout(tm); if (dead || ws) return; try { ws = mq ? new WebSocket(url, 'mqtt') : new WebSocket(url); } catch { ws = null; L.drop(); return; } ws.binaryType = 'arraybuffer'; heard = Date.now(); L.no = 0;
      ws.onopen = () => { K.hello(raw); if (K.ready) L.up(); }; ws.onmessage = e => { heard = Date.now(); tries = 0; K.read(e.data, L, raw); }; ws.onclose = ws.onerror = L.drop;
      clearInterval(tick); tick = setInterval(() => { const q = Date.now() - heard; if (q > (ok ? 36000 : 9000)) L.drop(); else if (ok && q > 14000) K.ping(raw); }, 5000);
    };
    open(); return L;
  };

  /* ---- the room ---- */
  let L = [], key = null, live = 0, cb = null, st = null, me = '', n = 0, pk = null; const seen = new Map(); // the messages that were here already: 1 = mine, 2 = from the friend
  const up = () => L.filter(l => l.ok).length;
  const open = async (c, onmsg, onstate, who) => {
    close(); const my = ++live; cb = onmsg; st = onstate || (() => { }); me = who || hex(rnd(5)); n = Date.now() % 1e9 * 10; seen.clear();
    const base = await crypto.subtle.importKey('raw', enc.encode('battle-lines ' + c), 'PBKDF2', false, ['deriveBits']), bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('battle-lines online 1'), iterations: 60000 }, base, 384));
    const k = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']); if (my !== live) return; key = k; const topic = hex(bits.slice(32)), hear = (b, l) => got(b, my, l); pk = [nostr(topic, hear), mqtt(topic, hear)];
    L = RELAYS.map(u => line(u, topic, hear, () => { if (my === live) st(up()); }));
  };
  const got = async (b, my, l) => {
    if (my !== live || b.length < 30 || b.length > 20000) return; const iv = b.slice(0, 12), id = hex(iv), was = seen.get(id); if (was) { if (was === 2) l.last = Date.now(); return; } // the same message comes through every relay
    seen.set(id, 3); if (seen.size > 500) for (const k of [...seen.keys()].slice(0, 200)) seen.delete(k);
    let m; try { m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, b.slice(12)))); } catch { return; } if (my !== live || !m || typeof m !== 'object' || typeof m.f !== 'string' || m.f === me || typeof m.n !== 'number') return;
    seen.set(id, 2); l.last = Date.now(); l.first++; cb(m);
  };
  /* through the three relays that bring the friend's messages first. Every eighth message, and as long as that is not clear, through all */
  const ways = () => { const t = Date.now(), F = L.filter(l => l.ok && t - l.last < 6000).sort((a, b) => b.first - a.first); if (L.some(l => l.first > 60)) for (const l of L) l.first *= .5; return F.length < 3 || n % 8 === 0 ? L.filter(l => l.ok) : F.slice(0, 3); };
  const send = async o => {
    if (!key) return; const my = live, iv = rnd(12), x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(Object.assign({ f: me, n: ++n }, o))))); if (my !== live) return; const b = cat(iv, x), W = ways(), mq = l => l.url.includes('/mqtt'); seen.set(hex(iv), 1);
    const p = W.some(l => !mq(l)) ? await pk[0].pack(b) : null, q = W.some(mq) ? await pk[1].pack(b) : null; if (my === live) for (const l of W) l.send(p, q);
  };
  const close = () => { live++; for (const l of L) l.close(); L = []; key = null; cb = null; };
  /* an iPhone cuts the lines when the game is in the background, and does not say so */
  let hid = 0; for (const e of ['visibilitychange', 'online', 'pageshow']) addEventListener(e, () => { if (document.hidden) { hid = hid || Date.now(); return; } const away = hid ? Date.now() - hid : 0; hid = 0; for (const l of L) l.wake(away); });
  return { CAN, code, tidy, open, send, close, up, sign, get me() { return me; }, get lines() { return L; }, RELAYS };
})();
