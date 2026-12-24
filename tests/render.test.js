import { Pacer } from '../src/render/pace.js';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { LuminosityHighPassShader } from 'three/addons/shaders/LuminosityHighPassShader.js';
import { sampleSky, skyIrradiance, skyTable, transmittance } from '../src/render/atmosphere.js';
import { BOATS } from '../src/boats/index.js';
import { Grid } from '../src/geo/land.js';
import { quarter } from '../src/render/camera.js';
import { makeDetailTexture } from '../src/render/glsl.js';
import { climate, landMesh } from '../src/render/land.js';

const sky = (degrees) => {
  const e = (degrees * Math.PI) / 180, dir = [Math.cos(e), Math.sin(e), 0], table = skyTable(Math.sin(e));
  return { dir, ...table };
};

test('di giorno lo zenit è azzurro e l’orizzonte più chiaro', () => {
  const { data, dir } = sky(42), up = sampleSky(data, dir, [0, 1, 0]), low = sampleSky(data, dir, [0, 0.03, 1]);
  assert.ok(up[2] > up[1] && up[1] > up[0]);
  assert.ok(low[1] > up[1] * 2);
  assert.ok([...data].every(Number.isFinite));
});

test('il sole basso arrossa e illumina meno', () => {
  const high = sky(42).sun, low = sky(4.5).sun;
  assert.ok(low[0] / low[2] > 3 && high[0] / high[2] < 1.7);
  assert.ok(low[1] < high[1] * 0.5);
  assert.deepEqual(transmittance(0.01, -0.2), [0, 0, 0]);
});

test('la luce del cielo è una piccola parte di quella del sole alto', () => {
  const { data, dir, sun } = sky(42), E = skyIrradiance(data, dir), ratio = E[1] / (sun[1] * dir[1]);
  assert.ok(ratio > 0.05 && ratio < 0.3, `rapporto ${ratio}`);
});

test('il tetto al bagliore trova ancora il suo posto nel motore 3D', () => {
  assert.ok(LuminosityHighPassShader.fragmentShader.includes('texture2D( tDiffuse, vUv )')); // se cambia, `stage.js` va adeguato
});

test('la trina di schiuma copre la frazione richiesta', () => {
  const { data } = makeDetailTexture(128).image, n = data.length / 4;
  for (const cover of [0.2, 0.5, 0.8]) {
    let hit = 0;
    for (let i = 0; i < n; i++) if (data[i * 4 + 3] / 255 > 1 - cover) hit++;
    assert.ok(Math.abs(hit / n - cover) < 0.02);
  }
});

test('il modello 3D contiene i nodi usati dal gioco ed è coerente', async () => {
  const file = await readFile(new URL('../src/assets/class40.glb', import.meta.url));
  assert.equal(file.readUInt32LE(8), file.length);
  const doc = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString());
  const names = new Set(doc.nodes.map((n) => n.name));
  for (const n of ['BASE', 'DETAIL', 'BOOM', 'RUDDER_PORT', 'RUDDER_STARBOARD', 'HELM', 'CREW', 'DISPLAY', 'BASE_HULL']) assert.ok(names.has(n), n);
  const last = doc.bufferViews.at(-1);
  assert.ok(last.byteOffset + last.byteLength <= doc.buffers[0].byteLength);
  const hull = doc.meshes.find((m) => m.name === 'BASE_HULL').primitives[0], box = doc.accessors[hull.attributes.POSITION];
  assert.ok(Math.abs(box.max[2] - box.min[2] - 12.19) < 0.01 && box.max[0] - box.min[0] <= 4.5);
});

test('ritmo: pochi fotogrammi quando bastano, qualunque sia lo schermo', () => {
  for (const [hz, fps, want] of [[60, 30, 30], [120, 60, 60], [120, 30, 30], [60, 60, 60], [60, 10, 10]]) {
    const p = new Pacer(); p.last = 0; let n = 0;
    for (let i = 1; i <= hz * 4; i++) if (p.due((i * 1000) / hz, fps)) n++;
    assert.ok(Math.abs(n / 4 - want) <= want * 0.07 + 0.5, `${hz} Hz, richiesti ${fps}, ottenuti ${n / 4}`);
  }
  assert.equal(new Pacer().due(1e6, 0), 0);
});

