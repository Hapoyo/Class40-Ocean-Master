/**
 * Modello pronto per la scena. Nel GLB ogni nodo ha un pezzo per materiale, cioè fino a 33 disegni per barca:
 * qui i pezzi rigidi dello stesso nodo diventano una mesh sola, che porta colore, rugosità, metallo e tipo di
 * superficie nei vertici. Restano a parte solo lo scafo, che ha la livrea, e i cavi, che sono trasparenti.
 */
import * as THREE from 'three';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { unpack } from '../core/pack.js';
import mini650 from '../assets/mini650.glb?pack';
import class40 from '../assets/class40.glb?pack';
import tp52 from '../assets/tp52.glb?pack';
import imoca60 from '../assets/imoca60.glb?pack';

const MODELS = { mini650, class40, tp52, imoca60 };
/** Tipo di superficie: lo legge lo shader in `materials.js`. */
const KIND = { nonskid: 1, suit: 2, matte: 2, carbon: 3, accent: 4, rope: 5, deck: 6 };
/** Tinta decisa barca per barca invece che dal modello. */
const PAINT = { accent: 128, suit: 255 };
/** Pezzi con un materiale tutto loro. */
const ALONE = ['hull', 'wire'];

async function fetchModel(url) {
  if (url.startsWith('data:')) return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Modello 3D non trovato (HTTP ${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}

/** Alcuni server decomprimono da soli i file gzip: in quel caso arrivano già aperti. */
const inflate = (bytes) => (bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes);

/** Una mesh sola da più pezzi. */
function fuse(parts, materials, name, part) {
  const total = parts.reduce((n, p) => n + p.position.length / 3, 0), size = parts.reduce((n, p) => n + p.index.length, 0), body = part === 'body';
  const position = new Float32Array(total * 3), normal = new Int8Array(total * 4), color = new Uint16Array(total * 4), skin = body && new Uint8Array(total * 4), index = total > 65535 ? new Uint32Array(size) : new Uint16Array(size);
  let v = 0, i = 0;
  for (const p of parts) {
    const { material } = p, [r, g, b, rough, metal] = materials[material], tint = [...(body && !PAINT[material] ? [r, g, b] : [1, 1, 1]), 1].map((c) => c * 257), count = p.position.length / 3;
    position.set(p.position, v * 3); normal.set(p.normal, v * 4);
    for (let k = 0; k < count * 4; k++) color[v * 4 + k] = p.color[k] * tint[k & 3];
    if (skin) { const look = [rough * 255, metal * 255, KIND[material] ?? 0, PAINT[material] ?? 0]; for (let k = 0; k < count * 4; k++) skin[v * 4 + k] = look[k & 3]; }
    for (const k of p.index) index[i++] = k + v;
    v += count;
  }
  const g = new THREE.BufferGeometry(), put = (key, list, width, scaled = true) => g.setAttribute(key, new THREE.BufferAttribute(list, width, scaled));
  put('position', position, 3, false); put('normal', normal, 4); put('color', color, 4);
  if (skin) put('aSkin', skin, 4, false);
  if (parts[0].uv) put('uv', parts[0].uv, 2);
  g.setIndex(new THREE.BufferAttribute(index, 1)); g.userData.shared = true;
  const mesh = new THREE.Mesh(g); mesh.name = `${name}_${part.toUpperCase()}`; mesh.userData.part = part;
  mesh.castShadow = mesh.receiveShadow = part !== 'wire';
  return mesh;
}

/** Carica e verifica il modello: nodi richiesti e misure entro la stazza. Le geometrie sono condivise da tutte le barche. */
export async function loadModel({ spec, size: rule, nodes: wanted }) {
  const { materials, nodes } = unpack(inflate(await fetchModel(MODELS[spec.id]))), model = new THREE.Group();
  for (const { name, parts, place: { matrix, translation, rotation, scale } } of nodes) {
    const node = new THREE.Group(), rigid = parts.filter((p) => !ALONE.includes(p.material)); node.name = name;
    if (matrix) node.applyMatrix4(new THREE.Matrix4().fromArray(matrix));
    if (translation) node.position.fromArray(translation);
    if (rotation) node.quaternion.fromArray(rotation);
    if (scale) node.scale.fromArray(scale);
    for (const kind of ALONE) for (const p of parts) if (p.material === kind) node.add(fuse([p], materials, name, kind));
    if (rigid.length) node.add(fuse(rigid, materials, name, 'body'));
    model.add(node);
  }
  const missing = wanted.filter((n) => !model.getObjectByName(n));
  if (missing.length) throw new Error(`Modello 3D incompleto: mancano ${missing.join(', ')}.`);
  const size = new THREE.Box3().setFromObject(model.getObjectByName('BASE_HULL')).getSize(new THREE.Vector3());
  if (Math.abs(size.z - rule.z) > 0.1 || size.x > rule.x) throw new Error(`Scafo fuori misura: ${size.z.toFixed(2)} × ${size.x.toFixed(2)} m.`);
  return model;
}
