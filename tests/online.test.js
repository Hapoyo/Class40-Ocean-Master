import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Session, cleanConditions, cleanName, cleanRace } from '../src/net/session.js';
import { check, pack } from '../src/net/snapshot.js';
import { cleanCode, newCode } from '../src/net/transport.js';
import { PLAN, cleanPlan } from '../src/race/course.js';
import { newSeries, score } from '../src/race/series.js';
import { VERSION } from '../src/services/version.js';
import { World } from '../src/sim/world.js';

/** Rete finta con ritardo e sussulti, ordinata come quelle vere, guidata da un orologio virtuale. */
class Net {
  constructor(delay = 0.06, jitter = 0.04) { Object.assign(this, { time: 100, delay, jitter, queue: [], ports: new Map(), n: 0 }); }
  port(skew) {
    const net = this, id = `p${++this.n}`;
    const port = { id, skew, state: {}, cut: false, onState() {}, onLeave() {}, onDown() {}, onUp() {}, announce(info) { this.info = info; }, wake() {},
      async open() { this.on = true; this.publish({}); for (const p of net.ports.values()) if (p !== this && p.on && !p.cut) p.publish({}); }, close() { net.ports.delete(id); for (const p of net.ports.values()) p.onLeave(id); },
      publish(patch) {
        for (const [k, v] of Object.entries(patch)) if (v === null) delete this.state[k]; else this.state[k] = v;
        net.biggest = Math.max(net.biggest ?? 0, JSON.stringify(this.state).length);
        if (this.cut || !this.on) return;
        for (const p of net.ports.values()) if (p !== this && p.on && !p.cut) net.queue.push({ at: this.last = Math.max(this.last ?? 0, net.time + net.delay + Math.random() * net.jitter), to: p, from: id, text: JSON.stringify(this.state) });
      } };
    this.ports.set(id, port); return port;
  }
  run(dt) { this.time += dt; const due = this.queue.filter((m) => m.at <= this.time); this.queue = this.queue.filter((m) => m.at > this.time); due.sort((a, b) => a.at - b.at); for (const m of due) if (!m.to.cut) m.to.onState(m.from, JSON.parse(m.text)); }
}
const spec = { seed: 5, courseId: 'bastone', level: 'medio', rivals: 10, conditions: { tws: 14, twd: 200, gust: 17.5, shift: 6, currentSpeed: 0.3, currentDir: 90 } };
function player(net, name, skew = 0) {
  const port = net.port(skew), s = new Session(port, { pid: `pid-${name}`, name, now: () => net.time + skew });
  s.notices = []; s.onNotice = (t) => s.notices.push(t);
  s.onRace = (race) => { s.worlds = (s.worlds ?? 0) + 1; const w = new World({ ...race, me: race.me }); w.assist.crew = true; w.pilot.set('route', w.player); s.back = s.bind(w); };
  return Object.assign(s, { port });
}
const real = () => new Promise((r) => { setTimeout(r, 5); });
/** Fa entrare una persona: il tempo finto corre finché non è dentro. */
async function enter(net, s, options) {
  let done = false; const p = s.enter('ABCDE', options).finally(() => { done = true; });
  for (let i = 0; i < 400 && !done; i++) { net.run(0.05); await real(); }
  return p;
}
async function room(names = ['Anna', 'Bruno', 'Carla'], rivals = 10) {
  const net = new Net(), all = names.map((n, i) => player(net, n, i * 1234.5));
  for (const s of all) await enter(net, s, { lead: s === all[0] });
  all[0].setConfig({ ...spec }); for (let i = 0; i < 10; i++) net.run(0.05);
  const run = (seconds, each) => { for (let i = 0; i < seconds * 30; i++) { net.run(1 / 30); for (const s of all) if (!s.ended && !s.frozen) { s.step(); if (i % 30 === 0) s.tend(); } each?.(i); } };
  return { net, all, go: () => all[0].start({ ...spec, rivals }), run };
}
/** La pagina sparisce senza salutare, e la rete se ne accorge. */
const vanish = (net, s) => { s.port.cut = true; s.frozen = true; net.ports.delete(s.port.id); for (const p of net.ports.values()) p.onLeave(s.port.id); };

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

