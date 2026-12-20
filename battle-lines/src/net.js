/* ================= ONLINE =================
   Two phones, one room. There is no server of our own: the messages go through free public relays (MQTT over a WebSocket),
   through several at the same time, so it does not matter if one of them is down. Everything is locked with a key that is made
   from the room code. The relays and everybody else only see noise. No names, no chat, and nothing is kept.
   Both phones work out the battle themselves (see sim.js), so only the armies and the orders have to travel. */
const Net = (() => {
  const RELAYS = window.RELAYS || ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', enc = new TextEncoder(), dec = new TextDecoder(); // no I, O, 0 and 1: they look alike
  const CAN = typeof WebSocket === 'function' && !!(window.crypto && crypto.subtle);
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const code = () => [...rnd(6)].map(x => ABC[x & 31]).join('');
  const tidy = t => { const c = (t || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, 'Q').replace(/[01I]/g, 'L'); return c.length === 6 && [...c].every(x => ABC.includes(x)) ? c : null; };

  /* ---- the few pieces of MQTT 3.1.1 that are needed ---- */
  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pack = (type, body) => { const l = []; let n = body.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; l.push(d); } while (n); const o = new Uint8Array(1 + l.length + body.length); o[0] = type; o.set(l, 1); o.set(body, 1 + l.length); return o; };
  const line = (url, topic, got, changed) => {
    let ws = null, ok = false, tries = 0, buf = new Uint8Array(0), dead = false, tm = 0, ping = 0, heard = 0;
    const raw = b => { if (ws && ws.readyState === 1) ws.send(b); };
    const drop = () => { clearInterval(ping); const w = ws; ws = null; if (ok) { ok = false; changed(); } if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch { } } if (!dead) { clearTimeout(tm); tm = setTimeout(open, Math.min(12000, 700 * 1.8 ** tries++) * (.7 + Math.random() * .6)); } };
    const open = () => {
      clearTimeout(tm); if (dead || ws) return; buf = new Uint8Array(0); try { ws = new WebSocket(url, 'mqtt'); } catch { ws = null; drop(); return; } ws.binaryType = 'arraybuffer'; heard = Date.now();
      ws.onopen = () => raw(pack(0x10, [...str('MQTT'), 4, 2, 0, 40, ...str('bl' + hex(rnd(8)))]));
      ws.onmessage = e => { heard = Date.now(); const a = new Uint8Array(e.data), n = new Uint8Array(buf.length + a.length); n.set(buf); n.set(a, buf.length); buf = n; read(); };
      ws.onclose = ws.onerror = drop; clearInterval(ping); ping = setInterval(() => { if (Date.now() - heard > (ok ? 32000 : 9000)) drop(); else if (ok && Date.now() - heard > 12000) raw(pack(0xC0, [])); }, 4000);
    };
    const read = () => {
      for (;;) {
        let n = 0, k = 1, m = 1; for (; ; k++) { if (k >= buf.length) return; n += (buf[k] & 127) * m; m *= 128; if (!(buf[k] & 128)) break; if (k > 4) { drop(); return; } }
        const a = k + 1; if (n > 60000) { drop(); return; } if (buf.length < a + n) return; const t = buf[0] >> 4, b = buf.slice(a, a + n); buf = buf.slice(a + n);
        if (t === 2) { if (b[1]) { drop(); return; } raw(pack(0x82, [0, 1, ...str(topic), 0])); } else if (t === 9) { ok = true; tries = 0; changed(); } else if (t === 3) { const l = b[0] << 8 | b[1]; got(b.slice(2 + l)); }
      }
    };
    open(); return { send: b => { if (!ok) return false; const h = str(topic), o = new Uint8Array(h.length + b.length); o.set(h); o.set(b, h.length); raw(pack(0x30, o)); return true; }, wake: () => { if (!ws) { tries = 0; open(); } else if (ok && Date.now() - heard > 14000) drop(); }, close: () => { dead = true; clearTimeout(tm); raw(pack(0xE0, [])); drop(); }, get ok() { return ok; }, url };
  };

  /* ---- the room ---- */
  let L = [], key = null, live = 0, seen = [], cb = null, st = null, me = '', n = 0;
  const up = () => L.filter(l => l.ok).length;
  const open = async (c, onmsg, onstate) => {
    close(); const my = ++live; cb = onmsg; st = onstate || (() => { }); me = hex(rnd(5)); n = 0; seen = [];
    const base = await crypto.subtle.importKey('raw', enc.encode('battle-lines ' + c), 'PBKDF2', false, ['deriveBits']), bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('battle-lines online 1'), iterations: 60000 }, base, 384));
    const k = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']); if (my !== live) return; key = k; const topic = 'battle-lines/' + hex(bits.slice(32));
    L = RELAYS.map(u => line(u, topic, b => got(b, my), () => { if (my === live) st(up()); }));
  };
  const got = async (b, my) => {
    if (my !== live || b.length < 30 || b.length > 20000) return; const iv = b.slice(0, 12), id = hex(iv); if (seen.includes(id)) return; seen.push(id); if (seen.length > 400) seen.splice(0, 200); // the same message comes through every relay
    let m; try { m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, b.slice(12)))); } catch { return; } if (my === live && m && typeof m === 'object' && typeof m.f === 'string' && m.f !== me && typeof m.n === 'number') cb(m);
  };
  const send = async o => { if (!key) return; const my = live, iv = rnd(12), x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(Object.assign({ f: me, n: ++n }, o))))); if (my !== live) return; const b = new Uint8Array(12 + x.length); b.set(iv); b.set(x, 12); seen.push(hex(iv)); for (const l of L) l.send(b); };
  const close = () => { live++; for (const l of L) l.close(); L = []; key = null; cb = null; };
  for (const e of ['visibilitychange', 'online', 'pageshow', 'focus']) addEventListener(e, () => { if (!document.hidden) for (const l of L) l.wake(); });
  return { CAN, code, tidy, open, send, close, up, get me() { return me; }, get lines() { return L; } };
})();
