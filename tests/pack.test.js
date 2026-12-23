/** Modelli compatti: dopo compressione e apertura tornano gli stessi triangoli, con le stesse normali e tinte. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { BOATS } from '../src/boats/index.js';
import { pack, unpack } from '../src/core/pack.js';

/** Lettura diretta del GLB, indipendente da quella del formato compatto. */
function open(glb) {
  const size = glb.readUInt32LE(12), doc = JSON.parse(glb.toString('utf8', 20, 20 + size)), data = glb.subarray(28 + size), kinds = { 5120: Int8Array, 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
  const list = (id) => { const a = doc.accessors[id], v = doc.bufferViews[a.bufferView], all = new kinds[a.componentType](new Uint8Array(data.subarray(v.byteOffset, v.byteOffset + v.byteLength)).buffer); return { all, step: Math.floor(all.length / a.count), count: a.count }; };
  return doc.scenes[0].nodes.map((n) => doc.nodes[n]).map(({ name, matrix, children }) => ({ name, matrix, parts: children.map((c) => { const { primitives: [p] } = doc.meshes[doc.nodes[c].mesh]; return { material: doc.materials[p.material].name, at: Object.fromEntries(Object.entries(p.attributes).map(([k, id]) => [k, list(id)])), index: list(p.indices) }; }) }));
}
/** Un triangolo come testo, uguale da qualunque vertice si cominci. Vuoto se al millimetro due vertici coincidono. */
const place = (point) => point.split(',', 3).join(), face = ([a, b, c]) => (new Set([a, b, c].map(place)).size < 3 ? '' : [[a, b, c], [b, c, a], [c, a, b]].map((t) => t.join(' ')).sort()[0]);

for (const name of Object.keys(BOATS)) test(`${name}: tornano gli stessi triangoli in un decimo dello spazio`, () => {
  const glb = readFileSync(new URL(`../src/assets/${name}.glb`, import.meta.url)), packed = pack(new Uint8Array(glb)), { nodes, materials } = unpack(packed), source = open(glb);
  assert.deepEqual(nodes.map((n) => [n.name, n.parts.map((p) => p.material)]), source.map((n) => [n.name, n.parts.map((p) => p.material)]));
  assert.equal(JSON.stringify(nodes.map((n) => n.place.matrix)), JSON.stringify(source.map((n) => n.matrix)), 'boma, timoni e ruote stanno dove li mette il modello');
  assert.ok(materials.metal[4] === 1 && materials.hull.length === 5);
  let light = 0;
  source.forEach(({ parts }, i) => parts.forEach((from, j) => {
    const to = nodes[i].parts[j], { POSITION: P, NORMAL: N, COLOR_0: C, TEXCOORD_0: U } = from.at, of = ({ all, step }, v, n) => Array.from({ length: n }, (_, k) => all[v * step + k]);
    assert.equal(!!to.uv, !!U);
    const before = Array.from({ length: P.count }, (_, v) => [...of(P, v, 3).map((m) => Math.round(m * 1000)), ...of(N, v, 3), ...of(C, v, 3), ...(U ? of(U, v, 2) : [])].join());
    const total = to.position.length / 3, after = Array.from({ length: total }, (_, v) => [...to.position.subarray(v * 3, v * 3 + 3)].map((m) => Math.round(m * 1000)).concat(...to.normal.subarray(v * 4, v * 4 + 3), ...to.color.subarray(v * 4, v * 4 + 3), ...(to.uv ? to.uv.subarray(v * 2, v * 2 + 2) : [])).join());
    const faces = (points, index) => Array.from({ length: index.length / 3 }, (_, f) => face([0, 1, 2].map((k) => points[index[f * 3 + k]]))).filter(Boolean).sort().join('\n');
    assert.ok(total <= P.count && faces(after, to.index) === faces(before, from.index.all.subarray(0, from.index.count)), `${nodes[i].name}, ${to.material}: triangoli diversi`);
    assert.equal(to.index.length, 3 * faces(after, to.index).split('\n').length, 'niente triangoli inutili');
    const mean = (all, step, n) => { let s = 0; for (let v = 0; v < n; v++) s += all[v * step + 3]; return s / n; };
    light = Math.max(light, Math.abs(mean(C.all, C.step, C.count) - mean(to.color, 4, total)));
  }));
  assert.ok(light < 1.5, `luce ambiente spostata di ${light}`);
  assert.ok(gzipSync(packed, { level: 9 }).length < glb.length / 9);
});
