/** Frammenti GLSL condivisi da mare, scie e cielo. */
import * as THREE from 'three';
import { WAVE_COUNT } from '../sim/sea.js';
import { GUST_GRID } from '../sim/wind.js';
import { rng } from '../core/math.js';
import { LUT_H, LUT_W } from './atmosphere.js';

export const WAVES_GLSL = /* glsl */ `
#define WAVES ${WAVE_COUNT}
uniform vec4 uWaves[WAVES];  // kx, kz, ampiezza, fase
uniform vec2 uChop[WAVES];   // spostamento orizzontale
vec3 waveDisplace(vec2 p, float cell) {
  vec3 d = vec3(0.0);
  for (int i = 0; i < WAVES; i++) {
    vec4 w = uWaves[i];
    float fade = 1.0 - smoothstep(0.6, 1.6, length(w.xy) * cell);
    if (fade > 0.0) {
      float th = dot(w.xy, p) + w.w, c = cos(th) * fade;
      d += vec3(uChop[i].x * c, sin(th) * w.z * fade, uChop[i].y * c);
    }
  }
  return d;
}`;

export const PHASE_GLSL = /* glsl */ `
float hg(float c, float g) { return (1.0 - g * g) / (12.5663706 * pow(max(1e-4, 1.0 + g * g - 2.0 * g * c), 1.5)); }
float miePhase(float c) { return 0.82 * hg(c, 0.76) + 0.18 * hg(c, 0.93); }`;

/** Mappa delle nuvole: azimut in orizzontale, radice dell'altezza in verticale. */
export const CLOUD_MAP_GLSL = /* glsl */ `
vec2 cloudUv(vec3 d) { return vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, sqrt(max(d.y, 0.0))); }`;

export const SKY_GLSL = /* glsl */ `
${PHASE_GLSL}
${CLOUD_MAP_GLSL}
uniform vec3 uSunDir, uSunColor;
uniform sampler2D uSkyLut, uCloudsA, uCloudsB;
uniform vec4 uShift;
uniform float uBlend;
const vec2 LUT = vec2(${LUT_W.toFixed(1)}, ${LUT_H.toFixed(1)});
vec3 skyClear(vec3 d) {
  float y = max(d.y, 0.0), c = dot(d, uSunDir);
  float u = 0.5 - 0.5 * dot(d.xz, uSunDir.xz) / max(1e-4, length(d.xz) * length(uSunDir.xz));
  vec2 uv = vec2((u * (LUT.x - 1.0) + 0.5) / LUT.x, (sqrt(y) * (LUT.y - 1.0) + 0.5) / (LUT.y * 2.0));
  return texture2D(uSkyLut, uv).rgb + texture2D(uSkyLut, uv + vec2(0.0, 0.5)).rgb * miePhase(c);
}
/** Le nuvole si spostano riproiettando la mappa sullo strato a 1,5 km. */
vec4 cloudMap(sampler2D map, vec3 d, vec2 shift, float lod) {
  const float R = 6371.0;
  float y = max(d.y, 0.0), t = sqrt(R * R * y * y + 2.0 * R * 1.5) - R * y;
  vec3 q = vec3(d.x * t + shift.x, d.y * t, d.z * t + shift.y);
  q.y += (dot(d.xz, d.xz) * t * t - dot(q.xz, q.xz)) / (2.0 * R);
  return textureLod(map, cloudUv(normalize(q)), lod);
}
vec4 cloudsAt(vec3 d, vec2 offset, float lod) {
  vec4 a = cloudMap(uCloudsA, d, uShift.xy + offset, lod);
  if (uBlend > 0.0) a = mix(a, cloudMap(uCloudsB, d, uShift.zw + offset, lod), smoothstep(0.0, 1.0, uBlend));
  return a;
}
vec3 skyColor(vec3 d, float lod) {
  vec4 c = cloudsAt(d, vec2(0.0), lod);
  return skyClear(d) * (1.0 - c.a) + c.rgb;
}`;

export const waveUniforms = {
  uWaves: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector4()) },
  uChop: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector2()) },
  uShape: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector2()) },
  uLag: { value: Array.from({ length: WAVE_COUNT }, () => new THREE.Vector4()) },
};

/** Copia lo stato del mare negli uniform; la fase è calcolata in doppia precisione sull'origine mobile. */
export function syncWaves(sea, origin) {
  const TAU = Math.PI * 2;
  sea.waves.forEach((w, i) => {
    const phase = w.k * (w.dx * origin.x + w.dz * origin.z) - w.omega * sea.time + w.phase;
    waveUniforms.uWaves.value[i].set(w.dx * w.k, w.dz * w.k, w.a * sea.gain, ((phase % TAU) + TAU) % TAU);
    // Fase di 1,4 e 3,6 secondi fa: la schiuma resta dove la cresta è già passata.
    waveUniforms.uLag.value[i].set(Math.cos(w.omega * 1.4), Math.sin(w.omega * 1.4), Math.cos(w.omega * 3.6), Math.sin(w.omega * 3.6));
    waveUniforms.uShape.value[i].set(w.k, w.k * w.a * sea.q * sea.gain);
    waveUniforms.uChop.value[i].set(w.dx * w.a * sea.q * sea.gain, w.dz * w.a * sea.q * sea.gain);
  });
}

