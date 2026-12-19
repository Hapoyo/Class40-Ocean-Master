import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COUNTDOWN } from '../src/race/race.js';
import { Session, cleanConditions, cleanName, cleanRace } from '../src/net/session.js';
import { check, pack } from '../src/net/snapshot.js';
import { cleanCode, newCode } from '../src/net/transport.js';
import { World } from '../src/sim/world.js';

/** Rete finta con ritardo e sussulti, ordinata come quelle vere, guidata da un orologio virtuale. */
class Net {
  constructor(delay = 0.06, jitter = 0.04) { Object.assign(this, { time: 100, delay, jitter, queue: [], ports: new Map(), n: 0 }); }
  port(skew) {
    const net = this, id = `p${++this.n}`;
    const port = { id, skew, state: {}, cut: false, onState() {}, onLeave() {}, onDown() {}, onUp() {}, onError() {}, announce(info) { this.info = info; }, drop(other) { net.ports.delete(other); }, wake() {},
      async host(code) { return code ?? 'ABCDE'; }, async join() {}, close() { net.ports.delete(id); for (const p of net.ports.values()) p.onLeave(id); },
      publish(patch) {
        for (const [k, v] of Object.entries(patch)) if (v === null) delete this.state[k]; else this.state[k] = v;
        net.biggest = Math.max(net.biggest ?? 0, JSON.stringify(this.state).length);
        if (this.cut) return;
        for (const p of net.ports.values()) if (p !== this && !p.cut) net.queue.push({ at: this.last = Math.max(this.last ?? 0, net.time + net.delay + Math.random() * net.jitter), to: p, from: id, text: JSON.stringify(this.state) });
      } };
    this.ports.set(id, port); return port;
  }
  run(dt) { this.time += dt; const due = this.queue.filter((m) => m.at <= this.time); this.queue = this.queue.filter((m) => m.at > this.time); due.sort((a, b) => a.at - b.at); for (const m of due) if (!m.to.cut) m.to.onState(m.from, JSON.parse(m.text)); }
}
const spec = { seed: 5, courseId: 'bastone', level: 'medio', rivals: 10, conditions: { tws: 14, twd: 200, gust: 17.5, shift: 6, currentSpeed: 0.3, currentDir: 90 } };
function player(net, name, skew, hosting) {
  const port = net.port(skew), s = new Session(port, { pid: `pid-${name}`, name, now: () => net.time + skew });
  s.notices = []; s.onNotice = (t) => s.notices.push(t);
  s.onRace = (race) => { s.worlds = (s.worlds ?? 0) + 1; const w = new World({ ...race, me: s.pid }); w.assist.crew = true; w.pilot.set('route', w.player); s.back = s.bind(w); };
  if (!hosting) { port.publish({ pid: s.pid, name }); }
  return Object.assign(s, { port });
}
async function room(names = ['Anna', 'Bruno', 'Carla'], rivals = 10) {
  const net = new Net(), all = names.map((n, i) => player(net, n, i * 1234.5, !i));
  await all[0].host(); net.run(0.2); all[0].setConfig({ ...spec });
  for (const s of all.slice(1)) s.port.publish({ pid: s.pid, name: s.name });
  for (let i = 0; i < 10; i++) net.run(0.05);
  return { net, all, go: () => all[0].start({ ...spec, rivals }), run(seconds, each) { for (let i = 0; i < seconds * 30; i++) { net.run(1 / 30); for (const s of all) if (!s.ended && !s.frozen) s.step(); each?.(i); } } };
}

test('sala, partenza e stessa flotta per tutti', async () => {
  const { net, all, go, run } = await room();
  assert.equal(all[2].crew[0].name, 'Anna'); assert.deepEqual(all[2].crew, all[0].crew); assert.equal(all[0].crew.length, 3);
  assert.equal(all[1].cfg.courseId, 'bastone');
  go(); run(8);
  for (const s of all) {
    assert.equal(s.world.race.entries.length, 11); assert.equal(s.world.race.player.id, s.pid);
    assert.ok(Math.abs(s.world.time - all[0].world.time) < 0.12, `orologi distanti ${s.world.time - all[0].world.time}`);
  }
  const ids = (s) => s.world.race.entries.map((e) => `${e.id}${e.color}`).sort().join();
  assert.equal(ids(all[1]), ids(all[0])); assert.equal(new Set(all[0].world.race.entries.map((e) => e.color)).size, 11);
  assert.ok(net.biggest < 4096, `stato troppo grande per la stanza: ${net.biggest}`);
});

