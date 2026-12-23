/**
 * Acqua in coperta. Una griglia di 20 × 64 celle riceve l'acqua dal bordo che va sotto, dai colpi di
 * prua, dagli spruzzi che ricadono e dalla pioggia. L'acqua scorre secondo sbandamento e
 * beccheggio, si raccoglie sottovento ed esce da falchetta e specchio di poppa. Il materiale della
 * barca legge la griglia: velo lucido dove è bagnato, schiuma dove l'acqua corre.
 */
import * as THREE from 'three';
import { clamp, rad } from '../core/math.js';

const NX = 20, NZ = 64;

export class DeckWater {
  /** `deck`: mezza larghezza e mezza lunghezza della griglia, quota del ponte in ogni punto, contorno dello scafo. */
  constructor(detail, deck) {
    this.deck = deck; this.dx = (2 * deck.half) / NX; this.dz = (2 * deck.long) / NZ;
    this.xs = Float32Array.from({ length: NX }, (_, i) => -deck.half + (i + 0.5) * this.dx); this.zs = Float32Array.from({ length: NZ }, (_, j) => -deck.long + (j + 0.5) * this.dz);
    const { xs, zs } = this, { floorAt } = deck;
    this.film = new Float32Array(NX * NZ); this.wet = new Float32Array(NX * NZ); this.flow = new Float32Array(NX * NZ);
    this.floor = Float32Array.from({ length: NX * NZ }, (_, k) => floorAt(xs[k % NX], zs[Math.floor(k / NX)]) ?? -9);
    if (deck.closed) this.drains = Uint8Array.from({ length: NX * NZ }, (_, k) => (this.floor[k] > -1 && this.floor[k] < deck.contour.sheer(zs[Math.floor(k / NX)]) - 0.4 ? 1 : 0));
    this.level = new Float32Array(NX * NZ); this.next = new Float32Array(NX * NZ);
    this.line = [new Float32Array(NZ).fill(0.12), new Float32Array(NZ).fill(0.12)]; // quota bagnata sui fianchi: sinistra e dritta
    const texture = (w, h) => { const t = new THREE.DataTexture(new Uint8Array(w * h * 4), w, h); t.minFilter = t.magFilter = THREE.LinearFilter; return t; };
    this.map = texture(NX, NZ); this.sides = texture(NZ, 2); this.sides.minFilter = this.sides.magFilter = THREE.LinearFilter;
    this.uniforms = { uDeck: { value: this.map }, uSides: { value: this.sides }, uDeckTime: { value: 0 }, uDeckDetail: { value: detail }, uDeckRun: { value: new THREE.Vector2() }, uDeckSize: { value: new THREE.Vector2(deck.half, deck.long) } };
    this.inverse = new THREE.Matrix4(); this.p = new THREE.Vector3(); this.rail = []; this.dunk = 0;
  }
  #cell(x, z) { const i = Math.floor((x + this.deck.half) / this.dx), j = Math.floor((z + this.deck.long) / this.dz); return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i; }
  add(x, z, depth) { const k = this.#cell(x, z); if (k >= 0 && this.floor[k] > -1) this.film[k] = Math.min(0.14, this.film[k] + depth); }
  /** L'onda presa di prua scavalca la coperta e corre verso poppa. */
  wash(force) {
    const { xs, zs } = this, from = this.deck.long * 0.2, over = this.deck.long * 0.41;
    for (let j = 0; j < NZ; j++) if (zs[j] > from) for (let i = 0; i < NX; i++) this.add(xs[i], zs[j], 0.055 * force * clamp((zs[j] - from) / over, 0, 1) * (0.5 + Math.random()));
  }
  /** Goccia in coordinate di scena: se ha toccato la barca la bagna e ritorna true. */
  catch(x, y, z, size) {
    const p = this.p.set(x, y, z).applyMatrix4(this.inverse);
    if (Math.abs(p.x) > this.deck.half || Math.abs(p.z) > this.deck.long) return false;
    const k = this.#cell(p.x, p.z);
    if (k < 0 || this.floor[k] < -1 || p.y > this.floor[k] + 0.05 || p.y < this.floor[k] - 0.7) return false;
    this.film[k] = Math.min(0.14, this.film[k] + 0.004 * size);
    return true;
  }

  update(dt, boat, root, sea, origin, rain) {
    root.updateMatrixWorld(); this.inverse.copy(root.matrixWorld).invert();
    this.rail.length = 0;
    if (dt > 0) {
      const { film, wet, floor, level, flow, xs, zs } = this, { contour } = this.deck, sh = Math.sin(rad(boat.heel)), sp = Math.sin(rad(boat.pitch)) + clamp((boat.speed - (this.speed ?? boat.speed)) * 0.5, -0.1, 0.1);
      this.speed = boat.speed;
      let dunk = 0;
      // Falchetta sott'acqua: il mare entra da lì.
      for (let j = 0; j < NZ; j += 2) for (const side of [1, -1]) {
        const z = zs[j], b = contour.halfBeam(z), p = this.p.set(side * b, contour.sheer(z), z).applyMatrix4(root.matrixWorld);
        const water = sea.heightAt(p.x + origin.x, p.z + origin.z) + Math.max(0, boat.speed - 4) * 0.012 * (side * boat.heel > 0 ? 1 : 0);
        const over = water - p.y, s = this.line[side > 0 ? 0 : 1];
        const reach = clamp(contour.sheer(z) + over / Math.max(0.5, Math.cos(rad(boat.heel))) + 0.10, -0.4, 2);
        for (const jj of [j, j + 1]) s[jj] = Math.max(reach, s[jj] - dt * 0.035 * (1 + 4 * Math.max(0, s[jj] - 0.5)));
        if (over > 0) {
          dunk = Math.max(dunk, over); this.rail.push([p.x, water, p.z, Math.min(1, over * 4), side]);
          for (const jj of [j, j + 1]) for (let d = 0; d < 3; d++) this.add(side * (b - 0.12 - d * this.dx), zs[jj], Math.min(0.1, over) * dt * (5 - d * 1.5));
        }
      }
      this.dunk += (dunk - this.dunk) * Math.min(1, dt * 4);
      const tilt = Math.max(0.2, Math.cos(rad(boat.heel)));
      for (let k = 0; k < film.length; k++) level[k] = floor[k] < -1 ? -9 : (floor[k] + film[k]) * tilt - xs[k % NX] * sh + zs[(k / NX) | 0] * sp;
      this.next.set(film);
      const move = (a, b, step) => {
        if (floor[a] < -1 && floor[b] < -1) return;
        const d = level[a] - level[b], from = d > 0 ? a : b, to = d > 0 ? b : a;
        if (film[from] < 1e-5) return;
        const speed = Math.min(1, Math.sqrt(Math.abs(d)) * 5.5 * (0.35 + Math.sqrt(film[from]) * 5) * step), q = film[from] * 0.24 * speed;
        this.next[from] -= q; if (floor[to] > -1) this.next[to] += q;
        flow[from] = Math.max(flow[from], speed);
      };
      const step = dt / 0.0167;
      for (let k = 0; k < flow.length; k++) flow[k] *= Math.exp(-dt * 3);
      for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        if (i + 1 < NX) move(k, k + 1, step); else if (floor[k] > -1 && level[k] < level[k - 1]) this.next[k] *= Math.exp(-dt * 4);
        if (j + 1 < NZ) move(k, k + NX, step); else this.next[k] *= Math.exp(-dt * 4);
        if (j === 0) this.next[k] *= Math.exp(-dt * 6);                  // specchio di poppa aperto
        else if (this.drains?.[k]) this.next[k] *= Math.exp(-dt * 0.7);  // pozzetto chiuso: ombrinali
      }
      film.set(this.next);
      const dry = Math.exp(-dt / 40);
      for (let k = 0; k < film.length; k++) {
        film[k] = Math.max(0, film[k] - dt * 0.00025);
        wet[k] = Math.max(wet[k] * dry, clamp(film[k] * 900, 0, 1), rain ? 0.9 : 0);
        if (rain && Math.random() < dt * 0.6) film[k] += 0.0012;
      }
      this.uniforms.uDeckTime.value += dt; this.uniforms.uDeckRun.value.set(sh, -sp);
    }
    const a = this.map.image.data, b = this.sides.image.data;
    for (let k = 0; k < this.film.length; k++) { a[k * 4] = 255 * Math.sqrt(clamp(this.film[k] / 0.09, 0, 1)); a[k * 4 + 1] = 255 * this.wet[k]; a[k * 4 + 2] = 255 * clamp(this.flow[k], 0, 1); a[k * 4 + 3] = 255; }
    for (let s = 0; s < 2; s++) for (let j = 0; j < NZ; j++) b[(s * NZ + j) * 4] = 255 * clamp((this.line[s][j] + 0.5) / 2.5, 0, 1);
    this.map.needsUpdate = this.sides.needsUpdate = true;
  }
  dispose() { this.map.dispose(); this.sides.dispose(); }
}
