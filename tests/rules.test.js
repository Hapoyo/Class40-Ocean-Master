import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff, headingVec } from '../src/core/math.js';
import { COUNTDOWNS, signalsFor, spell } from '../src/race/race.js';
import { clearAstern, keepClear, overlapped } from '../src/race/rules.js';
import { hullContact } from '../src/sim/bodies.js';
import { STEP, World } from '../src/sim/world.js';

const boat = (x, z, heading, twa, more) => ({ x, z, heading, twa, cog: heading, sog: 6, ...more });

test('ingaggio: si misura dal traverso della poppa', () => {
  const a = boat(0, 0, 0, 45);
  assert.ok(clearAstern(boat(0, 13, 0, 45), a)); assert.ok(!clearAstern(boat(4, 11, 0, 45), a));
  assert.ok(overlapped(boat(5, 8, 0, 45), a));
});

test('chi sta virando non ha precedenza su nessuno', () => {
  const tacking = boat(0, 0, 350, 10, { tacking: true }), port = boat(20, 0, 45, -45);
  assert.deepEqual(keepClear(tacking, port), { boat: tacking, rule: 'stava virando' });
});

/** Mondo con due barche messe dove serve. La seconda la governa il computer. */
function duel(mine, theirs, { clock = 20, tws = 14, seed = 2, leg = 0 } = {}) {
  const w = new World({ conditions: { tws, twd: 0, gust: tws, shift: 0 }, courseId: 'bastone', level: 'esperto', rivals: 1, seed });
  w.assist.crew = true; w.race.clock = clock;
  const [me, pc] = w.race.entries;
  for (const [e, p] of [[me, mine], [pc, theirs]]) { Object.assign(e.boat, { speed: 7, yawRate: 0, ...p, cog: p.heading, twa: angleDiff(0, p.heading), twd: 0, sog: p.speed ?? 7, steady: null }); e.started = clock >= 0; e.startTime = 5; e.leg = leg; e.skipper.split = 0; }
  return { w, me, pc };
}
/** Chi gioca tiene la rotta a mano; si misura la distanza minima e quanto l'altra accosta. */
function sail(d, seconds, heading) {
  const { w, me, pc } = d, events = []; let least = 1e9, turn = 0;
  const start = pc.boat.heading;
  w.pilot.set('heading', me.boat); w.pilot.target = heading ?? me.boat.heading;
  for (let i = 0; i < seconds * 60; i++) {
    w.tick(STEP); me.intent = null; events.push(...w.race.drainEvents().filter((e) => e.type === 'contact'));
    least = Math.min(least, Math.hypot(me.boat.x - pc.boat.x, me.boat.z - pc.boat.z)); turn = Math.max(turn, Math.abs(angleDiff(pc.boat.heading, start)));
  }
  return { events, least, turn };
}

test('mure a sinistra: il computer dà strada per tempo', () => {
  for (const ahead of [-12, 0, 12]) { // incrocio di prua, pari e di poppa
    const r = sail(duel({ x: 60, z: 300, heading: 318 }, { x: -60 + ahead, z: 300, heading: 42 }), 25);
    assert.equal(r.events.length, 0); assert.ok(r.least > 10, `minimo ${r.least.toFixed(1)} m`);
  }
});

test('mure a dritta: il computer tiene la rotta se chi gioca passa di poppa', () => {
  const r = sail(duel({ x: -60, z: 300, heading: 75 }, { x: 60, z: 300, heading: 320 }), 14);
  assert.equal(r.events.length, 0); assert.ok(r.turn < 20, `ha accostato di ${r.turn.toFixed(0)}°`);
});

test('mure a dritta: se chi gioca non cede, il computer evita il contatto (regola 14)', () => {
  const r = sail(duel({ x: -55, z: 300, heading: 42 }, { x: 55, z: 300, heading: 318 }), 25);
  assert.equal(r.events.length, 0);
});

test('sopravento e da dietro: il computer non scende addosso e non tampona', () => {
  const up = sail(duel({ x: 0, z: 300, heading: 318 }, { x: 16, z: 290, heading: 310 }), 30);
  assert.equal(up.events.length, 0); assert.ok(up.least > 5);
  const behind = sail(duel({ x: 0, z: 300, heading: 318, speed: 4 }, { x: 24, z: 327, heading: 318, speed: 8 }), 30);
  assert.equal(behind.events.length, 0); assert.ok(behind.least > 5.5, `minimo ${behind.least}`);
});

test('lo spazio alla boa spetta a chi è interno all’ingresso in zona', () => {
  const { w, me, pc } = duel({ x: 0, z: -816, heading: 318 }, { x: 10, z: -812, heading: 318 });
  const [mark] = w.race.course.marks; assert.equal(mark.side, 'port'); assert.ok(Math.hypot(me.boat.x - mark.x, me.boat.z - mark.z) < 36.6);
  for (let i = 0; i < 20; i++) w.race.umpire.step(STEP);
  assert.deepEqual(w.race.umpire.duty(me, pc), { entry: pc, rule: 'spazio alla boa' });
});

