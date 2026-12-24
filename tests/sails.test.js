import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rad } from '../src/core/math.js';
import { BOATS } from '../src/boats/index.js';
import { Fabric } from '../src/render/fabric.js';
import { headShape, onSail } from '../src/render/shapes.js';
import { LOOKS } from '../src/render/looks.js';
import { section, CLOTH } from '../src/sim/aero.js';
import { Boat } from '../src/sim/boat.js';
import { autoTrim } from '../src/sim/sails.js';
import { World } from '../src/sim/world.js';

const DT = 1 / 60, { class40 } = BOATS, { sails } = class40;
const loads = (awa, main = 0, head = 0, headsail = 'solent') => { const i = sails.ideal(awa, headsail); return sails.loads({ headsail, awa, mainSheet: i.main + main, headSheet: i.head + head }); };
/** Naviga a rotta fissa. `twa` e `sheet` possono cambiare nel tempo (secondi). */
function sail({ tws = 14, twa, sheet = null, seconds, seen = () => {}, ...init }) {
  const angle = (t) => (typeof twa === 'function' ? twa(t) : twa), b = new Boat({ heading: (360 - angle(0)) % 360, twa: angle(0), ...init, headsailTarget: init.headsail ?? 'solent' }), events = [];
  for (let i = 0; i < seconds / DT; i++) {
    const t = i * DT; autoTrim(b, DT); if (sheet && t > 20) b.headSheet = sheet(t);
    b.step(DT, { tws, twd: 0 }); b.heading = (360 - angle(t)) % 360; b.yawRate = 0; events.push(...b.drainEvents().map(({ type }) => type)); seen(b, t);
  }
  return { b, events };
}

test('alla regolazione giusta ogni vela rende tutto, e nessun’altra rende di più', () => {
  for (const ship of Object.values(BOATS)) for (const [id, h] of Object.entries(ship.sails.heads)) for (const awa of h.flying ? [70, 95, 120, 150] : [24, 32, 50, 80]) {
    const i = ship.sails.ideal(awa, id), at = (d) => ship.sails.loads({ headsail: id, awa, mainSheet: i.main, headSheet: i.head + d });
    assert.ok(at(0).head.drive > 0.995 && at(0).main.drive > 0.995, `${ship.id} ${id} a ${awa}°`);
    if (i.head < h.max - 12) assert.ok(at(12).head.drive < 1 && at(-14).head.drive <= 1);
  }
});

test('cazzare troppo costa molto stringendo e poco poggiando; lascare troppo fa fileggiare', () => {
  assert.ok(loads(45, -20).main.drive < 0.75, `${loads(45, -20).main.drive}`);
  assert.ok(loads(170, -20).main.drive > loads(45, -20).main.drive + 0.15);
  assert.ok(loads(30, 22).main.flap > 0.8 && loads(30, 22).main.drive < 0.2);
  assert.ok(loads(60, -30).main.stall > 0.6 && loads(60, 0).main.stall < 0.05);
  assert.ok(loads(60, -30).main.side > 0.9, 'una vela stallata continua a sbandare la barca');
});

test('un flusso già staccato riattacca solo lascando qualche grado in più', () => {
  assert.ok(section(CLOTH.main, 27, 22, 1).stall > section(CLOTH.main, 27, 22, 0).stall + 0.1);
});

test('il fiocco troppo cazzato soffia sulla randa e la fa rifiutare', () => {
  const good = loads(40), tight = loads(40, 0, -15);
  assert.ok(tight.wash > 5 && good.wash === 0 && tight.main.drive < good.main.drive - 0.04, `${tight.main.drive}`);
});

test('randa cazzata: la barca orza. Fiocco cazzato: poggia', () => {
  const plan = { reef: 0, headsail: 'solent', awa: 50 };
  assert.ok(Math.abs(sails.balance(plan, loads(50))) < 0.02);
  assert.ok(sails.balance(plan, loads(50, 20)) < -0.05 && sails.balance(plan, loads(50, 0, 20)) > 0.05);
});

test('orzando con la scotta ferma il gennaker si sgonfia, poggiando si riempie con uno strappo', () => {
  let least = 1, hold = 0;
  const { b, events } = sail({ twa: (t) => (t < 22 ? 140 : t < 32 ? 104 : 142), sheet: () => hold, headsail: 'gennaker', seconds: 50, seen: (x, t) => { if (t < 20) hold = x.headSheet; if (t < 34) least = Math.min(least, x.fill); } });
  assert.ok(least < 0.2, `${least}`); assert.ok(b.fill === 1);
  assert.deepEqual(events.filter((e) => e === 'collapse' || e === 'snap'), ['collapse', 'snap']);
});

