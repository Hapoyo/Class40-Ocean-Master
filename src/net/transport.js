/**
 * Due modi per far incontrare i giocatori, con le stesse chiamate:
 * - PeerSala: collegamento diretto fra browser (WebRTC). Un servizio pubblico serve solo a trovarsi.
 * - StanzaClaude: dentro un artifact di Claude, dove la rete esterna è chiusa.
 * Ognuno pubblica il proprio stato con `publish(patch)`: i campi si sommano, `null` cancella.
 * In arrivo: onState(id, stato intero), onLeave(id), onDown(), onUp(), onError(testo, motivo), onWait(errore) mentre si
 * aspetta chi ospita, onTaken() se la sala pubblica ora la guida un altro.
 */
const PREFIX = 'class40om2-'; // cambia quando cambia il linguaggio fra i giocatori
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // senza lettere e cifre che si confondono
export const CODE_LENGTH = 5;
/** Sale pubbliche fisse: ci sono sempre, vuote o piene. */
export const HARBOURS = { ventotene: 'Ventotene', ponza: 'Ponza', capri: 'Capri', ischia: 'Ischia' };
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
  full: 'La sala è piena.',
  network: 'Non riesco a raggiungere il servizio per trovarsi. Controlla la connessione.',
};

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
const failure = (type, text) => Object.assign(new Error(text ?? ERRORS[type] ?? 'Il collegamento con la sala non riesce. Su reti aziendali o scolastiche può essere bloccato.'), { type });

class Base {
  constructor() { this.onState = this.onLeave = this.onDown = this.onUp = this.onError = this.onWait = this.onTaken = () => {}; this.mine = {}; }
  /** Riassunto della sala per chi guarda l'elenco. */
  announce(info) { this.info = info; }
  drop() {}
  wake() {}
}

const TEND = 2000;         // ogni quanto si controlla che tutto sia vivo
const GUEST_SILENCE = 8000; // senza notizie da chi ospita si richiama
const HOST_SILENCE = 20000; // senza notizie da un ospite lo si considera lontano
const PATIENCE = 10 * 60000; // quanto si insiste prima di arrendersi

export class PeerSala extends Base {
  /** `server`: { host, port, path, secure, key } di un PeerServer proprio; altrimenti quello pubblico. */
  constructor({ server = null, Peer = null, limit = 11 } = {}) { super(); Object.assign(this, { server, Peer, limit, links: new Map(), states: new Map() }); }

