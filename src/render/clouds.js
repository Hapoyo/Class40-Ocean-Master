/**
 * Nuvole volumetriche. Lo strato di cumuli è attraversato da raggi veri e il risultato resta in
 * una mappa del cielo. Una seconda mappa si prepara a pezzetti mentre si naviga, così il disegno
 * evolve senza pesare sul singolo fotogramma.
 */
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { clamp, rng } from '../core/math.js';
import { CLOUD_MAP_GLSL, PHASE_GLSL } from './glsl.js';

const SIZES = { bassa: [1536, 384], media: [2560, 640], alta: [4096, 896], ultra: [6144, 1280] };
const TILES = 144, DRIFT_LIMIT = 0.45; // km percorsi dalle nuvole prima di usare la mappa nuova

/** Rumore 3D ripetibile: R = forma dei cumuli, G = erosione dei bordi. */
function makeNoise3D(size = 48) {
  const random = rng(7);
  const worley = (cells) => {
    const p = Float32Array.from({ length: cells ** 3 * 3 }, random), unit = cells / size;
    return (x, y, z) => {
      const u = x * unit, v = y * unit, w = z * unit, i = Math.floor(u), j = Math.floor(v), k = Math.floor(w);
      let best = 9;
      for (let c = -1; c <= 1; c++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const n = ((((k + c + cells) % cells) * cells + ((j + b + cells) % cells)) * cells + ((i + a + cells) % cells)) * 3;
        const dx = i + a + p[n] - u, dy = j + b + p[n + 1] - v, dz = k + c + p[n + 2] - w, d = dx * dx + dy * dy + dz * dz;
        if (d < best) best = d;
      }
      return 1 - Math.min(1, Math.sqrt(best));
    };
  };
  const value = (cells) => {
    const p = Float32Array.from({ length: cells ** 3 }, random), unit = cells / size, s = (t) => t * t * (3 - 2 * t);
    const at = (i, j, k) => p[((k % cells) * cells + (j % cells)) * cells + (i % cells)];
    return (x, y, z) => {
      const u = x * unit, v = y * unit, w = z * unit, i = Math.floor(u), j = Math.floor(v), k = Math.floor(w), a = s(u - i), b = s(v - j), c = s(w - k);
      const row = (jj, kk) => at(i, jj, kk) * (1 - a) + at(i + 1, jj, kk) * a;
      const face = (kk) => row(j, kk) * (1 - b) + row(j + 1, kk) * b;
      return face(k) * (1 - c) + face(k + 1) * c;
    };
  };
  const w = [3, 6, 12].map(worley), n = [3, 6, 12].map(value);
  const data = new Uint8Array(size ** 3 * 4);
  for (let z = 0, q = 0; z < size; z++) for (let y = 0; y < size; y++) for (let x = 0; x < size; x++, q += 4) {
    const [a, b, c] = w.map((f) => f(x, y, z)), soft = n[0](x, y, z) * 0.55 + n[1](x, y, z) * 0.3 + n[2](x, y, z) * 0.15;
    const cells = a * 0.625 + b * 0.25 + c * 0.125;
    data[q] = 255 * clamp(cells * 0.62 + soft * 0.55 - 0.08, 0, 1);
    data[q + 1] = 255 * clamp(b * 0.6 + c * 0.4, 0, 1);
  }
  const t = new THREE.Data3DTexture(data, size, size, size);
  t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

const FRAGMENT = /* glsl */ `
precision highp float; precision highp sampler3D;
${PHASE_GLSL}
${CLOUD_MAP_GLSL}
uniform sampler3D uNoise;
uniform sampler2D uDetail;
uniform vec3 uSunDir, uSun, uTopLight, uBaseLight, uHaze;
uniform vec2 uDrift; // km percorsi dal vento
uniform float uCover, uSteps;
varying vec2 vUv;
const float LOW = 1.0, HIGH = 2.5;

float shape(vec3 p, float lod, bool fine) {
  float h = (p.y - LOW) / (HIGH - LOW);
  if (h < 0.0 || h > 1.0) return 0.0;
  vec3 q = vec3(p.x + uDrift.x, p.y, p.z + uDrift.y);
  float region = textureLod(uDetail, q.xz / 47.0, 0.0).b * 0.7 + textureLod(uDetail, q.zx / 17.0 + 0.4, 0.0).b * 0.3 - 0.5; // zone più o meno coperte
  float sheet = smoothstep(0.55, 0.95, uCover);                        // i cumuli diventano uno strato
  float cover = clamp(mix(0.27, 0.66, pow(uCover, 0.75)) + region * 0.75 * (1.0 - sheet * 0.8) + sheet * 0.22, 0.0, 1.0);
  float tall = mix(clamp(cover * 1.75 - 0.10, 0.18, 1.0), 0.8, sheet);
  float profile = smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(tall * 0.25, tall, h));
  float base = textureLod(uNoise, q * vec3(0.19, 0.24, 0.19), lod).r;
  base = base * 0.8 + textureLod(uNoise, q * vec3(0.43, 0.5, 0.43) + 0.37, lod).r * 0.2;
  float d = (base * (0.35 + 0.65 * profile) - (1.0 - cover)) / max(0.08, cover) * step(0.001, profile);
  if (d <= 0.0) return 0.0;
  if (fine) {
    vec3 w = q + (textureLod(uNoise, q * 0.9, lod).rgr - 0.5) * 0.12;
    float e = textureLod(uNoise, w * 0.78, lod).g * 0.55 + textureLod(uNoise, w * 2.1, lod * 0.7).g * 0.30 + textureLod(uNoise, w * 5.3, lod * 0.5).g * 0.15;
    e = mix(e, 1.0 - e, clamp(h * 5.0, 0.0, 1.0));
    d = (d - e * 0.46) / (1.0 - e * 0.46);
  }
  return clamp(d * mix(3.4, 2.2, sheet), 0.0, 1.0) * profile * (0.45 + 0.55 * h);
}
float shell(float y, float alt) { const float R = 6371.0; return sqrt(R * R * y * y + 2.0 * R * alt) - R * y; }

void main() {
  float y = vUv.y * vUv.y;
  float az = (vUv.x - 0.5) * 6.2831853, s = sqrt(max(0.0, 1.0 - y * y));
  vec3 d = vec3(sin(az) * s, y, -cos(az) * s);
  float t0 = shell(y, LOW), t1 = min(shell(y, HIGH), t0 + 14.0);
  float steps = floor(uSteps * mix(1.5, 1.0, clamp(y * 2.0, 0.0, 1.0)));
  float dt = (t1 - t0) / steps;
  float t = t0 + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float c = dot(d, uSunDir), lod = clamp(log2(max(t0, 1.0)) * 0.55 - 0.6, 0.0, 3.0);
  // Tre ordini di diffusione: ogni rimbalzo attenua meno e dimentica la direzione (Wrenninge 2013).
  vec3 ph = vec3(hg(c, 0.80) * 0.45 + hg(c, -0.25) * 0.55, hg(c, 0.40) * 0.6 + hg(c, -0.1) * 0.4, hg(c, 0.12));
  vec3 L = vec3(0.0); float T = 1.0, depth = 0.0, seen = 0.0;
  float sigma = 34.0;
  for (int i = 0; i < 110; i++) {
    if (float(i) >= steps || T < 0.015) break;
    vec3 p = d * t; p.y = t * y + t * t * s * s / 12742.0;
    float rho = shape(p, lod, true);
    if (rho > 0.002) {
      float tau = 0.0, reach = 0.05;
      vec3 q = p;
      for (int k = 0; k < 5; k++) { q += uSunDir * reach; tau += shape(q, lod + float(k) * 0.4, k < 2) * reach; reach *= 1.75; }
      tau *= sigma;
      vec3 sun = uSun * (ph.x * exp(-tau) + ph.y * 0.75 * exp(-tau * 0.36) + ph.z * 0.85 * exp(-tau * 0.10)) * 1.55 * (1.0 - 0.55 * exp(-tau * 2.0 - rho * 3.0));
      float h = clamp((p.y - LOW) / (HIGH - LOW), 0.0, 1.0);
      vec3 sky = mix(uBaseLight, uTopLight, 0.15 + 0.85 * h) * (0.35 + 0.65 * h) * (0.5 + 0.5 * exp(-rho * 2.5));
      float a = exp(-rho * sigma * dt);
      L += T * (1.0 - a) * (sun + sky);
      depth += T * (1.0 - a) * t; seen += T * (1.0 - a);
      T *= a;
    }
    t += dt;
  }
  // L'aria davanti alle nuvole lontane le scioglie nella foschia.
  float far = seen > 0.0 ? depth / seen : t0;
  float air = 1.0 - exp(-far / mix(46.0, 16.0, uCover));
  L = mix(L, uHaze * seen, air);
  // Cirri sottili molto più in alto.
  float tc = shell(y, 8.5);
  vec2 w = (d.xz * tc + uDrift * 0.5);
  w = vec2(w.x * 0.83 + w.y * 0.55, -w.x * 0.55 + w.y * 0.83);
  float streak = texture2D(uDetail, w * vec2(0.010, 0.034) + 0.2).b * 0.6 + texture2D(uDetail, w * vec2(0.035, 0.12)).b * 0.4;
  float patchy = texture2D(uDetail, w * 0.006 + 0.6).b;
  float ci = smoothstep(0.50, 0.86, streak) * smoothstep(0.42, 0.66, patchy) * 0.30 * smoothstep(0.0, 0.12, y);
  L += T * ci * (uSun * (hg(c, 0.7) * 1.2 + 0.11) + uTopLight * 0.5);
  T *= 1.0 - ci;
  float edge = smoothstep(0.0, 0.0016, y);
  gl_FragColor = vec4(L, 1.0 - T);
}`;

export class Clouds {
  constructor(renderer, detail) {
    this.renderer = renderer;
    this.noise = makeNoise3D();
    this.material = new THREE.ShaderMaterial({
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FRAGMENT, depthTest: false, depthWrite: false,
      uniforms: {
        uNoise: { value: this.noise }, uDetail: { value: detail }, uSunDir: { value: new THREE.Vector3() }, uSun: { value: new THREE.Color() }, uTopLight: { value: new THREE.Color() },
        uBaseLight: { value: new THREE.Color() }, uHaze: { value: new THREE.Color() }, uDrift: { value: new THREE.Vector2() }, uCover: { value: 0 }, uSteps: { value: 44 },
      },
    });
    this.quad = new FullScreenQuad(this.material);
    this.drift = new THREE.Vector2();
    this.maps = [null, null]; this.made = [new THREE.Vector2(), new THREE.Vector2()];
    /** Letti dagli shader del cielo e del mare. */
    this.uniforms = { uCloudsA: { value: null }, uCloudsB: { value: null }, uShift: { value: new THREE.Vector4() }, uBlend: { value: 0 } };
    this.quality = 'media'; this.tile = -1; this.blend = 0;
  }
  setQuality(q) {
    if (q === this.quality && this.maps[0]) return;
    this.quality = q; this.maps.forEach((m) => m?.dispose()); this.maps = [null, null];
    if (this.look) this.bake(this.look);
  }
  #target() {
    const [w, h] = SIZES[this.quality];
    const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping });
    return t;
  }
  #draw(target, from, to) {
    const r = this.renderer, before = r.getRenderTarget(), auto = r.autoClear;
    const cols = 16, rows = TILES / cols, w = target.width / cols, h = Math.ceil(target.height / rows);
    r.autoClear = false;
    target.scissorTest = true;
    // Le mipmap servono solo a mappa finita: rigenerarle a ogni tassello sarebbe sprecato.
    target.texture.generateMipmaps = to >= TILES;
    for (let i = from; i < to; i++) {
      target.scissor.set((i % cols) * w, Math.floor(i / cols) * h, w, h);
      r.setRenderTarget(target); this.quad.render(r);
    }
    target.scissorTest = false;
    r.setRenderTarget(before); r.autoClear = auto;
  }
  /** Ricalcola subito tutta la mappa: si usa quando cambia l'ora o la copertura. */
  bake(look) {
    this.look = look;
    const u = this.material.uniforms;
    u.uSunDir.value.copy(look.sunDir); u.uSun.value.copy(look.sun); u.uTopLight.value.copy(look.top); u.uBaseLight.value.copy(look.base); u.uHaze.value.copy(look.haze);
    u.uCover.value = look.cover; u.uSteps.value = { bassa: 26, media: 36, alta: 48, ultra: 60 }[this.quality];
    this.maps[0] ??= this.#target(); this.maps[1] ??= this.#target();
    u.uDrift.value.copy(this.drift);
    this.#draw(this.maps[0], 0, TILES);
    this.made[0].copy(this.drift); this.tile = -1; this.blend = 0;
    this.#publish();
  }
  #publish() {
    const u = this.uniforms, ready = this.blend > 0;
    u.uCloudsA.value = this.maps[0].texture; u.uCloudsB.value = this.maps[ready ? 1 : 0].texture;
    const b = this.made[ready ? 1 : 0];
    u.uShift.value.set(this.drift.x - this.made[0].x, this.drift.y - this.made[0].y, this.drift.x - b.x, this.drift.y - b.y);
    u.uBlend.value = this.blend;
  }
  /** windVec in m/s verso dove va il vento. */
  update(dt, windVec) {
    if (!this.maps[0]) return;
    const lift = 1.35; // in quota il vento è più forte
    this.drift.x -= windVec.x * lift * dt * 1e-3; this.drift.y -= windVec.y * lift * dt * 1e-3;
    if (this.blend > 0) {
      this.blend = Math.min(1, this.blend + dt / 14);
      if (this.blend === 1) { this.maps.reverse(); this.made.reverse(); this.blend = 0; }
    } else if (this.tile >= 0) {
      const next = Math.min(TILES, this.tile + 1);
      this.#draw(this.maps[1], this.tile, next);
      this.tile = next;
      if (next === TILES) { this.tile = -1; this.blend = 1e-4; }
    } else if (this.drift.distanceTo(this.made[0]) > DRIFT_LIMIT && dt > 0) {
      this.made[1].copy(this.drift); this.material.uniforms.uDrift.value.copy(this.drift); this.tile = 0;
    }
    this.#publish();
  }
}
