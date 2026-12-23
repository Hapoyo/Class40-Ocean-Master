import assert from 'node:assert/strict';
import { test } from 'node:test';
import { angleDiff } from '../src/core/math.js';
import { Sea, WAVE_COUNT, douglas, seaFromWind, waveOnCurrent } from '../src/sim/sea.js';
import { GUST_TILE, WindField, makeNoiseGrid, sampleGrid, windShadow } from '../src/sim/wind.js';

test('il rumore delle raffiche si ripete senza giunture', () => {
  const grid = makeNoiseGrid(3);
  for (const v of [0.1, 0.5, 0.93]) assert.ok(Math.abs(sampleGrid(grid, 0.9999, v) - sampleGrid(grid, 0.0001, v)) < 0.02);
});

test('il vento resta fra il calo e la raffica massima e la direzione vicino alla media', () => {
  const w = new WindField({ tws: 18, twd: 350, gust: 24, shift: 6 });
  let max = 0, sum = 0, n = 0;
  for (let t = 0; t < 900; t++) {
    w.advance(1);
    const a = w.at(t * 3, -t * 2);
    assert.ok(a.tws >= 14 && a.tws <= 24.01, `${a.tws}`);
    assert.ok(Math.abs(angleDiff(a.twd, 350)) < 11);
    max = Math.max(max, a.tws); sum += a.tws; n++;
  }
  assert.ok(max > 20 && Math.abs(sum / n - 18) < 2.5);
});

test('le raffiche viaggiano sottovento e il fronte è più ripido della coda', () => {
  const w = new WindField({ tws: 20, twd: 270 });
  const before = w.gustAt(100, 50);
  w.advance(10);
  assert.ok(Math.abs(w.gustAt(100 + w.travel, 50) - before) < 1e-6 && w.travel > 60, 'vento da ovest: celle verso est');
  let up = 0, down = 0, last = w.gustAt(0, 0);
  for (let t = 0; t < 4000; t++) { w.advance(1); const g = w.gustAt(0, 0); up = Math.max(up, g - last); down = Math.max(down, last - g); last = g; }
  assert.ok(up > down * 1.4, `salita ${up}, discesa ${down}`);
  assert.ok(GUST_TILE > 1000);
});

test('nel rinforzo il vento ruota a destra, nell’altro emisfero a sinistra', () => {
  for (const south of [false, true]) {
    const w = new WindField({ tws: 18, twd: 0, gust: 25, shift: 6, seed: 9, south });
    let sum = 0;
    for (let i = 0; i < 6000; i++) { w.advance(0.5); const a = w.at(i * 7, i * 3); sum += a.gust * angleDiff(a.twd, 0); }
    assert.ok(south ? sum < 0 : sum > 0);
  }
});

test('ruotare il vento non fa scattare la raffica sulla barca', () => {
  const w = new WindField({ tws: 18, twd: 30 }); w.advance(500);
  const p = { x: 3000, z: -2000 }, before = w.gustAt(p.x, p.z);
  w.set({ twd: 75 }, p);
  assert.ok(Math.abs(w.gustAt(p.x, p.z) - before) < 1e-6);
});

test('la coperta sta sottovento alle vele e svanisce con la distanza', () => {
  const other = { x: 0, z: 0, heading: 315, awa: 30 }; // vento apparente da 345°
  assert.ok(windShadow(8, 30, other) < 0.83 && windShadow(40, 160, other) > windShadow(8, 30, other));
  assert.equal(windShadow(-8, -30, other), 1);
});

test('contro corrente le onde si accorciano e si alzano', () => {
  const free = waveOnCurrent(1, 0), against = waveOnCurrent(1, -1), along = waveOnCurrent(1, 1);
  assert.ok(Math.abs(free.k - 1 / 9.81) < 1e-9 && Math.abs(free.gain - 1) < 1e-9);
  assert.ok(against.k > free.k && against.gain > 1.1 && along.k < free.k && along.gain < 1);
});

test('mare vivo e onda lunga convivono', () => {
  const sea = new Sea({ hs: 1, tp: 4, from: 0, swell: { hs: 2, tp: 11, from: 90 } });
  assert.ok(Math.abs(sea.total - Math.hypot(1, 2)) < 0.02);
  const long = sea.waves.slice(0, 5);
  assert.ok(long.every((w) => w.dx < -0.6), 'onda lunga da est verso ovest');
});

