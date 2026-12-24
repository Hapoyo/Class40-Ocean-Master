/** Campionato: punti, scarti, spareggi e dati arrivati da fuori. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanSeries, discards, newSeries, over, round, sailed, score, standings } from '../src/race/series.js';

const make = (of = 5, courses = [['bastone', null]]) => newSeries({ of, seed: 7, wind: 14, boat: 'class40', level: 'esperto', rivals: 3, courses });
/** Una prova scritta come "abc": a prima, b seconda; le maiuscole sono ritirate. */
const sail = (s, ...races) => { for (const r of races) score(s, [...r].map((c) => ({ id: c.toLowerCase(), name: c.toLowerCase(), out: c !== c.toLowerCase() }))); return s; };
const table = (s) => standings(s).map((e) => `${e.id}${e.total}`).join(' ');

test('punti pari al posto, e vince chi ne ha meno', () => {
  const s = sail(make(3), 'abc', 'bac'); assert.equal(sailed(s), 2); assert.ok(!over(s));
  assert.equal(table(sail(s, 'bca')), 'b4 a6 c8'); assert.ok(over(s)); assert.deepEqual(standings(s)[0].points, [2, 1, 1]);
});

test('ritirate e assenti prendono un punto più dell’ultima barca', () => {
  const s = sail(make(3), 'abC', 'ab'); // c si ritira, poi non si presenta
  const c = standings(s).find((e) => e.id === 'c'); assert.deepEqual(c.points, [4, 4]);
  sail(s, 'dabc'); // una barca nuova: nelle prove di prima era assente
  assert.deepEqual(standings(s).find((e) => e.id === 'd').points, [5, 5, 1]);
});

test('dalla quarta prova si scarta la peggiore', () => {
  assert.deepEqual([1, 3, 4, 7, 8].map(discards), [0, 0, 1, 1, 2]);
  const s = sail(make(5), 'abcd', 'abcd', 'abcd', 'dcba'), [first] = standings(s);
  assert.equal(first.id, 'a'); assert.equal(first.total, 3); assert.deepEqual(first.dropped, [3]);
});

test('a pari punti conta chi ha vinto di più, poi l’ultima prova', () => {
  assert.equal(table(sail(make(3), 'abc', 'cba')), 'c4 a4 b4'); // a e c hanno 1+3, b 2+2: fra le due l'ultima l'ha vinta c
  assert.equal(table(sail(make(3), 'ab', 'ba')), 'b3 a3');
});

test('ogni prova ha il suo vento e i percorsi si alternano, uguali per tutti', () => {
  const s = make(7, [['mio', { id: 'x', marks: [[0, 800]] }], ['bastone', null], ['doppio', null]]), legs = Array.from({ length: 7 }, (_, i) => round(s, i));
  assert.equal(legs[0].wind, 14, 'la prima ha il vento scelto'); assert.deepEqual(legs.map((l) => l.courseId), ['mio', 'bastone', 'doppio', 'mio', 'bastone', 'doppio', 'mio']);
  assert.ok(new Set(legs.map((l) => l.wind)).size >= 5); assert.ok(legs.every((l) => l.wind >= 7 && l.wind <= 30)); assert.equal(legs[0].plan.id, 'x'); assert.equal(legs[1].plan, null);
  assert.deepEqual(round(JSON.parse(JSON.stringify(s)), 4), legs[4]); assert.equal(round(sail(s, 'ab')).no, 2);
});

test('un campionato si salva, viaggia in rete e i dati malformati non fanno danni', () => {
  const s = sail(make(3, [['mio', { id: 'x', name: 'Giro', laps: 1, marks: [[0, 800]], finish: null }]]), 'abc');
  assert.deepEqual(cleanSeries(JSON.parse(JSON.stringify(s))), s);
  for (const bad of [null, 3, {}, { of: 4, results: [], courses: [['bastone']] }, { of: 3, results: 'x', courses: [] }, { of: 3, results: [], courses: [['mio', null], ['libera', null], ['boh', null]] }]) assert.equal(cleanSeries(bad), null);
  const odd = cleanSeries({ of: 3, seed: 'x', wind: 1e9, courses: [['bastone', { marks: 1 }], 5, null], fleet: [['a', '<i>A</i>'], 7, ['b']], results: [[1, 'x', 1e9, 4], null, 9, [1], [2]] });
  assert.equal(odd.wind, 45); assert.equal(odd.fleet.length, 2); assert.ok(!odd.fleet[0][1].includes('<')); assert.deepEqual(odd.results, [[1, 0], [], []]); assert.ok(Number.isFinite(standings(odd)[0].total));
});
