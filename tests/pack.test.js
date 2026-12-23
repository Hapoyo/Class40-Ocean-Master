/** Modelli impacchettati: si ricostruiscono identici, con posizioni entro mezzo millimetro. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { pack, unpack } from '../src/core/pack.js';

const open = (bytes) => { const view = new DataView(bytes.buffer, bytes.byteOffset), n = view.getUint32(12, true); return { doc: JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + n))), data: bytes.subarray(28 + n) }; };

for (const name of ['class40', 'tp52']) test(`${name}: il modello torna com'era e pesa un terzo`, () => {
  const source = new Uint8Array(readFileSync(new URL(`../src/assets/${name}.glb`, import.meta.url))), packed = pack(source), back = new Uint8Array(unpack(packed));
  const a = open(source), b = open(back);
  assert.equal(JSON.stringify(b.doc), JSON.stringify(a.doc));
  for (const { primitives: [p] } of a.doc.meshes) for (const [key, id] of [...Object.entries(p.attributes), ['INDEX', p.indices]]) {
    const { byteOffset: at, byteLength: size } = a.doc.bufferViews[a.doc.accessors[id].bufferView], x = a.data.slice(at, at + size), y = b.data.slice(at, at + size);
    if (key !== 'POSITION') { assert.ok(Buffer.from(x).equals(Buffer.from(y)), `${key} diverso`); continue; }
    const u = new Float32Array(x.buffer), v = new Float32Array(y.buffer);
    let worst = 0; for (let i = 0; i < u.length; i++) worst = Math.max(worst, Math.abs(u[i] - v[i]));
    assert.ok(worst < 5e-4, `scarto ${worst}`);
  }
  assert.ok(gzipSync(packed, { level: 9 }).length < source.length / 3);
});
