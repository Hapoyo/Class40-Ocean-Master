/** Penalità a giri: si contano, si eseguono in acqua, si pagano se non fatti. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { STEP, World } from '../src/sim/world.js';
import { UNDONE, atoning, countTurn } from '../src/race/turns.js';
import { apply, check, pack } from '../src/net/snapshot.js';

const world = (extra = {}) => { const w = new World({ conditions: { tws: 15, twd: 0, gust: 15, shift: 0 }, courseId: 'bastone', level: 'esperto', rivals: 1, seed: 2, countdown: 60, penalties: 'giri', ...extra }); w.assist.crew = true; w.pilot.set('route', w.player); return w; };
const sail = (w, seconds, keep = () => {}) => { const events = []; for (let i = 0; i < seconds * 60; i++) { w.tick(STEP); keep(); events.push(...w.race.drainEvents()); } return events; };

test('un giro vale solo se completo e dalla stessa parte', () => {
  const e = { owed: 2, boat: { heading: 10 } }, turn = (d) => { let n = 0; for (let i = 0; i < Math.abs(d); i++) { e.boat.heading = (e.boat.heading + Math.sign(d) + 360) % 360; if (countTurn(e)) n++; } return n; };
  countTurn(e); assert.equal(turn(300), 0); assert.equal(turn(-120), 0); assert.equal(e.owed, 2);
  assert.equal(turn(300), 0, 'tornare indietro annulla il giro'); assert.equal(atoning(e), true);
  assert.equal(turn(100), 1); assert.equal(e.owed, 1); assert.equal(turn(355), 1); assert.equal(e.owed, 0);
  assert.equal(turn(400), 0, 'senza penalità girare non conta');
});

test('un contatto costa due giri, e in secondi nella modalità di sempre', () => {
  const w = world(), [me, pc] = w.race.entries; w.race.clock = 30;
  w.race.sentence(pc, me, 'prova', 30); assert.equal(pc.owed, 2); assert.equal(pc.penalty, 0);
  const s = world({ penalties: 'secondi' }), [a, b] = s.race.entries; s.race.sentence(b, a, 'prova', 30); assert.equal(b.owed, 0); assert.equal(b.penalty, 30);
});

for (const boat of ['class40', 'tp52']) test(`${boat}: computer e pilota fanno i giri da soli, poi riprendono la regata`, () => {
  const w = world({ boat }), [me, pc] = w.race.entries;
  sail(w, 100); assert.ok(me.started && pc.started);
  me.owed = pc.owed = 2;
  const events = sail(w, 150);
  for (const e of [me, pc]) { assert.equal(e.owed, 0, `${e.name}: restano ${e.owed} giri`); assert.equal(events.filter((x) => x.type === 'turned' && x.entry === e).length, 2); assert.equal(e.boat.damage, 0); }
  assert.ok(me.boat.speed > 5 && pc.boat.speed > 5);
  sail(w, 900); assert.ok(me.finished && pc.finished);
});

test('chi gioca timona a mano: i giri li decide lui, col pulsante o col timone', () => {
  const w = world(), [me] = w.race.entries; sail(w, 100); w.pilot.set('wind', w.player); me.owed = 1;
  sail(w, 20); assert.equal(me.owed, 1, 'in modo Vento il pilota aspetta un ordine');
  w.atone = true; sail(w, 75); assert.equal(me.owed, 0); assert.equal(w.atone, false); assert.equal(w.pilot.mode, 'wind');
  me.owed = 1; for (let i = 0; i < 75 * 60 && me.owed; i++) { w.helm = 1; w.tick(STEP); } assert.equal(me.owed, 0);
});

test('mentre gira deve tenersi discosta, e i giri non fatti si pagano all’arrivo', () => {
  const w = world(), [me, pc] = w.race.entries; w.race.clock = 30;
  Object.assign(pc, { owed: 1, spin: 90 }); assert.deepEqual(w.race.umpire.duty(me, pc), { entry: pc, rule: 'stava facendo i giri' });
  Object.assign(me, { started: true, leg: w.race.course.marks.length, owed: 2 }); Object.assign(pc, { owed: 0, spin: 0 });
  const [ux, uz] = [Math.sin((w.race.course.line.up * Math.PI) / 180), -Math.cos((w.race.course.line.up * Math.PI) / 180)];
  Object.assign(me.boat, { x: ux * 4, z: uz * 4, heading: 180, speed: 8 }); w.pilot.set('heading', me.boat); sail(w, 5);
  assert.ok(me.finished); assert.equal(me.penalty, 2 * UNDONE); assert.equal(me.owed, 0);
});

test('online i giri da fare viaggiano con la barca, e senza giri il messaggio resta quello di sempre', () => {
  const w = world(), [me, pc] = w.race.entries;
  assert.equal(pack(me, 1).length, 23); me.owed = 2; const data = check(pack(me, 1)); assert.equal(data.length, 24);
  apply(pc, data, 1, 2, true); assert.equal(pc.owed, 2); me.owed = 0; apply(pc, check(pack(me, 2)), 2, 2); assert.equal(pc.owed, 0);
});

test('spazio a un ostacolo: chi è sottovento fa posto a chi deve poggiare per una mure a dritta', () => {
  const w = world({ rivals: 2 }), [a, b, c] = w.race.entries, put = (e, x, z, heading) => { Object.assign(e.boat, { x, z, heading, cog: heading, speed: 7, sog: 7, twa: heading > 180 ? 360 - heading : -heading, tacking: false }); e.started = true; };
  w.race.clock = 100; put(a, 0, 300, 42); put(b, 8, 306, 42); // tutte e due mure a sinistra, a sopravento di b
  put(c, 400, -400, 318); assert.equal(w.race.umpire.duty(a, b).rule, 'sopravento'); assert.equal(w.race.umpire.duty(a, b).entry, a);
  put(c, 45, 303, 318); assert.deepEqual(w.race.umpire.duty(a, b), { entry: b, rule: 'spazio all’ostacolo' }); assert.equal(w.race.umpire.duty(a, c).rule, 'mure a sinistra');
});
