import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff } from '../src/core/math.js';
import { buildCourse, crossesLine, lineSide, roundsMark } from '../src/race/course.js';
import { hullsTouch, keepClear } from '../src/race/rules.js';
import { STEP, World } from '../src/sim/world.js';

const boat = (x, z, heading, twa) => ({ x, z, heading, twa, cog: heading, sog: 6 });

test('la linea si taglia solo fra comitato e pin', () => {
  const c = buildCourse('bastone', 0);
  assert.ok(c.line.committee.x > 0, 'comitato a dritta guardando il vento');
  assert.equal(crossesLine(c, { x: 0, z: 5 }, { x: 0, z: -5 }), 1);
  assert.equal(crossesLine(c, { x: 0, z: -5 }, { x: 0, z: 5 }), -1);
  assert.equal(crossesLine(c, { x: 300, z: 5 }, { x: 300, z: -5 }), 0);
  assert.ok(lineSide(c, 0, -100) > 0);
});

test('la boa di bolina vale solo se lasciata a sinistra', () => {
  const [m] = buildCourse('bastone', 0).marks;
  assert.equal(m.side, 'port');
  assert.ok(roundsMark(m, { x: m.x + 10, z: m.z - 15 }, { x: m.x - 10, z: m.z - 15 }));
  assert.ok(!roundsMark(m, { x: m.x - 10, z: m.z - 15 }, { x: m.x + 10, z: m.z - 15 }), 'senso sbagliato');
  assert.ok(!roundsMark(m, { x: m.x + 10, z: m.z + 15 }, { x: m.x - 10, z: m.z + 15 }), 'passaggio sotto la boa');
});

test('precedenze: mure a sinistra, sopravento, libera dalla poppa', () => {
  const starboard = boat(0, 0, 315, 45), port = boat(20, 0, 45, -45);
  assert.equal(keepClear(starboard, port).boat, port);
  assert.equal(keepClear(port, starboard).boat, port);
  const leeward = boat(0, 0, 315, 45), windward = boat(10, -10, 315, 45);
  assert.equal(keepClear(leeward, windward).boat, windward);
  const ahead = boat(0, -20, 0, 60), astern = boat(0, 0, 0, 60);
  assert.equal(keepClear(ahead, astern).boat, astern);
  assert.ok(hullsTouch(boat(0, 0, 0, 45), boat(3, 2, 0, 45)) && !hullsTouch(boat(0, 0, 0, 45), boat(8, 0, 0, 45)));
});

function run(options, minutes = 60) {
  const w = new World({ level: 'medio', rivals: 4, ...options });
  w.assist.crew = true; w.pilot.set('wind', w.player);
  const events = [];
  for (let i = 0; i < minutes * 3600 && !w.race.entries.every((e) => e.finished); i++) {
    if (w.race.clock > -35 && w.pilot.mode !== 'route') w.pilot.set('route', w.player);
    w.tick(STEP); events.push(...w.race.drainEvents());
  }
  return { w, events };
}

for (const [courseId, tws] of [['bastone', 8], ['bastone', 30], ['doppio', 16], ['triangolo', 20], ['altura', 18]]) {
  test(`regata completa: ${courseId} con ${tws} nodi`, () => {
    const { w, events } = run({ conditions: { tws, twd: 220, gust: tws * 1.25, shift: 7 }, courseId, seed: 4 }, 180);
    for (const e of w.race.entries) {
      assert.ok(e.finished, `${e.name} non arriva`);
      assert.equal(e.leg, w.race.course.marks.length);
      assert.ok(e.splits.every((t, i) => !i || t > e.splits[i - 1]));
    }
    const list = w.race.standings();
    assert.ok(list.every((s, i) => !i || s.entry.time >= list[i - 1].entry.time));
    assert.equal(events.filter((e) => e.type === 'gun').length, 1);
  });
}