test('in poppa piena la randa copre il gennaker', () => {
  assert.ok(sail({ twa: 179, headsail: 'gennaker', seconds: 40 }).b.fill < 0.6);
  assert.equal(sail({ twa: 160, headsail: 'gennaker', seconds: 40 }).b.fill, 1);
});

test('con l’equipaggio alle scotte la vela portante resta piena anche fra le raffiche', () => {
  for (const boat of Object.keys(BOATS)) {
    const w = new World({ conditions: { tws: 14, twd: 0, gust: 19, shift: 8 }, courseId: 'libera', rivals: 0, seed: 9, boat }), b = w.player; let full = 0, n = 0;
    Object.assign(b, { headsail: 'gennaker', headsailTarget: 'gennaker', heading: 220, twa: 140, speed: 8 }); w.assist = { trim: true, crew: false }; w.pilot.set('wind', b); w.pilot.target = 140;
    for (let i = 0; i < 60 * 150; i++) { w.tick(DT); if (i > 1200) { full += b.fill; n++; } }
    assert.ok(full / n > 0.97, `${boat}: ${(full / n).toFixed(2)}`);
  }
});

/** Una vela di prua del Class40 al vento, da sola. */
function cloth(id, { sheet, awa, wind, grip, seconds, down = -9.8 }) {
  const look = LOOKS.class40, def = look.heads[id], spinnaker = id === 'gennaker', guy = look.lines3[spinnaker ? 'kite' : 'jib'];
  const f = new Fabric({ rows: 14, cols: 10, luff: spinnaker ? 'libera' : 'strallo' }).cut(headShape(def, { sheet: rad(spinnaker ? 58 : 14), spinnaker })), shape = headShape(def, { sheet: rad(sheet), spinnaker });
  f.aim(shape, 1, () => grip); f.settle(); const clew = onSail(shape(0), 1, 1, [0, 0, 0]), blocks = [guy.slice(0, 3), [-guy[0], guy[1], guy[2]]], length = Math.hypot(...clew.map((v, k) => v - blocks[0][k]));
  for (let i = 0; i < seconds * 60; i++) f.step(DT, { tack: def.tack, head: def.head, blocks, lengths: [length, 99] }, { wind: [Math.sin(rad(awa)) * wind, 0, -Math.cos(rad(awa)) * wind], down: [0, down, 0] });
  let off = 0, stretch = 0; const gap = (a, i, j) => Math.hypot(a[i] - a[j], a[i + 1] - a[j + 1], a[i + 2] - a[j + 2]);
  for (let i = 0; i < f.n * 3; i += 3) off += Math.hypot(f.now[i] - f.goal[i], f.now[i + 1] - f.goal[i + 1], f.now[i + 2] - f.goal[i + 2]) / f.n;
  for (let k = 0; k < f.links; k++) if (f.pull[k] === 1) stretch = Math.max(stretch, gap(f.now, f.ends[k * 2], f.ends[k * 2 + 1]) - f.rest[k]); // metri
  const q = f.clew * 3; return { f, off, stretch, sheet: Math.hypot(f.now[q] - blocks[0][0], f.now[q + 1] - blocks[0][1], f.now[q + 2] - blocks[0][2]) / length, low: f.now[q + 1] - clew[1] };
}

test('la tela piena tiene la forma di progetto e la scotta trattiene la bugna', () => {
  const kite = cloth('gennaker', { sheet: 60, awa: 102, wind: 6, grip: 1, seconds: 6 }), jib = cloth('solent', { sheet: 10, awa: 28, wind: 10, grip: 1, seconds: 6 });
  for (const s of [kite, jib]) assert.ok(s.off < 0.3 && s.stretch < 0.12 && s.sheet < 1.03, `scarto ${s.off.toFixed(2)} m, allungamento ${s.stretch.toFixed(2)} m, scotta ${s.sheet.toFixed(2)}`);
});

test('senza vento la vela pende, con tanto vento sbatte ma non si strappa né scappa', () => {
  const calm = cloth('gennaker', { sheet: 60, awa: 100, wind: 0.2, grip: 0, seconds: 8 }); assert.ok(calm.low < -0.3, `bugna ${calm.low.toFixed(2)} m`);
  for (const id of ['gennaker', 'solent']) { const wild = cloth(id, { sheet: 30, awa: 8, wind: 22, grip: 0, seconds: 10 }); assert.ok(wild.f.now.every(Number.isFinite) && wild.stretch < 0.5 && wild.sheet < 1.05, `${id} ${wild.stretch.toFixed(2)} ${wild.sheet.toFixed(2)}`); }
});
