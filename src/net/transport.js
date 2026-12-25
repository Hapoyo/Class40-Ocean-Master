/**
 * Due modi per far incontrare i giocatori, con le stesse chiamate:
 * - Ponte: la sala è un canale su due servizi pubblici di messaggi (MQTT via WebSocket). Nessun collegamento diretto
 *   fra i dispositivi, quindi funziona dietro qualunque router, da PC e da telefono. Se un servizio cade resta l'altro.
 * - StanzaClaude: dentro un artifact di Claude, dove la rete esterna è chiusa.
 * Ognuno pubblica il proprio stato con `publish(patch)`: i campi si sommano, `null` cancella. Tutti sentono tutti:
 * chi fa da comitato lo decide la sessione, non il collegamento.
 * In arrivo: onState(id, stato intero), onLeave(id), onDown(), onUp(), onTaken() se la stessa persona è entrata altrove,
 * onStrangers([{ name, v }]) se nella stessa sala c'è chi ha una versione del gioco che parla un altro linguaggio.
 */
import { VERSION, cleanVersion } from '../services/version.js';
import { Mqtt } from './mqtt.js';
import { every } from './ticker.js';

const PREFIX = 'class40om6'; // cambia quando cambia il linguaggio fra i giocatori
const PAST = ['class40om5', 'class40om4', 'class40om3']; // linguaggi di prima: si ascoltano solo per accorgersi di chi ha il gioco vecchio
const ROLL = 'class40om/versioni'; // qui non cambia mai nulla: ognuno dice che versione ha, anche a chi non capirebbe il resto
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // senza lettere e cifre che si confondono
export const CODE_LENGTH = 5;
/** Sale pubbliche fisse: ci sono sempre, vuote o piene. */
export const HARBOURS = { ventotene: 'Ventotene', ponza: 'Ponza', capri: 'Capri', ischia: 'Ischia' };
export const newCode = (random = Math.random) => Array.from({ length: CODE_LENGTH }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]).join('');
export const cleanCode = (text) => String(text ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, CODE_LENGTH);

const BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];
const merge = (state, patch) => {
  for (const [k, v] of Object.entries(patch)) { if (k === '__proto__') continue; if (v === null) delete state[k]; else state[k] = v; }
  return state;
};
const plain = (v) => v && typeof v === 'object' && !Array.isArray(v);
const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
const ERRORS = {
  network: 'Non riesco a raggiungere il servizio di gioco online. Controlla la connessione: su reti aziendali o scolastiche può essere bloccato.',
  secure: 'Le sale private funzionano solo dalla pagina web del gioco.',
};
export const failure = (type, text) => Object.assign(new Error(text ?? ERRORS[type] ?? 'Il collegamento con la sala non riesce.'), { type });

class Base {
  constructor() { this.onState = this.onLeave = this.onDown = this.onUp = this.onTaken = this.onStrangers = () => {}; this.mine = {}; }
  wake() {}
}

const HEART = 2500;   // ogni quanto si ripete lo stato intero: ripara i messaggi persi e dice "ci sono"
const SILENCE = 9000; // senza notizie da tanto una persona risulta lontana
const CALL = 5000;    // ogni quanto si dice la propria versione
const FORGET = 15000; // chi ha un'altra versione si dimentica dopo tanto silenzio
const FAST = new Set(['s', 'b', 't', 'echo', 'ping']); // campi che cambiano di continuo: per questi basta un servizio solo
const text = new TextEncoder(), words = new TextDecoder();

