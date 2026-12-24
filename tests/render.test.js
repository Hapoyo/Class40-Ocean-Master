import { Pacer } from '../src/render/pace.js';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { LuminosityHighPassShader } from 'three/addons/shaders/LuminosityHighPassShader.js';
import { sampleSky, skyIrradiance, skyTable, transmittance } from '../src/render/atmosphere.js';
import { makeDetailTexture } from '../src/render/glsl.js';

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