test('le barche degli altri stanno dove le vede chi le governa', async () => {
  const { all, go, run } = await room();
  go(); run(10);
  let worst = 0, sum = 0, n = 0;
  run(60, (i) => {
    if (i % 15) return;
    for (const a of all) for (const b of all) if (a !== b) {
      const real = b.world.player, seen = a.world.race.entries.find((e) => e.id === b.pid).boat, d = Math.hypot(real.x - seen.x, real.z - seen.z);
      worst = Math.max(worst, d); sum += d; n++;
    }
    for (const g of all.slice(1)) for (const e of all[0].world.race.entries.filter((x) => x.skipper && !x.human)) {
      const seen = g.world.race.entries.find((x) => x.id === e.id).boat; worst = Math.max(worst, Math.hypot(e.boat.x - seen.x, e.boat.z - seen.z));
    }
  });
  assert.ok(sum / n < 0.6, `scarto medio ${(sum / n).toFixed(2)} m`); assert.ok(worst < 4, `scarto massimo ${worst.toFixed(2)} m`);
});

test('regata intera online: stessi arrivi e stessa classifica su tutti i dispositivi', async () => {
  const { all, go, run } = await room(['Anna', 'Bruno'], 3);
  go();
  for (let m = 0; m < 40 && !all.every((s) => s.world.race.entries.every((e) => e.finished)); m++) run(60);
  const table = (s) => s.world.race.standings().map(({ entry: e }) => `${e.id} ${e.time?.toFixed(1)} ${e.penalty}`);
  assert.ok(all[0].world.race.entries.every((e) => e.finished), 'tutti arrivano');
  assert.deepEqual(table(all[1]), table(all[0]));
  all[0].backToLobby(); run(1);
  assert.equal(all[1].phase, 'lobby');
});

test('chi perde la linea prosegue col pilota e poi rientra', async () => {
  const { net, all, go, run } = await room(['Anna', 'Bruno'], 2);
  go(); run(COUNTDOWN + 40);
  const b = all[1], seen = () => all[0].world.race.entries.find((e) => e.id === b.pid);
  b.port.cut = true; b.frozen = true; run(20);
  assert.equal(seen().fresh, false); assert.ok(seen().boat.speed > 2, 'la barca continua a navigare');
  // Ricarica la pagina: nuovo collegamento, stessa persona.
  net.ports.delete(b.port.id); all[0].port.onLeave(b.port.id);
  const again = player(net, 'Bruno', 777, false); all[1] = again; run(3);
  assert.equal(again.worlds, 1); assert.ok(again.back, 'riprende la sua barca'); assert.equal(seen().fresh, true);
  const d = Math.hypot(seen().boat.x - again.world.player.x, seen().boat.z - again.world.player.z);
  assert.ok(d < 6, `rientra a ${d.toFixed(1)} m`); assert.ok(Math.abs(again.world.time - all[0].world.time) < 0.2);
});

test('se il comitato sparisce la regata continua', async () => {
  const { all, go, run } = await room(['Anna', 'Bruno', 'Carla'], 4);
  go(); run(COUNTDOWN + 20);
  all[0].port.cut = true; all[0].frozen = true; run(30);
  for (const s of all.slice(1)) { assert.ok(s.world.race.referee); assert.ok(s.world.race.entries.filter((e) => !e.human).every((e) => !e.fresh && e.boat.speed > 1)); }
  assert.ok(all[1].world.race.entries.find((e) => e.id === 'pid-Carla').fresh);
});

test('il comitato che chiude avvisa gli ospiti', async () => {
  const { all, run } = await room(['Anna', 'Bruno']);
  let text; all[1].onEnd = (t) => { text = t; };
  all[0].close(); run(1);
  assert.match(text, /Anna ha chiuso la sala/);
});

test('chi arriva a regata iniziata aspetta la prossima', async () => {
  const { net, all, go, run } = await room(['Anna', 'Bruno']);
  go(); run(5);
  const late = player(net, 'Dario', 50, false); all.push(late); run(2);
  assert.ok(late.late); assert.equal(late.worlds, undefined);
  all[0].backToLobby(); run(1); assert.deepEqual(all[1].crew.map((c) => c.name), ['Anna', 'Bruno', 'Dario']);
  go(); run(2); assert.equal(late.worlds, 1);
});