  /**
   * Si registra al servizio per trovarsi. Con lo stesso `token` si può riprendere il proprio posto dopo una ricarica:
   * in quel caso il servizio non manda conferma, quindi basta che la linea resti aperta.
   */
  async #register(id, token) {
    this.Peer ??= (await import('peerjs')).Peer;
    const options = { debug: 0, ...(this.server ?? {}), ...(token && { token }) };
    return new Promise((resolve, reject) => {
      const peer = id ? new this.Peer(id, options) : new this.Peer(options);
      let quiet = 0;
      const stop = () => { clearTimeout(limit); clearInterval(watch); peer.off('error', fail); peer.off('open', done); };
      const done = () => { stop(); if (this.closed) { peer.destroy(); reject(failure('closed')); } else resolve(peer); };
      const fail = (e) => { stop(); peer.destroy(); reject(failure(e.type in ERRORS || e.type === 'unavailable-id' ? e.type : 'network')); };
      const limit = setTimeout(() => fail({ type: 'network' }), 12000);
      const watch = setInterval(() => { if (token && this.#wired(peer) && ++quiet >= 8) done(); }, 250);
      peer.on('open', done); peer.on('error', fail);
    });
  }
  #wired(peer) { return peer.socket?._socket?.readyState === 1; }

  /* ---- chi ospita ---- */
  /** Apre la sala. Senza `code` ne inventa uno; con lo stesso codice e token riapre quella di prima. */
  async host(code = null, token = null) {
    this.token = token ?? newCode() + newCode() + newCode();
    for (let i = 0; ; i++) {
      const name = code ?? newCode();
      try { this.peer = await this.#register(PREFIX + name, this.token); this.code = name; break; } catch (e) { if (e.type !== 'unavailable-id' || code || i > 4) throw e; }
    }
    this.id = PREFIX + this.code; this.hosting = true; this.beat = Date.now();
    this.#attach();
    this.flusher = setInterval(() => this.#flush(), 60); this.timer = setInterval(() => this.#tend(), TEND);
    return this.code;
  }
  #attach() {
    const { peer } = this;
    peer.on('connection', (link) => this.#welcome(link));
    peer.on('error', (e) => { if (e.type === 'unavailable-id' && !this.closed) this.onTaken(); });
  }
  /** Tiene in piedi l'iscrizione al servizio: se cade o la pagina è stata sospesa si registra di nuovo con lo stesso codice. */
  async #revive(force) {
    const { peer } = this, now = Date.now();
    if (this.reviving || (!force && now - (this.revived ?? 0) < 3000)) return;
    if (!force && !peer.destroyed && !peer.disconnected && this.#wired(peer)) return;
    if (!force && !peer.destroyed && !peer.disconnected && now - (this.revived ?? 0) < 9000) return; // si sta già collegando
    this.revived = now; this.reviving = true;
    try {
      if (peer.destroyed) { this.peer = await this.#register(this.id, this.token); this.#attach(); } else { if (!peer.disconnected) peer.disconnect(); peer.reconnect(); }
    } catch (e) { if (e.type === 'unavailable-id' && !this.closed) this.onTaken(); } finally { this.reviving = false; }
  }
  #welcome(link) {
    if (link.metadata?.probe) { link.on('open', () => { link.send({ info: this.info ?? null }); setTimeout(() => link.close(), 1500); }); return; }
    link.on('open', () => {
      if (this.links.size >= this.limit - 1 && !this.links.has(link.peer)) { link.send({ full: 1 }); setTimeout(() => link.close(), 500); return; }
      const old = this.links.get(link.peer);
      this.links.set(link.peer, link); this.states.set(link.peer, {}); link.heard = Date.now(); old?.close();
      link.send({ all: { [this.id]: this.mine, ...Object.fromEntries([...this.states].filter(([k]) => k !== link.peer)) } });
    });
    link.on('data', (m) => {
      if (this.links.get(link.peer) !== link) return;
      link.heard = Date.now();
      if (!plain(m?.p) || JSON.stringify(m.p).length > 8000) return;
      const state = merge(this.states.get(link.peer), m.p);
      this.#queue(link.peer, m.p); this.onState(link.peer, state);
    });
    link.on('close', () => this.#gone(link)); link.on('error', () => this.#gone(link));
    link.on('iceStateChanged', (s) => { if (s === 'failed' || s === 'closed') { link.close(); this.#gone(link); } });
  }
  #gone(link) {
    if (this.links.get(link.peer) !== link) return;
    this.links.delete(link.peer); this.states.delete(link.peer); (this.left ??= []).push(link.peer); this.onLeave(link.peer);
  }
  drop(id) { const link = this.links.get(id); if (link) setTimeout(() => { link.close(); this.#gone(link); }, 400); }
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

  /* ---- chi entra ---- */
  /** `patient`: se nessuno risponde si aspetta, perché spesso chi ospita è uscito un attimo per mandare il codice. */
  async join(code, { patient = false } = {}) {
    this.code = code; this.hostId = PREFIX + code;
    for (const start = Date.now(); ;) {
      try { await this.#connect(); break; } catch (e) {
        if (this.closed) throw failure('closed', '');
        if (!patient || e.type === 'full' || e.type === 'browser-incompatible' || Date.now() - start > PATIENCE) { this.close(); throw e; }
        this.onWait(e); await wait(2500);
        if (this.closed) throw failure('closed', '');
      }
    }
    this.beat = Date.now(); this.timer = setInterval(() => this.#tend(), TEND);
  }
  async #connect() {
    if (!this.peer || this.peer.destroyed || this.peer.disconnected) { this.peer?.destroy(); this.peer = await this.#register(null); this.id = this.peer.id; }
    try { await this.#dial(); } catch (e) { if (e.type !== 'peer-unavailable') { this.peer?.destroy(); this.peer = null; } throw e; }
  }
  #dial() {
    return new Promise((resolve, reject) => {
      const { peer } = this, link = peer.connect(this.hostId, { reliable: true, serialization: 'json' });
      if (!link) { reject(failure('network')); return; }
      let open = false;
      const fail = (e) => { if (open) return; clearTimeout(timer); peer.off('error', fail); link.close(); reject(failure(e?.type)); };
      const timer = setTimeout(fail, 9000, { type: 'timeout' });
      peer.on('error', fail);
      link.on('data', (m) => {
        if (m?.full) { fail({ type: 'full' }); return; }
        if (!open) { open = true; clearTimeout(timer); peer.off('error', fail); peer.on('error', () => {}); this.link = link; this.#send(this.mine); resolve(); }
        if (this.link !== link) return;
        this.heard = Date.now();
        const all = m?.all ?? m?.s;
        if (plain(m?.all)) for (const id of [...this.states.keys()]) if (!(id in m.all)) { this.states.delete(id); this.onLeave(id); }
        if (plain(all)) for (const [id, patch] of Object.entries(all)) if (plain(patch)) { if (m.all) this.states.set(id, {}); const s = merge(this.states.get(id) ?? this.states.set(id, {}).get(id), patch); this.onState(id, s); }
        if (Array.isArray(m?.left)) for (const id of m.left) if (this.states.delete(id)) this.onLeave(id);
      });
      const lost = () => { if (this.link === link) this.#lost(); };
      link.on('close', lost); link.on('iceStateChanged', (s) => { if (s === 'failed' || s === 'closed') lost(); });
    });
  }
  async #lost() {
    const { link } = this; this.link = null; link?.close();
    if (this.closed || this.retrying) return;
    this.retrying = true; this.onDown();
    for (const start = Date.now(); !this.closed && Date.now() - start < PATIENCE;) {
      await wait(1500);
      if (this.closed) return;
      try { await this.#connect(); this.retrying = false; this.beat = Date.now(); this.onUp(); return; } catch (e) { if (e.type === 'full') break; }
    }
    this.retrying = false;
    if (!this.closed) this.onError('Collegamento perso.', 'lost');
  }
  #send(p) { if (this.link?.open && (this.link.dataChannel?.bufferedAmount ?? 0) < 120000) this.link.send({ p }); }

  /* ---- per tutti ---- */
  #tend() {
    if (this.closed) return;
    const now = Date.now(), slept = now - this.beat > 6000; this.beat = now; // pagina sospesa dal telefono
    if (this.hosting) {
      for (const link of [...this.links.values()]) {
        if (slept) link.heard = now; else if (now - link.heard > HOST_SILENCE) { link.close(); this.#gone(link); continue; }
        if (link.open) link.send({ k: 1 });
      }
      this.#revive(slept);
    } else if (this.link) {
      if (slept) this.heard = now - GUEST_SILENCE + 3500; else if (now - this.heard > GUEST_SILENCE) { this.#lost(); return; }
      if (this.link.open) this.link.send({ k: 1 });
    }
  }
  wake() { if (this.timer) this.#tend(); }
  publish(patch) { merge(this.mine, patch); if (this.hosting) this.#queue(this.id, patch); else this.#send(patch); }
  close() { this.closed = true; clearInterval(this.timer); clearInterval(this.flusher); if (this.hosting) this.#flush(); const { peer } = this; setTimeout(() => peer?.destroy(), this.hosting ? 200 : 0); this.links.clear(); this.states.clear(); }

  /** Elenco delle sale pubbliche: chiede a ognuna chi c'è. `tell(code, info)` con null se è vuota. */
  async browse(codes, tell) {
    this.peer = await this.#register(null);
    const asked = new Map();
    const answer = (code, info) => { const q = asked.get(code); if (!q) return; clearTimeout(q.timer); asked.delete(code); setTimeout(() => q.link?.close(), 50); if (!this.closed) tell(code, info); };
    this.peer.on('error', (e) => { const code = codes.find((c) => String(e.message).includes(PREFIX + c)); if (code) answer(code, null); });
    const ask = () => {
      if (this.closed || globalThis.document?.hidden) return;
      if (this.peer.disconnected && !this.peer.destroyed) { this.peer.reconnect(); return; }
      for (const code of codes) {
        if (asked.has(code)) continue;
        const link = this.peer.connect(PREFIX + code, { reliable: true, serialization: 'json', metadata: { probe: 1 } });
        asked.set(code, { link, timer: setTimeout(() => answer(code, null), 9000) });
        link?.on('data', (m) => answer(code, plain(m?.info) ? m.info : null));
      }
    };
    ask(); this.timer = setInterval(ask, 12000); this.refresh = ask;
  }
}

/** Stanza di un artifact di Claude: si incontra chi ha aperto la stessa pagina con il proprio account. */
export class StanzaClaude extends Base {
  constructor(claude = globalThis.claude) { super(); this.claude = claude; }
  async #hall() {
    if (this.hall) return this.hall;
    const room = await Promise.race([this.claude.use('room'), wait(9000)]);
    if (!room) throw failure('closed-room', 'Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la pagina web.');
    return this.hall = room;
  }
  async #enter(code) {
    this.room = await (await this.#hall()).join(PREFIX + code.toLowerCase());
    this.code = code;
    this.stop = this.room.onPeers((change) => this.#peers(change), () => { if (!this.closed) { this.onDown(); this.onError('Collegamento perso.', 'lost'); } });
    this.stopLine = this.room.onConnection((on) => { if (on === this.on) return; const first = this.on === undefined; this.on = on; if (!first) (on ? this.onUp : this.onDown)(); });
    await wait(2500); // gli altri rispondono entro un paio di secondi
  }
  #peers({ joined, updated, left }) {
    for (const p of [...joined, ...updated]) {
      if (p.sameTab) { this.id = p.peer; continue; }
      if (p.kind === 'agent') continue;
      // Due che aprono insieme la stessa sala pubblica: la tiene uno solo, scelto allo stesso modo da entrambi.
      if (this.hosting && p.presence?.host && p.peer < this.id) { this.onTaken(); return; }
      this.onState(p.peer, p.presence);
    }
    for (const p of left) this.onLeave(p.peer);
  }
  #led() { return this.room.peers().some((p) => !p.sameTab && p.presence?.host && !p.presence.bye); }
  async host(code = null) {
    await this.#enter(code ?? newCode());
    if (code && this.#led()) { this.close(); throw failure('unavailable-id'); }
    this.hosting = true; return this.code;
  }
  async join(code, { patient = false } = {}) {
    await this.#enter(code);
    for (const start = Date.now(); !this.#led();) {
      if (this.closed) throw failure('closed', '');
      if (!patient || Date.now() - start > PATIENCE) { this.close(); throw failure('peer-unavailable'); }
      this.onWait(failure('peer-unavailable')); await wait(1000);
    }
  }
  announce(info) { const text = JSON.stringify(info); if (text === this.told) return; this.told = text; this.hall?.presence({ sala: info ? { code: this.code, ...info } : null }).catch(() => {}); }
  publish(patch) { this.room?.presence(patch).catch(() => {}); }
  close() { this.closed = true; clearInterval(this.timer); this.stop?.(); this.stopLine?.(); if (this.told) this.announce(null); this.room?.leave().catch(() => {}); }
  async browse(codes, tell) {
    const hall = await this.#hall();
    this.refresh = () => { const open = hall.peers().map((p) => p.presence?.sala).filter(plain); for (const code of codes) tell(code, open.find((s) => s.code === code) ?? null); };
    this.stop = hall.onPeers(() => { if (!this.closed) this.refresh(); });
    setTimeout(() => { if (!this.closed) this.refresh(); }, 2000);
  }
}

/** Dentro un artifact si usa la sua stanza, altrove il collegamento diretto. */
export function chooseTransport() {
  if (globalThis.claude?.use) return new StanzaClaude();
  const host = import.meta.env?.VITE_PEER_HOST;
  return new PeerSala({ server: host ? { host, port: +(import.meta.env.VITE_PEER_PORT ?? 443), path: import.meta.env.VITE_PEER_PATH ?? '/', secure: import.meta.env.VITE_PEER_SECURE !== 'false' } : null });
}
