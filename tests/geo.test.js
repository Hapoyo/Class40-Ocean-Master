/** Il mondo: coordinate, coste, nomi dei posti e rilievi. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { deflateSync, gunzipSync } from 'node:zlib';
import { Atlas, LAKE, LAND, SEA } from '../src/geo/atlas.js';
import { cleanPlace, coordinates, fromVec, locative, miles, offset, parseCoordinates, range, samePlace, toVec, wrapLon } from '../src/geo/geo.js';
import { Tiles, fromTile, heights, metresPerPixel, readPng, toTile } from '../src/geo/tiles.js';

const atlas = new Atlas(gunzipSync(await readFile(new URL('../src/assets/mondo.bin', import.meta.url))));

test('distanze, rotte e meridiani', () => {
  const a = { lat: 40.8, lon: 13.43 };
  assert.ok(Math.abs(range(a, offset(a, 73, 25000)) - 25000) < 1); assert.ok(Math.abs(range({ lat: 0, lon: 0 }, { lat: 0, lon: 1 }) - 111195) < 10);
  assert.deepEqual([181, -181, 540, 0].map(wrapLon), [-179, 179, -180, 0]); assert.ok(offset({ lat: 10, lon: 179.9 }, 90, 50000).lon < -179);
  const { lat, lon } = fromVec(toVec(-33.9, 151.2)); assert.ok(Math.abs(lat + 33.9) < 1e-9 && Math.abs(lon - 151.2) < 1e-9);
});

test('coordinate scritte e lette come sul GPS', () => {
  assert.equal(coordinates({ lat: 40.8, lon: 13.4333333 }), "40° 48,0' N, 13° 26,0' E"); assert.equal(coordinates({ lat: -33.99999, lon: -0.5 }), "34° 0,0' S, 0° 30,0' O");
  for (const [text, lat, lon] of [['40,8 13,43', 40.8, 13.43], ['40.8, 13.43', 40.8, 13.43], ['-33.9 151.2', -33.9, 151.2], ["40°48' N 13°26' E", 40.8, 13.43333], ['40° 48,0′ N, 13° 26,0′ E', 40.8, 13.43333], ['12 30 S 45 15 W', -12.5, -45.25], ['34° 0,0′ S, 0° 30,0′ O', -34, -0.5]]) {
    const p = parseCoordinates(text); assert.ok(p && Math.abs(p.lat - lat) < 1e-4 && Math.abs(p.lon - lon) < 1e-4, `${text}: ${JSON.stringify(p)}`);
  }
  for (const text of ['', 'Ventotene', '95 10', '40', 'porto 3']) assert.equal(parseCoordinates(text), null, text);
  assert.equal(cleanPlace({ lat: 85, lon: 0 }), null); assert.deepEqual(cleanPlace({ lat: 40.7999999, lon: 13.43, name: '<b>Ventotene' }), { lat: 40.8, lon: 13.43, name: 'bVentotene' });
  assert.ok(samePlace(null, undefined) && !samePlace({ lat: 1, lon: 1 }, null)); assert.equal(miles(1852 * 2.5), '2,5 miglia'); assert.equal(miles(1852 * 25.2), '25 miglia');
});

test('i posti si dicono in italiano', () => {
  for (const [name, said] of [['', 'in mare aperto'], ['Ventotene', 'al largo di Ventotene'], ['Mar Tirreno', 'nel mar Tirreno'], ['Lago di Garda', 'sul lago di Garda'], ['oceano Atlantico settentrionale', 'nell’oceano Atlantico settentrionale'], ['stretto di Messina', 'nello stretto di Messina'], ['Baia di Hudson', 'nella baia di Hudson'], ['La Manica', 'nella Manica'], ['un lago', 'su un lago']]) assert.equal(locative(name), said);
});

test('terra, mare, laghi e nomi al loro posto', () => {
  for (const [lat, lon, land] of [[41.9, 12.5, true], [40.7, 13.2, false], [45.6, 9.2, true], [45.6, 10.68, false], [0, -30, false], [-25, 134, true], [51.5, -0.1, true], [35.5, 14.4, false]]) assert.equal(atlas.isLand({ lat, lon }), land, `${lat} ${lon}`);
  assert.equal(atlas.nameAt({ lat: 40.8, lon: 13.4 }), 'Ventotene'); assert.match(atlas.nameAt({ lat: 40, lon: 12 }), /tirreno/i); assert.match(atlas.nameAt({ lat: 35, lon: -40 }), /atlantico/i); assert.match(locative(atlas.nameAt({ lat: 45.55, lon: 10.7 })), /Garda/);
  const near = atlas.water({ lat: 41.9, lon: 12.5 }); assert.ok(!atlas.isLand(near) && range(near, { lat: 41.9, lon: 12.5 }) < 40000, 'da Roma si arriva al mare di Ostia');
  let seed = 3; const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 40; i++) { const p = atlas.random(random); assert.ok(!atlas.isLand(p) && Math.abs(p.lat) < 80 && atlas.nameAt(p), JSON.stringify(p)); }
});

test('da vicino le coste sono precise, i laghi hanno il loro nome e il Caspio è un mare', () => {
  // Isole piccole e stretti che un atlante grossolano sbaglia.
  for (const [name, lat, lon, land] of [['Capri', 40.551, 14.235, true], ['Malé', 4.175, 73.509, true], ['Bermuda', 32.3, -64.78, true], ['Solent', 50.78, -1.29, false], ['laguna di Venezia', 45.42, 12.27, false], ['baia di San Francisco', 37.8, -122.36, false], ['mar Caspio', 42, 50.5, false], ['Baku', 40.4, 49.6, true]]) assert.equal(atlas.isLand({ lat, lon }), land, name);
  for (const [lat, lon, name] of [[45.98, 8.65, 'lago Maggiore'], [45.99, 9.26, 'lago di Como'], [42.12, 12.23, 'lago di Bracciano'], [42.6, 11.94, 'lago di Bolsena'], [42, 50.5, 'mar Caspio']]) assert.equal(atlas.nameAt({ lat, lon }), name);
  assert.equal(locative('mar Caspio'), 'nel mar Caspio');
  // Da una città si va in acqua libera, non in fondo a un'insenatura.
  for (const [lat, lon] of [[59.33, 18.07], [55.68, 12.57], [44.41, 8.93], [-33.87, 151.21]]) { const p = atlas.water({ lat, lon }, 1600); assert.ok(!atlas.isLand(p) && range(p, { lat, lon }) < 9000, JSON.stringify(p)); }
});

test('la maschera dell’atlante dice le stesse cose punto per punto, anche a cavallo dei 180 gradi', () => {
  for (const [lat, lon, half] of [[40.8, 13.43, 0.4], [45.6, 10.68, 0.5], [-16.9, 179.9, 2], [70, 25, 3]]) {
    const n = 60, lats = Float64Array.from({ length: n }, (_, j) => lat + half - ((j + 0.5) * 2 * half) / n + 3e-4), lons = Float64Array.from({ length: n }, (_, i) => lon - half + ((i + 0.5) * 2 * half) / n + 3e-4), mask = atlas.mask(lats, lons); let wrong = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = { lat: lats[j], lon: wrapLon(lons[i]) }, lake = atlas.lakeAt(p); if (mask[j * n + i] !== (lake >= 0 ? LAKE + lake : atlas.isLand(p) ? LAND : SEA)) wrong++; }
    assert.ok(wrong < 3, `${lat} ${lon}: ${wrong} punti diversi`); assert.ok(mask.some((v) => v === LAND) && mask.some((v) => v !== LAND));
  }
});

/** Un PNG RGB vero, con un filtro diverso per ogni riga. */
export function png(w, h, colour) {
  const raw = Buffer.alloc(h * (1 + w * 3)), line = (y) => Uint8Array.from({ length: w * 3 }, (_, i) => colour(Math.floor(i / 3), y)[i % 3]);
  for (let y = 0; y < h; y++) {
    const now = line(y), up = y ? line(y - 1) : new Uint8Array(w * 3), f = y % 5, o = y * (1 + w * 3); raw[o] = f;
    now.forEach((v, i) => { const a = i > 2 ? now[i - 3] : 0, b = up[i], c = i > 2 ? up[i - 3] : 0, q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c); raw[o + 1 + i] = v - [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f]; });
  }
  const chunk = (name, body) => { const out = Buffer.alloc(12 + body.length); out.writeUInt32BE(body.length); out.write(name, 4, 'latin1'); body.copy(out, 8); return out; }, head = Buffer.alloc(13); head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 2;
  return new Uint8Array(Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
}

