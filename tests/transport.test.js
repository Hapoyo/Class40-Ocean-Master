import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Mqtt } from '../src/net/mqtt.js';
import { Ponte } from '../src/net/transport.js';

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
/** Servizio di messaggi in memoria: capisce solo i quattro pacchetti che servono e spezza i messaggi come fa la rete. */
class Service {
  constructor() { this.clients = new Set(); this.seen = []; const service = this; this.Socket = class { constructor(url) { service.open(this, url); } send(d) { service.take(this, new Uint8Array(d)); } close() { service.clients.delete(this); } }; }
  open(s, url) { s.url = url; s.topics = new Set(); s.bufferedAmount = 0; if (this.off?.(url)) { setTimeout(() => s.onclose?.({}), 5); return; } this.clients.add(s); setTimeout(() => s.onopen?.(), 2); }
  say(s, bytes) { const cut = 1 + Math.floor(Math.random() * (bytes.length - 1)); setTimeout(() => { if (!this.clients.has(s)) return; s.onmessage?.({ data: bytes.slice(0, cut).buffer }); s.onmessage?.({ data: bytes.slice(cut).buffer }); }, 3); }
  take(s, d) {
    let size = 0, shift = 0, k = 1; do { size += (d[k] & 127) * 2 ** shift; shift += 7; } while (d[k++] > 127);
    const type = d[0] >> 4, body = d.subarray(k, k + size); assert.equal(body.length, size);
    if (type === 1) this.say(s, new Uint8Array([0x20, 2, 0, 0]));
    if (type === 8) { for (let at = 2; at < body.length;) { const n = (body[at] << 8) | body[at + 1]; s.topics.add(new TextDecoder().decode(body.subarray(at + 2, at + 2 + n))); at += 3 + n; } this.say(s, new Uint8Array([0x90, 3, 0, 1, 0])); }
    if (type === 3) { const n = (body[0] << 8) | body[1], topic = new TextDecoder().decode(body.subarray(2, 2 + n)); this.seen.push([s.url, topic, body.slice(2 + n)]); for (const c of this.clients) if (c.url === s.url && c.topics.has(topic)) this.say(c, d.slice()); }
  }
  /** Fa cadere le linee di un servizio e, se si vuole, lo tiene chiuso. */
  drop(url, off) { this.off = off ? (u) => u === url : null; for (const s of [...this.clients]) if (s.url === url) { this.clients.delete(s); s.onclose?.({}); } }
}
const urls = ['uno', 'due'];
function person(service, pid) {
  const t = new Ponte({ pid, urls, Socket: service.Socket }), log = { state: new Map(), left: [], down: 0, up: 0, taken: 0 };
  t.onState = (id, s) => log.state.set(id, s); t.onLeave = (id) => log.left.push(id); t.onDown = () => log.down++; t.onUp = () => log.up++; t.onTaken = () => log.taken++;
  return Object.assign(t, { log });
}

test('client dei messaggi: iscrizione, messaggi lunghi e spezzati, ritorno dopo una caduta', async () => {
  const service = new Service(), a = new Mqtt('uno', { Socket: service.Socket }), got = [];
  a.onMessage = (topic, bytes) => got.push([topic, new TextDecoder().decode(bytes)]);
  a.subscribe('x/y'); a.connect(); await wait(30); assert.ok(a.up);
  const long = 'à'.repeat(9000); a.publish('x/y', new TextEncoder().encode(long)); await wait(20);
  assert.deepEqual(got, [['x/y', long]]);
  service.drop('uno'); assert.equal(a.up, false); await wait(700); assert.ok(a.up, 'si ricollega da solo');
  a.publish('x/y', new TextEncoder().encode('ok')); await wait(20); assert.equal(got.at(-1)[1], 'ok'); a.close();
});

test('sala: stati sommati, niente doppioni, un servizio su due basta', async () => {
  const service = new Service(), a = person(service, 'anna'), b = person(service, 'bruno');
  a.publish({ name: 'Anna', x: 1 }); await a.open('capri'); await b.open('capri'); b.publish({ name: 'Bruno' }); await wait(60);
  assert.equal(b.log.state.get('anna').name, 'Anna'); assert.equal(a.log.state.get('bruno').name, 'Bruno');
  let news = 0; b.onState = (id, s) => { news++; b.log.state.set(id, s); };
  a.publish({ y: [2], x: null }); await wait(30); assert.deepEqual(b.log.state.get('anna'), { name: 'Anna', y: [2] }); assert.equal(news, 1, 'lo stesso messaggio da due servizi conta una volta');
  const before = service.seen.length; a.publish({ s: [1] }); assert.equal(service.seen.length - before, 1, 'i messaggi frequenti passano da un servizio solo');
  service.drop('uno', true); await wait(20); a.publish({ s: [2] }); await wait(30);
  assert.deepEqual(b.log.state.get('anna').s, [2]); assert.equal(a.log.down + b.log.down, 0);
  a.close(); b.close();
});

test('sala privata: il codice non viaggia e il contenuto è cifrato', async () => {
  const service = new Service(), a = person(service, 'anna'), b = person(service, 'bruno'), other = person(service, 'carla');
  a.publish({ name: 'Anna' }); await a.open('ABC23'); await b.open('ABC23'); await other.open('ABC24'); b.publish({ name: 'Bruno' }); await wait(80);
  assert.equal(b.log.state.get('anna').name, 'Anna'); assert.equal(other.log.state.size, 0);
  for (const [, topic, bytes] of service.seen) { const raw = new TextDecoder().decode(bytes); assert.ok(!topic.includes('ABC2')); assert.ok(!raw.includes('Anna') && !raw.includes('ABC2')); }
  for (const p of [a, b, other]) p.close();
});

test('la stessa persona che rientra prende il posto della pagina vecchia', async () => {
  const service = new Service(), a = person(service, 'anna'), b = person(service, 'bruno');
  a.publish({ name: 'Anna', v: 1 }); await a.open('ponza'); await b.open('ponza'); await wait(40);
  await wait(5); const again = person(service, 'anna'); again.publish({ name: 'Anna', v: 2 }); await again.open('ponza'); await wait(60);
  assert.equal(b.log.state.get('anna').v, 2); assert.equal(b.log.state.size, 1); assert.equal(a.log.taken > 0, true); assert.equal(again.log.taken, 0);
  for (const p of [a, b, again]) p.close();
});

test('il porto racconta chi c’è nelle sale e nel menu', async () => {
  const service = new Service(), host = person(service, 'anna'), idle = person(service, 'bruno'), eye = person(service, 'carla');
  await host.open('ischia'); host.announce({ n: 1, names: ['Anna'], race: 0 });
  await idle.browse(['ischia'], () => {}, 'Bruno'); let news; await eye.browse(['ischia', 'capri'], (x) => { news = x; }); await wait(1700);
  assert.deepEqual(news.rooms.ischia.names, ['Anna']); assert.equal(news.rooms.capri, null); assert.deepEqual(news.people, ['Bruno']);
  host.close(); await wait(60); assert.equal(news.rooms.ischia, null, 'la sala chiusa sparisce subito');
  service.drop('uno', true); service.drop('due', true); service.off = () => true; await wait(1100); assert.equal(news, null, 'senza linea non si dice che è vuota');
  for (const p of [idle, eye]) p.close();
});
