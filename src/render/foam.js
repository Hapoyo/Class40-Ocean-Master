/**
 * Mappa vista dall'alto di ciò che le barche fanno all'acqua: R = schiuma, G = acqua piena d'aria,
 * B = dislivello delle onde di scafo in metri, A = acqua spianata dalla scia.
 * Il mare la legge insieme alle proprie onde, così scia e frangenti hanno la stessa materia.
 */
import * as THREE from 'three';
import { clamp, headingVec } from '../core/math.js';
import { origin } from './space.js';

const POINTS = 130;
const PROJECT = /* glsl */ `uniform vec3 uMap; vec4 onMap(vec2 p) { return vec4((p - uMap.xy) * 2.0 * uMap.z, 0.0, 1.0); }`;
const additive = { transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation };

/** Nastro lungo la rotta percorsa. info = età (s), distanza laterale (m), velocità (m/s), distanza dalla poppa (m). */
const WAKE_FRAGMENT = /* glsl */ `
uniform sampler2D uDetail; uniform vec2 uHull;
varying vec4 vInfo;
void main() {
  float t = vInfo.x, x = abs(vInfo.y), v = vInfo.z, s = vInfo.w;
  float power = clamp((v - 0.9) / 4.2, 0.0, 1.0);
  float w = 1.75 * uHull.x + 0.16 * t + 0.35 * smoothstep(0.0, 3.0, t);
  float body = 1.0 - smoothstep(w * 0.62, w, x);
  float rails = exp(-pow((x - w * 0.80) / (0.38 + 0.035 * t), 2.0));
  // Vortici: chiazze piene e chiazze d'acqua scura che si allungano con l'età.
  vec2 q = vec2(vInfo.y * 0.11, s * 0.035 - t * 0.02);
  float churn = texture2D(uDetail, q).b * 0.6 + texture2D(uDetail, q * 2.7 + 0.3).b * 0.4;
  float broken = mix(1.0, smoothstep(0.36, 0.62, churn) * 1.35, smoothstep(0.0, 2.2, t));
  float foam = power * (body * broken * (0.55 * exp(-t / 2.6) + 0.46 * exp(-t / 12.0)) + rails * 0.50 * exp(-t / 10.0) * (0.5 + broken * 0.5));
  float air = power * body * exp(-t / 6.5);
  float slick = power * (1.0 - smoothstep(w * 0.8, w * 1.5, x)) * exp(-t / 26.0);
  // Onde di scafo: bracci divergenti a V e onde trasversali dietro la poppa.
  float k = 9.81 / max(2.0, v * v), froude = v / (10.6 * sqrt(uHull.y));
  float open = 0.34 * min(1.0, 0.62 / max(froude, 0.1)), arm = 1.6 + s * open;
  float fade = smoothstep(0.0, 4.0, s) * exp(-s * 0.013);
  float height = 0.055 * v * pow(max(1.0, s * 0.12), -0.38);
  float band = exp(-pow((x - arm) / (0.9 + s * 0.055), 2.0));
  float h = height * band * cos(1.5 * k * (s * 0.82 + x * 0.57)) * fade;
  h += height * 0.42 * (1.0 - smoothstep(arm * 0.5, arm, x)) * cos(k * s + 2.6) * fade * exp(-s * 0.018);
  gl_FragColor = vec4(foam, air, h * power, slick);
}`;