test('i messaggi malformati non fanno danni', async () => {
  const { all, go, run } = await room(['Anna', 'Bruno'], 2);
  go(); run(3);
  const id = all[1].port.id, s = all[0];
  for (const bad of [null, 5, {}, { pid: 'pid-Bruno', s: 'x' }, { pid: 'pid-Bruno', s: [1, NaN] }, { pid: 'pid-Bruno', s: Array(23).fill(1e300) }, { pid: 'pid-Anna', s: pack(s.world.race.entries[1], 5) }]) s.port.onState(id, bad);
  run(2);
  for (const e of s.world.race.entries) assert.ok(Number.isFinite(e.boat.x + e.boat.speed + e.boat.heading) && Math.abs(e.boat.x) < 2000);
  assert.equal(check(Array(23).fill(null)), null); assert.equal(check('ciao'), null);
  assert.equal(cleanName('  <b>Mario\u0000\n Rossi dei Venti </b>').includes('<'), false); assert.equal(cleanName(''), 'Ospite');
  assert.equal(cleanRace({ courseId: 'boh', crew: [1] }), null); assert.equal(cleanConditions({ tws: 'x' }).tws, 14);
  assert.match(newCode(), /^[A-Z2-9]{5}$/); assert.equal(cleanCode(' ab-c2 3z'), 'ABC23');
});

test('chi ospita ricarica la pagina: stessa sala, stessa regata, tutti ancora dentro', async () => {
  const { net, all, go, run } = await room(['Anna', 'Bruno'], 3);
  go(); run(COUNTDOWN + 30);
  const [a, b] = all, saved = JSON.parse(JSON.stringify(a.save())), before = b.world.player, leg = a.world.race.entries.map((e) => `${e.id}${e.leg}${e.penalty}`);
  a.port.cut = true; a.frozen = true; run(15); // pagina chiusa per un po'
  net.ports.delete(a.port.id); b.port.onLeave(a.port.id);
  const again = player(net, 'Anna', 0, true); all[0] = again;
  await again.host('ABCDE', null, saved); run(4);
  assert.ok(again.back, 'ritrova le barche'); assert.equal(b.worlds, 1, 'gli ospiti non ripartono da capo'); assert.equal(b.world.player, before);
  assert.ok(Math.abs(again.world.time - b.world.time) < 0.3, 'orologio comune'); assert.equal(again.world.race.entries.length, 5);
  assert.equal(leg.length, 5); assert.ok(b.world.race.entries.slice(1).every((e) => e.fresh)); assert.equal(b.world.race.referee, false);
  for (const e of again.world.race.entries) { const seen = b.world.race.entries.find((x) => x.id === e.id).boat; assert.ok(Math.hypot(e.boat.x - seen.x, e.boat.z - seen.z) < 4, e.id); }
});

test('in sala si tiene il posto a chi si allontana, poi lo si libera', async () => {
  const { net, all, run } = await room(['Anna', 'Bruno', 'Carla']);
  const [a, b] = all;
  const tend = (s) => { for (let i = 0; i < s; i++) { run(1); for (const x of all) x.tend(); } };
  net.ports.delete(b.port.id); a.port.onLeave(b.port.id); tend(5);
  assert.deepEqual(a.crew.filter((c) => c.away).map((c) => c.name), ['Bruno']); assert.equal(all[2].crew.length, 3);
  const again = player(net, 'Bruno', 5, false); all[1] = again; tend(2);
  assert.equal(a.crew.length, 3); assert.ok(!a.crew.some((c) => c.away), 'rientra al suo posto');
  net.ports.delete(again.port.id); a.port.onLeave(again.port.id); tend(200);
  assert.equal(a.crew.length, 2);
});

test('chi ospita toglie una persona e la sala pubblica si racconta', async () => {
  const { all, run } = await room(['Anna', 'Bruno', 'Carla']);
  let why; all[1].onEnd = (_, w) => { why = w; };
  all[0].open = true; all[0].tend(); assert.equal(all[0].port.info.n, 3); assert.equal(all[0].port.info.race, 0);
  all[0].remove('pid-Bruno'); run(1);
  assert.equal(why, 'out'); assert.deepEqual(all[2].crew.map((c) => c.name), ['Anna', 'Carla']);
});

test('in una sala pubblica chi resta senza guida se ne accorge', async () => {
  const { all, run } = await room(['Anna', 'Bruno']);
  let why; all[1].onEnd = (_, w) => { why = w; }; all[1].open = true; all[0].frozen = true; all[0].port.cut = true;
  all[1].port.onDown(); for (let i = 0; i < 25; i++) { run(1); all[1].tend(); }
  assert.equal(why, 'lost');
});