test('in sala si sa che versione ha ognuno, e chi parla un altro linguaggio è segnalato a parte', async () => {
  const { net, all: [a, b, c], run } = await room(); let told = 0; a.onChange = () => { told++; };
  assert.deepEqual([a, b, c].map((s) => a.versionOf(s.pid)), [VERSION, VERSION, VERSION]); assert.equal(a.versionOf('nessuno'), undefined);
  b.port.publish({ v: '6.9.2' }); c.port.publish({ v: null }); run(1); assert.equal(a.versionOf(b.pid), '6.9.2'); assert.equal(a.versionOf(c.pid), null, 'chi non la dice ne ha una di prima');
  c.port.publish({ v: '<b>9.9.9</b>' }); run(1); assert.equal(a.versionOf(c.pid), null); assert.equal(b.versionOf(b.pid), VERSION, 'la propria la si sa da soli');
  vanish(net, b); run(1); assert.equal(a.versionOf(b.pid), undefined, 'chi è sparito non si segnala');
  told = 0; a.port.onStrangers([{ name: 'Nonno', v: null }]); assert.deepEqual(a.strangers, [{ name: 'Nonno', v: null }]); assert.ok(told, 'la sala si ridisegna');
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
  go(); run(300 + 40);
  const b = all[1], seen = () => all[0].world.race.entries.find((e) => e.id === b.pid);
  vanish(net, b);
  // La strada fatta, non la velocità di un istante: può capitare proprio in mezzo a una virata.
  let way = 0; for (let i = 0; i < 20; i++) { const { x, z } = seen().boat; run(1); way += Math.hypot(seen().boat.x - x, seen().boat.z - z); }
  assert.equal(seen().fresh, false); assert.ok(way > 25, `la barca continua a navigare: ${way.toFixed(0)} m in 20 s`);
  // Ricarica la pagina: nuovo collegamento, stessa persona.
  const again = player(net, 'Bruno', 777); all[1] = again; await enter(net, again, { lead: false }); run(3);
  assert.equal(again.worlds, 1); assert.ok(again.back, 'riprende la sua barca'); assert.equal(seen().fresh, true);
  const d = Math.hypot(seen().boat.x - again.world.player.x, seen().boat.z - again.world.player.z);
  assert.ok(d < 6, `rientra a ${d.toFixed(1)} m`); assert.ok(Math.abs(again.world.time - all[0].world.time) < 0.2);
});

test('in regata la guida passa di mano senza fermare nulla', async () => {
  for (const how of ['esce', 'sparisce']) {
    const { net, all, go, run } = await room(['Anna', 'Bruno', 'Carla'], 4);
    go(); run(330); const [a, b, c] = all, worlds = [b.world, c.world], t = b.world.time, boats = b.world.race.entries.map((e) => [e, e.boat.x, e.boat.z]);
    if (how === 'esce') { a.close(); run(0.5); net.ports.delete(a.port.id); } else vanish(net, a);
    run(12);
    assert.ok(b.hosting && !c.hosting, how); assert.equal(c.hostName, 'Bruno'); assert.deepEqual([b.world, c.world], worlds); assert.equal(b.phase, 'race');
    assert.ok(Math.abs(b.world.time - t - 12) < 1, 'l’orologio non salta'); assert.ok(Math.abs(b.world.time - c.world.time) < 0.2);
    assert.ok(b.world.race.referee && !c.world.race.referee); assert.ok(boats.every(([e, x, z]) => Math.hypot(e.boat.x - x, e.boat.z - z) < 12 * 9));
    for (const e of b.world.race.entries) { const s = c.world.race.entries.find((x) => x.id === e.id).boat; assert.ok(Math.hypot(e.boat.x - s.x, e.boat.z - s.z) < 4, e.id); }
    // Chi guidava torna: riprende la sua barca, ma la guida resta dov'è.
    const again = player(net, 'Anna', 99); all[0] = again; await enter(net, again, { lead: true }); run(3);
    assert.ok(!again.hosting && b.hosting); assert.ok(again.back); assert.equal(again.world.race.player.id, 'pid-Anna');
  }
});

test('cade la linea di chi guida: al ritorno non ci sono due comitati', async () => {
  const { all, go, run } = await room(['Anna', 'Bruno', 'Carla'], 2);
  go(); run(320); const [a, b] = all, world = a.world;
  a.port.cut = true; a.port.onDown(); for (const s of all.slice(1)) s.port.onLeave(a.port.id); run(15);
  assert.ok(a.hosting && b.hosting); assert.ok(b.term > a.term);
  a.port.cut = false; a.port.onUp(); for (const s of all) s.port.publish({}); run(5);
  assert.ok(!a.hosting && b.hosting); assert.equal(a.world, world, 'resta in regata'); assert.equal(a.hostName, 'Bruno');
  assert.ok(Math.abs(a.world.time - b.world.time) < 0.3);
  assert.ok(b.world.race.entries.find((e) => e.id === 'pid-Anna').fresh);
});