export class Ponte extends Base {
  settle = 1600; // ms entro cui chi è già in sala ha risposto
  constructor({ pid = `g${Math.random().toString(36).slice(2, 12)}`, urls = BROKERS, Socket } = {}) {
    super(); this.pid = pid; this.boot = Date.now(); this.n = 0; this.peers = new Map(); this.others = new Map(); this.past = []; this.down = true; this.chain = Promise.resolve();
    this.lines = urls.map((url, i) => {
      const line = new Mqtt(url, Socket && { Socket });
      line.bit = 1 << i;
      line.onUp = () => { this.#hello(line); this.#status(); };
      line.onDown = () => this.#status();
      line.onMessage = (topic, bytes) => this.#receive(topic, bytes);
      return line;
    });
  }
  get links() { return this.lines.reduce((m, l) => m | (l.up ? l.bit : 0), 0); }
  async #connect() {
    for (const l of this.lines) l.connect();
    this.stop = every(1000, () => this.#tend());
    for (const t0 = Date.now(); !this.links; await wait(60)) {
      if (this.closed) throw failure('closed', '');
      if (Date.now() - t0 > 14000) { this.close(); throw failure('network'); }
    }
  }
  /** Entra nel canale della sala. Il codice privato non viaggia mai: dà il nome al canale e la chiave che lo cifra. */
  async open(code) {
    this.code = code; let room = code;
    if (!(code in HARBOURS)) {
      const { subtle } = globalThis.crypto ?? {};
      if (!subtle) throw failure('secure');
      const hash = async (salt) => new Uint8Array(await subtle.digest('SHA-256', text.encode(`${salt}:${code}`)));
      room = `p/${[...(await hash('canale')).slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
      this.key = await subtle.importKey('raw', await hash('chiave'), 'AES-GCM', false, ['encrypt', 'decrypt']);
    }
    this.topic = `${PREFIX}/${room}`; this.port = `${PREFIX}/porti`; this.#listen(room, this.topic, ...(code in HARBOURS ? [this.port] : []));
    await this.#connect();
  }
  /** Si iscrive ai propri canali e a quelli in cui si sente chi ha un'altra versione. */
  #listen(room, ...topics) {
    this.roll = `${ROLL}/${room}`; this.past = PAST.map((p) => `${p}/${room}`);
    for (const l of this.lines) for (const t of [...topics, this.roll, ...this.past]) l.subscribe(t);
  }
  #hello(line) { if (!this.topic) { this.#port({ k: 'q' }); this.#me(); return; } this.#send('q', null, [line]); }
  #status() {
    const on = !!this.links;
    if (on && this.topic) this.#whole(); // gli altri devono sapere subito da dove passo
    if (on && this.down) { for (const p of this.peers.values()) p.at = Date.now(); clearTimeout(this.falling); this.down = false; if (this.told) { this.told = false; this.onUp(); } }
    if (!on && !this.down) { this.down = true; clearTimeout(this.falling); this.falling = setTimeout(() => { if (!this.closed && this.down) { this.told = true; this.onDown(); } }, 2500); }
  }
  #tend() {
    const now = Date.now(), slept = now - (this.tended ?? now) > 4000; this.tended = now;
    for (const l of this.lines) l.tend();
    if (slept) for (const p of this.peers.values()) p.at = now; // pagina sospesa: si dà tempo a tutti di farsi sentire
    if (this.topic && now - (this.sent ?? 0) >= HEART - 200) this.#whole();
    for (const [id, p] of this.peers) if (now - p.at > SILENCE && !this.down) { this.peers.delete(id); this.onLeave(id); }
    if (this.info && now - (this.announced ?? 0) >= 4000) this.#advertise();
    if (this.menu && now - (this.greeted ?? 0) >= 4000) this.#me();
    if (now - (this.called ?? 0) >= CALL) this.#call();
    this.#strangers();
    this.look?.();
  }
  /** Servizio che basta per i messaggi frequenti: il primo che hanno tutti. Se non c'è, si usano tutti. */
  #route() {
    let common = this.links;
    for (const p of this.peers.values()) common &= p.links;
    return common ? [this.lines.find((l) => common & l.bit)] : this.lines;
  }
  #whole() { this.sent = Date.now(); this.#send('f', this.mine); }
  publish(patch) {
    merge(this.mine, patch);
    if (this.topic && !this.closed) this.#send('p', patch, Object.keys(patch).every((k) => FAST.has(k)) ? this.#route() : this.lines);
  }
  #send(kind, data, lines = this.lines) { this.#post(this.topic, [this.pid, this.boot, ++this.n, kind, this.links, data], lines); }
  #post(topic, message, lines = this.lines) {
    const bytes = text.encode(JSON.stringify(message)), { key } = this;
    if (!key) { for (const l of lines) l.publish(topic, bytes); return; }
    // Cifratura in fila: i messaggi partono nell'ordine in cui sono nati.
    this.chain = this.chain.then(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12)), sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes)), out = new Uint8Array(12 + sealed.length);
      out.set(iv); out.set(sealed, 12); for (const l of lines) l.publish(topic, out);
    }).catch(() => {});
  }
  #receive(topic, bytes) {
    if (this.closed) return;
    if (topic === this.port) { this.#news(bytes); return; }
    const take = topic === this.topic ? (m) => this.#message(m) : topic === this.roll ? (m) => this.#other(m?.id, m?.lang !== PREFIX && plain(m) && m, cleanVersion(m?.v)) : this.past.includes(topic) ? (m) => this.#before(m) : null;
    if (!take) return;
    const read = (b) => { if (!this.closed) take(JSON.parse(words.decode(b))); };
    if (!this.key) { try { read(bytes); } catch { /* non è un messaggio nostro */ } return; }
    this.arrivals = (this.arrivals ?? Promise.resolve()).then(async () => read(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, this.key, bytes.slice(12))))).catch(() => {});
  }
  #message(m) {
    if (!Array.isArray(m)) return;
    const [id, boot, n, kind, links, data] = m;
    if (typeof id !== 'string' || id.length > 24 || !Number.isFinite(boot + n)) return;
    if (id === this.pid) { if (boot > this.boot) { this.onTaken(); } return; } // sono io, entrato più tardi da un'altra parte
    let p = this.peers.get(id);
    if (p && (boot < p.boot || (boot === p.boot && n <= p.n))) return; // doppione dell'altro servizio, o pagina vecchia
    if (kind === 'q') { if (Date.now() - (this.replied ?? 0) > 250) { this.replied = Date.now(); this.#whole(); } if (!p) return; }
    if (!p || boot !== p.boot) {
      if (kind !== 'f' || !plain(data)) { if (kind === 'p' && Date.now() - (this.asked ?? 0) > 700) { this.asked = Date.now(); this.#send('q', null); } return; }
      this.peers.set(id, p = { boot });
    }
    Object.assign(p, { n, at: Date.now(), links: +links || 0 });
    if (!plain(data)) return;
    p.state = kind === 'f' ? data : merge({ ...p.state }, data);
    this.onState(id, p.state);
  }

  /* ---- chi ha un'altra versione del gioco ---- */
  #call() { if (!this.roll) return; this.called = Date.now(); this.#post(this.roll, { id: this.pid, lang: PREFIX, v: VERSION, name: this.mine.name ?? this.menu ?? '' }); }
  /** Messaggi delle versioni di prima: nella sala sono elenchi, al porto dicono chi c'è nel menu e chi nelle sale. */
  #before(m) {
    if (Array.isArray(m)) { if (m[3] === 'f' || m[5]?.bye) this.#other(m[0], !m[5]?.bye && plain(m[5]) && m[5]); return; }
    if (m?.k === 'm') this.#other(m.id, m); else if (m?.k === 's' && Array.isArray(m.names)) m.names.slice(0, 11).forEach((name, i) => this.#other(`${m.id}/${i}`, +m.n > i && { name }));
  }
  /** Si è sentito qualcuno con un'altra versione, oppure se ne è andato. */
  #other(id, who, v = null) {
    if (typeof id !== 'string' || id === this.pid) return;
    if (!who) { this.others.delete(id); return; }
    const name = typeof who.name === 'string' ? who.name : '', fresh = !this.others.has(id);
    if (!name || (fresh && this.others.size >= 20)) return;
    this.others.set(id, { name, v, at: Date.now() });
    if (fresh) this.#call(); // appena arrivato: gli si dice subito chi sono
    this.#strangers();
  }
  #strangers() {
    const now = Date.now(); for (const [id, o] of this.others) if (now - o.at > FORGET) this.others.delete(id);
    const list = [...new Map([...this.others.values()].map(({ name, v }) => [name, { name, v }])).values()], key = JSON.stringify(list);
    if (key !== (this.strange ?? '[]')) { this.strange = key; this.onStrangers(list); }
  }

  /* ---- porto: chi c'è e dove ---- */
  #port(m) { const bytes = text.encode(JSON.stringify({ ...m, id: this.pid })); for (const l of this.lines) l.publish(this.port, bytes); }
  #advertise() { this.announced = Date.now(); this.#port({ k: 's', code: this.code, ...this.info }); }
  #me() { this.greeted = Date.now(); if (this.menu) this.#port({ k: 'm', name: this.menu }); }
  /** Riassunto della sala per chi guarda l'elenco; null se non c'è più nulla da dire. */
  announce(info) {
    const was = JSON.stringify(this.info ?? null); this.info = info;
    if (JSON.stringify(info) === was) return;
    if (info) this.#advertise(); else if (this.port) this.#port({ k: 's', code: this.code, n: 0 });
  }
  #news(bytes) {
    let m; try { m = JSON.parse(words.decode(bytes)); } catch { return; }
    if (!plain(m) || m.id === this.pid) return;
    if (m.k === 'q') { if (this.info) this.#advertise(); if (this.menu) this.#me(); } else this.hear?.(m);
  }
  /**
   * Sta al porto: `tell({ rooms, people })` a ogni novità. `rooms`: codice → riassunto, oppure null se è vuota;
   * manca finché non si sa. `name` è come ci si presenta a chi guarda l'elenco, se si vuole.
   */
  async browse(codes, tell, name = '') {
    this.port = `${PREFIX}/porti`; this.menu = name;
    const rooms = new Map(), people = new Map(); let since = 0, last = '';
    this.hear = (m) => {
      const now = Date.now();
      if (m.k === 's' && codes.includes(m.code)) rooms.set(m.code, { ...m, at: now });
      if (m.k === 'm') { if (typeof m.name !== 'string' || !m.name) people.delete(m.id); else if (people.size < 60) people.set(m.id, { name: m.name, at: now }); }
      this.look();
    };
    this.look = () => {
      if (this.down || !since) { if (last !== 'giù' && this.down && since) { last = 'giù'; tell(null); } return; }
      const now = Date.now(), known = now - since > 1500;
      for (const [id, p] of people) if (now - p.at > 10000) people.delete(id);
      const out = { rooms: Object.fromEntries(codes.map((c) => { const r = rooms.get(c); return [c, r && r.n && now - r.at < 11000 ? r : known ? null : undefined]; })), people: [...people.values()].map((p) => p.name) };
      const key = JSON.stringify(out, (k, v) => (k === 'at' ? undefined : v === undefined ? 0 : v));
      if (key !== last) { last = key; tell(out); }
    };
    this.#listen('porti', this.port);
    await this.#connect(); since = Date.now(); setTimeout(() => this.look?.(), 1600);
  }
  greet(name) { if (name === this.menu) return; if (!name) this.#port({ k: 'm', name: '' }); this.menu = name; this.#me(); }
  wake() { for (const l of this.lines) l.wake(); if (this.links && this.topic) { this.#whole(); this.#send('q', null); } }
  close() {
    if (this.closed) return;
    if (this.info) this.announce(null);
    if (this.menu) this.#port({ k: 'm', name: '' });
    this.closed = true; this.look = this.hear = null; clearTimeout(this.falling); this.stop?.();
    const { lines } = this; this.chain.finally(() => { for (const l of lines) l.close(); });
  }
}

/**
 * Stanza di un artifact pubblicato su Claude: la presenza di ognuno è il suo stato, e la piattaforma la fa girare fra chi è
 * collegato con un account Claude.
 */
class StanzaClaude extends Base {
  settle = 2600;
  constructor(claude = globalThis.claude) { super(); this.claude = claude; }
  async #hall() {
    if (this.hall) return this.hall;
    const room = await Promise.race([this.claude.use('room'), wait(9000)]);
    if (!room) throw failure('closed-room', 'Qui il gioco online non è disponibile. Tu e i tuoi amici dovete aprire il gioco con un account Claude, oppure usare la pagina web.');
    return this.hall = room;
  }
  async open(code) {
    this.room = await (await this.#hall()).join(`${PREFIX}-${code.toLowerCase()}`);
    this.code = code;
    this.stop = this.room.onPeers((change) => this.#peers(change), () => { if (!this.closed) this.onDown(); });
    this.stopLine = this.room.onConnection((on) => { if (on === this.on) return; const first = this.on === undefined; this.on = on; if (!first) (on ? this.onUp : this.onDown)(); });
    this.publish(this.mine);
  }
  #peers({ joined, updated, left }) {
    for (const p of [...joined, ...updated]) if (!p.sameTab && p.kind !== 'agent') this.onState(p.peer, p.presence);
    for (const p of left) this.onLeave(p.peer);
  }
  announce(info) { const said = JSON.stringify(info ?? null); if (said === this.told) return; this.told = said; this.hall?.presence({ sala: info ? { code: this.code, ...info } : null }).catch(() => {}); }
  publish(patch) { merge(this.mine, patch); this.room?.presence(patch).catch(() => {}); }
  close() { if (this.closed) return; if (this.told) this.announce(null); if (this.menu) this.hall?.presence({ chi: null }).catch(() => {}); this.closed = true; this.stop?.(); this.stopLine?.(); this.room?.leave().catch(() => {}); }
  async browse(codes, tell, name = '') {
    const hall = await this.#hall(); let known = false;
    this.refresh = () => {
      const others = hall.peers().filter((p) => !p.sameTab), open = others.map((p) => p.presence?.sala).filter(plain);
      tell({ rooms: Object.fromEntries(codes.map((code) => [code, open.find((s) => s.code === code) ?? (known ? null : undefined)])), people: others.map((p) => p.presence?.chi).filter((n) => typeof n === 'string') });
    };
    this.greet(name);
    this.stop = hall.onPeers(() => { if (!this.closed) this.refresh(); });
    setTimeout(() => { known = true; if (!this.closed) this.refresh(); }, 2000);
  }
  greet(name) { if (name === this.menu) return; this.menu = name; this.hall?.presence({ chi: name || null }).catch(() => {}); }
}

/** Dentro un artifact si usa la sua stanza, altrove il ponte. */
export function chooseTransport(pid) {
  if (globalThis.claude?.use) return new StanzaClaude();
  const own = import.meta.env?.VITE_BROKERS;
  return new Ponte({ pid, ...(own && { urls: own.split(',') }) });
}
