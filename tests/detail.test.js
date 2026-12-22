import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { LOOKS } from '../src/render/looks.js';
import { radialGrid } from '../src/render/ocean.js';

test('la barca lontana pesa meno di un decimo di quella vicina e ha lo stesso ingombro', async () => {
  for (const { spec } of Object.values(LOOKS)) {
    const file = await readFile(new URL(`../src/assets/${spec.id}.glb`, import.meta.url)), doc = JSON.parse(file.subarray(20, 20 + file.readUInt32LE(12)).toString());
    const faces = (test) => doc.meshes.filter((m) => test(m.name)).reduce((n, m) => n + doc.accessors[m.primitives[0].indices].count / 3, 0);
    const far = faces((n) => n.startsWith('FAR_')), near = faces((n) => /^(BASE|DETAIL|RUDDER)/.test(n));
    assert.ok(far > 1500 && far < near / 10, `${spec.name}: ${far} facce contro ${near}`);
    const box = (name) => doc.accessors[doc.meshes.find((m) => m.name === name).primitives[0].attributes.POSITION], a = box('BASE_HULL'), b = box('FAR_HULL');
    for (let k = 0; k < 3; k++) assert.ok(Math.abs(a.max[k] - b.max[k]) < 0.06 && Math.abs(a.min[k] - b.min[k]) < 0.06, `${spec.name}, asse ${k}`);
  }
});

test('i pezzi del mare coprono tutta la griglia, senza buchi né doppioni', () => {
  for (const [growth, sectors] of [[1.075, 128], [1.055, 192]]) {
    const pieces = radialGrid(growth, sectors), seen = new Set(), vertices = pieces[0].attributes.position.count;
    let faces = 0;
    for (const g of pieces) {
      const { index, attributes: { position } } = g, { center: c, radius } = g.boundingSphere;
      for (let i = 0; i < index.count; i += 3) {
        const t = [0, 1, 2].map((k) => index.getX(i + k)); faces++; seen.add(t.sort((x, y) => x - y).join());
        assert.ok(Math.hypot(position.getX(t[0]) - c.x, position.getZ(t[0]) - c.z) <= radius);
      }
    }
    assert.equal(faces, (vertices / sectors - 1) * sectors * 2); assert.equal(seen.size, faces);
  }
});
