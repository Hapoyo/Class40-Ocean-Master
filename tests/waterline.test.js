/** Il pelo dell'acqua nei posti difficili: mare misurato troppo in alto, dati sbagliati, pianure sotto lo zero, laghi in quota. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { Atlas } from '../src/geo/atlas.js';
import { squared } from '../src/geo/distance.js';
import { NEAR, degrees, loadLand } from '../src/geo/land.js';
import { FINER, SIZE, fromTile } from '../src/geo/tiles.js';

const atlas = new Atlas(gunzipSync(await readFile(new URL('../src/assets/mondo.bin', import.meta.url))));
/** Rilievi inventati attorno a un posto: `ground(est, sud)` in metri. */
const relief = ({ lat: la, lon: lo }, ground) => { const [north, east] = degrees(la); return { async get(z, x, y) {
  const out = new Int16Array(SIZE * SIZE);
  for (let j = 0; j < SIZE; j++) { const south = (la - fromTile(x, y + (j + 0.5) / SIZE, z).lat) * north; for (let i = 0; i < SIZE; i++) out[j * SIZE + i] = Math.round(ground((((fromTile(x + (i + 0.5) / SIZE, y, z).lon - lo + 540) % 360) - 180) * east, south) * FINER); }
  return out;
} }; };
/** Costa verosimile di un posto: quella dell'atlante, spostata di qualche centinaio di metri come succede davvero. `off(x, z)`: metri dalla riva. */
function coastline({ lat, lon }, n = 640, step = 250) {
  const [north, east] = degrees(lat), half = (n * step) / 2, kind = atlas.mask(Float64Array.from({ length: n }, (_, j) => lat - ((j + 0.5) * step - half) / north), Float64Array.from({ length: n }, (_, i) => lon + ((i + 0.5) * step - half) / east));
  const dry = squared((k) => kind[k] === 1, n), wet = squared((k) => kind[k] !== 1, n), at = (u, v) => { const k = Math.max(0, Math.min(n - 1, v)) * n + Math.max(0, Math.min(n - 1, u)); return (Math.sqrt(dry[k]) - Math.sqrt(wet[k])) * step; };
  return (x, z) => {
    const u = (x + 260 + 180 * Math.sin(z / 1300) + half) / step - 0.5, v = (z - 220 + 160 * Math.sin(x / 1100) + half) / step - 0.5, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j;
    return (at(i, j) * (1 - f) + at(i + 1, j) * f) * (1 - g) + (at(i, j + 1) * (1 - f) + at(i + 1, j + 1) * f) * g;
  };
}
const hills = (x, z) => 30 + 14 * Math.sin(x / 410 + 1) * Math.sin(z / 530) + 9 * Math.sin(x / 170) * Math.cos(z / 210);
/** Terra che sale dalla riva, mare che scende. */
const real = (off) => (x, z) => { const d = off(x, z); return d > 0 ? -2 - d * 0.02 : Math.min(1.2 - d * 0.03, hills(x, z)); };
/** Quota di parte dei punti vicini che cambia da acqua a terra o viceversa fra due terre. */
const differs = (a, b) => { let n = 0; for (let k = 0; k < a.near.h.length; k++) if ((a.near.h[k] <= 0.8) !== (b.near.h[k] <= 0.8)) n++; return n / a.near.h.length; };
/** Quanti punti cambiano fra due griglie. Mai `deepEqual` su queste: per scrivere la differenza finisce la memoria. */
const changed = (a, b) => a.reduce((n, v, k) => n + (v !== b[k]), 0);
const wetShare = ({ near }) => near.h.reduce((s, v) => s + (v <= 0.8), 0) / near.h.length;

