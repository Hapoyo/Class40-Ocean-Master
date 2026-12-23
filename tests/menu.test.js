/** Menu: la frase che racconta la regata e i disegni ricavati dai dati. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BOATS } from '../src/boats/index.js';
import { COURSES } from '../src/race/course.js';
import { loadSettings } from '../src/services/storage.js';
import { beaufort } from '../src/sim/wind.js';
import { brief, company } from '../src/ui/brief.js';
import { boatGlyph, courseGlyph } from '../src/ui/glyphs.js';

const settings = (more) => ({ ...loadSettings(null), ...more });
/** La frase intera, come si legge nella pagina. */
const say = (s, c) => { const w = brief(s, c); return `${w.course} in ${[w.boat, w.wind, w.rivals, w.start, w.rules, w.light].filter(Boolean).join(', ')}.`; };

test('la frase racconta la regata scelta', () => {
  assert.equal(say(settings(), { tws: 14 }), 'Bastone in Class40, 14 nodi, contro 10 esperti, via fra 5 minuti, di giorno.');
  assert.equal(say(settings({ courseId: 'altura', boat: 'tp52', rivals: 1, level: 'facile', countdown: 60, penalties: 'giri', daytime: 'alba' }), { tws: 21.6, place: 'Ventotene, ore 15' }),
    'Altura 12 miglia in TP52, 22 nodi (Ventotene, ore 15), contro un principiante, via fra 1 minuto, penalità a giri, all’alba.');
  assert.equal(say(settings({ courseId: 'libera', penalties: 'giri', daytime: 'notte' }), { tws: 8 }), 'Uscita libera in Class40, 8 nodi, di notte.');
  assert.match(say(settings()), /vento da scaricare/);
});

test('amici, computer o nessuno: in acqua ci stanno undici barche', () => {
  const s = { rivals: 10, level: 'esperto' };
  assert.equal(company(s, 1), 'contro 10 esperti'); assert.equal(company(s, 2), 'con un amico e 9 esperti'); assert.equal(company(s, 4), 'con 3 amici e 7 esperti'); assert.equal(company(s, 11), 'con 10 amici');
  assert.equal(company({ rivals: 0, level: 'medio' }), 'senza avversari'); assert.equal(company({ rivals: 0 }, 3), 'con 2 amici');
  assert.equal(company({ rivals: 1 }, 2), 'con un amico e una barca del computer', 'versioni vecchie non dicono il livello');
});

test('ogni percorso ha il suo disegno, con tutte le boe e dentro il riquadro', () => {
  const seen = new Set();
  for (const [id, { legs }] of Object.entries(COURSES)) {
    const { path, marks, line } = courseGlyph(id);
    seen.add(path); assert.equal(marks.length, legs.length); assert.equal(!!line, legs.length > 0); assert.doesNotMatch(path, /NaN|undefined/);
    for (const v of path.replace(/A[^ ]+ [^ ]+ 0 0 [01] /g, ' ').match(/-?\d+(\.\d+)?/g).map(Number)) assert.ok(v >= 1 && v <= 63, `${id}: ${v} fuori dal riquadro`);
  }
  assert.equal(seen.size, Object.keys(COURSES).length);
});

test('le sagome delle barche hanno le proporzioni vere', () => {
  const all = Object.values(BOATS).map(({ id }) => boatGlyph(id));
  all.slice(1).forEach((b, i) => assert.ok(b.box[2] / all[i].box[2] > 1.12 && b.box[3] / all[i].box[3] > 1.12, 'dalla più piccola alla più grande'));
  for (const g of all) assert.doesNotMatch(Object.values(g).join(), /NaN|undefined/);
});

test('scala Beaufort', () => {
  assert.deepEqual([0, 6, 14, 19, 25, 30, 38].map((v) => beaufort(v).force), [0, 2, 4, 5, 6, 7, 8]);
  assert.equal(beaufort(14).name, 'vento moderato');
});
