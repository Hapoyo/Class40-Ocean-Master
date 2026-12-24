/** La terra attorno alla regata: riva, ridosso, spazio per il campo, secche, e avversari che la evitano. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bearing, distance, headingVec } from '../src/core/math.js';
import { range } from '../src/geo/geo.js';
import { degrees, loadLand } from '../src/geo/land.js';
import { Lands } from '../src/geo/lands.js';
import { FINER, SIZE, fromTile } from '../src/geo/tiles.js';
import { blocked, buildCourse, cleanPlan, field } from '../src/race/course.js';
import { World, STEP } from '../src/sim/world.js';
import { advice, landAhead } from '../src/ui/coach.js';

const HERE = { lat: 40.8, lon: 13.43, name: 'Isola' }, [NORTH, EAST] = degrees(HERE.lat);
/** Rilievi inventati: `ground(est, sud)` dà la quota a una distanza in metri dal posto. */
const relief = (ground) => ({ async get(z, x, y) {
  const out = new Int16Array(SIZE * SIZE);
  for (let j = 0; j < SIZE; j++) { const { lat } = fromTile(x, y + (j + 0.5) / SIZE, z), south = (HERE.lat - lat) * NORTH; for (let i = 0; i < SIZE; i++) out[j * SIZE + i] = Math.round(ground((fromTile(x + (i + 0.5) / SIZE, y, z).lon - HERE.lon) * EAST, south) * FINER); }
  return out;
} });
/** Isola tonda: la riva sta a `r` metri dal centro, e la cima è alta `top`. */
const cone = (cx, cz, r, top) => (x, z) => { const h = top * (1 - Math.hypot(x - cx, z - cz) / r); return h > 0 ? h : Math.max(-60, h); };
const isle = await loadLand(relief(cone(2000, 0, 800, 160)), HERE);

test('la riva sta dove la quota taglia il mare', () => {
  assert.equal(isle.empty, false); assert.equal(isle.level, 0); assert.ok(Math.abs(isle.height(2000, 0) - 160) < 8, `cima ${isle.height(2000, 0)}`);
  for (const [x, z] of [[0, 0], [1000, 0], [2000, 1400], [2900, 300], [1150, -350]]) { const room = distance(x, z, 2000, 0) - 796; assert.ok(Math.abs(isle.shore(x, z) - room) < 32, `${x},${z}: ${isle.shore(x, z).toFixed(0)} invece di ${room.toFixed(0)}`); }
  assert.ok(isle.shore(2000, 100) < -500); assert.ok(isle.aground(1203, 0) && !isle.aground(1150, 0)); assert.ok(isle.shore(30000, 0) > 20000);
  const [ux, uz] = isle.seaward(1150, 0); assert.ok(ux < -0.99 && Math.abs(uz) < 0.1, 'il largo è a ovest');
  assert.ok(isle.crosses({ x: 0, z: 0 }, { x: 4000, z: 0 })); assert.ok(!isle.crosses({ x: 0, z: 0 }, { x: 0, z: 4000 })); assert.ok(!isle.crosses({ x: 0, z: 1000 }, { x: 4000, z: 1000 }));
});

test('posizioni di gioco e coordinate vere si corrispondono', () => {
  const p = isle.toGeo(3000, -4000), back = isle.fromGeo(p); assert.ok(Math.abs(back.x - 3000) < 1e-6 && Math.abs(back.z + 4000) < 1e-6);
  assert.ok(p.lat > HERE.lat && p.lon > HERE.lon); assert.ok(Math.abs(range(HERE, p) - 5000) < 15);
  const shifted = isle.moved(1500, 700); assert.ok(Math.abs(shifted.shore(-300, 200) - isle.shore(1200, 900)) < 1e-9); assert.ok(range(shifted.toGeo(0, 0), isle.toGeo(1500, 700)) < 0.01);
});

test('dietro all’isola il vento cala, davanti no', () => {
  isle.setWind(90); // vento da est: la scia va a ovest
  const lee = isle.shelter(1000, 0), far = isle.shelter(-1500, 0), side = isle.shelter(2000, 2500);
  assert.ok(lee < 0.75, `ridosso ${lee.toFixed(2)}`); assert.ok(far > lee + 0.1 && far < 1.001); assert.ok(side > 0.99); assert.ok(isle.shelter(3500, 0) > 0.97, 'sopravento soffia tutto');
  const w = new World({ conditions: { tws: 14, twd: 90, gust: 14, shift: 0 }, land: isle, courseId: 'libera' }); w.wind.update?.(0);
  assert.ok(w.wind.at(1000, 0).tws < w.wind.at(2000, 2500).tws * 0.8);
});

