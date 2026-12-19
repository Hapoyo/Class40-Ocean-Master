/**
 * Due modi per far incontrare i giocatori, con le stesse chiamate:
 * - PeerSala: collegamento diretto fra browser (WebRTC). Un servizio pubblico serve solo a trovarsi.
 * - StanzaClaude: dentro un artifact di Claude, dove la rete esterna è chiusa.
 * Ognuno pubblica il proprio stato con `publish(patch)`: i campi si sommano, `null` cancella.
 * In arrivo: onState(id, stato intero), onLeave(id), onDown(), onUp(), onError(testo).
 */
const PREFIX = 'class40om-';
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // senza lettere e cifre che si confondono
export const CODE_LENGTH = 5;
export const newCode = (random = Math.random) => Array.from({ length: CODE_LENGTH }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]).join('');
export const cleanCode = (text) => String(text ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);

const merge = (state, patch) => {
  for (const [k, v] of Object.entries(patch)) { if (k === '__proto__') continue; if (v === null) delete state[k]; else state[k] = v; }
  return state;
};
const plain = (v) => v && typeof v === 'object' && !Array.isArray(v);
const ERRORS = {
  'peer-unavailable': 'Nessuna sala con questo codice. Controlla di averlo scritto giusto.',
  'browser-incompatible': 'Questo browser non permette il gioco online.',
  network: 'Non riesco a raggiungere il servizio per trovarsi. Controlla la connessione.',
};

class Base {
  constructor() { this.onState = this.onLeave = this.onDown = this.onUp = this.onError = () => {}; this.mine = {}; }
}

