/* ================= A NEWER VERSION =================
   Only on the website. A Home Screen icon can keep an old page for days, and two players need the same version.
   So the game looks for a newer one when it starts and when you come back to it. On the first screen it loads it at once,
   in the middle of something it only shows a button in the menu. */
const Update = (() => {
  const MINE = '__BUILD__', WEB = document.documentElement.dataset.web !== undefined, api = { idle: () => false, show: () => { }, found: '' }; let last = 0;
  const mem = v => { try { if (v) sessionStorage.setItem('battle-lines-new', v); return sessionStorage.getItem('battle-lines-new'); } catch { return 1; } };
  // the page itself may still lie in the browser's store: fetch it past that, then load it
  api.go = async () => { try { await Promise.race([fetch(location.pathname, { cache: 'reload' }).then(r => r.text()), new Promise(r => setTimeout(r, 12000))]); } catch { } location.reload(); };
  api.look = async () => {
    if (!WEB || MINE.startsWith('__') || document.hidden || Date.now() - last < 60000) return; last = Date.now();
    try { const r = await fetch('version.json?' + last, { cache: 'no-store' }), v = r.ok && (await r.json()).v; if (!v || v === MINE) return; api.found = v; if (api.idle() && mem() !== v) { mem(v); api.go(); } else api.show(); } catch { }
  };
  addEventListener('visibilitychange', api.look); addEventListener('pageshow', api.look); return api;
})();
