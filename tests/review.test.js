/** La regata rivista: registratore, tempo ideale e punti dove si è perso. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOATS } from '../src/boats/index.js';
import { bearing, distance } from '../src/core/math.js';
import { Recorder } from '../src/race/recorder.js';
import { kindName, legs, losses, review, sailTime, toGo, totals } from '../src/race/review.js';
import { STEP, World } from '../src/sim/world.js';

/** Una regata intera, registrata come nel gioco. */
function sail(options, minutes = 60) {
  const w = new World({ conditions: { tws: 14, twd: 30, gust: 17.5, shift: 6 }, courseId: 'bastone', rivals: 3, seed: 9, countdown: 60, ...options }), tape = new Recorder(w);
  w.assist.crew = true; w.pilot.set('route', w.player);
  for (let i = 0; i < minutes * 3600 && !w.race.entries.every((e) => e.finished); i++) { w.tick(STEP); if (i % 4 === 0) tape.sample(w); for (const e of w.race.drainEvents()) if (e.seconds && ['ocs', 'touch', 'contact'].includes(e.type)) tape.note(e.type, e.entry, { seconds: e.seconds }); }
  return { w, tape };
}
const { w, tape } = sail();

test('il registratore ridà la posizione di ogni barca in ogni istante', () => {
  assert.ok(w.race.entries.every((e) => e.finished)); assert.equal(tape.boats.length, 4); assert.ok(tape.start < -55 && tape.end > 300);
  for (let k = 1; k < tape.n; k++) assert.ok(tape.clock[k] > tape.clock[k - 1]);
  for (const b of tape.boats) {
    assert.equal(tape.row(b, 0).leg, -1, 'prima del via'); assert.ok(tape.row(b, tape.n - 1).leg >= 1);
    for (let t = tape.start; t < tape.end - 1; t += 7.3) { const p = tape.at(b, t), q = tape.at(b, t + 1); assert.ok(Number.isFinite(p.x + p.z + p.speed + p.twa) && distance(p.x, p.z, q.x, q.z) < 14, 'senza salti'); }
    const k = Math.floor(tape.n / 2), at = tape.at(b, tape.clock[k]), row = tape.row(b, k); assert.ok(Math.abs(at.x - row.x) < 1e-3 && Math.abs(at.heading - row.heading) < 1e-3);
  }
});

test('una regata lunga non riempie la memoria', () => {
  const race = { ...w.race, clock: -300 }, fake = { race, ship: w.ship, land: null, wind: w.wind }, long = new Recorder({ ...fake });
  for (let t = -300; t < 9000; t += 0.25) { race.clock = t; long.sample(fake); }
  assert.ok(long.n <= 3600 && long.n > 1500); assert.ok(long.start < -299 && long.end > 8990); assert.ok(long.every > 1);
  for (let k = 1; k < long.n; k++) assert.ok(long.clock[k] - long.clock[k - 1] > 0);
});

test('il tempo ideale segue la polare', () => {
  const { polar } = BOATS.class40, { up, down } = polar.targets(14), nm = 1852;
  const beat = sailTime(polar, 14, 0, 0, -nm), run = sailTime(polar, 14, 0, 0, nm), reach = sailTime(polar, 14, 0, nm, 0);
  assert.ok(beat > (3600 / up.vmg) * 0.99 && beat < (3600 / up.vmg) * 1.12, 'controvento si bordeggia'); assert.ok(Math.abs(run - 3600 / down.vmg) < 2); assert.ok(Math.abs(reach - 3600 / polar.speed(14, 90)) < 2);
  assert.ok(Math.abs(sailTime(polar, 14, 0, 0, -2 * nm) - 2 * beat) < 1e-6); assert.equal(sailTime(polar, 14, 0, 0, 0), 0);
  assert.ok(sailTime(polar, 14, 0, 300, -nm) <= beat + 1, 'spostarsi di lato dentro il cono non costa');
});