test('i rilievi si leggono esatti dai colori', () => {
  const image = readPng(png(9, 11, (x, y) => [128 + (x % 2), y * 20, x * 25])), h = heights(image);
  assert.equal(image.w, 9); assert.equal(image.h, 11);
  for (const [x, y] of [[0, 0], [3, 2], [8, 10], [5, 7]]) assert.ok(Math.abs(h[y * 9 + x] / 4 - ((128 + (x % 2)) * 256 + y * 20 + (x * 25) / 256 - 32768)) <= 0.126 || h[y * 9 + x] === 32767, `${x},${y}`);
  assert.throws(() => readPng(new Uint8Array(20)), /PNG/);
  const [x, y] = toTile(40.8, 13.43, 12), back = fromTile(x, y, 12); assert.ok(Math.abs(back.lat - 40.8) < 1e-9 && Math.abs(back.lon - 13.43) < 1e-9); assert.ok(Math.abs(metresPerPixel(0, 0) - 156543) < 1);
});

test('ogni tassello si scarica una volta sola, e uno che manca si può richiedere', async () => {
  let n = 0, broken = true; const file = png(256, 256, () => [128, 10, 0]);
  const tiles = new Tiles({ source: 'https://x', fetchImpl: async () => { n++; if (broken) throw new TypeError('rete'); return { ok: true, arrayBuffer: async () => file.buffer }; } });
  await assert.rejects(tiles.get(5, 1, 2)); broken = false; const before = n;
  const [a, b] = await Promise.all([tiles.get(5, 1, 2), tiles.get(5, 1, 2)]); assert.equal(a, b); assert.equal(n, before + 1); assert.equal(a[0] / 4, 10);
});

test('i tasselli lasciati perché il globo si è spostato non sono guasti, e quelli della regata restano', async () => {
  const waiting = [], file = png(256, 256, () => [128, 0, 0]), tiles = new Tiles({ source: 'https://x', fetchImpl: () => new Promise((ok) => { waiting.push(() => ok({ ok: true, arrayBuffer: async () => file.buffer })); }) });
  // I primi sei partono subito e tengono occupata la rete: gli altri aspettano il loro turno.
  const busy = Array.from({ length: 6 }, (_, i) => tiles.get(9, i, 0)), seen = tiles.get(10, 1, 1), race = tiles.get(12, 5, 5, true), both = tiles.get(12, 6, 6); tiles.get(12, 6, 6, true);
  tiles.forget((t) => t.z === 9); await assert.rejects(seen, (e) => e.dropped === true);
  for (let i = 0; i < 9; i++) { waiting.splice(0).forEach((go) => go()); await new Promise((r) => { setTimeout(r, 1); }); }
  assert.equal((await race).length, 65536); assert.equal((await both).length, 65536); await Promise.all(busy);
  const again = tiles.get(10, 1, 1); waiting.splice(0).forEach((go) => go()); assert.equal((await again).length, 65536, 'si può richiedere');
});
