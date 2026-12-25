import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Mqtt } from '../src/net/mqtt.js';
import { Ponte } from '../src/net/transport.js';
import { Service } from './fakes/messages.js';

const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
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

/** Un gioco di un'altra versione: scrive sui suoi canali e non capisce i nostri. */
function stranger(service, id) {
  const line = new Mqtt('uno', { Socket: service.Socket }), got = []; line.onMessage = (topic, bytes) => got.push([topic, bytes]); line.connect();
  const code = (v) => new TextEncoder().encode(JSON.stringify(v));
  return { id, line, got, say: (topic, m) => line.publish(topic, code(m)), async seal(room, topic, m) {
    const hash = async (salt) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${room}`))), key = await crypto.subtle.importKey('raw', await hash('chiave'), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12)), sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, code(m))), out = new Uint8Array(12 + sealed.length); out.set(iv); out.set(sealed, 12);
    line.publish(`${topic}/p/${[...(await hash('canale')).slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('')}`, out);
  } };
}

test('chi ha una versione di prima si vede, in sala, nella sala privata e al porto', async () => {
  const service = new Service(), old = stranger(service, 'nonno'), a = person(service, 'anna'), b = person(service, 'bruno'), eye = person(service, 'carla'), seen = { a: [], b: [], eye: [] };
  a.onStrangers = (l) => seen.a.push(l); b.onStrangers = (l) => seen.b.push(l); eye.onStrangers = (l) => seen.eye.push(l);
  a.publish({ name: 'Anna' }); await a.open('capri'); b.publish({ name: 'Bruno' }); await b.open('ABC23'); await eye.browse(['capri'], () => {}, 'Carla'); await wait(40);
  old.say('class40om5/capri', ['nonno', 1, 1, 'f', 1, { name: 'Nonno', pid: 'nonno' }]); await old.seal('ABC23', 'class40om4', ['nonno', 1, 2, 'f', 1, { name: 'Nonno' }]); old.say('class40om5/porti', { k: 's', id: 'nonno', code: 'capri', n: 2, names: ['Nonno', 'Zia'] }); await wait(60);
  assert.deepEqual(seen.a.at(-1), [{ name: 'Nonno', v: null }]); assert.deepEqual(seen.b.at(-1), [{ name: 'Nonno', v: null }]); assert.deepEqual(seen.eye.at(-1).map((s) => s.name), ['Nonno', 'Zia']);
  assert.equal(a.log.state.size, 0, 'non è uno della sala: non lo si può capire');
  old.say('class40om5/capri', ['nonno', 1, 3, 'p', 1, { bye: 1, host: null }]); await wait(1100); assert.deepEqual(seen.a.at(-1), [], 'se esce sparisce');
  // Messaggi storti: niente nome, niente identità, niente JSON.
  const before = seen.a.length; for (const m of [null, 3, [], ['x', 1, 1, 'f', 1, null], ['x', 1, 1, 'f', 1, { name: 7 }], [{}, 1, 1, 'f', 1, { name: 'Y' }]]) old.say('class40om5/capri', m); old.line.publish('class40om5/capri', new Uint8Array([1, 2, 3])); await wait(60); assert.equal(seen.a.length, before);
  for (const p of [a, b, eye]) p.close(); old.line.close();
});

test('ognuno dice la propria versione su un canale che non cambia, così la capisce anche chi verrà dopo', async () => {
  const service = new Service(), next = stranger(service, 'dora'), a = person(service, 'anna'), b = person(service, 'bruno'), roll = 'class40om/versioni/ponza'; let seen = null;
  a.onStrangers = (l) => { seen = l; }; a.publish({ name: 'Anna' }); b.publish({ name: 'Bruno' }); await a.open('ponza'); await b.open('ponza'); next.line.subscribe(roll); await wait(40);
  next.say(roll, { id: 'dora', lang: 'class40om9', v: '9.1.0', name: 'Dora' }); await wait(60); assert.deepEqual(seen, [{ name: 'Dora', v: '9.1.0' }]);
  const heard = next.got.map(([, bytes]) => JSON.parse(new TextDecoder().decode(bytes))).filter((m) => m.id !== 'dora'); assert.deepEqual([...new Set(heard.map((m) => m.name))].sort(), ['Anna', 'Bruno'], 'chi arriva sente subito chi c’è'); assert.ok(heard.every((m) => m.lang && /^\d+\.\d+\.\d+$/.test(m.v)));
  // Chi parla lo stesso linguaggio sta già nella sala: qui non conta. E due che si rispondono non vanno avanti all'infinito.
  next.say(roll, { id: 'zoe', lang: heard[0].lang, v: '7.0.0', name: 'Zoe' }); await wait(40); assert.equal(seen.length, 1); const n = next.got.length; for (let i = 0; i < 5; i++) next.say(roll, { id: 'dora', lang: 'class40om9', v: '9.1.0', name: 'Dora' }); await wait(60); assert.ok(next.got.length - n <= 5 + 1, `${next.got.length - n} messaggi`);
  for (const p of [a, b]) p.close(); next.line.close();
});