test('tempo ideale più perdite fa il tempo vero, per ogni barca', () => {
  const sides = legs(tape); assert.deepEqual(sides.map((s) => s.name), ['bolina', 'poppa']);
  for (const b of tape.boats) {
    const { entry } = b, list = losses(tape, b, sides), start = tape.at(b, entry.startTime), lost = totals(list), sum = Object.values(lost).reduce((s, v) => s + v, 0) - lost.partenza - lost.penalita;
    const guess = entry.startTime + toGo(tape, sides, start.x, start.z, 0) + sum, real = entry.time - entry.penalty;
    assert.ok(Math.abs(guess - real) < 9, `${entry.name}: ${guess.toFixed(1)} invece di ${real.toFixed(1)}`);
  }
});

test('il racconto dice posto, distacco e momenti, dal più caro', () => {
  const order = w.race.standings().map((s) => s.entry);
  for (const [i, entry] of order.entries()) {
    const r = review(tape, tape.boats.find((b) => b.entry === entry)); assert.equal(r.place, i + 1); assert.equal(r.first.entry, order[i ? 0 : 1], 'ci si confronta con chi ha vinto, o con la seconda');
    assert.ok(Math.abs(r.gap - (entry.time - r.first.entry.time)) < 1e-6); assert.ok(r.moments.length);
    r.moments.forEach((m, k) => { assert.ok(!k || m.lost <= r.moments[k - 1].lost); assert.ok(kindName(m.kind)); assert.ok(m.title && m.text && !/NaN|undefined/.test(m.title + m.text), m.text); assert.ok(m.at >= tape.start && m.at <= tape.end && Number.isFinite(m.x + m.z)); });
    assert.ok(Object.values(r.totals).every(Number.isFinite)); assert.ok(r.turns >= 1);
  }
  const against = review(tape, tape.boats[0], tape.boats[2]); assert.equal(against.first, tape.boats[2]);
});

test('una partenza in ritardo e una penalità si vedono', () => {
  const late = new World({ conditions: { tws: 14, twd: 0, gust: 14, shift: 0 }, courseId: 'bastone', rivals: 0, seed: 2, countdown: 60 }), rec = new Recorder(late); late.assist.crew = true;
  // Ferma sotto la linea fino a mezzo minuto dopo il via, poi il pilota.
  Object.assign(late.player, { x: 0, z: 220, heading: 45, speed: 3 }); late.pilot.set('wind', late.player);
  for (let i = 0; i < 60 * 1500 && !late.race.player.finished; i++) { if (late.race.clock < 25) Object.assign(late.player, { x: 0, z: 220 }); else if (late.pilot.mode !== 'route') late.pilot.set('route', late.player); late.tick(STEP); rec.sample(late); late.race.drainEvents(); }
  assert.ok(late.race.player.finished && late.race.player.startTime > 35);
  late.race.player.penalty = 30; rec.notes.push({ type: 'contact', id: rec.boats[0].id, clock: 200, seconds: 30 });
  const r = review(rec, rec.boats[0]), start = r.moments.find((m) => m.kind === 'partenza'), fine = r.moments.find((m) => m.kind === 'penalita');
  assert.ok(start.lost > 30 && /dopo il via/.test(start.text)); assert.equal(fine.lost, 30); assert.match(fine.text, /Contatto/); assert.equal(r.first, null); assert.equal(r.gap, null);
});

test('chi si ritira o non ha finito si può rivedere lo stesso', () => {
  const half = sail({ seed: 4 }, 3); let r = review(half.tape, half.tape.boats[0]); assert.equal(r.gap, null); assert.ok(r.moments.every((m) => !/NaN|undefined/.test(m.text)));
  // Come fa il gioco quando ci si ritira: la barca ha finito, ma non è arrivata.
  Object.assign(half.w.race.player, { out: true, finished: true }); for (let i = 0; i < 240; i++) { half.w.tick(STEP); half.tape.sample(half.w); }
  assert.ok(half.tape.row(half.tape.boats[0], half.tape.n - 1).leg < 99); r = review(half.tape, half.tape.boats[0]); assert.equal(r.gap, null); assert.equal(r.place, 4); assert.ok(r.moments.every((m) => Number.isFinite(m.lost)));
  assert.ok(Math.abs(bearing(0, 0, 1, 0) - 90) < 1e-9);
});
