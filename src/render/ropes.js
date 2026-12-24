/** Cime vere: catene di punti con peso, vento e urti, tenute alla lunghezza giusta (integrazione di Verlet). */
import * as THREE from 'three';
import { rope } from './materials.js';

const SIDES = 5, STEP = 1 / 90;

export class Rope {
  /** `floor(x, z)`: quota della coperta, che la cima non attraversa. */
  constructor(parent, color, reach, { r = 0.011, floor = null, n: N = 11 } = {}) {
    this.n = N; this.r = r; this.floor = floor;
    this.now = new Float32Array(N * 3); this.old = new Float32Array(N * 3); this.slack = 0; this.ready = false; this.carry = 0;
    const index = [], g = new THREE.BufferGeometry();
    for (let i = 0; i < N - 1; i++) for (let s = 0; s < SIDES; s++) { const a = i * SIDES + s, b = i * SIDES + ((s + 1) % SIDES); index.push(a, b, a + SIDES, b, b + SIDES, a + SIDES); }
    this.position = new THREE.BufferAttribute(new Float32Array(N * SIDES * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.normal = new THREE.BufferAttribute(new Float32Array(N * SIDES * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.position); g.setAttribute('normal', this.normal); g.setIndex(index);
    this.mesh = new THREE.Mesh(g, rope(new THREE.MeshStandardMaterial({ color, roughness: 0.9, side: THREE.DoubleSide }), r));
    g.boundingSphere = reach; this.mesh.userData.rope = true; this.mesh.castShadow = true;
    parent.add(this.mesh);
    this.u = new THREE.Vector3(); this.v = new THREE.Vector3(); this.d = new THREE.Vector3();
  }
  /** Estremi in assi barca; `via` = punto obbligato a metà; `slack` = frazione di cima in più; force = gravità e vento in assi barca (m/s²). */
  set(a, b, slack, force, dt, via = null) {
    const N = this.n, p = this.now, o = this.old, last = (N - 1) * 3, MID = (N >> 1) * 3;
    const far = Math.hypot(p[0] - a.x, p[1] - a.y, p[2] - a.z) > 4 || Math.hypot(p[last] - b.x, p[last + 1] - b.y, p[last + 2] - b.z) > 4;
    if (!this.ready || far) { for (let i = 0; i < N; i++) { const t = i / (N - 1); for (const [k, c] of ['x', 'y', 'z'].entries()) p[i * 3 + k] = o[i * 3 + k] = a[c] + (b[c] - a[c]) * t; } this.ready = true; }
    this.slack += (slack - this.slack) * Math.min(1, dt * 5);
    const swing = Math.min(1, 0.08 + this.slack * 14) * STEP * STEP; // in forza peso e vento non la piegano
    const span = via ? via.distanceTo(a) + via.distanceTo(b) : Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z), rest = (span * (1.001 + this.slack)) / (N - 1);
    this.carry = Math.min(this.carry + dt, STEP * 4);
    while (this.carry >= STEP) {
      this.carry -= STEP;
      for (let i = 1; i < N - 1; i++) for (let k = 0; k < 3; k++) { const q = i * 3 + k, v = (p[q] - o[q]) * 0.985; o[q] = p[q]; p[q] += v + force[k] * swing; }
      for (let it = 0; it < 7; it++) {
        p[0] = a.x; p[1] = a.y; p[2] = a.z; p[last] = b.x; p[last + 1] = b.y; p[last + 2] = b.z;
        if (via) { p[MID] = via.x; p[MID + 1] = via.y; p[MID + 2] = via.z; }
        for (let i = 0; i < N - 1; i++) {
          const q = i * 3, dx = p[q + 3] - p[q], dy = p[q + 4] - p[q + 1], dz = p[q + 5] - p[q + 2], l = Math.hypot(dx, dy, dz) || 1e-6;
          if (l <= rest) continue; // una cima tira ma non spinge
          const f = ((l - rest) / l) * 0.5; p[q] += dx * f; p[q + 1] += dy * f; p[q + 2] += dz * f; p[q + 3] -= dx * f; p[q + 4] -= dy * f; p[q + 5] -= dz * f;
        }
        if (this.floor) for (let q = 3; q < last; q += 3) { const y = this.floor(p[q], p[q + 2]); if (y !== null && p[q + 1] < y + this.r) p[q + 1] = y + this.r; }
      }
    }
    p[0] = a.x; p[1] = a.y; p[2] = a.z; p[last] = b.x; p[last + 1] = b.y; p[last + 2] = b.z;
    this.#skin();
  }
  #skin() {
    const N = this.n, p = this.now, out = this.position.array, nor = this.normal.array, { u, v, d } = this;
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(N - 1, i + 1) * 3;
      d.set(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]).normalize();
      u.set(0, 1, 0); if (Math.abs(d.y) > 0.95) u.set(1, 0, 0);
      u.addScaledVector(d, -u.dot(d)).normalize(); v.crossVectors(d, u);
      for (let s = 0; s < SIDES; s++) {
        const t = (s / SIDES) * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), k = (i * SIDES + s) * 3;
        const nx = u.x * c + v.x * q, ny = u.y * c + v.y * q, nz = u.z * c + v.z * q;
        nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz;
        out[k] = p[i * 3] + nx * this.r; out[k + 1] = p[i * 3 + 1] + ny * this.r; out[k + 2] = p[i * 3 + 2] + nz * this.r;
      }
    }
    this.position.needsUpdate = this.normal.needsUpdate = true;
  }
}
