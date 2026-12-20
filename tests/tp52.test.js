import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { BOATS, cleanBoat } from '../src/boats/index.js';
import { cleanRace } from '../src/net/session.js';
import { LOOKS } from '../src/render/looks.js';
import { Boat } from '../src/sim/boat.js';
import { autoTrim } from '../src/sim/sails.js';
import { STEP, World } from '../src/sim/world.js';

const { tp52, class40 } = BOATS, ORC = tp52.polar.orc, DT = 1 / 60;
function sail({ tws, twa, seconds = 90, plan = tp52.sails.recommend(tws, twa) }) {
  const heading = (360 - twa) % 360, b = new Boat({ spec: tp52, heading, speed: 6, reef: plan.reef, reefTarget: plan.reef, headsail: plan.headsail, headsailTarget: plan.headsail, ballast: plan.ballast, ballastTarget: plan.ballast });
  for (let i = 0; i < seconds / DT; i++) { autoTrim(b, DT); b.step(DT, { tws, twd: 0 }); b.heading = heading; b.yawRate = 0; }
  return b;
}

test('la polare del TP52 è quella del certificato ORC', () => {
  ORC.tws.forEach((tws, i) => {
    for (const [a, row] of Object.entries(ORC.speed)) assert.ok(Math.abs(tp52.polar.speed(tws, +a) - row[i]) < 0.02, `${tws} kn, ${a}°`);
    const t = tp52.polar.targets(tws);
    assert.ok(Math.abs(t.up.vmg - ORC.beatVmg[i]) / ORC.beatVmg[i] < 0.02 && Math.abs(t.down.vmg - ORC.runVmg[i]) / ORC.runVmg[i] < 0.03, `${tws} kn`);
  });
});

test('il TP52 raggiunge la sua polare e batte il Class40 a ogni andatura', () => {
  for (const [tws, twa] of [[10, 41], [12, 60], [14, 90], [16, 145]]) {
    const v = sail({ tws, twa }).speed, want = tp52.polar.speed(tws, twa);
    assert.ok(v > want * 0.92 && v < want * 1.08, `${tws} kn, ${twa}°: ${v.toFixed(1)} contro ${want.toFixed(1)}`);
    assert.ok(want > class40.polar.speed(tws, twa) * 1.1);
  }
});

test("l'equipaggio in falchetta raddrizza la barca senza appesantirla", () => {
  const plan = tp52.sails.recommend(12, 41), out = sail({ tws: 12, twa: 41 }), centre = sail({ tws: 12, twa: 41, plan: { ...plan, ballast: 0 } });
  assert.ok(Math.abs(out.heel) < Math.abs(centre.heel) - 2, `${out.heel} ${centre.heel}`);
  assert.equal(tp52.trimWeight.adds, false); assert.ok(tp52.trimWeight.max <= 1130);
});

test('superfici entro la TP52 Rule 2026 e vele disegnate della stessa misura', () => {
  const { main, heads, cut } = tp52.sails;
  assert.ok(main[0] <= 98 && heads.solent.area <= 66 && heads.gennaker.area <= 270);
  {
    const look = LOOKS.tp52, s = look.spec.sails, flat = ({ chord }, height) => chord.slice(1).reduce((t, [v, c], i) => t + ((c + chord[i][1]) / 2) * (v - chord[i][0]), 0) * height;
    const close = (drawn, real, what) => assert.ok(Math.abs(drawn / real - 1) < 0.24, `${look.spec.name} ${what}: ${drawn.toFixed(0)} m² contro ${real}`);
    close(flat(look.main, look.main.luff), s.main[0], 'randa');
    for (const [id, h] of Object.entries(look.heads)) close(flat(h, Math.hypot(h.head[1] - h.tack[1], h.head[2] - h.tack[2])), s.heads[id].area, id);
  }
  assert.equal(main.length, cut.length);
});

test('i modelli 3D hanno i nodi richiesti e la sagoma usata negli urti', async () => {
  for (const look of Object.values(LOOKS)) {
    const { id, contour } = look.spec, file = await readFile(new URL(`../src/assets/${id}.glb`, import.meta.url));
    const doc = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString()), names = doc.nodes.map((n) => n.name);
    for (const n of look.nodes) assert.ok(names.includes(n), `${id}: ${n}`);
    const box = doc.accessors[doc.meshes.find((m) => m.name === 'BASE_HULL').primitives[0].attributes.POSITION];
    assert.ok(Math.abs(box.max[2] - contour.length / 2) < 0.01 && Math.abs(box.max[0] - contour.widest) < 0.02, `${id}: ${box.max}`);
    assert.ok(box.max[0] - box.min[0] <= look.size.x && Math.abs(box.max[1] - contour.sheer(contour.length / 2)) < 0.05);
  }
});

test('tutta la flotta usa la barca scelta, anche online', () => {
  const w = new World({ conditions: { tws: 12, twd: 0, gust: 15, shift: 3 }, courseId: 'bastone', rivals: 3, seed: 4, boat: 'tp52' });
  assert.ok(w.race.entries.every((e) => e.boat.spec === tp52)); for (let i = 0; i < 600; i++) w.tick(STEP);
  assert.ok(w.race.entries.every((e) => Number.isFinite(e.boat.speed + e.boat.heel)));
  assert.equal(cleanBoat('tp52'), 'tp52'); for (const bad of ['x', '__proto__', 'constructor', null, {}]) assert.equal(cleanBoat(bad), 'class40');
  const race = { courseId: 'bastone', crew: [{ id: 'me', name: 'Anna' }] };
  assert.equal(cleanRace({ ...race, boat: 'tp52' }).boat, 'tp52'); assert.equal(cleanRace({ ...race, boat: 'zattera' }).boat, 'class40');
});