/** Riquadro attorno allo scafo: onda di prua, contatto lungo i fianchi, risucchio a poppa. */
const HULL_FRAGMENT = /* glsl */ `
varying vec2 vQ; varying vec3 vState; // velocità, sbandamento verso sinistra, colpo di prua
float beamAt(float z) { return 2.2 * sqrt(max(0.0, 1.0 - pow(clamp(z / 6.2, 0.0, 1.0), 2.5))); }
void main() {
  float z = vQ.y, x = vQ.x, v = vState.x, power = clamp((v - 0.6) / 5.0, 0.0, 1.0);
  float shift = clamp(vState.y, -0.5, 0.5) * 1.1; // sbandando lo scafo appoggia sul fianco
  float ax = abs(x - shift) , beam = beamAt(z);
  float gap = z > -6.2 ? ax - beam : length(vec2(max(0.0, ax - 2.0), z + 6.2));
  float lee = smoothstep(-0.3, 0.3, sign(shift) * x) * 0.42 + 0.58;
  float sheet = 0.10 + 0.085 * v;                        // quanto si allarga il baffo
  float aft = clamp((4.4 - z) / 10.0, 0.0, 1.0);
  float bow = smoothstep(6.05, 4.7, z) * exp(-max(gap, 0.0) / (sheet * (0.35 + aft))) * step(-6.6, z);
  float crest = exp(-pow((gap - (0.15 + aft * sheet * 1.5)) / (0.22 + aft * 0.35), 2.0)) * smoothstep(5.9, 4.0, z) * smoothstep(-7.5, -4.0, z);
  float foam = power * lee * (bow * (0.80 - aft * 0.42) + crest * 0.46) + vState.z * exp(-gap * 0.8) * smoothstep(0.0, 3.0, z);
  float stern = smoothstep(-5.4, -6.4, z) * (1.0 - smoothstep(1.5, 2.2, ax)) * smoothstep(-9.5, -7.0, z);
  foam += power * stern * 0.5;
  float h = v * v * 0.0050 * (exp(-pow((z - 4.2) / 1.6, 2.0)) * 1.45 - exp(-pow((z + 1.2) / 3.2, 2.0)) * 0.7) * exp(-max(gap, 0.0) * 0.75);
  gl_FragColor = vec4(foam, power * (bow * 0.45 + stern), h, power * exp(-max(gap, 0.0) * 1.4) * 0.6);
}`;

/** Anelli: schiuma attorno alle boe (età negativa) e onde circolari nate da un urto o da un tuffo. */
const RING_FRAGMENT = /* glsl */ `
varying vec2 vQ; varying vec4 vRing; // raggio, forza, età, ampiezza del riquadro
void main() {
  float r = length(vQ) * vRing.w, p = vRing.y, t = vRing.z;
  if (t < 0.0) { float gap = r - vRing.x; gl_FragColor = vec4(p * exp(-abs(gap - 0.12) * 3.2), p * 0.4 * exp(-max(gap, 0.0) * 2.0), p * 0.05 * cos(gap * 5.0) * exp(-max(gap, 0.0) * 0.9) * step(0.0, gap), 0.0); return; }
  float front = vRing.x + 1.9 * t, band = exp(-pow((r - front) / (0.7 + 0.45 * t), 2.0)), die = exp(-t * 0.75);
  gl_FragColor = vec4(p * exp(-t * 1.5) * (1.0 - smoothstep(vRing.x * 0.7, vRing.x + 0.9 + t, r)), p * exp(-t * 0.9) * exp(-r * 0.5) * 0.8, p * 0.22 * band * cos((r - front) * 4.2) * die, 0.0);
}`;
const RINGS = 24;

class Trail {
  constructor() {
    this.points = [];
    const n = POINTS * 2, index = [];
    this.position = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.info = new THREE.BufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < POINTS - 1; i++) { const k = i * 2; index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', this.position); this.geometry.setAttribute('info', this.info); this.geometry.setIndex(index);
  }
  /** `draw` falso: si ricorda la rotta ma non si riscrive il nastro, perché nessuno lo vede. */
  update(boat, time, stern, draw = true) {
    const [fx, fz] = headingVec(boat.heading), v = Math.max(0, boat.speed) * 0.5144;
    const head = { x: boat.x - fx * stern, z: boat.z - fz * stern, dx: -fz, dz: fx, v, time };
    const last = this.points[0], moved = last ? Math.hypot(head.x - last.x, head.z - last.z) : Infinity;
    if (moved > 60 || (last && time < last.time)) this.points.length = 0;
    if (moved > 1.5 + v * 0.14) { this.points.unshift(head); if (this.points.length > POINTS - 1) this.points.pop(); }
    if (!draw) return;
    const p = this.position.array, info = this.info.array, n = this.points.length;
    let s = 0, before = head;
    for (let i = 0; i < POINTS; i++) {
      const pt = i === 0 ? head : this.points[Math.min(i, n) - 1] ?? head;
      s += Math.hypot(pt.x - before.x, pt.z - before.z); before = pt;
      const half = 4.5 + s * 0.42, age = time - pt.time;
      for (const side of [0, 1]) {
        const k = i * 2 + side, w = side ? half : -half;
        p[k * 3] = pt.x - origin.x + pt.dx * w; p[k * 3 + 1] = 0; p[k * 3 + 2] = pt.z - origin.z + pt.dz * w;
        info[k * 4] = age; info[k * 4 + 1] = w; info[k * 4 + 2] = pt.v * (i > 0 && i >= n ? 0 : 1); info[k * 4 + 3] = s;
      }
    }
    this.position.needsUpdate = this.info.needsUpdate = true;
  }
}

