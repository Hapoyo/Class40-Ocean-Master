/** Schede delle barche: polari, stabilità, peso mobile, foil, misure delle vele e modelli 3D. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { BOATS, cleanBoat } from '../src/boats/index.js';
import { rad } from '../src/core/math.js';
import { cleanRace } from '../src/net/session.js';
import { LOOKS } from '../src/render/looks.js';
import { headShape, onSail } from '../src/render/shapes.js';
import { Boat } from '../src/sim/boat.js';
import { Sea, seaFromWind } from '../src/sim/sea.js';
import { autoTrim } from '../src/sim/sails.js';
import { STEP, World } from '../src/sim/world.js';

const { mini650, class40, tp52, imoca60 } = BOATS, DT = 1 / 60;
/** Naviga ad angolo costante con le vele consigliate, poi ritorna la barca. */
function sail(spec, { tws, twa, seconds = 90, plan = spec.sails.recommend(tws, twa), sea = null }) {
  const heading = (360 - twa) % 360, b = new Boat({ spec, heading, speed: spec.polar.speed(tws, twa) * 0.7, reef: plan.reef, reefTarget: plan.reef, headsail: plan.headsail, headsailTarget: plan.headsail, ballast: plan.ballast, ballastTarget: plan.ballast });
  for (let i = 0; i < seconds / DT; i++) { sea?.advance(DT); autoTrim(b, DT); b.step(DT, { tws, twd: 0, sea, base: seaFromWind(tws) }); b.heading = heading; b.yawRate = 0; }
  return b;
}

test('la polare di ogni barca è quella della sua tabella', () => {
  for (const { name, polar } of Object.values(BOATS)) polar.orc.tws.forEach((tws, i) => {
    for (const [a, row] of Object.entries(polar.orc.speed)) assert.ok(Math.abs(polar.speed(tws, +a) - row[i]) < 0.02, `${name}: ${tws} kn, ${a}°`);
    const t = polar.targets(tws), { beatVmg, runVmg } = polar.orc;
    assert.ok(Math.abs(t.up.vmg - beatVmg[i]) / beatVmg[i] < 0.03 && Math.abs(t.down.vmg - runVmg[i]) / runVmg[i] < 0.045, `${name}: ${tws} kn, bolina ${t.up.vmg.toFixed(2)}, poppa ${t.down.vmg.toFixed(2)}`);
  });
});

test('ogni barca raggiunge la sua polare con le vele consigliate, senza coricarsi né romperle', () => {
  for (const spec of Object.values(BOATS)) for (const [tws, twa] of [[10, 45], [12, 60], [14, 90], [16, 145], [20, 125], [24, 50], [24, 150]]) {
    const b = sail(spec, { tws, twa }), k = b.speed / spec.polar.speed(tws, twa);
    assert.ok(k > 0.85 && k < 1.08, `${spec.name}, ${tws} kn, ${twa}°: ${Math.round(k * 100)}%`);
    assert.ok(Math.abs(b.heel) < 31 && !Object.keys(b.lost).length, `${spec.name}, ${tws} kn, ${twa}°: sbanda ${b.heel.toFixed(0)}°`);
  }
});

test('fra le barche c’è la differenza vera: l’IMOCA vola al lasco, il Mini paga la lunghezza', () => {
  const at = (tws, twa) => Object.values(BOATS).map((s) => s.polar.speed(tws, twa));
  const [mini, c40, tp, imoca] = at(16, 110); assert.ok(imoca > tp * 1.4 && tp > c40 && c40 > mini && imoca > 20, `${at(16, 110)}`);
  const [m2, c2, t2, i2] = at(10, 42); assert.ok(t2 > c2 && c2 > m2 && i2 > c2 && i2 < t2 * 1.15, 'in bolina con poco vento il TP52 tiene testa');
});

test('il peso sopravento raddrizza senza appesantire: equipaggio e chiglia basculante', () => {
  for (const [spec, least] of [[tp52, 2], [mini650, 2.5], [imoca60, 3]]) {
    const plan = spec.sails.recommend(12, 45), out = sail(spec, { tws: 12, twa: 45 }), centre = sail(spec, { tws: 12, twa: 45, plan: { ...plan, ballast: 0 } });
    assert.equal(Math.abs(plan.ballast), 1); assert.ok(Math.abs(out.heel) < Math.abs(centre.heel) - least, `${spec.name}: ${out.heel} ${centre.heel}`);
    assert.equal(spec.trimWeight.adds, false);
  }
  assert.ok(tp52.trimWeight.max <= 1130 && imoca60.trimWeight.cant === 38);
});

