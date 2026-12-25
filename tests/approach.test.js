/** Arrivo alla boa di bolina: mure giuste, niente giri al contrario, spazio per virare, previsioni che somigliano alle manovre vere. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff, headingVec, wrap360 } from '../src/core/math.js';
import { hull, roll } from '../src/race/planner.js';
import { slot } from '../src/race/slot.js';
import { Skipper } from '../src/race/skipper.js';
import { clearance, trail } from '../src/sim/ahead.js';
import { Navigator, laylines, steerTo } from '../src/sim/nav.js';
import { STEP, World } from '../src/sim/world.js';

const world = (more = {}, conditions = {}) => new World({ conditions: { tws: 14, twd: 0, gust: 17, shift: 6, ...conditions }, courseId: 'bastone', level: 'esperto', rivals: 10, seed: 3, countdown: 60, ...more });
/** Segue ogni barca attorno alla prima boa: gradi fatti dal lato sbagliato, ultimo bordo, tempo. */
function rounding(w, until = 900) {
  const [mark] = w.race.course.marks, side = mark.side === 'port' ? 1 : -1, tracks = new Map(w.race.entries.map((e) => [e, { turned: 0, wrong: 0, tacked: null }])); let contacts = 0;
  while (w.race.clock < until && w.race.entries.some((e) => !e.leg && !e.away)) {
    w.tick(STEP);
    for (const e of w.race.entries) {
      const t = tracks.get(e), { x, z, twa } = e.boat, dx = x - mark.x, dz = z - mark.z; if (e.leg || !e.started || e.away) continue;
      const tack = Math.sign(twa), a = (Math.atan2(dx, -dz) * 180) / Math.PI; if (tack !== t.tack) { t.tack = tack; t.from = { x, z }; }
      if (Math.hypot(dx, dz) < 100 && t.a !== undefined) t.turned -= side * angleDiff(a, t.a); else t.turned = 0;
      t.a = a; t.wrong = Math.max(t.wrong, -t.turned); t.last = tack === side ? Math.hypot(t.from.x - mark.x, t.from.z - mark.z) : 0; t.time = w.race.clock;
    }
    contacts += w.race.drainEvents().filter((v) => v.type === 'contact').length;
  }
  return { tracks, contacts };
}
/** Una barca del computer da sola: chi gioca sta lontano. */
const alone = (w) => { w.pilot.set('off'); w.player.x = 9000; w.race.player.away = true; return w.race.entries[1]; };

test('da sola ogni barca arriva sulle mure giuste, con un ultimo bordo vero, da qualunque lato vada lasciata la boa', () => {
  for (const boat of ['mini650', 'class40', 'tp52', 'imoca60']) for (const side of ['port', 'starboard']) {
    const w = world({ boat, rivals: 1, courseId: 'mio', plan: { name: 'Prova', laps: 1, marks: [[0, 800, side], [200, 200]], finish: null } }), e = alone(w), { last, wrong, time } = rounding(w).tracks.get(e);
    assert.equal(e.leg, 1, `${boat}: non gira la boa`); assert.ok(wrong < 60, `${boat} ${side}: ${wrong.toFixed(0)}° al contrario`);
    assert.ok(last > w.ship.length * 3.5, `${boat} ${side}: ultimo bordo di ${last.toFixed(0)} m`); assert.ok(time < 480, `${boat}: ${time.toFixed(0)} s`);
  }
});

test('con la corrente di traverso si passa lo stesso, e le layline ne tengono conto', () => {
  for (const currentDir of [90, 270]) {
    const w = world({ rivals: 1 }, { currentSpeed: 1.5, currentDir }), e = alone(w), { wrong } = rounding(w).tracks.get(e);
    assert.equal(e.leg, 1); assert.ok(wrong < 60, `corrente verso ${currentDir}: ${wrong.toFixed(0)}° al contrario`);
  }
  const { polar } = world().ship, [still] = laylines(0, 14, 'up', polar), [right] = laylines(0, 14, 'up', polar, { speed: 2, dir: 90 }), [left] = laylines(0, 14, 'up', polar, { speed: 2, dir: 270 });
  assert.ok(angleDiff(right, still) > 6 && angleDiff(left, still) < -6, 'mure a dritta la corrente da sinistra alza, quella da destra abbassa');
  assert.equal(trail(0, 1, 40, 7, { speed: 0, dir: 0 }), 40);
});

test('in flotta nessuno gira attorno alla boa al contrario, e ci si tocca di rado', () => {
  let slow = 0, contacts = 0;
  for (const [boat, seed] of [['class40', 3], ['tp52', 2]]) {
    const w = world({ boat, seed }, { gust: 17.5, currentSpeed: 0.3, currentDir: 90 }); w.assist.crew = true; w.pilot.set('route', w.player); const out = rounding(w); contacts += out.contacts;
    for (const [e, { wrong }] of out.tracks) { assert.equal(e.leg, 1, `${e.name} non gira la boa`); if (wrong > 120) slow++; }
  }
  assert.equal(slow, 0, `${slow} giri al contrario`); assert.ok(contacts <= 2, `${contacts} urti`);
});