test('partenza: cinque minuti, segnali e undici barche che partono bene', () => {
  const w = new World({ conditions: { tws: 14, twd: 40, gust: 17.5, shift: 6 }, courseId: 'bastone', level: 'medio', rivals: 10, seed: 3 });
  w.assist.crew = true; w.pilot.set('route', w.player);
  assert.equal(w.race.clock, -300); assert.equal(w.race.entries.length, 11);
  assert.equal(new Set(w.race.entries.map((e) => e.color)).size, 11);
  for (const a of w.race.entries) for (const b of w.race.entries) assert.ok(a === b || Math.hypot(a.boat.x - b.boat.x, a.boat.z - b.boat.z) > 30, 'barche troppo vicine');
  const signals = [];
  let far = 0;
  while (w.race.clock < 45) {
    w.tick(STEP);
    for (const e of w.race.drainEvents()) { if (e.type === 'signal') signals.push(e.signal.at); if (e.type === 'gun') signals.push(0); }
    if (w.race.clock < 0) for (const e of w.race.entries) far = Math.max(far, Math.hypot(e.boat.x, e.boat.z));
  }
  assert.deepEqual(signals, [300, 240, 60, 0]);
  assert.ok(far < 500, 'prima del via si resta vicini alla linea');
  const started = w.race.entries.filter((e) => e.started);
  assert.ok(started.length >= 9, `partite ${started.length}`); assert.ok(started.filter((e) => e.startTime < 20).length >= 6);
  assert.ok(w.race.player.started && w.race.player.startTime < 25, 'il pilota di chi gioca parte puntuale');
});

test('distanza e tempo dalla linea', () => {
  const w = new World({ conditions: { tws: 12, twd: 0, shift: 0, gust: 12 }, courseId: 'bastone', rivals: 0 });
  Object.assign(w.player, { x: 0, z: 56.1, heading: 0, cog: 0, sog: 10 });
  const { gap, time } = w.race.toLine(w.race.player);
  assert.ok(Math.abs(gap - 50) < 0.1); assert.ok(Math.abs(time - 50 / 5.14) < 0.1);
  w.player.cog = 180; assert.equal(w.race.toLine(w.race.player).time, null);
});

test('chi anticipa la partenza deve rientrare', () => {
  const w = new World({ conditions: { tws: 12, twd: 0 }, courseId: 'bastone', rivals: 0 });
  w.race.clock = -0.5; Object.assign(w.player, { x: 0, z: -30 });
  for (let i = 0; i < 60; i++) w.tick(STEP);
  assert.ok(w.race.player.ocs && !w.race.player.started);
  Object.assign(w.player, { x: 0, z: 20 }); w.tick(STEP);
  assert.ok(!w.race.player.ocs);
  w.pilot.set('route', w.player);
  for (let i = 0; i < 60 * 60; i++) w.tick(STEP);
  assert.ok(w.race.player.started);
});

test('virata e strambata assistite cambiano mure senza danni', () => {
  for (const twa of [45, 140]) {
    const w = new World({ conditions: { tws: 20, twd: 0, gust: 20, shift: 0 }, courseId: 'libera' });
    Object.assign(w.player, { heading: 360 - twa, twa, speed: 8 }); w.pilot.set('wind', w.player);
    for (let i = 0; i < 1200; i++) w.tick(STEP);
    const before = Math.sign(w.player.twa);
    w.pilot.turn(w.player);
    for (let i = 0; i < 60 * 45; i++) w.tick(STEP);
    assert.equal(Math.sign(w.player.twa), -before, `TWA ${twa}`);
    assert.ok(Math.abs(Math.abs(w.player.twa) - twa) < 12);
    assert.equal(w.player.damage, 0);
  }
});

test('lasciato il timone il pilota mantiene il nuovo angolo', () => {
  const w = new World({ conditions: { tws: 14, twd: 0, shift: 0 }, courseId: 'libera' });
  w.pilot.set('wind', w.player);
  w.helm = 0.6; for (let i = 0; i < 180; i++) w.tick(STEP);
  w.helm = 0; w.tick(STEP);
  const chosen = w.pilot.target;
  for (let i = 0; i < 1800; i++) w.tick(STEP);
  assert.equal(w.pilot.mode, 'wind'); assert.ok(Math.abs(w.player.twa - chosen) < 6);
});

test('il pilota tiene prua e angolo anche in mare mosso, e i tasti lo correggono', () => {
  for (const mode of ['heading', 'wind']) {
    const w = new World({ conditions: { tws: 20, twd: 0, shift: 0, swell: { hs: 1.5, tp: 9, from: 60 } }, courseId: 'libera', seed: 8 });
    w.assist.crew = true; w.pilot.set('wind', w.player);
    for (let i = 0; i < 1800; i++) w.tick(STEP);
    w.pilot.set(mode, w.player); const before = w.pilot.target;
    w.pilot.adjust(10); w.pilot.adjust(1);
    assert.equal(Math.round(Math.abs(angleDiff(w.pilot.target, before))), 11);
    let worst = 0;
    for (let i = 0; i < 60 * 120; i++) { w.tick(STEP); if (i > 1200) worst = Math.max(worst, Math.abs(angleDiff(w.pilot.course, w.player.heading))); }
    assert.ok(worst < 14, `${mode}: scarto ${worst.toFixed(1)}°`);
  }
});
