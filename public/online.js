// Connects the game to this site's own multiplayer server (see src/worker.js).
(() => {
  const hex = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
  let ws = null, me = null, up = false, mine = {}, wait = 500, queued = false;
  const peers = new Map(), onPeers = [], onConn = [];
  const mk = (id, d, self) => ({ peer: id, by: null, isMe: self, sameTab: self, kind: 'viewer', guest: false, presence: d, updatedAt: Date.now() });
  const tell = (joined, left, updated) => { const all = [...peers.values()]; for (const f of onPeers) f({ peers: all, joined, left, updated }); };
  const conn = v => { if (v !== up) { up = v; for (const f of onConn) f(v); } };
  const flush = () => { queued = false; if (up && ws.readyState === 1) ws.send(JSON.stringify({ d: mine })); };
  function connect() {
    ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
    const s = ws;
    s.onopen = () => s.send(JSON.stringify({ hi: hex, d: mine }));
    s.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.you) {
        wait = 500; me = m.you;
        const keep = new Set([me, ...m.all.map(a => a[0])]), left = [], joined = [];
        for (const [k, p] of peers) if (!keep.has(k)) { peers.delete(k); left.push(p); }
        if (!peers.has(me)) joined.push(mk(me, mine, true));
        for (const [k, d] of m.all) if (!peers.has(k)) joined.push(mk(k, d, false));
        for (const p of joined) peers.set(p.peer, p);
        conn(true); tell(joined, left, []); flush();
      } else if (m.bye) {
        const p = peers.get(m.bye); if (p) { peers.delete(m.bye); tell([], [p], []); }
      } else if (m.p && m.p !== me && m.d) {
        const had = peers.has(m.p), p = mk(m.p, m.d, false); peers.set(m.p, p);
        had ? tell([], [], [p]) : tell([p], [], []);
      }
    };
    s.onclose = () => { if (s !== ws) return; conn(false); setTimeout(connect, wait * (0.7 + Math.random() * 0.6)); wait = Math.min(15000, wait * 2); };
  }
  const room = {
    presence: async patch => {
      const n = { ...mine }; for (const k in patch) patch[k] === null ? delete n[k] : n[k] = patch[k];
      if (JSON.stringify(n).length > 4096) throw new Error('State too large');
      mine = n; if (me) peers.set(me, mk(me, mine, true));
      if (!queued) { queued = true; setTimeout(flush, 0); }
    },
    peers: () => [...peers.values()], connected: () => up,
    onPeers: f => { onPeers.push(f); setTimeout(() => f({ peers: [...peers.values()], joined: [...peers.values()], left: [], updated: [] }), 0); return () => onPeers.splice(onPeers.indexOf(f), 1); },
    onConnection: f => { onConn.push(f); setTimeout(() => f(up), 0); return () => onConn.splice(onConn.indexOf(f), 1); },
  };
  let started = false;
  window.claude = { use: async name => { if (name !== 'room') return null; if (!started) { started = true; connect(); } return room; } };

  const b = document.getElementById('inv');
  b.onclick = async () => {
    const url = location.origin + '/';
    try {
      if (navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ title: 'Lastlight', text: 'Drop in with me on Lastlight', url });
      else { await navigator.clipboard.writeText(url); b.textContent = 'Link copied'; setTimeout(() => b.textContent = 'Copy invite link', 2000); }
    } catch {}
  };
})();