test('sotto una costa lunga il mare non cresce', async () => {
  const coast = await loadLand(relief((x) => (x > 4000 ? Math.min(200, (x - 4000) / 10) : -30)), HERE);
  assert.ok(coast.fetch(90) < 7, `da terra ${coast.fetch(90)} km`); assert.equal(coast.fetch(270), null, 'dal largo è mare aperto');
});

test('il campo di regata si sposta dove c’è acqua', async () => {
  const course = buildCourse('bastone', 90, 11), points = field(course), shift = isle.settle(points);
  assert.ok(shift, 'attorno a un’isola piccola il posto si trova'); const land = isle.moved(...shift); assert.ok(points.every(([x, z, room]) => land.shore(x, z) > room - 1e-6)); assert.ok(Math.hypot(...shift) < 2500, 'e non lontano');
  assert.deepEqual(blocked(course, land), []); assert.deepEqual(blocked(buildCourse('mio', 0, 5, 1, cleanPlan({ marks: [[0, 700], [3600, 0]] })), isle), [1, 2], 'i lati che passano sulla terra');
  const pond = await loadLand(relief((x, z) => (Math.hypot(x, z) < 500 ? -20 : 40)), HERE); assert.equal(pond.settle(points), null, 'in uno stagno non ci sta');
});

test('sui laghi il livello dell’acqua è quello del lago', async () => {
  const lake = await loadLand(relief((x, z) => (Math.hypot(x, z) < 3000 ? 65 + Math.sin(x) * 0.4 : 65 + (Math.hypot(x, z) - 3000) / 8)), HERE);
  assert.ok(Math.abs(lake.level - 65) < 1); assert.ok(lake.shore(0, 0) > 2700 && lake.shore(3300, 0) < -200, `${lake.shore(0, 0)} ${lake.shore(3300, 0)}`); assert.ok(lake.height(5000, 0) > 200);
});

test('attorno a un’isola gli avversari arrivano tutti e nessuno tocca', async () => {
  const rock = await loadLand(relief(cone(700, -700, 450, 120)), HERE);
  // Un giro completo, con l'isola sempre a dritta: a seconda del vento si bordeggia sotto una riva diversa.
  const plan = cleanPlan({ marks: [[-50, 900], [700, 1500], [1500, 800], [1100, 0]], at: HERE });
  for (const twd of [350, 200]) {
    assert.deepEqual(blocked(buildCourse('mio', twd, 4, 1, plan), rock), []);
    const w = new World({ conditions: { tws: 13, twd, gust: 16, shift: 6 }, land: rock, courseId: 'mio', plan, rivals: 3, seed: 12, countdown: 60 }); w.assist.crew = true; w.pilot.set('route', w.player);
    let hits = 0, nearest = 1e9;
    for (let i = 0; i < 100 * 3600 && !w.race.entries.every((e) => e.finished); i++) { w.tick(STEP); for (const e of w.race.drainEvents()) if (e.type === 'aground') hits++; if (i % 30 === 0) for (const e of w.race.entries) nearest = Math.min(nearest, rock.shore(e.boat.x, e.boat.z)); }
    assert.ok(w.race.entries.every((e) => e.finished), `vento ${twd}: ${w.race.entries.filter((e) => !e.finished).map((e) => e.name)} non arrivano`); assert.equal(hits, 0); assert.ok(nearest > 12, `riva a ${nearest.toFixed(0)} m`);
  }
});

test('chi finisce in secca si ferma e riparte verso il largo', () => {
  const w = new World({ conditions: { tws: 14, twd: 0, gust: 14, shift: 0 }, land: isle, courseId: 'libera' }); w.assist.crew = true;
  Object.assign(w.player, { x: 1080, z: 0, heading: 90, twa: -90, speed: 9 }); w.pilot.set('heading', w.player);
  for (let i = 0; i < 60; i++) w.tick(STEP);
  assert.ok(landAhead(w) >= 90 && landAhead(w) <= 140, `avviso a ${landAhead(w)} m`); assert.match(advice(w), /Terra a prua a \d+ m/);
  let touched = 0, deepest = 1e9;
  for (let i = 0; i < 60 * 150; i++) { w.tick(STEP); for (const e of w.race.drainEvents()) if (e.type === 'aground') { touched++; w.pilot.set('off', w.player); } deepest = Math.min(deepest, isle.shore(w.player.x, w.player.z)); }
  assert.ok(touched >= 1); assert.ok(deepest > 0, 'la barca non sale sulla spiaggia'); assert.ok(isle.shore(w.player.x, w.player.z) > 40, `ripartita a ${isle.shore(w.player.x, w.player.z).toFixed(0)} m`);
  w.pilot.set('route', w.player); assert.equal(landAhead(w), null, 'in rotta ci pensa il pilota');
});