test('in sala la guida passa al primo dell’elenco; quella privata torna a chi l’ha aperta', async () => {
  const { net, all, run } = await room(['Anna', 'Bruno', 'Carla']);
  const [a, b, c] = all; let led; b.onLead = (cfg) => { led = cfg; };
  a.close(); run(4);
  assert.ok(b.hosting && !c.hosting); assert.equal(led.courseId, 'bastone'); assert.deepEqual(c.crew.map((x) => x.name), ['Bruno', 'Carla']); assert.equal(c.cfg.courseId, 'bastone');
  const again = player(net, 'Anna', 5); all[0] = again; await enter(net, again, { lead: true, owner: 'pid-Anna' }); run(4);
  assert.ok(again.hosting && !b.hosting && !c.hosting, 'torna ad Anna'); assert.equal(c.hostName, 'Anna'); assert.equal(again.crew.length, 3);
});

test('chi arriva a regata iniziata prende una barca del computer', async () => {
  const { net, all, go, run } = await room(['Anna', 'Bruno'], 3);
  go(); run(340);
  const late = player(net, 'Dario', 50); all.push(late); const entering = enter(net, late, { lead: false }); for (let i = 0; i < 60; i++) { run(0.1); await real(); } await entering; run(4);
  assert.equal(late.worlds, 1); assert.equal(late.world.race.player.id, 'pid-Dario'); assert.equal(late.world.race.entries.length, 5);
  for (const s of all) { const e = s.world.race.entries.find((x) => x.id === 'pid-Dario'); assert.ok(e.human); assert.equal(e.name, 'Dario'); }
  const at = (s) => s.world.race.entries.find((x) => x.id === 'pid-Dario').boat;
  assert.ok(Math.hypot(at(late).x - at(all[0]).x, at(late).z - at(all[0]).z) < 4); assert.ok(all[0].world.race.entries.find((x) => x.id === 'pid-Dario').fresh);
  all[0].backToLobby(); run(2); assert.deepEqual(all[1].crew.map((c) => c.name), ['Anna', 'Bruno', 'Dario']);
});