test('in virata la chiglia parte prima che cambi il vento', () => {
  const w = new World({ conditions: { tws: 20, twd: 0, gust: 20, shift: 0 }, courseId: 'libera', rivals: 0, seed: 3, boat: 'mini650' }), b = w.player;
  Object.assign(b, { heading: 318, speed: 5, twa: 42 }); w.assist.crew = true; w.pilot.set('wind', b); w.pilot.target = 42;
  for (let i = 0; i < 30 * 60; i++) w.tick(STEP);
  assert.equal(b.ballastTarget, 1); w.pilot.turn(b);
  let worst = 0; while (b.twa > 0) w.tick(STEP);
  assert.equal(b.ballastTarget, -1); for (let i = 0; i < 15 * 60; i++) { w.tick(STEP); worst = Math.max(worst, Math.abs(b.heel)); }
  assert.ok(worst < 38, `sbanda ${worst.toFixed(0)}°`);
});

test('in velocità i foil alzano l’IMOCA e la raddrizzano', () => {
  const calm = () => new Sea({ hs: 0.02, tp: 3, from: 0 }), slow = sail(imoca60, { tws: 7, twa: 100, sea: calm() }), fast = sail(imoca60, { tws: 18, twa: 110, sea: calm() });
  assert.ok(fast.speed > 20 && fast.heave > slow.heave + 0.35 && fast.pitch > slow.pitch + 1, `${fast.speed.toFixed(1)} kn, alzata ${fast.heave.toFixed(2)} m, assetto ${fast.pitch.toFixed(1)}°`);
  assert.ok(Math.abs(fast.heel) < 26 && [class40, tp52, mini650].every((s) => s.hull.foiling(30) === 0));
});

test('superfici entro le regole e vele disegnate della stessa misura', () => {
  assert.ok(tp52.sails.main[0] <= 98 && tp52.sails.heads.solent.area <= 66 && tp52.sails.heads.gennaker.area <= 270);
  const flat = ({ chord }, height) => chord.slice(1).reduce((t, [v, c], i) => t + ((c + chord[i][1]) / 2) * (v - chord[i][0]), 0) * height;
  for (const look of Object.values(LOOKS)) {
    const { name, sails: s } = look.spec, close = (drawn, real, what) => assert.ok(Math.abs(drawn / real - 1) < 0.24, `${name} ${what}: ${drawn.toFixed(0)} m² contro ${real}`);
    close(flat(look.main, look.main.luff), s.main[0], 'randa');
    for (const [id, h] of Object.entries(look.heads)) if (h.chord) close(flat(h, Math.hypot(h.head[1] - h.tack[1], h.head[2] - h.tack[2])), s.heads[id].area, id);
    assert.equal(s.main.length, s.cut.length); assert.equal(s.main.length, s.mainArm.length);
  }
});

test('il gennaker ha un contorno regolare: una curva sola dal piede alla penna, senza gobbe', () => {
  for (const { spec, heads: { gennaker: { girth } } } of Object.values(LOOKS)) {
    const w = girth.map(([, c]) => c), half = w[(w.length - 1) / 2];
    for (let i = 1; i < w.length - 1; i++) assert.ok(w[i - 1] - 2 * w[i] + w[i + 1] < 0, `${spec.name}: gobba a ${Math.round(girth[i][0] * 100)}% dell'altezza`);
    assert.ok(half > w[0] * 0.75 && half < w[0] * 1.1, `${spec.name}: larghezza a metà ${(half / w[0]).toFixed(2)}`); // sotto il 75% per la stazza è un fiocco
  }
});

