/** Servizio di messaggi finto, per provare le sale senza passare da quelli veri. */
import assert from 'node:assert/strict';

/** Capisce solo i quattro pacchetti che servono e spezza i messaggi come fa la rete. */
export class Service {
  constructor() { this.clients = new Set(); this.seen = []; const service = this; this.Socket = class { constructor(url) { service.open(this, url); } send(d) { service.take(this, new Uint8Array(d)); } close() { service.clients.delete(this); } }; }
  open(s, url) { s.url = url; s.topics = new Set(); s.bufferedAmount = 0; if (this.off?.(url)) { setTimeout(() => s.onclose?.({}), 5); return; } this.clients.add(s); setTimeout(() => s.onopen?.(), 2); }
  say(s, bytes) { const cut = 1 + Math.floor(Math.random() * (bytes.length - 1)); setTimeout(() => { if (!this.clients.has(s)) return; s.onmessage?.({ data: bytes.slice(0, cut).buffer }); s.onmessage?.({ data: bytes.slice(cut).buffer }); }, 3); }
  take(s, d) {
    let size = 0, shift = 0, k = 1; do { size += (d[k] & 127) * 2 ** shift; shift += 7; } while (d[k++] > 127);
    const type = d[0] >> 4, body = d.subarray(k, k + size); assert.equal(body.length, size);
    if (type === 1) this.say(s, new Uint8Array([0x20, 2, 0, 0]));
    if (type === 8) { for (let at = 2; at < body.length;) { const n = (body[at] << 8) | body[at + 1]; s.topics.add(new TextDecoder().decode(body.subarray(at + 2, at + 2 + n))); at += 3 + n; } this.say(s, new Uint8Array([0x90, 3, 0, 1, 0])); }
    if (type === 3) { const n = (body[0] << 8) | body[1], topic = new TextDecoder().decode(body.subarray(2, 2 + n)); this.seen.push([s.url, topic, body.slice(2 + n)]); this.#pass(s.url, topic, d); }
  }
  #pass(url, topic, packet) { for (const c of this.clients) if (c.url === url && c.topics.has(topic)) this.say(c, packet.slice()); }
  /** Un messaggio arrivato da qualcuno che qui non c'è. */
  spread(url, topic, bytes) { const name = new TextEncoder().encode(topic), size = 2 + name.length + bytes.length; this.#pass(url, topic, new Uint8Array([0x30, ...(size > 127 ? [(size & 127) | 128, size >> 7] : [size]), name.length >> 8, name.length & 255, ...name, ...bytes])); }
  /** Fa cadere le linee di un servizio e, se si vuole, lo tiene chiuso. */
  drop(url, off) { this.off = off ? (u) => u === url : null; for (const s of [...this.clients]) if (s.url === url) { this.clients.delete(s); s.onclose?.({}); } }
}