test('senza barche libere si aspetta la regata dopo', async () => {
  const { net, all, go, run } = await room(['Anna', 'Bruno'], 0);
  go(); run(5);
  const late = player(net, 'Dario', 50); all.push(late); const entering = enter(net, late, { lead: false }); for (let i = 0; i < 40; i++) { run(0.1); await real(); } await entering; run(2);
  assert.ok(late.late); assert.equal(late.worlds, undefined);
  all[0].backToLobby(); run(1); go(); run(2); assert.equal(late.worlds, 1);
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

test('chi guida ricarica la pagina da solo: stessa regata, stesse barche', async () => {
  const { net, all, go, run } = await room(['Anna'], 3);
  go(); run(330);
  const a = all[0], saved = JSON.parse(JSON.stringify(a.save())), was = a.world.race.entries.map((e) => [e.id, e.boat.x, e.boat.z]);
  vanish(net, a); for (let i = 0; i < 10; i++) net.run(0.5);
  const again = player(net, 'Anna', 0); all[0] = again; await enter(net, again, { lead: true, saved }); run(2);
  assert.ok(again.hosting && again.back); assert.ok(again.world.time > 330);
  for (const [id, x, z] of was) { const b = again.world.race.entries.find((e) => e.id === id).boat; assert.ok(Math.hypot(b.x - x, b.z - z) < 120, id); }
});

test('in sala si tiene il posto a chi si allontana, poi lo si libera', async () => {
  const { net, all, run } = await room(['Anna', 'Bruno', 'Carla']);
  const [a, b] = all;
  vanish(net, b); run(5);
  assert.deepEqual(a.crew.filter((c) => c.away).map((c) => c.name), ['Bruno']); assert.equal(all[2].crew.length, 3);
  const again = player(net, 'Bruno', 5); all[1] = again; await enter(net, again, { lead: false }); run(2);
  assert.equal(a.crew.length, 3); assert.ok(!a.crew.some((c) => c.away), 'rientra al suo posto');
  vanish(net, again); run(200);
  assert.equal(a.crew.length, 2);
});

test('chi guida toglie una persona e la sala pubblica si racconta', async () => {
  const { all, run } = await room(['Anna', 'Bruno', 'Carla']);
  let why; all[1].onEnd = (_, w) => { why = w; };
  all[0].open = true; all[0].tend(); assert.deepEqual(all[0].port.info.names, ['Anna', 'Bruno', 'Carla']); assert.equal(all[0].port.info.race, 0);
  all[0].remove('pid-Bruno'); run(1);
  assert.equal(why, 'out'); assert.deepEqual(all[2].crew.map((c) => c.name), ['Anna', 'Carla']);
});

test('due persone aprono insieme la stessa sala vuota: guida una sola', async () => {
  const net = new Net(), a = player(net, 'Anna'), b = player(net, 'Bruno', 8), all = [a, b];
  for (const s of all) s.open = true;
  await Promise.all([enter(net, a, { lead: true }), enter(net, b, { lead: true })]);
  for (let i = 0; i < 60; i++) { net.run(0.1); for (const s of all) s.tend(); }
  assert.equal(all.filter((s) => s.hosting).length, 1); assert.equal(a.crew.length, 2); assert.deepEqual(a.crew, b.crew);
});

/** Un campionato di sette prove quasi finito, con un percorso disegnato lungo: il caso più pesante da trasmettere. */
function championship(crew) {
  const plan = cleanPlan({ id: 'giro1', name: 'Il giro delle isole', laps: 1, marks: Array.from({ length: PLAN.marks }, (_, i) => [900 * Math.sin(i) - 12000, 900 * Math.cos(i) + 21000, 'starboard']), finish: [-15000, 15000], at: { lat: 40.79712, lon: 13.43128, name: 'Santo Stefano' } });
  const series = newSeries({ of: 7, seed: 123456, wind: 14, boat: 'class40', level: 'esperto', rivals: 10, courses: [['mio', plan], ['bastone', null], ['doppio', null]] });
  for (let i = 0; i < 6; i++) score(series, [...crew.map((c) => ({ id: c.id, name: c.name })), ...Array.from({ length: 8 }, (_, k) => ({ id: `pc${k}`, name: 'Vent Debout' }))]);
  return { plan, series };
}

test('campionato fra amici: posto, percorso disegnato e punti arrivano uguali a tutti', async () => {
  const { net, all, run } = await room(['Massimiliano', 'Bruno', 'Carla']), { plan, series } = championship(all[0].crew), place = { lat: 40.79712, lon: 13.43128, name: 'Santo Stefano' };
  all[0].setConfig({ ...spec, courseId: 'mio', plan, place, races: 7, series }); run(1);
  assert.deepEqual(all[2].cfg.plan, plan); assert.deepEqual(all[2].cfg.place, place); assert.deepEqual(all[2].cfg.series, series); assert.equal(all[2].cfg.races, 7);
  all[0].start({ ...spec, courseId: 'mio', plan, place, shift: [1200, -800], series }); run(6);
  for (const s of all) { assert.deepEqual(s.race.series, series); assert.deepEqual(s.race.shift, [1200, -800]); assert.equal(s.world.race.course.name, plan.name); assert.equal(s.world.race.course.marks.length, PLAN.marks); }
  const [a, b] = all.map((s) => s.world.race.course.marks.map((m) => [m.x, m.z].map(Math.round).join())); assert.deepEqual(a, b);
  assert.ok(net.biggest < 4096, `stato troppo grande per la stanza: ${net.biggest}`);
});

test('chi subentra alla guida eredita posto, percorso e campionato, non mette i suoi', async () => {
  for (const when of ['in sala', 'in regata']) {
    const { all, run } = await room(['Anna', 'Bruno', 'Carla'], 2), [a, b, c] = all, { plan, series } = championship(a.crew), place = { lat: 40.79712, lon: 13.43128, name: 'Santo Stefano' };
    // Il menu di chi ascolta: a ogni novità, se guida, trasmette le proprie scelte. È qui che si perdevano quelle degli altri.
    let menu = { ...spec, courseId: 'doppio', place: null, races: 1, series: null }, led = null;
    b.onLead = (cfg) => { led = cfg; if (cfg) menu = { ...menu, courseId: cfg.courseId, plan: cfg.plan, place: cfg.place, races: cfg.races, series: cfg.series }; };
    b.onChange = () => { if (b.hosting) b.setConfig(menu); };
    a.setConfig({ ...spec, courseId: 'mio', plan, place, races: 7, series }); run(1);
    if (when === 'in regata') { a.start({ ...spec, rivals: 2, courseId: 'mio', plan, place, shift: [0, 0], series }); run(20); }
    a.close(); run(12);
    assert.ok(b.hosting, when); assert.deepEqual(led.place, place, when); assert.equal(led.races, 7); assert.deepEqual(led.series, series); assert.equal(led.plan.id, 'giro1'); assert.deepEqual(b.cfg.place, place);
    if (when === 'in sala') { run(1); assert.deepEqual(c.cfg.place, place); assert.deepEqual(c.cfg.series, series); } else { assert.equal(c.phase, 'race'); b.backToLobby(); run(1); assert.deepEqual(c.cfg.series, series); }
  }
});
