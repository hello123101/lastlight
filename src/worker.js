// Lastlight multiplayer server: one shared lobby that relays each player's live state to the others.
// The game itself is served from /public. Nothing is stored; everything is forgotten when players leave.
import { DurableObject } from 'cloudflare:workers';

const MAX_PLAYERS = 64, MAX_MESSAGE = 6000, MAX_STATE = 4096, GRACE_MS = 8000;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/ws') return new Response('Not found', { status: 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('Expected a WebSocket', { status: 426 });
    const origin = req.headers.get('Origin');
    let same = false;
    try { same = new URL(origin).host === url.host; } catch {}
    if (!same) return new Response('Wrong site', { status: 403 });
    return env.LOBBY.get(env.LOBBY.idFromName('main')).fetch(req);
  },
};

// What players outside your match need to know about you
const brief = d => { const o = {}; for (const k of ['n', 'o', 'ph', 'm', 'cd']) if (d[k] !== undefined) o[k] = d[k]; return o; };
const send = (p, msg) => { try { p.ws?.send(msg); } catch {} };

export class Lobby extends DurableObject {
  players = new Map(); // id -> { ws, d, last, timer }

  async fetch() {
    const [client, ws] = Object.values(new WebSocketPair());
    ws.accept();
    let id = null, joining = false, tokens = 80, t = Date.now();
    const hello = setTimeout(() => { if (!id) ws.close(1008, 'No hello'); }, 10000);
    ws.addEventListener('message', async e => {
      const now = Date.now();
      tokens = Math.min(80, tokens + (now - t) * 0.045); t = now;
      if (typeof e.data !== 'string' || e.data.length > MAX_MESSAGE || tokens < 1) return;
      tokens--;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (!m || typeof m !== 'object') return;
      if (!id) {
        // The secret stays between this browser and the server; others only see a hash of it
        if (joining || typeof m.hi !== 'string' || m.hi.length < 16 || m.hi.length > 64) return;
        joining = true;
        const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(m.hi)));
        const who = [...h.slice(0, 7)].map(b => b.toString(16).padStart(2, '0')).join('');
        if (ws.readyState !== 1) return;
        clearTimeout(hello);
        const old = this.players.get(who);
        if (!old && this.players.size >= MAX_PLAYERS) { ws.close(4001, 'Full'); return; }
        id = who;
        if (old) { clearTimeout(old.timer); if (old.ws && old.ws !== ws) try { old.ws.close(4000, 'Replaced'); } catch {} }
        const me = { ws, d: {}, last: '', timer: 0 };
        this.players.set(id, me);
        send(me, JSON.stringify({ you: id, all: [...this.players].filter(([k]) => k !== id).map(([k, p]) => [k, brief(p.d)]) }));
        this.update(id, me, m.d, true);
        return;
      }
      const me = this.players.get(id);
      if (me?.ws === ws) this.update(id, me, m.d, false);
    });
    const gone = () => {
      clearTimeout(hello);
      const me = id && this.players.get(id);
      if (!me || me.ws !== ws) return;
      me.ws = null;
      // a short grace period, so a hiccup on someone's wifi doesn't knock them out
      me.timer = setTimeout(() => {
        if (this.players.get(id) !== me) return;
        this.players.delete(id);
        const msg = JSON.stringify({ bye: id });
        for (const p of this.players.values()) send(p, msg);
      }, GRACE_MS);
    };
    ws.addEventListener('close', () => { try { ws.close(); } catch {} gone(); });
    ws.addEventListener('error', gone);
    return new Response(null, { status: 101, webSocket: client });
  }

  update(id, me, d, first) {
    if (!d || typeof d !== 'object' || Array.isArray(d)) { if (!first) return; d = {}; }
    const s = JSON.stringify(d);
    if (s.length > MAX_STATE) return;
    const match = typeof d.m === 'string' ? d.m : null, before = first ? null : me.d.m;
    me.d = d;
    const b = JSON.stringify(brief(d)), changed = first || b !== me.last;
    me.last = b;
    const full = `{"p":"${id}","d":${s}}`, short = `{"p":"${id}","d":${b}}`;
    for (const [k, p] of this.players) {
      if (k === id) continue;
      if (match && p.d.m === match) send(p, full);
      else if (changed) send(p, short);
    }
    // just joined a match: catch up on everyone already in it
    if (match && match !== before) for (const [k, p] of this.players)
      if (k !== id && p.d.m === match) send(me, `{"p":"${k}","d":${JSON.stringify(p.d)}}`);
  }
}