function dataTexture(data, size) {
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/**
 * Texture di base. RG = pendenza delle increspature in assi vento (unità: 8 deviazioni standard),
 * B = rumore morbido per le nuvole, A = trina di schiuma con valori distribuiti in modo uniforme,
 * così la soglia coincide con la parte di superficie coperta.
 */
export function makeDetailTexture(size = 512) {
  const random = rng(99), N = size * size, TAU = Math.PI * 2;
  // Increspature: somma di onde che si ripetono sul riquadro, più fitte attorno al vento.
  const sx = new Float32Array(N), sz = new Float32Array(N);
  const cx = new Float32Array(size), qx = new Float32Array(size), cz = new Float32Array(size), qz = new Float32Array(size);
  for (let w = 0; w < 110; w++) {
    const n = 5 * (70 / 5) ** (w / 109), spread = (random() + random() + random() - 1.5) * 1.55, a = random() < 0.12 ? random() * TAU : spread;
    const nx = Math.round(n * Math.cos(a)), nz = Math.round(n * Math.sin(a)), ph = random() * TAU, len = Math.hypot(nx, nz) || 1;
    const ax = nx / len, az = nz / len;
    for (let i = 0; i < size; i++) {
      const u = (TAU * nx * i) / size + ph, v = (TAU * nz * i) / size;
      cx[i] = Math.cos(u); qx[i] = Math.sin(u); cz[i] = Math.cos(v); qz[i] = Math.sin(v);
    }
    for (let y = 0, k = 0; y < size; y++) { const c = cz[y], q = qz[y]; for (let x = 0; x < size; x++, k++) { const e = cx[x] * c - qx[x] * q; sx[k] += e * ax; sz[k] += e * az; } }
  }
  const rms = Math.sqrt(sx.reduce((t, v, i) => t + v * v + sz[i] * sz[i], 0) / N);

  const lattice = (cells) => Float32Array.from({ length: cells * cells * 2 }, random);
  const noise = (cells) => {
    const p = lattice(cells);
    return (x, y) => {
      const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j;
      const a = f * f * f * (f * (f * 6 - 15) + 10), b = g * g * g * (g * (g * 6 - 15) + 10);
      const at = (m, n) => p[((n + cells) % cells) * cells + ((m + cells) % cells)];
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
  };
  // Distanza dal bordo fra due bolle: vicino a zero c'è il filo di schiuma.
  const rim = (cells) => {
    const p = lattice(cells);
    return (x, y) => {
      const u = (x / size) * cells, v = (y / size) * cells, i = Math.floor(u), j = Math.floor(v);
      let a = 9, b = 9;
      for (let n = -1; n <= 1; n++) for (let m = -1; m <= 1; m++) {
        const q = (((j + n + cells) % cells) * cells + ((i + m + cells) % cells)) * 2;
        const dx = i + m + p[q] - u, dy = j + n + p[q + 1] - v, d = dx * dx + dy * dy;
        if (d < a) { b = a; a = d; } else if (d < b) b = d;
      }
      return Math.sqrt(b) - Math.sqrt(a);
    };
  };
  const soft = [[8, 0.42], [16, 0.28], [32, 0.18], [64, 0.12]].map(([c, w]) => [noise(c), w]);
  const bend = [noise(12), noise(12), noise(40), noise(40)], rims = [[rim(13), 0.5], [rim(29), 0.32], [rim(61), 0.18]], blot = [noise(7), noise(18)];
  const foam = new Float32Array(N), cloud = new Float32Array(N);
  for (let y = 0, k = 0; y < size; y++) for (let x = 0; x < size; x++, k++) {
    const u = x + (bend[0](x, y) - 0.5) * 34 + (bend[2](x, y) - 0.5) * 9, v = y + (bend[1](x, y) - 0.5) * 34 + (bend[3](x, y) - 0.5) * 9;
    foam[k] = (blot[0](x, y) * 0.6 + blot[1](x, y) * 0.4 - 0.5) * 0.9 - rims.reduce((t, [f, w]) => t + f(u, v) * w, 0);
    cloud[k] = soft.reduce((t, [f, w]) => t + f(x, y) * w, 0);
  }
  const order = Uint32Array.from({ length: N }, (_, i) => i).sort((a, b) => foam[a] - foam[b]);
  const data = new Uint8Array(N * 4);
  order.forEach((k, rank) => { data[k * 4 + 3] = (255 * rank) / N; });
  for (let k = 0; k < N; k++) {
    data[k * 4] = Math.max(0, Math.min(255, 127.5 + (sx[k] / rms) * (255 / 8)));
    data[k * 4 + 1] = Math.max(0, Math.min(255, 127.5 + (sz[k] / rms) * (255 / 8)));
    data[k * 4 + 2] = cloud[k] * 255;
  }
  return dataTexture(data, size);
}

/** Mappa delle raffiche: gli stessi valori usati dalla simulazione del vento. */
export function makeGustTexture(grid) {
  const data = new Uint8Array(GUST_GRID * GUST_GRID * 4);
  grid.forEach((v, i) => { data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = 127.5 + v * 127.5; data[i * 4 + 3] = 255; });
  return dataTexture(data, GUST_GRID);
}
