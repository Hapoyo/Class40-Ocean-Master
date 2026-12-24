/** Percorsi disegnati da chi gioca: limiti, boe, arrivo e spazio in acqua. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff, bearing, distance } from '../src/core/math.js';
import { COURSES, PLAN, buildCourse, cleanPlan, crosses, field, finishes, roundsMark } from '../src/race/course.js';

const build = (plan, twd = 0) => buildCourse('mio', twd, 5, 1, cleanPlan(plan));

test('i percorsi sono due bastoni, il proprio e l’uscita libera', () => {
  assert.deepEqual(Object.keys(COURSES), ['bastone', 'doppio', 'mio', 'libera']);
  const one = buildCourse('bastone', 30), two = buildCourse('doppio', 30);
  assert.equal(one.marks.length, 1); assert.equal(one.laps, 1); assert.equal(two.marks.length, 3); assert.equal(two.laps, 2);
  assert.equal(two.buoys.length, 2); assert.deepEqual(two.marks.map((m) => m.name), ['Boa 1', 'Boa 2', 'Boa 1'], 'la stessa boa tiene il suo nome');
  assert.ok(Math.abs(angleDiff(bearing(0, 0, one.marks[0].x, one.marks[0].z), 30)) < 0.1, 'la prima boa sta dritta nel vento');
});

test('un percorso arrivato da fuori si riduce nei limiti o si rifiuta', () => {
  for (const bad of [null, 5, {}, { marks: [] }, { marks: 'x' }, { marks: [[0]] }, { marks: [[0, NaN]] }]) assert.equal(cleanPlan(bad), null);
  const p = cleanPlan({ id: 'a<b>1"', name: ' <b>Giro\u0000  lungo</b> delle isole pontine ', laps: 99, marks: Array.from({ length: 30 }, () => [1e9, -1e9, 'su']), finish: [1, 'x'], at: { lat: 40.8, lon: 13.4, name: 'Zannone<' }, extra: 1 });
  assert.equal(p.marks.length, PLAN.marks); assert.deepEqual(p.marks[0], [PLAN.reach, -PLAN.reach]); assert.equal(p.laps, PLAN.laps); assert.equal(p.finish, null);
  assert.ok(p.name.length <= PLAN.name && !/[<>\u0000]/.test(p.name)); assert.equal(p.id, 'ab1'); assert.equal(p.at.name, 'Zannone'); assert.equal(p.extra, undefined);
  assert.deepEqual(cleanPlan(JSON.parse(JSON.stringify(p))), p, 'ripulirlo due volte non cambia nulla');
  assert.equal(cleanPlan({ marks: [[0, 1]], at: { lat: 95, lon: 0 } }).at, undefined); assert.equal(cleanPlan({ marks: [[0, 1]] }).name, 'Il tuo percorso');
});

test('i giri ripetono le boe, il vento lo gira tranne se è legato a un posto', () => {
  const plan = { laps: 3, marks: [[0, 900], [600, 300]] }, a = build(plan, 0), b = build(plan, 90);
  assert.equal(a.marks.length, 6); assert.equal(a.buoys.length, 2); assert.equal(a.laps, 3);
  assert.ok(Math.abs(b.marks[0].x - 900) < 1 && Math.abs(b.marks[0].z) < 1, 'con vento da est la bolina va a est');
  const here = build({ marks: [[500, 900]], at: { lat: 40, lon: 13 } }, 90).marks[0];
  assert.ok(Math.abs(here.x - 500) < 1 && Math.abs(here.z + 900) < 1, 'est e nord non cambiano con il vento');
  assert.equal(a.length, a.marks.reduce((s, m, i) => s + distance(m.x, m.z, i ? a.marks[i - 1].x : 0, i ? a.marks[i - 1].z : 0), 0) + distance(a.marks[5].x, a.marks[5].z, a.finish.x, a.finish.z));
});

test('l’arrivo sta sulla linea di partenza se ci si arriva bene, altrimenti ha la sua', () => {
  const home = build({ marks: [[0, 900]] }); assert.ok(!home.finish.own); assert.equal(home.finish.dir, -1);
  assert.ok(finishes(home, { x: 0, z: -5 }, { x: 0, z: 5 })); assert.ok(!finishes(home, { x: 0, z: 5 }, { x: 0, z: -5 }), 'dal lato della partenza non vale');
  const below = build({ marks: [[0, 900], [0, -800]] }); assert.equal(below.finish.dir, 1, 'venendo da sotto si taglia salendo');
  // Dall'ultima boa si arriverebbe di taglio: linea propria, perpendicolare all'ultimo lato.
  for (const own of [build({ marks: [[1200, 20]] }), build({ marks: [[0, 900]], finish: [700, 500] })]) {
    const last = own.marks.at(-1), { finish } = own;
    assert.ok(finish.own); assert.equal(finish.buoys.length, 2); assert.ok(Math.abs(angleDiff(finish.up, bearing(last.x, last.z, finish.x, finish.z))) < 1e-6);
    const step = (k) => ({ x: last.x + (finish.x - last.x) * k, z: last.z + (finish.z - last.z) * k });
    assert.ok(finishes(own, step(0.99), step(1.01))); assert.ok(!finishes(own, step(1.01), step(0.99)));
    assert.equal(crosses(finish, { x: finish.buoys[0].x * 1.5, z: finish.buoys[0].z * 1.5 - 900 }, { x: finish.buoys[0].x * 1.5, z: finish.buoys[0].z * 1.5 - 899 }), 0);
  }
});

test('le boe si lasciano dal lato naturale della curva o da quello scelto', () => {
  const left = build({ marks: [[0, 900], [-700, 400]] }), right = build({ marks: [[0, 900], [700, 400]] }), forced = build({ marks: [[0, 900], [700, 400, 'port']] });
  assert.equal(left.marks[0].side, 'port'); assert.equal(right.marks[0].side, 'starboard'); assert.equal(forced.marks[1].side, 'port');
  // Un giro largo attorno a ogni boa, dal lato giusto, la conta una volta sola.
  for (const c of [left, right, forced]) for (const m of c.marks) {
    const s = m.side === 'port' ? -1 : 1; let hits = 0;
    const at = (i) => { const a = ((bearing(m.x, m.z, m.prev.x, m.prev.z) - s * 60 + s * i * 5) * Math.PI) / 180; return { x: m.x + Math.sin(a) * 30, z: m.z - Math.cos(a) * 30 }; };
    for (let i = 0; i < 72; i++) hits += roundsMark(m, at(i), at(i + 1)) ? 1 : 0;
    assert.equal(hits, 1, `${m.name} da lasciare a ${m.side}`);
  }
});

test('il campo da tenere in acqua copre partenza, boe e bordi', () => {
  const c = buildCourse('doppio', 200, 11), points = field(c);
  for (const p of [c.line.committee, c.line.pin, ...c.marks, c.finish]) assert.ok(points.some(([x, z]) => distance(x, z, p.x, p.z) < 160));
  assert.ok(points.every(([x, z, room]) => Number.isFinite(x + z) && room >= 45));
  const [m] = c.marks, wide = Math.max(...points.map(([x, z]) => Math.abs((x * m.z - z * m.x) / Math.hypot(m.x, m.z))));
  assert.ok(wide > 250, 'di bolina serve lo spazio per i bordi');
});