test("l'altezza significativa richiesta corrisponde alle onde generate", () => {
  for (const [hs, tp] of [[0.4, 3.5], [1.8, 7], [4.5, 10]]) {
    const sea = new Sea({ hs, tp, from: 300 });
    assert.equal(sea.waves.length, WAVE_COUNT);
    let sum = 0, sq = 0, n = 0;
    for (let i = 0; i < 6000; i++) { sea.time = i * 1.37; const h = sea.heightAt(i * 41.3, i * -27.7); sum += h; sq += h * h; n++; }
    const measured = 4 * Math.sqrt(sq / n - (sum / n) ** 2);
    assert.ok(Math.abs(measured - hs) / hs < 0.12, `richiesta ${hs}, misurata ${measured.toFixed(2)}`);
  }
});

test("le onde si propagano sottovento alla velocità dell'acqua profonda", () => {
  const sea = new Sea({ hs: 2, tp: 8, from: 0 });
  const peak = sea.waves.reduce((a, b) => (b.a > a.a ? b : a));
  assert.ok(peak.dz > 0.7, 'onde da nord vanno verso sud (z positivo)');
  assert.ok(Math.abs(peak.omega ** 2 - 9.81 * peak.k) < 1e-9);
});

test('lo spostamento orizzontale non crea pieghe nella superficie', () => {
  const sea = new Sea({ hs: 8, tp: 8, from: 0 });
  assert.ok(sea.waves.reduce((s, w) => s + w.k * w.a, 0) * sea.q <= 0.81);
});

test('il cambio di mare è graduale', () => {
  const sea = new Sea({ hs: 1, tp: 6, from: 0 });
  const points = [[0, 0], [40, 15], [-300, 700]], step = () => { const before = points.map(([x, z]) => sea.heightAt(x, z)); sea.advance(1 / 60); return Math.max(...points.map(([x, z], i) => Math.abs(sea.heightAt(x, z) - before[i]))); };
  let calm = 0, jump = 0, flat = Infinity;
  for (let i = 0; i < 60 * 20; i++) calm = Math.max(calm, step());
  sea.transitionTo({ hs: 3, tp: 9, from: 90 }, 10);
  for (let i = 0; i < 60 * 12; i++) { jump = Math.max(jump, step()); flat = Math.min(flat, sea.total); if (i === 200) sea.transitionTo({ hs: 3, tp: 8, from: 80 }, 10); }
  assert.ok(jump < calm * 4, `salto di ${jump} m in un passo, a regime ${calm}`); assert.ok(flat > 0.6, `il mare si spiana fino a ${flat} m`);
  for (let i = 0; i < 60 * 12; i++) step();
  // Alla fine è lo stesso mare di chi nasce già così.
  const born = new Sea({ hs: 3, tp: 8, from: 80 }); born.advance(sea.time);
  assert.deepEqual([sea.hs, sea.tp, sea.from], [3, 8, 80]); assert.ok(Math.abs(sea.heightAt(12, 5) - born.heightAt(12, 5)) < 1e-6);
});

test('mare da vento e scala Douglas', () => {
  assert.ok(seaFromWind(8).hs < seaFromWind(20).hs && seaFromWind(20).hs < seaFromWind(35).hs);
  assert.deepEqual([0.3, 1, 2, 3, 5].map(douglas), [2, 3, 4, 5, 6]);
});

test('quota del mare: il calcolo veloce coincide con quello per esteso', () => {
  const sea = new Sea({ hs: 1.8, tp: 6.5, from: 200, swell: { hs: 1.2, tp: 10, from: 250 }, seed: 4, current: { speed: 0.4, dir: 90 } });
  for (let k = 0; k < 40; k++) {
    sea.advance(0.37);
    const x = k * 13.7 - 200, z = k * -9.1 + 60; let X = x, Z = z;
    for (let i = 0; i < 2; i++) { const d = sea.displacement(X, Z); X = x - d.x; Z = z - d.z; }
    assert.ok(Math.abs(sea.heightAt(x, z) - sea.displacement(X, Z).y) < 1e-9);
  }
});