test('ritmo: un dispositivo al limite non fa su e giù con la risoluzione', () => {
  // Regge il ritmo solo da un gradino sotto: ogni cambio di risoluzione si vede come uno scatto.
  const p = new Pacer(); let changes = 0;
  for (let t = 0; t < 600;) { const dt = p.level === 0 ? 1 / 40 : 1 / 60; t += dt; if (p.judge(dt, 60)) changes++; }
  assert.ok(changes <= 9, `${changes} cambi in dieci minuti`); assert.equal(p.level, 1);
});

test('ritmo: riduce la risoluzione a gradi, poi la qualità, e risale quando può', () => {
  const p = new Pacer(), feed = (dt, s) => { const out = []; for (let t = 0; t < s; t += dt) { const v = p.judge(dt, 30); if (v) out.push(v); } return out; };
  assert.deepEqual(feed(1 / 30, 20), []); assert.equal(p.scale, 1);
  const worse = feed(1 / 18, 40); assert.deepEqual(worse.slice(0, 5), ['scala', 'scala', 'scala', 'scala', 'meno']); assert.ok(p.scale < 0.65);
  feed(1 / 30, 400); assert.equal(p.scale, 1);
  p.judge(2, 30); assert.equal(p.times.length, 0, 'una sosta non conta come lentezza');
});

test('in poppa con il gennaker si guarda da sopravento, senza cambiare lato a ogni onda', () => {
  for (const spec of Object.values(BOATS)) {
    const from = (headsail, twa, before = 1) => quarter({ spec, headsail, twa }, before);
    assert.equal(from('solent', 45), 1); assert.equal(from('solent', 150), 1, 'senza vela volante si resta sottovento');
    assert.equal(from('gennaker', 145), -1); assert.equal(from('gennaker', -145), -1); assert.equal(from('gennaker', 95), 1);
    assert.equal(from('gennaker', 106), 1); assert.equal(from('gennaker', 106, -1), -1, 'fra i due limiti vale il lato di prima');
  }
});

test('le coste: aride a sud, verdi a nord, neve in quota e più bassa d’inverno', () => {
  const january = new Date(2026, 0, 15), july = new Date(2026, 6, 15);
  assert.ok(climate(26, 35, july).dry > climate(38, 13, july).dry && climate(38, 13, july).dry > climate(58, -5, july).dry);
  assert.ok(climate(46, 9, january).snow < climate(46, 9, july).snow - 1000); assert.ok(climate(-45, 168, july).snow < climate(-45, 168, january).snow, 'a sud le stagioni sono al contrario'); assert.ok(climate(40.8, 13.4, january).snow > 1500);
});

test('la maglia della costa copre l’isola e segue la riva', () => {
  const n = 64, step = 32, half = (n * step) / 2, h = Float32Array.from({ length: n * n }, (_, k) => { const d = Math.hypot(((k % n) + 0.5) * step - half, (Math.floor(k / n) + 0.5) * step - half); return d < 500 ? (500 - d) / 4 : -20; }), grid = new Grid(h, { n, step });
  for (const k of [1, 2]) {
    const { position, slope } = landMesh(grid, k).attributes; let top = 0, wide = 0;
    for (let i = 0; i < position.count; i++) { const x = position.getX(i), y = position.getY(i), z = position.getZ(i); assert.ok(Number.isFinite(x + y + z) && Math.hypot(slope.getX(i), slope.getY(i), slope.getZ(i)) > 0.9); top = Math.max(top, y); if (y > -5) wide = Math.max(wide, Math.hypot(x, z)); }
    assert.ok(Math.abs(top - 120) < 14, `cima ${top.toFixed(0)}`); assert.ok(Math.abs(wide - 500) < 25 * k, `riva a ${wide.toFixed(0)} m`);
  }
  assert.equal(new Grid(new Float32Array(n * n).fill(-5), { n, step }).dry, false, 'solo mare: nessuna maglia');
});