test('il gennaker disegnato ha le misure di un certificato di stazza, a ogni angolo di scotta', () => {
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), along = (at) => { let sum = 0; for (let i = 0; i < 60; i++) sum += gap(at(i / 60), at((i + 1) / 60)); return sum; };
  for (const { spec, heads: { gennaker: def } } of Object.values(LOOKS)) {
    // Le vele da poppa hanno l'inferitura più lunga della retta fra mura e penna del 3-12%, e la balumina più corta di circa un sesto.
    const round = def.luff / gap(def.tack, def.head); assert.ok(round > 1.03 && round < 1.12 && def.leech / def.luff > 0.82 && def.leech / def.luff < 0.88, `${spec.name}: inferitura ${round.toFixed(2)}, balumina ${(def.leech / def.luff).toFixed(2)}`);
    for (const sheet of [15, 30, 45, 60, 75, 85]) {
      const shape = headShape(def, { sheet: rad(sheet) }), at = (s, u) => onSail(shape(s), u, 1, [0, 0, 0]), clew = at(0, 1), what = `${spec.name} a ${sheet}°`;
      const luff = along((s) => at(s, 0)), leech = along((s) => at(s, 1)), foot = along((u) => at(0, u)), half = along((u) => at(0.5, u)), area = ((luff + leech) / 2) * (foot + 4 * half) / 6;
      for (const [real, drawn, most, name] of [[def.luff, luff, 0.01, 'inferitura'], [def.leech, leech, 0.01, 'balumina'], [spec.sails.heads.gennaker.area, area, 0.04, 'superficie']]) assert.ok(Math.abs(drawn / real - 1) < most, `${what}, ${name}: ${drawn.toFixed(1)} contro ${real}`);
      // La bugna vola sopra la coperta, più in alto della mura, e non oltre un quarto dell'albero.
      assert.ok(clew[1] > def.tack[1] + 1 && clew[1] < def.head[1] * 0.28, `${what}: bugna a ${clew[1].toFixed(1)} m`);
      // Balumina e inferitura curvano sempre dalla stessa parte: niente uncini sopra la bugna.
      for (const u of [0, 1]) { const out = Array.from({ length: 19 }, (_, i) => at(i / 20, u)[0] * (u ? 1 : -1)); for (let i = 2; i < 18; i++) assert.ok(out[i - 1] - 2 * out[i] + out[i + 1] < def.luff * (u ? 0.0002 : 0.0018), `${what}: uncino a ${i * 5}% ${u ? 'della balumina' : 'dell’inferitura'}`); }
      for (const s of [0, 0.25, 0.5, 0.75, 0.9]) { const { depth } = shape(s); assert.ok(depth > 0.08 && depth < 0.42, `${what}: pancia ${depth.toFixed(2)} a ${s}`); }
    }
  }
});

test('i modelli 3D hanno i nodi richiesti e la sagoma usata negli urti', async () => {
  assert.deepEqual(Object.keys(LOOKS), Object.keys(BOATS));
  for (const look of Object.values(LOOKS)) {
    const { id, contour } = look.spec, file = await readFile(new URL(`../src/assets/${id}.glb`, import.meta.url));
    const doc = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString()), names = doc.nodes.map((n) => n.name);
    for (const n of look.nodes) assert.ok(names.includes(n), `${id}: ${n}`);
    const box = doc.accessors[doc.meshes.find((m) => m.name === 'BASE_HULL').primitives[0].attributes.POSITION], top = contour.sheer(contour.length / 2);
    assert.ok(Math.abs(box.max[2] - contour.length / 2) < 0.01 && Math.abs(box.max[0] - contour.widest) < 0.02, `${id}: ${box.max}`);
    assert.ok(box.max[0] - box.min[0] <= look.size.x && box.max[1] > top - 0.02 && box.max[1] < top + 0.2, `${id}: bordo a ${box.max[1]}`); // sopra il bordo c'è solo il numero in coperta
  }
});

test('la coperta del gioco sta dove sta quella del modello', () => {
  for (const { deck: { floorAt, contour, long }, spec } of Object.values(LOOKS)) {
    for (const z of [-0.8, -0.3, 0.2, 0.7].map((f) => f * long)) for (const f of [0, 0.5, 0.95]) { const y = floorAt(contour.halfBeam(z) * f, z); assert.ok(y > 0.2 && y < 2.5, `${spec.name}: ${y}`); }
    assert.equal(floorAt(contour.widest + 0.5, 0), null);
  }
});

test('tutta la flotta usa la barca scelta, anche online', () => {
  for (const id of Object.keys(BOATS)) {
    const w = new World({ conditions: { tws: 12, twd: 0, gust: 15, shift: 3 }, courseId: 'bastone', rivals: 3, seed: 4, boat: id });
    assert.ok(w.race.entries.every((e) => e.boat.spec === BOATS[id])); for (let i = 0; i < 600; i++) w.tick(STEP);
    assert.ok(w.race.entries.every((e) => Number.isFinite(e.boat.speed + e.boat.heel)));
    assert.equal(cleanBoat(id), id); assert.equal(cleanRace({ courseId: 'bastone', crew: [{ id: 'me', name: 'Anna' }], boat: id }).boat, id);
  }
  for (const bad of ['x', '__proto__', 'constructor', null, {}]) assert.equal(cleanBoat(bad), 'class40');
  assert.equal(cleanRace({ courseId: 'bastone', crew: [{ id: 'me', name: 'Anna' }], boat: 'zattera' }).boat, 'class40');
});
