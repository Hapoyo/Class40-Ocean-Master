import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOATS } from '../src/boats/index.js';
import { planningTwa } from '../src/race/skipper.js';
import { Boat } from '../src/sim/boat.js';
import { Crew, autoTrim } from '../src/sim/sails.js';
import { steerTo } from '../src/sim/nav.js';
import { STEP, World } from '../src/sim/world.js';

const DT = 1 / 60;
/** Naviga con l'equipaggio automatico; `course(t)` è il TWA voluto. Ritorna le vele chieste, in ordine. */
function cruise(spec, tws, seconds, course, start = 'gennaker') {
  const twa = course(0), b = new Boat({ spec, heading: (360 - twa + 360) % 360, speed: 9, headsail: start, headsailTarget: start }), crew = new Crew(), seen = [start];
  let slowest = 99; b.step(DT, { tws, twd: 0 });
  for (let t = 0; t < seconds; t += DT) {
    crew.update(DT, b, tws, b.steady?.twa ?? b.twa ?? twa); autoTrim(b, DT);
    b.rudderCmd = steerTo(b, (360 - course(t) + 360) % 360); b.step(DT, { tws, twd: 0 });
    if (b.headsailTarget !== seen.at(-1)) seen.push(b.headsailTarget);
    if (t > 15) slowest = Math.min(slowest, b.speed);
  }
  return { b, seen, slowest };
}

test('in strambata il gennaker resta a riva e la barca non si ferma', () => {
  for (const spec of Object.values(BOATS)) for (const tws of [8, 14, 22]) {
    const angle = spec.polar.targets(tws).down.twa, { b, seen, slowest } = cruise(spec, tws, 120, (t) => (t < 30 || t > 80 ? angle : -angle));
    assert.deepEqual(seen, ['gennaker'], `${spec.name}, ${tws} kn`); assert.equal(b.headAvailable, 1);
    assert.ok(slowest > spec.polar.speed(tws, angle) * 0.65, `${spec.name}, ${tws} kn: minimo ${slowest.toFixed(1)}`);
  }
});

test("un'orzata di due secondi non fa ammainare, una vera sì", () => {
  const spec = BOATS.class40, b = new Boat({ spec, heading: 215, headsail: 'gennaker', headsailTarget: 'gennaker' }), crew = new Crew();
  const hold = (twa, s, tws = 14) => { b.twa = twa; for (let t = 0; t < s; t += DT) crew.update(DT, b, tws, twa); return b.headsailTarget; };
  assert.equal(hold(145, 5), 'gennaker'); assert.equal(hold(80, 2), 'gennaker'); assert.equal(hold(145, 5), 'gennaker');
  assert.notEqual(hold(75, 4), 'gennaker');
  b.headsailTarget = 'gennaker'; assert.notEqual(hold(50, 0.1), 'gennaker', 'di bolina scende subito');
  b.headsailTarget = 'gennaker'; assert.notEqual(hold(150, 0.1, 40), 'gennaker', 'con troppo vento scende subito');
});

test('girata la boa si issa per la rotta nuova; in un lato di bolina niente vele portanti', () => {
  const w = new World({ conditions: { tws: 14, twd: 0, gust: 17, shift: 3 }, courseId: 'bastone', rivals: 1, seed: 2 }), e = w.race.entries[0];
  Object.assign(e, { started: true, leg: 0, intent: 215 }); const { boat } = e;
  boat.steady = { twa: 100 }; Object.assign(boat, { x: 60, z: -200 });
  assert.equal(planningTwa(e, w.race, 0), 60);
  e.leg = 1; assert.equal(planningTwa(e, w.race, 0), 145);
  boat.steady.twa = 50; assert.equal(planningTwa(e, w.race, 0), 50, 'prima di aver poggiato si aspetta');
});

test('una flotta intera: un solo gennaker ammainato per barca e per poppa', () => {
  const w = new World({ conditions: { tws: 14, twd: 0, gust: 17, shift: 5 }, courseId: 'bastone', rivals: 5, seed: 3, countdown: 60 });
  w.assist.crew = true; w.pilot.set('route', w.player);
  const last = new Map(); let down = 0;
  while (w.race.clock < 2400 && !w.race.entries.every((e) => e.finished)) {
    w.tick(STEP); w.race.drainEvents();
    for (const e of w.race.entries) { if (!e.finished && last.get(e) === 'gennaker' && e.boat.headsailTarget !== 'gennaker') down++; last.set(e, e.boat.headsailTarget); }
  }
  assert.ok(w.race.entries.every((e) => e.finished)); assert.ok(down <= w.race.entries.length + 1, `${down} ammainate`);
});