export class PeerSala extends Base {
  /** `server`: { host, port, path, secure, key } di un PeerServer proprio; altrimenti quello pubblico. */
  constructor({ server = null, Peer = null, limit = 11 } = {}) { super(); this.server = server; this.Peer = Peer; this.limit = limit; this.links = new Map(); this.states = new Map(); }
  async #peer(id) {
    this.Peer ??= (await import('peerjs')).Peer;
    const options = { debug: 0, ...(this.server ?? {}) };
    return new Promise((resolve, reject) => {
      const peer = id ? new this.Peer(id, options) : new this.Peer(options);
      const timer = setTimeout(() => { peer.destroy(); reject(Object.assign(new Error(ERRORS.network), { type: 'network' })); }, 12000);
      peer.once('open', () => { clearTimeout(timer); resolve(peer); });
      peer.once('error', (e) => { clearTimeout(timer); peer.destroy(); reject(Object.assign(new Error(ERRORS[e.type] ?? ERRORS.network), { type: e.type })); });
    });
  }
  /** Apre la sala e ritorna il codice da dare agli amici. */
  async host() {
    for (let i = 0; ; i++) {
      const code = newCode();
      try { this.peer = await this.#peer(PREFIX + code); this.code = code; break; } catch (e) { if (e.type !== 'unavailable-id' || i > 4) throw e; }
    }
    this.id = this.peer.id; this.hosting = true;
    this.peer.on('connection', (link) => this.#welcome(link));
    // Il servizio per trovarsi può cadere: chi è già collegato non se ne accorge.
    this.peer.on('disconnected', () => { if (!this.closed) setTimeout(() => { if (!this.closed && this.peer.disconnected && !this.peer.destroyed) this.peer.reconnect(); }, 2000); });
    this.peer.on('error', () => {});
    this.timer = setInterval(() => this.#flush(), 60);
    return this.code;
  }
  #welcome(link) {
    link.on('open', () => {
      if (this.links.size >= this.limit - 1) { link.send({ full: 1 }); setTimeout(() => link.close(), 500); return; }
      this.links.set(link.peer, link); this.states.set(link.peer, {});
      link.send({ all: { [this.id]: this.mine, ...Object.fromEntries([...this.states].filter(([k]) => k !== link.peer)) } });
    });
    link.on('data', (m) => {
      if (!this.links.has(link.peer) || !plain(m?.p) || JSON.stringify(m.p).length > 8000) return;
      const state = merge(this.states.get(link.peer), m.p);
      this.#queue(link.peer, m.p); this.onState(link.peer, state);
    });
    const gone = () => { if (this.links.get(link.peer) !== link) return; this.links.delete(link.peer); this.states.delete(link.peer); (this.left ??= []).push(link.peer); this.onLeave(link.peer); };
    link.on('close', gone); link.on('error', gone);
    link.on('iceStateChanged', (s) => { if (s === 'failed' || s === 'closed') { link.close(); gone(); } });
  }
  #queue(from, patch) { const q = this.waiting ??= {}; q[from] = { ...(q[from] ?? {}), ...patch }; }
  /** Chi ospita ritrasmette a tutti, in un solo messaggio ogni 60 ms. */
  #flush() {
    const { waiting, left } = this; this.waiting = null; this.left = null;
    if (!waiting && !left) return;
    for (const [id, link] of this.links) {
      const s = waiting && Object.fromEntries(Object.entries(waiting).filter(([from]) => from !== id));
      const clogged = (link.dataChannel?.bufferedAmount ?? 0) > 120000;
      if (!clogged || left) link.send({ ...(s && Object.keys(s).length && { s }), ...(left && { left }) });
    }
  }
  async join(code) {
    this.code = code; this.hostId = PREFIX + code;
    this.peer = await this.#peer(null); this.id = this.peer.id;
    this.peer.on('disconnected', () => { if (!this.closed && !this.peer.destroyed) setTimeout(() => { try { if (this.peer.disconnected && !this.closed) this.peer.reconnect(); } catch { /* si riprova al giro dopo */ } }, 1500); });
    await this.#dial();
  }
  #dial() {
    return new Promise((resolve, reject) => {
      const link = this.peer.connect(this.hostId, { reliable: true, serialization: 'json' });
      let open = false;
      const fail = (e) => { clearTimeout(timer); this.peer.off('error', fail); link.close(); reject(Object.assign(new Error(ERRORS[e?.type] ?? 'Il collegamento con la sala non riesce. Se siete su reti aziendali o scolastiche può essere bloccato.'), { type: e?.type })); };
      const timer = setTimeout(() => { if (!open) fail({}); }, 15000);
      this.peer.on('error', fail);
      link.on('data', (m) => {
        if (m?.full) { this.close(); fail({}); this.onError('La sala è piena.'); return; }
        if (!open) { open = true; clearTimeout(timer); this.peer.off('error', fail); this.link = link; this.#send(this.mine); resolve(); }
        const all = m?.all ?? m?.s;
        if (plain(all)) for (const [id, patch] of Object.entries(all)) if (plain(patch)) { if (m.all) this.states.set(id, {}); const s = merge(this.states.get(id) ?? this.states.set(id, {}).get(id), patch); this.onState(id, s); }
        if (Array.isArray(m?.left)) for (const id of m.left) if (this.states.delete(id)) this.onLeave(id);
      });
      const lost = () => { if (this.link !== link) return; this.link = null; if (!this.closed) { this.onDown(); this.#retry(); } };
      link.on('close', lost); link.on('iceStateChanged', (s) => { if (s === 'failed' || s === 'closed') lost(); });
    });
  }
  /** Caduta la linea si riprova per un minuto: un telefono che cambia rete rientra da solo. */
  async #retry() {
    for (let i = 0; i < 12 && !this.closed; i++) {
      await new Promise((r) => setTimeout(r, i ? 4000 : 600));
      if (this.closed) return;
      try { if (this.peer.disconnected && !this.peer.destroyed) { this.peer.reconnect(); await new Promise((r) => setTimeout(r, 1200)); } await this.#dial(); this.onUp(); return; } catch { /* si riprova */ }
    }
    if (!this.closed) this.onError('Collegamento perso.');
  }
  #send(p) { if (this.link?.open && (this.link.dataChannel?.bufferedAmount ?? 0) < 120000) this.link.send({ p }); }
  publish(patch) { merge(this.mine, patch); if (this.hosting) this.#queue(this.id, patch); else this.#send(patch); }
  close() { this.closed = true; clearInterval(this.timer); this.peer?.destroy(); this.links.clear(); this.states.clear(); }
}

/** Stanza di un artifact di Claude: si incontra chi ha aperto la stessa pagina con il proprio account. */
export class StanzaClaude extends Base {
  constructor(claude = globalThis.claude) { super(); this.claude = claude; }
  async #lobby() {
    const late = new Promise((r) => setTimeout(() => r(null), 9000));
    const room = await Promise.race([this.claude.use('room'), late]);
    if (!room) throw new Error('Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la versione su GitHub.');
    return room;
  }
  async #enter(code) {
    this.room = await (this.lobby ??= await this.#lobby()).join(PREFIX + code.toLowerCase());
    const peers = await new Promise((resolve) => {
      // Gli altri rispondono entro un paio di secondi.
      this.stop = this.room.onPeers((change) => this.#peers(change), () => { if (!this.closed) { this.onDown(); this.onError('Collegamento perso.'); } });
      setTimeout(() => resolve(this.room.peers()), 2500);
    });
    this.stopLine = this.room.onConnection((on) => { if (on === this.on) return; const first = this.on === undefined; this.on = on; if (!first) (on ? this.onUp : this.onDown)(); });
    return peers;
  }
  #peers({ joined, updated, left }) {
    for (const p of [...joined, ...updated]) if (p.sameTab) this.id = p.peer; else if (p.kind !== 'agent') this.onState(p.peer, p.presence);
    for (const p of left) this.onLeave(p.peer);
  }
  async host() {
    const code = newCode(); await this.#enter(code); this.code = code; this.hosting = true; return code;
  }
  async join(code) {
    const peers = await this.#enter(code);
    if (!peers.some((p) => !p.sameTab && p.presence?.host)) { this.close(); throw new Error(ERRORS['peer-unavailable']); }
    this.code = code;
  }
  publish(patch) { this.room?.presence(patch).catch(() => {}); }
  close() { this.closed = true; this.stop?.(); this.stopLine?.(); this.room?.leave().catch(() => {}); }
}

/** Dentro un artifact si usa la sua stanza, altrove il collegamento diretto. */
export function chooseTransport() {
  if (globalThis.claude?.use) return new StanzaClaude();
  const host = import.meta.env?.VITE_PEER_HOST;
  return new PeerSala({ server: host ? { host, port: +(import.meta.env.VITE_PEER_PORT ?? 443), path: import.meta.env.VITE_PEER_PATH ?? '/', secure: import.meta.env.VITE_PEER_SECURE !== 'false' } : null });
}