export class FoamMap {
  constructor(renderer, detail) {
    this.renderer = renderer;
    this.scene = new THREE.Scene(); this.camera = new THREE.Camera();
    this.spans = [112, 900]; // metri coperti dalla mappa fine e da quella larga
    this.uMap = { value: new THREE.Vector3(0, 0, 1) };
    this.uHull = { value: new THREE.Vector2(1, 1) }; // larghezza e lunghezza dello scafo rispetto a un Class40, su cui è disegnata la schiuma
    this.wakeMaterial = new THREE.ShaderMaterial({ ...additive, uniforms: { uMap: this.uMap, uHull: this.uHull, uDetail: { value: detail } }, fragmentShader: WAKE_FRAGMENT,
      vertexShader: `${PROJECT} attribute vec4 info; varying vec4 vInfo; void main() { vInfo = info; gl_Position = onMap(position.xz); }` });
    this.hullMaterial = new THREE.ShaderMaterial({ ...additive, uniforms: { uMap: this.uMap, uHull: this.uHull }, fragmentShader: HULL_FRAGMENT,
      vertexShader: `${PROJECT} uniform vec2 uHull; attribute vec4 place; attribute vec3 state; varying vec2 vQ; varying vec3 vState;
        void main() { vQ = position.xz * vec2(8.0, 11.0); vState = state; vec2 f = place.zw; gl_Position = onMap(place.xy + f * vQ.y * uHull.y + vec2(f.y, -f.x) * vQ.x * uHull.x); }` });
    this.ringMaterial = new THREE.ShaderMaterial({ ...additive, uniforms: { uMap: this.uMap }, fragmentShader: RING_FRAGMENT,
      vertexShader: `${PROJECT} attribute vec3 spot; attribute vec4 ring; varying vec2 vQ; varying vec4 vRing;
        void main() { vQ = position.xz; vRing = ring; gl_Position = onMap(spot.xy + position.xz * ring.w); }` });
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.spot = new THREE.InstancedBufferAttribute(new Float32Array(RINGS * 3), 3); this.ring = new THREE.InstancedBufferAttribute(new Float32Array(RINGS * 4), 4);
    g.setAttribute('spot', this.spot); g.setAttribute('ring', this.ring);
    this.rings = new THREE.Mesh(g, this.ringMaterial); this.rings.frustumCulled = false; this.scene.add(this.rings); this.ripples = [];
    this.uniforms = { uFoamNear: { value: null }, uFoamFar: { value: null }, uNear: { value: new THREE.Vector3() }, uFar: { value: new THREE.Vector3() } };
    this.trails = []; this.setQuality('media');
  }
  setQuality(q) {
    const size = { bassa: 512, media: 768, alta: 1024, ultra: 2048 }[q];
    if (size === this.size) return;
    this.size = size; this.targets?.forEach((t) => t.dispose());
    this.targets = this.spans.map(() => new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }));
    this.uniforms.uFoamNear.value = this.targets[0].texture; this.uniforms.uFoamFar.value = this.targets[1].texture;
  }
  setBoats(n, spec) {
    this.uHull.value.set(spec.contour.widest / 2.235, spec.length / 12.19);
    this.clearBoats();
    this.trails = Array.from({ length: n }, () => new Trail());
    this.meshes = this.trails.map((t) => { const m = new THREE.Mesh(t.geometry, this.wakeMaterial); m.frustumCulled = false; this.scene.add(m); return m; });
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.place = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.state = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    g.setAttribute('place', this.place); g.setAttribute('state', this.state); g.instanceCount = n;
    this.hulls = new THREE.Mesh(g, this.hullMaterial); this.hulls.frustumCulled = false; this.scene.add(this.hulls);
    this.splash = new Float32Array(n);
  }
  clearBoats() {
    this.meshes?.forEach((m) => { this.scene.remove(m); m.geometry.dispose(); });
    if (this.hulls) { this.scene.remove(this.hulls); this.hulls.geometry.dispose(); }
  }
  slam(i, force) { this.splash[i] = Math.min(1, this.splash[i] + force); }
  /** Urto sull'acqua nel punto (x, z) del mondo. */
  ripple(x, z, power, radius = 0.6) { this.ripples.push({ x, z, power: Math.min(1, power), radius, age: 0 }); if (this.ripples.length > 12) this.ripples.shift(); }
  #rings(floats, player, dt) {
    let n = 0;
    const put = (x, z, r, power, age, size) => { if (n >= RINGS) return; this.spot.setXYZ(n, x - origin.x, z - origin.z, 0); this.ring.setXYZW(n++, r, power, age, size); };
    this.ripples = this.ripples.filter((r) => (r.age += dt) < 5);
    for (const r of this.ripples) put(r.x, r.z, r.radius, r.power, r.age, r.radius + 4 + r.age * 2.6);
    for (const f of floats) {
      if (Math.abs(f.x - player.x) > 440 || Math.abs(f.z - player.z) > 440) continue;
      put(f.x, f.z, f.radius, Math.min(0.9, 0.22 + Math.abs(f.vy) * 0.35 + Math.hypot(f.water.ux - f.vx, f.water.uz - f.vz) * 0.35 + f.knock), -1, f.radius + 3);
    }
    this.rings.geometry.instanceCount = n; this.rings.visible = n > 0;
    this.spot.needsUpdate = this.ring.needsUpdate = true;
  }
  /** `far`: ridisegna anche la mappa larga, che cambia lentamente. `near` falso: la mappa fine resta quella di prima. */
  update(entries, time, dt, player, floats = [], far = true, near = true) {
    this.#rings(floats, player, dt);
    entries.forEach(({ boat }, i) => {
      const gap = Math.max(Math.abs(boat.x - player.x), Math.abs(boat.z - player.z)), seen = gap < 520;
      this.trails[i].update(boat, time, 5.7 * this.uHull.value.y, seen && (far || (near && gap < 90))); this.meshes[i].visible = seen;
      const [fx, fz] = headingVec(boat.heading);
      this.splash[i] *= Math.exp(-dt * 1.3);
      this.place.setXYZW(i, boat.x - origin.x, boat.z - origin.z, fx, fz);
      // Asse x del riquadro = sinistra della barca; heel positivo = sbandata a sinistra.
      this.state.setXYZ(i, Math.max(0, boat.speed) * 0.5144, clamp((boat.heel * Math.PI) / 180, -0.6, 0.6), this.splash[i]);
    });
    this.place.needsUpdate = this.state.needsUpdate = true;
    const r = this.renderer, before = r.getRenderTarget(), auto = r.autoClear, color = r.getClearColor(new THREE.Color()), alpha = r.getClearAlpha();
    const [fx, fz] = headingVec(player.heading);
    r.autoClear = true; r.setClearColor(0x000000, 0);
    this.targets.forEach((target, i) => {
      if (!(i ? far : near)) return;
      const span = this.spans[i], texel = span / this.size, back = i ? 0 : 26;
      const snap = (v, o) => Math.round((v + o) / texel) * texel - o; // la griglia resta ferma nel mondo
      const u = i ? this.uniforms.uFar.value : this.uniforms.uNear.value;
      u.set(snap(player.x - origin.x - fx * back, origin.x), snap(player.z - origin.z - fz * back, origin.z), 1 / span);
      this.uMap.value.copy(u);
      r.setRenderTarget(target); r.render(this.scene, this.camera);
    });
    r.setRenderTarget(before); r.autoClear = auto; r.setClearColor(color, alpha);
  }
}
