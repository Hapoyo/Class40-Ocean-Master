/** Avversari esperti: partenza, lettura del vento e resa rispetto al livello medio. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STEP, World } from '../src/sim/world.js';
import { WindField } from '../src/sim/wind.js';
import { Tactician } from '../src/race/tactics.js';
import { Navigator, steerTo } from '../src/sim/nav.js';
import { KN, angleDiff, bearing, headingVec } from '../src/core/math.js';

const conditions = { tws: 14, twd: 220, gust: 17.5, shift: 6, currentSpeed: 0.3, currentDir: 130 };
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

test('la previsione del vento è quello che le raffiche in viaggio porteranno davvero', () => {
  const wind = new WindField({ tws: 14, gust: 18, shift: 6, seed: 4 }), now = wind.at(120, -300, 40);
  wind.travel += 14 * 0.514444 * 0.8 * 40; // le celle avanzano di 40 secondi, le rotazioni lente no
  const then = wind.at(120, -300);
  assert.ok(Math.abs(now.tws - then.tws) < 1e-6 && Math.abs(now.gust - then.gust) < 1e-6);
});

test('il tattico vira sul salto di vento scarso e tiene quello buono', () => {
  const w = new World({ conditions: { ...conditions, twd: 0, gust: 14, shift: 0, currentSpeed: 0 }, courseId: 'bastone', level: 'esperto', rivals: 1, seed: 2 });
  const entry = w.race.entries[1], { boat } = entry, target = { x: 0, z: -1200 };
  for (const e of w.race.entries) if (e !== entry) e.boat.x = 5000;
  const advice = (turn) => { // vento ruotato per un paio di minuti rispetto alla media
    Object.assign(boat, { x: 0, z: 0, heading: 320, twa: 40, speed: 7, cog: 320, sog: 7 });
    const nav = new Navigator({ minHold: Infinity }); nav.plan(boat, target, { twd: 0, tws: 14 }, 0.2); nav.tack = 1; nav.held = 60;
    w.race.forecast = () => ({ tws: 14, twd: (turn + 360) % 360 });
    return new Tactician().advise(3, entry, w.race, { tws: 14, twd: 0 }, nav, target);
  };
  assert.equal(advice(-12), true, 'scarso: conviene virare');
  assert.equal(advice(12), false, 'buono: conviene restare');
});

test('gli esperti partono sul filo e finiscono prima dei medi', () => {
  const run = (level) => {
    const times = [], starts = []; let early = 0, contacts = 0;
    for (const seed of [2, 3]) {
      const w = new World({ conditions, courseId: 'bastone', level, rivals: 10, seed, countdown: 120 });
      w.assist.crew = true; w.pilot.set('route', w.player);
      while (w.race.clock < 1800 && !w.race.entries.every((e) => e.finished)) {
        w.tick(STEP);
        for (const e of w.race.drainEvents()) { if (e.type === 'ocs' && !e.entry.player) early++; if (e.type === 'contact') contacts++; }
      }
      for (const e of w.race.entries) if (!e.player) { assert.ok(e.finished, `${level}: ${e.name} non arriva`); times.push(e.time - e.penalty); starts.push(e.startTime); }
    }
    return { time: median(times), start: median(starts), early, contacts };
  };
  const expert = run('esperto'), middle = run('medio');
  assert.ok(expert.time < middle.time * 0.96, `esperti ${expert.time | 0} s, medi ${middle.time | 0} s`);
  assert.ok(expert.start < 8, `via mediano dopo ${expert.start.toFixed(1)} s`);
  assert.ok(expert.early <= 4 && expert.contacts <= 5, `anticipi ${expert.early}, contatti ${expert.contacts}`);
});

/** Incrocio di bolina: chi gioca mure a sinistra e timone in mano, l'avversario mure a dritta. `miss` = metri di margine davanti alla sua prua. */
function crossing(boat, miss) {
  const w = new World({ boat, conditions: { tws: 12, twd: 0, gust: 12, shift: 0 }, courseId: 'bastone', level: 'esperto', rivals: 1, seed: 4, countdown: 60 });
  while (w.race.clock < 1) w.tick(STEP);
  const [me, rival] = w.race.entries, best = rival.boat.spec.polar.targets(12).up, run = best.speed * KN, time = 22;
  w.pilot.set('off');
  for (const e of [me, rival]) Object.assign(e, { started: true, startTime: 0, leg: 0, log: undefined, foreseen: null });
  const put = (b, heading, back) => { const [x, z] = headingVec(heading); Object.assign(b, { x: -x * back, z: -300 - z * back, heading, speed: best.speed, yawRate: 0, twa: heading > 180 ? best.twa : -best.twa, tacking: false, headsail: 'solent', headsailTarget: 'solent' }); };
  put(me.boat, best.twa, run * time); put(rival.boat, 360 - best.twa, run * time + miss);
  Object.assign(rival.skipper, { choice: null, legKey: 0 }); Object.assign(rival.skipper.nav, { tack: 1, held: 0, mode: 'up' }); rival.skipper.tactician.advise = () => false; rival.skipper.split = 0;
  return { w, me, rival, best, time };
}

test('chi ha la precedenza tiene la rotta finché il contatto non è vicino', () => {
  for (const boat of ['class40', 'tp52']) for (const miss of [0, 25]) {
    const { w, me, rival, best, time } = crossing(boat, miss), until = miss ? time + 5 : time - 10.5;
    for (let s = 0; s < until; s += STEP) {
      w.helm = steerTo(me.boat, best.twa, 0.08) || 1e-6; w.tick(STEP);
      if (s < 2) continue;
      assert.ok(Math.abs(angleDiff(rival.boat.heading, 360 - best.twa)) < 4, `${boat}: devia di ${angleDiff(rival.boat.heading, 360 - best.twa).toFixed(0)}° a ${(time - s).toFixed(0)} s dall'incrocio`);
      assert.equal(!!rival.skipper.choice?.luff, false, `${boat}: molla le vele a ${(time - s).toFixed(0)} s`);
    }
  }
});

test('se chi gioca non vira mai, gli avversari non restano bloccati oltre la layline', () => {
  const w = new World({ boat: 'tp52', conditions, courseId: 'bastone', level: 'esperto', rivals: 10, seed: 3, countdown: 120 });
  w.assist.crew = true; w.pilot.set('route', w.player);
  let worst = 0;
  while (w.race.clock < 420) {
    w.tick(STEP);
    if (w.race.player.started && w.pilot.mode === 'route') { w.pilot.set('wind', w.player); w.pilot.target = 38; }
    for (const e of w.race.entries) {
      if (e.player || !e.started || e.leg) continue;
      const b = e.boat, [mark] = w.race.course.marks, range = Math.hypot(mark.x - b.x, mark.z - b.z), side = Math.sign(b.twa), rel = angleDiff(b.steady.twd, bearing(b.x, b.z, mark.x, mark.z)), past = -side * rel - 43;
      if (Math.abs(b.twa) < 70 && past > 0 && range > 70) worst = Math.max(worst, Math.sin((past * Math.PI) / 180) * range);
    }
  }
  assert.ok(worst < 150, `fino a ${worst.toFixed(0)} m oltre la layline`);
  assert.ok(w.race.entries.filter((e) => !e.player && e.leg > 0).length >= 8, 'quasi tutti hanno girato la prima boa');
});
