/**
 * Client MQTT 3.1.1 ridotto a quello che serve: collegarsi via WebSocket, iscriversi, pubblicare (QoS 0).
 * Se la linea cade riprova da solo, con pause crescenti, e si reiscrive.
 */
const text = new TextEncoder(), words = new TextDecoder();
const field = (s) => { const b = text.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
function packet(head, ...parts) {
  const size = parts.reduce((n, p) => n + p.length, 0), length = [];
  let n = size; do { length.push((n % 128) | (n > 127 ? 128 : 0)); n = Math.floor(n / 128); } while (n);
  const out = new Uint8Array(1 + length.length + size); out[0] = head; out.set(length, 1);
  let at = 1 + length.length; for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}
const KEEP = 30, PING = 12000, DEAD = 26000, MAX = 65536;

export class Mqtt {
  constructor(url, { Socket = globalThis.WebSocket } = {}) {
    Object.assign(this, { url, Socket, topics: new Set(), up: false, tries: 0 });
    this.onUp = this.onDown = this.onMessage = () => {};
  }
  connect() {
    clearTimeout(this.retry);
    if (this.closed || this.socket) return;
    let s;
    try { s = this.socket = new this.Socket(this.url, 'mqtt'); } catch { this.#again(); return; }
    s.binaryType = 'arraybuffer'; this.rest = new Uint8Array(0); this.heard = Date.now();
    this.limit = setTimeout(() => { if (!this.up) this.#lost(s); }, 8000);
    s.onopen = () => s.send(packet(0x10, field('MQTT'), [4, 2, 0, KEEP], field(`c40${Math.random().toString(36).slice(2, 14)}`)));
    s.onmessage = ({ data }) => { if (this.socket === s) this.#read(new Uint8Array(data)); };
    s.onclose = s.onerror = () => this.#lost(s);
  }
  #lost(s) {
    if (this.socket !== s) return;
    clearTimeout(this.limit); this.socket = null; s.onclose = s.onerror = s.onmessage = s.onopen = null;
    try { s.close(); } catch { /* già chiusa */ }
    const was = this.up; this.up = false;
    if (was) this.onDown();
    this.#again();
  }
  #again() { if (this.closed) return; clearTimeout(this.retry); this.retry = setTimeout(() => this.connect(), Math.min(12000, 500 * 2 ** this.tries++)); }
  #read(data) {
    this.heard = Date.now();
    let all = data;
    if (this.rest.length) { all = new Uint8Array(this.rest.length + data.length); all.set(this.rest); all.set(data, this.rest.length); }
    for (let at = 0; ;) {
      let size = 0, shift = 0, k = at + 1, more = true;
      while (more && k < all.length) { size += (all[k] & 127) * 2 ** shift; shift += 7; more = all[k++] > 127; }
      if (more || k + size > all.length) { this.rest = all.slice(at); if (this.rest.length > MAX) this.#lost(this.socket); return; }
      this.#packet(all[at], all.subarray(k, k + size)); at = k + size;
      if (!this.socket) return;
    }
  }
  #packet(head, body) {
    const type = head >> 4;
    if (type === 2) {
      if (body[1]) { this.#lost(this.socket); return; }
      clearTimeout(this.limit); this.up = true; this.tries = 0;
      if (this.topics.size) this.#subscribe([...this.topics]);
      this.onUp();
    } else if (type === 3) {
      const n = (body[0] << 8) | body[1], skip = 2 + n + (head & 6 ? 2 : 0);
      this.onMessage(words.decode(body.subarray(2, 2 + n)), body.slice(skip));
    }
  }
  #send(bytes) { try { this.socket.send(bytes); } catch { this.#lost(this.socket); } }
  #subscribe(topics) { this.#send(packet(0x82, [0, 1], ...topics.map((t) => [...field(t), 0]))); }
  subscribe(topic) { if (this.topics.has(topic)) return; this.topics.add(topic); if (this.up) this.#subscribe([topic]); }
  publish(topic, bytes) { if (this.up && !(this.socket.bufferedAmount > 200000)) this.#send(packet(0x30, field(topic), bytes)); }
  /** Da chiamare ogni pochi secondi: tiene viva la linea e si accorge se è morta senza dirlo. */
  tend() {
    if (!this.socket) return;
    const quiet = Date.now() - this.heard;
    if (this.up && quiet > DEAD) this.#lost(this.socket); else if (this.up && quiet > PING) this.#send(new Uint8Array([0xc0, 0]));
  }
  /** La pagina è tornata davanti: niente attese. */
  wake() { this.tries = 0; if (!this.socket) this.connect(); else this.tend(); }
  close() {
    this.closed = true; clearTimeout(this.retry); clearTimeout(this.limit);
    const s = this.socket; this.socket = null;
    if (!s) return;
    s.onclose = s.onerror = s.onmessage = s.onopen = null;
    try { if (this.up) s.send(new Uint8Array([0xe0, 0])); s.close(); } catch { /* già chiusa */ }
    this.up = false;
  }
}