const COWES = { lat: 50.78, lon: -1.29, name: 'Cowes' }, solent = coastline(COWES), truth = real(solent), clean = await loadLand(relief(COWES, truth), COWES, atlas);
/** Voli affiancati, ognuno con la marea del suo giorno: il mare sta da 0,9 a 3 metri. */
const tide = (x, z) => 0.9 + 2 * Math.abs(Math.sin(Math.floor((x + z * 0.4) / 900) * 2.7)) + 0.12 * Math.sin(x / 40) * Math.sin(z / 55);

test('dove i dati sono giusti non cambia nulla', async () => {
  const plain = await loadLand(relief(COWES, truth), COWES); assert.equal(changed(clean.near.h, plain.near.h), 0); assert.equal(changed(clean.far.h, plain.far.h), 0); assert.equal(clean.level, 0);
  assert.ok(wetShare(clean) > 0.3 && wetShare(clean) < 0.8, `acqua ${wetShare(clean)}`);
  // Un atollo che nell'atlante manca: isole basse in mezzo al mare, larghe seicento metri.
  const lagoon = { lat: -16.45, lon: -151.60 }, ring = (x, z) => { const r = Math.hypot(x - 2500, z), a = Math.atan2(z, x - 2500); return Math.abs(r - 4200) < 300 && Math.sin(a * 3) > -0.4 ? 2 : -25; };
  const [a, b] = await Promise.all([loadLand(relief(lagoon, ring), lagoon, atlas), loadLand(relief(lagoon, ring), lagoon)]); assert.ok(b.near.dry); assert.equal(changed(a.near.h, b.near.h), 0);
});

test('il mare misurato troppo in alto torna mare, e la costa resta al suo posto', async () => {
  const high = (x, z) => (solent(x, z) > 0 ? tide(x, z) : truth(x, z)), before = await loadLand(relief(COWES, high), COWES), after = await loadLand(relief(COWES, high), COWES, atlas);
  assert.ok(wetShare(before) < 0.02, 'senza correzione è tutta terra'); assert.ok(differs(after, clean) < 0.03, `punti diversi ${(differs(after, clean) * 100).toFixed(1)}%`);
  for (const [x, z] of [[0, 0], [1500, -600], [-2000, 300]]) assert.ok(Math.abs(after.shore(x, z) - clean.shore(x, z)) < 250, `${x},${z}: riva a ${after.shore(x, z).toFixed(0)} invece di ${clean.shore(x, z).toFixed(0)} m`);
});

test('una macchia di mare rialzato attorno alla barca sparisce, il resto non si tocca', async () => {
  const patch = (x, z) => (solent(x, z) > 0 && Math.hypot(x - 800, z + 300) < 2600 ? tide(x, z) : truth(x, z)), before = await loadLand(relief(COWES, patch), COWES), after = await loadLand(relief(COWES, patch), COWES, atlas);
  assert.ok(differs(before, clean) > 0.05); assert.ok(differs(after, clean) < 0.02, `punti diversi ${(differs(after, clean) * 100).toFixed(1)}%`); assert.ok(after.shore(0, 0) > 300);
});

test('se tutta la griglia sta più in alto si riporta giù intera', async () => {
  const place = atlas.water({ lat: 59.35, lon: 18.09 }, 1600), ground = real(coastline(place)), good = await loadLand(relief(place, ground), place, atlas);
  const up = await loadLand(relief(place, (x, z) => 24 + Math.max(0.2 * Math.sin(x / 90), ground(x, z))), place, atlas);
  assert.ok(differs(up, good) < 0.03, `punti diversi ${(differs(up, good) * 100).toFixed(1)}%`); assert.equal(up.level, 0);
});

test('se nei dati il mare non c’è, la costa viene dall’atlante', async () => {
  const place = atlas.water({ lat: 59.35, lon: 18.09 }, 1600), land = await loadLand(relief(place, (x, z) => hills(x, z) + 6), place, atlas); let same = 0, all = 0;
  for (let j = 8; j < NEAR.n; j += 16) for (let i = 8; i < NEAR.n; i += 16) { const x = (i + 0.5) * NEAR.step - land.near.half, z = (j + 0.5) * NEAR.step - land.near.half; all++; if (atlas.isLand(land.toGeo(x, z)) === land.height(x, z) > 0.8) same++; }
  assert.ok(same / all > 0.92, `${same} su ${all}`); assert.ok(land.near.h.reduce((m, v) => Math.max(m, v), 0) > 30, 'i rilievi restano');
});