test('giudizio: virata troppo vicina e cambio di rotta improvviso', () => {
  const { w, me, pc } = duel({ x: 0, z: 300, heading: 318 }, { x: 30, z: 300, heading: 42 });
  const { umpire } = w.race;
  umpire.step(0.1);
  // Chi gioca è a dritta e tiene la rotta: ha torto l'altra.
  assert.equal(umpire.judge(me, pc).entry, pc);
  // Se ha appena finito di virare davanti all'altra il torto è suo.
  me.log.tacked = 1; assert.deepEqual(umpire.judge(me, pc), { entry: me, rule: 'ha virato troppo vicino' });
  // Se l'altra si stava tenendo discosta e lui ci ha accostato addosso, pure.
  me.log.tacked = 60; me.log.past = []; pc.log.past = [];
  me.log.wait = pc.log.wait = 0; Object.assign(me.boat, { heading: 270, cog: 270, twa: 90 });
  umpire.step(0.1); Object.assign(me.boat, { heading: 318, cog: 318, twa: 42 });
  assert.deepEqual(umpire.judge(me, pc), { entry: me, rule: 'cambio di rotta improvviso' });
});

test('undici barche in regata: quasi nessun contatto e nessuna resta incastrata', () => {
  let contacts = 0, worst = 0;
  for (const seed of [1, 2]) {
    const w = new World({ conditions: { tws: 14, twd: 220, gust: 17.5, shift: 6 }, courseId: 'bastone', level: 'medio', rivals: 10, seed, countdown: 120 });
    w.assist.crew = true; w.pilot.set('route', w.player);
    const still = new Map();
    while (w.race.clock < 480) {
      w.tick(STEP); contacts += w.race.drainEvents().filter((e) => e.type === 'contact').length;
      if (w.race.clock > 0) for (const e of w.race.entries) { const t = e.finished || e.boat.speed > 1.5 ? 0 : (still.get(e) ?? 0) + STEP; still.set(e, t); worst = Math.max(worst, t); }
    }
    assert.ok(w.race.entries.every((e) => e.started));
  }
  assert.ok(contacts <= 3, `contatti ${contacts}`); assert.ok(worst < 25, `ferma per ${worst.toFixed(0)} s`);
});

test('attesa a scelta: segnali in ordine e barche pronte al via', () => {
  for (const seconds of Object.keys(COUNTDOWNS).map(Number)) {
    const s = signalsFor(seconds); assert.ok(s[0].at <= seconds && s[0].at > s[1].at && s[1].at > s[2].at && s[2].at > 0);
    const w = new World({ conditions: { tws: 14, twd: 40 }, courseId: 'bastone', rivals: 10, seed: 3, countdown: seconds });
    assert.equal(w.race.clock, -seconds);
    for (const a of w.race.entries) for (const b of w.race.entries) assert.ok(a === b || !hullContact(a.boat, b.boat));
  }
  assert.equal(new World({ conditions: { tws: 14, twd: 0 }, courseId: 'bastone', rivals: 0, countdown: 7 }).race.clock, -300);
  assert.deepEqual([60, 45, 300].map(spell), ['un minuto', '45 secondi', 'cinque minuti']);
  const w = new World({ conditions: { tws: 14, twd: 40, gust: 17, shift: 5 }, courseId: 'bastone', rivals: 10, seed: 3, countdown: 60 });
  w.assist.crew = true; w.pilot.set('route', w.player);
  while (w.race.clock < 30) w.tick(STEP);
  assert.ok(w.race.entries.filter((e) => e.startTime < 15).length >= 9);
});

test('partenza anticipata: secondi di penalità, senza rientrare', () => {
  const w = new World({ conditions: { tws: 12, twd: 0 }, courseId: 'bastone', rivals: 0 }), me = w.race.player, events = [];
  const [ux, uz] = headingVec(0), over = w.race.pace * 5 - 6.1;
  w.race.clock = -STEP / 2; Object.assign(w.player, { x: ux * over, z: uz * over, heading: 0, speed: 0 });
  w.tick(STEP); events.push(...w.race.drainEvents());
  const ocs = events.find((e) => e.type === 'ocs');
  assert.equal(ocs.early, 5); assert.equal(me.penalty, 30); assert.ok(me.started && me.ocs && me.startTime === 0);
  // Più si anticipa, più costa: il doppio del tempo rubato.
  const far = new World({ conditions: { tws: 12, twd: 0 }, courseId: 'bastone', rivals: 0 });
  far.race.clock = -STEP / 2; Object.assign(far.player, { x: 0, z: -400, heading: 0 }); far.tick(STEP);
  assert.ok(far.race.player.penalty > 2 * (400 / far.race.pace));
});
