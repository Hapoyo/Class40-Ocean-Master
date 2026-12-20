import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Float, collideHulls, hullContact } from '../src/sim/bodies.js';
import { Boat } from '../src/sim/boat.js';
import { STEP, World } from '../src/sim/world.js';
import { DeckWater } from '../src/render/deckwater.js';
import { LOOKS } from '../src/render/looks.js';
import { estimate } from '../src/ui/chart.js';

const world = (o = {}) => new World({ conditions: { tws: 12, twd: 0, gust: 15, shift: 3 }, courseId: 'bastone', rivals: 1, seed: 2, ...o });

test('i contorni si toccano solo quando si sovrappongono', () => {
  const at = (x, z, heading) => ({ x, z, heading });
  assert.ok(hullContact(at(0, 0, 0), at(4.3, 0, 0)));
  assert.equal(hullContact(at(0, 0, 0), at(4.6, 0, 0)), null);
  assert.ok(hullContact(at(0, 0, 0), at(0, -12, 0)));
  assert.equal(hullContact(at(0, 0, 0), at(0, -12.4, 0)), null);
});

test('un urto a prua rallenta chi arriva, sposta e fa girare chi lo prende', () => {
  const a = new Boat({ x: 0, z: 0, heading: 90, speed: 8 }), b = new Boat({ x: 7.9, z: -3, heading: 0, speed: 0 });
  const hit = collideHulls(a, b);
  assert.ok(hit.impulse > 2000 && hit.nx > 0.8);
  assert.ok(a.speed < 7.9 && b.pushX > 0.2 && Math.abs(b.yawRate) > 3);
  const energy = (s) => (s.speed * 0.5144) ** 2 + s.pushX ** 2 + s.pushZ ** 2;
  assert.ok(energy(a) + energy(b) < (8 * 0.5144) ** 2);
});

test('la boa urtata scappa, si inclina e torna al suo ormeggio', () => {
  const w = world(), f = w.race.floats[0], p = w.player;
  w.race.clock = 5; w.race.drainEvents();
  Object.assign(p, { x: f.x - 9, z: f.z + 1, heading: 90, speed: 8 }); w.pilot.set('heading', p);
  let tilt = 0, away = 0;
  for (let i = 0; i < 60 * 8; i++) { w.tick(STEP); tilt = Math.max(tilt, Math.hypot(f.tiltX, f.tiltZ)); away = Math.max(away, Math.hypot(f.x - f.anchor.x, f.z - f.anchor.z)); }
  assert.ok(tilt > 0.25 && away > 1.2, `${tilt} ${away}`);
  assert.equal(w.race.drainEvents().filter((e) => e.type === 'touch').length, 1);
  assert.equal(w.race.player.penalty, 15);
  for (let i = 0; i < 60 * 60; i++) f.step(STEP, w.sea, w.current, w.wind.at(f.x, f.z));
  assert.ok(Math.hypot(f.x - f.anchor.x, f.z - f.anchor.z) < 2.5 && Math.hypot(f.tiltX, f.tiltZ) < 0.35);
});

test('le boe restano calme e all’ormeggio anche con 35 nodi', () => {
  const w = world({ conditions: { tws: 35, twd: 40, gust: 44, shift: 5 } });
  for (let i = 0; i < 60 * 120; i++) { w.sea.advance(STEP); for (const f of w.race.floats) f.step(STEP, w.sea, w.current, w.wind.at(f.x, f.z)); }
  for (const f of w.race.floats) assert.ok(Number.isFinite(f.y) && Math.hypot(f.x - f.anchor.x, f.z - f.anchor.z) < 7, `${f.x - f.anchor.x}`);
});

test('le tappe si seguono in ordine', () => {
  const w = world({ courseId: 'libera', rivals: 0 }), p = w.player;
  w.route = [{ x: p.x + 10, z: p.z, name: 'A' }, { x: 5000, z: 0, name: 'B' }];
  w.tick(STEP);
  assert.equal(w.waypoint.name, 'B');
  assert.deepEqual(w.race.drainEvents().filter((e) => e.type === 'waypoint').map((e) => e.left), [1]);
});

test('l’avviso di raffica indovina quando il vento rinforza', () => {
  const w = world({ courseId: 'libera', rivals: 0 });
  w.pilot.set('wind', w.player);
  let good = 0, seen = 0;
  for (let k = 0; k < 40 && seen < 5; k++) {
    for (let i = 0; i < 60 * 20; i++) w.tick(STEP);
    const g = w.nextGust();
    if (!g || g.in < 4 || g.in > 20) continue;
    seen++;
    const before = w.wind.gustAt(w.player.x, w.player.z);
    for (let i = 0; i < 60 * (g.in + 3); i++) w.tick(STEP);
    if (w.wind.gustAt(w.player.x, w.player.z) > Math.max(0.25, before)) good++;
  }
  assert.ok(seen >= 2 && good >= seen - 1, `${good} su ${seen}`);
});

test('l’acqua imbarcata scorre sottovento ed esce', () => {
  const d = new DeckWater(null, LOOKS.class40.deck), sum = (f) => d.film.reduce((t, v, k) => t + (f(k % 20) ? v : 0), 0);
  const root = { updateMatrixWorld() {}, matrixWorld: d.inverse.clone() }, sea = { heightAt: () => -2 }, boat = { heel: 20, pitch: 0, speed: 8 };
  d.wash(1);
  const start = sum(() => true);
  assert.ok(start > 0.5);
  for (let i = 0; i < 40; i++) d.update(STEP, boat, root, sea, { x: 0, z: 0 }, false);
  assert.ok(sum((i) => i >= 10) > sum((i) => i < 10) * 1.5); // sbandata a sinistra (+x): l'acqua va lì
  for (let i = 0; i < 60 * 25; i++) d.update(STEP, boat, root, sea, { x: 0, z: 0 }, false);
  assert.ok(sum(() => true) < start * 0.25, `${sum(() => true)} di ${start}`);
  assert.ok(Math.max(...d.wet) > 0.3);
  const { floorAt } = LOOKS.class40.deck, tp = LOOKS.tp52.deck.floorAt;
  assert.equal(tp(0, -4), 0.7); assert.equal(tp(2.4, 0), null); assert.ok(tp(0, 5) > 1.4);
  assert.equal(floorAt(0, -4), 0.6); assert.equal(floorAt(2.4, 0), null);
});

test('la stima del tempo per un punto tiene conto della bolina', () => {
  const w = world({ courseId: 'libera', rivals: 0 }), p = { x: 0, z: 0 }; w.playerEnv = { tws: 12, twd: 0 };
  const up = estimate(w, p, { x: 0, z: -1000 }), side = estimate(w, p, { x: 1000, z: 0 });
  assert.ok(up.tack && !side.tack && up.seconds > side.seconds * 1.3);
});