test('le pianure sotto il livello del mare restano asciutte, i fiordi restano mare', async () => {
  const place = { lat: 52.10, lon: 4.05 }, off = coastline(place), dunes = (x, z) => { const d = off(x, z); return d > 0 ? -1 - d * 0.004 : d > -900 ? Math.min(12, 1 - d * 0.03) : -3.5 + Math.sin(x / 300); };
  const raw = await loadLand(relief(place, dunes), place), holland = await loadLand(relief(place, dunes), place, atlas), dry = (land, km) => { let n = 0, m = 0; for (let z = -30000; z <= 30000; z += 1500) for (let x = 0; x < 60000; x += 1500) if (off(x, z) < -km * 1000) { m++; if (land.height(x, z) > 0.8) n++; } return n / m; };
  assert.ok(dry(raw, 9) < 0.05 && dry(holland, 9) > 0.95, `terra asciutta ${dry(raw, 9).toFixed(2)} → ${dry(holland, 9).toFixed(2)}`);
  // Un fiordo stretto che nell'atlante manca: sta a quota zero, non sotto.
  const inner = { lat: 60.9, lon: 8.2 }, fjord = (x, z) => (Math.abs(x - 600 * Math.sin(z / 2500)) < 700 ? 0 : 160 + hills(x, z)), bergen = await loadLand(relief(inner, fjord), inner, atlas), plain = await loadLand(relief(inner, fjord), inner);
  assert.equal(changed(bergen.near.h, plain.near.h), 0);
});

test('sui laghi conta il pelo del lago, e la pianura più bassa non diventa acqua', async () => {
  const garda = { lat: 45.52, lon: 10.68, name: 'Garda' }, off = coastline(garda, 640, 200), lake = (x, z) => { const d = off(x, z); return d > 0 ? 65 + 0.3 * Math.sin(x / 70) : z > 14000 ? 52 + Math.sin(x / 200) : 67 - d * 0.05; }, land = await loadLand(relief(garda, lake), garda, atlas);
  assert.ok(Math.abs(land.level - 65) < 0.6, `quota ${land.level}`); assert.ok(land.shore(0, 0) > 1000); let wet = 0, low = 0;
  for (let z = 17000; z < 60000; z += 2000) for (let x = -40000; x <= 40000; x += 2000) if (off(x, z) < -3000) { low++; if (land.height(x, z) <= 0.8) wet++; } assert.ok(low > 300 && wet === 0, `${wet} punti di pianura sott’acqua su ${low}`);
  const caspian = { lat: 41.8, lon: 50.6 }, sea = await loadLand(relief(caspian, (x) => (x < -9000 ? -24 - (x + 9000) * 0.02 : -28)), caspian, atlas); assert.ok(Math.abs(sea.level + 28) < 0.6, `quota ${sea.level}`); assert.ok(sea.shore(0, 0) > 8000); assert.ok(sea.height(-20000, 0) > 100);
  // Un lago che nell'atlante manca, con attorno un pendio che scende.
  const small = { lat: 42.45, lon: 12.9 }, pond = await loadLand(relief(small, (x, z) => (Math.hypot(x, z) < 1800 ? 370 : 370 - Math.min(200, (Math.hypot(x, z) - 1800) * 0.02) + 6)), small, atlas);
  assert.ok(Math.abs(pond.level - 370) < 0.6); assert.ok(pond.shore(0, 0) > 1650 && pond.shore(0, 0) < 1850); assert.ok(pond.height(9000, 0) > 0.8, 'a valle non c’è il mare');
});