test('le coste si scaricano una volta, e se la rete manca si parte lo stesso', async () => {
  let n = 0; const good = relief(() => -50), lands = new Lands({ get: (...a) => { n++; return good.get(...a); } });
  assert.equal(lands.ready(HERE), null); const [a, b] = await Promise.all([lands.get(HERE), lands.get({ ...HERE })]); assert.equal(a, b); const once = n; await lands.get(HERE); assert.equal(n, once); assert.ok(lands.ready(HERE).empty);
  const down = new Lands({ get: async () => { throw new TypeError('rete'); } }); assert.equal(await down.soon(HERE), null); assert.ok(down.failed(HERE)); assert.equal(await new Lands({ get: () => new Promise(() => {}) }).soon(HERE, 30), null); assert.equal(await down.soon(null), null);
});
/** Un'isola a picco, passata dal filtro che usano i rilievi veri: ogni quota nasce da sei punti per lato, uno ogni `cell` metri. */
function resampled(ground, cell) {
  const L = (x) => (Math.abs(x) >= 3 ? 0 : Math.abs(x) < 1e-6 ? 1 : (3 * Math.sin(Math.PI * x) * Math.sin((Math.PI * x) / 3)) / (Math.PI * x) ** 2), known = new Map();
  const at = (i, j) => { const k = i * 4096 + j; if (!known.has(k)) known.set(k, Math.max(0, ground(i * cell, j * cell))); return known.get(k); };
  return (x, z) => { const u = x / cell, v = z / cell, i0 = Math.floor(u), j0 = Math.floor(v); if (Math.hypot(x - 2000, z) > 1700) return 0; let sum = 0, all = 0; for (let j = j0 - 2; j <= j0 + 3; j++) for (let i = i0 - 2; i <= i0 + 3; i++) { const w = L(u - i) * L(v - j); sum += w * at(i, j); all += w; } return sum / all; };
}
/** Pezzi di terra staccati di una griglia: [celle, cima], dal più grande. */
function islands({ n, h }, wet = 0.8) {
  const seen = new Uint8Array(n * n), out = [];
  for (let k = 0; k < n * n; k++) { if (seen[k] || h[k] <= wet) continue; const q = [k]; seen[k] = 1; let top = 0; for (const c of q) { top = Math.max(top, h[c]); for (const o of [-n - 1, -n, -n + 1, -1, 1, n - 1, n, n + 1]) if (!seen[c + o] && h[c + o] > wet) { seen[c + o] = 1; q.push(c + o); } } out.push([q.length, top]); }
  return out.sort((a, b) => b[0] - a[0]);
}

test('attorno a un’isola a picco non restano falsi scogli, e le isole basse vere restano', async () => {
  const wall = (x, z) => (Math.hypot(x - 2000, z) < 800 ? 300 : 0), ground = resampled(wall, 90), reef = Math.max(...Array.from({ length: 200 }, (_, i) => ground(2000 - 860 - i, 0)));
  assert.ok(reef > 2.5, `il filtro fa un anello alto ${reef.toFixed(1)} m`);
  // Un atollo di sabbia lontano dalle pareti: basso, ma vero.
  const land = await loadLand(relief((x, z) => ground(x, z) + (Math.hypot(x + 3000, z - 2500) < 150 ? 1.6 : 0)), HERE), found = islands(land.near);
  assert.equal(found.length, 2, `pezzi: ${JSON.stringify(found.slice(0, 5))}`); assert.ok(found[0][1] > 280 && Math.abs(found[0][0] * 1024 - Math.PI * 800 ** 2) < 2.5e5); assert.ok(found[1][1] < 2);
  for (let a = 0; a < 360; a += 5) { const [x, z] = headingVec(a); assert.ok(land.shore(2000 + x * 1000, z * 1000) > 90, `a ${a}° acqua libera`); }
});
test('rotte e distanze restano nel verso giusto', () => { const [x, z] = headingVec(90); assert.ok(x > 0.99 && Math.abs(z) < 1e-9); assert.equal(Math.round(bearing(0, 0, 0, -10)), 0); });