test('la previsione di una virata somiglia alla virata vera', () => {
  for (const boat of ['mini650', 'class40', 'tp52', 'imoca60']) {
    const w = world({ boat, courseId: 'libera', rivals: 0 }, { gust: 14, shift: 0 }), b = w.player, { twa } = w.ship.polar.targets(14).up; w.assist.crew = true; w.pilot.set('wind', b); w.pilot.target = twa;
    for (let s = 0; s < 60; s += STEP) w.tick(STEP);
    hull(w.race); const goal = wrap360(twa), guess = roll(b, goal, false, 14, 0), mark = { x: b.x + 60, z: b.z - 70 }, gap = clearance(b, mark, -1, { tws: 14, twd: 0 }, 3); w.pilot.set('off'); let near = Infinity;
    for (let s = 0; s < 45; s += STEP) {
      w.helm = steerTo(b, goal, Math.abs(b.twa) < 34 ? 0.08 : 0.05) || 1e-6; w.tick(STEP); near = Math.min(near, Math.hypot(mark.x - b.x, mark.z - b.z));
      if (Math.abs(s - 10) < STEP / 2) assert.ok(Math.hypot(b.x - guess[50], b.z - guess[51]) < 5, `${boat}: dopo dieci secondi sbaglia di ${Math.hypot(b.x - guess[50], b.z - guess[51]).toFixed(1)} m`);
    }
    assert.ok(Math.abs(Math.abs(gap) - near) < 8, `${boat}: passa a ${near.toFixed(0)} m, previsto ${Math.abs(gap).toFixed(0)}`);
  }
});

/** Chi gioca mure a sinistra già in layline e un avversario sulla stessa rotta, `beside` metri verso dritta e `back` più indietro. */
function abreast(beside, back = 0) {
  const w = world({ rivals: 1 }, { gust: 14, shift: 0 }), [me, o] = w.race.entries, [mark] = w.race.course.marks, { twa, speed } = w.ship.polar.targets(14).up, [rx, rz] = headingVec(twa + 90), [fx, fz] = headingVec(twa); w.race.clock = 200;
  for (const [e, d, k] of [[me, 0, 0], [o, beside, back]]) { Object.assign(e, { started: true, startTime: 0, leg: 0, lane: null }); Object.assign(e.boat, { x: mark.x + 130 + rx * d - fx * k, z: mark.z + 90 + rz * d - fz * k, heading: twa, cog: twa, speed, sog: speed, twa: -twa, yawRate: 0, headsail: 'solent', headsailTarget: 'solent' }); }
  o.intent = twa; return { w, me, to: Skipper.destination(me, w.race.course).arrive };
}
test('si vira nel varco: subito se è libero, dopo se la vicina di sopravento tira ancora dritto', () => {
  const wait = (...where) => { const { w, me, to } = abreast(...where); return slot(me, w.race, { tws: 14, twd: 0 }, to, 1).wait; };
  assert.equal(wait(400), 0); assert.equal(wait(24), 0, 'chi è sottovento non dà fastidio'); assert.equal(wait(-24, 45), 0, 'chi è lontano ha il tempo di passare di poppa');
  for (const back of [10, 20]) assert.ok(wait(-20, back) > 0, `${back} m indietro: virando le si finirebbe sulla prua`);
});

test('chi è scarso di poco stringe, chi è scarso di molto fa due virate', () => {
  const w = world({ rivals: 0 }, { gust: 14, shift: 0 }), [mark] = w.race.course.marks, { twa, speed } = w.ship.polar.targets(14).up, course = wrap360(-twa), [fx, fz] = headingVec(course - 3), entry = w.race.player;
  const at = (short) => { // sulle mure buone, a cento metri, con la boa a `short` metri dalla scia
    const [rx, rz] = headingVec(course + 87), nav = new Navigator(); Object.assign(entry, { started: true, leg: 0 }); Object.assign(entry.boat, { x: mark.x - fx * 100 - rx * short, z: mark.z - fz * 100 - rz * short, heading: course, cog: course - 3, speed, sog: speed, twa, yawRate: 0, leeway: -3 });
    const to = Skipper.destination(entry, w.race.course), wind = { tws: 14, twd: 0 }; nav.tack = 1; for (let i = 0; i < 80; i++) { nav.tack = 1; nav.plan(entry.boat, to, { ...wind, room: () => ({ wait: 1 }) }, 0.2); }
    return nav.plan(entry.boat, to, wind, 0.2);
  };
  const fine = at(-20), little = at(-5), much = at(15);
  assert.ok(Math.abs(angleDiff(fine.heading, course)) < 4 || fine.twa > twa, 'chi passa tiene la sua rotta'); assert.equal(little.tack, 1); assert.ok(little.twa < twa - 1 && little.twa > twa - 6, `stringe di ${(twa - little.twa).toFixed(1)}°`);
  assert.equal(much.tack, -1, 'chi non passa vira per tempo');
});

test('il pilota non vira addosso a chi gli naviga accanto', () => {
  for (const beside of [18, 26, 34]) {
    const w = world({ rivals: 1 }, { gust: 14, shift: 0 }), [me, o] = w.race.entries, { twa, speed } = w.ship.polar.targets(14).up, [rx, rz] = headingVec(90 - twa); w.race.clock = 100; w.assist.crew = true;
    for (const [e, d] of [[me, 0], [o, beside]]) { Object.assign(e, { started: true, startTime: 0, leg: 0 }); Object.assign(e.boat, { x: -300 + rx * d, z: -300 + rz * d, heading: wrap360(-twa), cog: wrap360(-twa), speed, sog: speed, twa, yawRate: 0 }); }
    o.skipper.split = 0; o.skipper.tactician.advise = () => false; w.pilot.set('route', me.boat); const near = []; let contacts = 0;
    for (let s = 0; s < 40; s += STEP) { if (s > 3 && s < 3 + STEP) { w.pilot.navigator.tack = -1; w.pilot.navigator.held = 0; } w.tick(STEP); near.push(Math.hypot(me.boat.x - o.boat.x, me.boat.z - o.boat.z)); contacts += w.race.drainEvents().filter((v) => v.type === 'contact').length; }
    assert.equal(contacts, 0, `a ${beside} m di fianco: minimo ${Math.min(...near).toFixed(1)} m`);
  }
});
