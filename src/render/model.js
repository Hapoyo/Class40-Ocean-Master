/**
 * Modello GLB pronto per la scena. Ogni nodo aveva un pezzo per materiale, cioè fino a 33 disegni per barca:
 * qui i pezzi rigidi dello stesso nodo diventano una mesh sola, che porta colore, rugosità, metallo e tipo di
 * superficie nei vertici. Restano a parte solo lo scafo, che ha la livrea, e i cavi, che sono trasparenti.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { gunzipSync } from 'three/addons/libs/fflate.module.js';
import { unpack } from '../core/pack.js';
import class40 from '../assets/class40.glb?pack';
import tp52 from '../assets/tp52.glb?pack';

const MODELS = { class40, tp52 };
/** Tipo di superficie: lo legge lo shader in `materials.js`. */
const KIND = { nonskid: 1, suit: 2, matte: 2, carbon: 3, accent: 4 };
/** Tinta decisa barca per barca invece che dal modello. */
const PAINT = { accent: 128, suit: 255 };

async function fetchModel(url) {
  if (url.startsWith('data:')) return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Modello 3D non trovato (HTTP ${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}

/** Alcuni server decomprimono da soli i file gzip: in quel caso arrivano già aperti. */
const inflate = (bytes) => (bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes);

/** Unisce più mesh dello stesso nodo in una geometria sola. */
function fuse(meshes) {
  const total = meshes.reduce((n, m) => n + m.geometry.attributes.position.count, 0), size = meshes.reduce((n, m) => n + m.geometry.index.count, 0);
  const position = new Float32Array(total * 3), normal = new Int8Array(total * 4), color = new Uint16Array(total * 4), skin = new Uint8Array(total * 4), index = total > 65535 ? new Uint32Array(size) : new Uint16Array(size);
  let v = 0, i = 0;
  for (const { geometry: { attributes: a, index: list }, material: m } of meshes) {
    const tint = PAINT[m.name] ? [1, 1, 1] : m.color.toArray();
    for (let k = 0; k < list.count; k++) index[i++] = list.getX(k) + v;
    for (let k = 0; k < a.position.count; k++, v++) {
      position.set([a.position.getX(k), a.position.getY(k), a.position.getZ(k)], v * 3);
      normal.set([a.normal.getX(k) * 127, a.normal.getY(k) * 127, a.normal.getZ(k) * 127], v * 4);
      color.set([a.color.getX(k) * tint[0] * 65535, a.color.getY(k) * tint[1] * 65535, a.color.getZ(k) * tint[2] * 65535, a.color.getW(k) * 65535], v * 4);
      skin.set([m.roughness * 255, m.metalness * 255, KIND[m.name] ?? 0, PAINT[m.name] ?? 0], v * 4);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3)); g.setAttribute('normal', new THREE.BufferAttribute(normal, 4, true));
  g.setAttribute('color', new THREE.BufferAttribute(color, 4, true)); g.setAttribute('aSkin', new THREE.BufferAttribute(skin, 4));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  return g;
}

/** Carica e verifica il modello: nodi richiesti e misure entro la stazza. Le geometrie sono condivise da tutte le barche. */
export async function loadModel({ spec, size: rule, nodes }) {
  const { scene: model } = await new GLTFLoader().parseAsync(unpack(inflate(await fetchModel(MODELS[spec.id]))), '');
  const missing = nodes.filter((n) => !model.getObjectByName(n));
  if (missing.length) throw new Error(`Modello 3D incompleto: mancano ${missing.join(', ')}.`);
  const size = new THREE.Box3().setFromObject(model.getObjectByName('BASE_HULL')).getSize(new THREE.Vector3());
  if (Math.abs(size.z - rule.z) > 0.1 || size.x > rule.x) throw new Error(`Scafo fuori misura: ${size.z.toFixed(2)} × ${size.x.toFixed(2)} m.`);
  for (const node of [...model.children]) {
    const rigid = node.children.filter((m) => m.isMesh && m.material.name !== 'hull' && m.material.name !== 'wire');
    if (rigid.length) {
      const mesh = new THREE.Mesh(fuse(rigid)); mesh.name = `${node.name}_BODY`; mesh.userData.part = 'body';
      for (const m of rigid) { node.remove(m); m.geometry.dispose(); }
      node.add(mesh);
    }
    for (const m of node.children) if (m.isMesh) { m.userData.part ??= m.material.name; m.castShadow = m.receiveShadow = m.userData.part !== 'wire'; m.geometry.userData.shared = true; }
  }
  return model;
}
