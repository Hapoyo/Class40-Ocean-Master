/** Superficie del mare: onde di Gerstner, riflesso di cielo e barche, ombre, luccichio, raffiche visibili e schiuma. */
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/math.js';
import { whitecapFraction } from '../sim/sea.js';
import { GUST_TILE } from '../sim/wind.js';
import { SKY_GLSL, WAVES_GLSL, waveUniforms } from './glsl.js';
import { LOOKS } from './looks.js';
import { origin } from './space.js';

export const MAX_HULLS = 6;
const HULL_VIEW = 160; // metri: più lontano l'acqua dentro uno scafo non si vede
const GROWTH = { bassa: 1.075, media: 1.055, alta: 1.042, ultra: 1.032 };
/** Onde usate per luce e schiuma: le più corte le rende già la texture di dettaglio. */
const LIT = { bassa: 11, media: 13, alta: 18, ultra: 18 };
const SECTORS = { bassa: 128, media: 192, alta: 256, ultra: 336 };

const FOAM_GLSL = /* glsl */ `
uniform sampler2D uFoamNear, uFoamFar;
uniform vec3 uNear, uFar;
vec4 foamMap(vec2 p) {
  vec2 a = (p - uNear.xy) * uNear.z, b = (p - uFar.xy) * uFar.z;
  vec2 e = abs(a), g = abs(b);
  float near = 1.0 - smoothstep(0.43, 0.495, max(e.x, e.y)), far = 1.0 - smoothstep(0.43, 0.495, max(g.x, g.y));
  vec4 c = vec4(0.0);
  if (near > 0.0) c += texture2D(uFoamNear, a + 0.5) * near;
  if (near < 1.0 && far > 0.0) c += texture2D(uFoamFar, b + 0.5) * far * (1.0 - near);
  return c;
}`;

const VERTEX = /* glsl */ `
${WAVES_GLSL}
${FOAM_GLSL}
uniform vec2 uCenter;
uniform float uGrowth;
varying vec3 vPos; varying vec2 vBase;
void main() {
  vec2 p = position.xz + uCenter;
  float cell = length(position.xz) * (uGrowth - 1.0) * 1.2;
  vec3 d = waveDisplace(p, cell);
  vBase = p;
  vPos = vec3(p.x + d.x, d.y, p.y + d.z);
  vPos.y += foamMap(vPos.xz).b * (1.0 - smoothstep(0.8, 2.5, cell));
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}`;

const FRAGMENT = /* glsl */ `
precision highp float;
#include <packing>
${WAVES_GLSL}
${SKY_GLSL}
${FOAM_GLSL}
uniform sampler2D uDetail, uGust, uShadow, uMirror;
uniform mat4 uShadowMatrix, uMirrorMatrix;
uniform vec4 uGustMap; // asse sottovento e spostamento della mappa
uniform vec4 uLag[WAVES];
uniform vec2 uShape[WAVES]; // numero d'onda e peso nella piega della cresta
uniform vec2 uWindDir, uCenter;
uniform vec3 uFoam; // soglia di frangimento, morbidezza, strisce
uniform vec3 uSkyLight;
uniform float uTime, uWind, uGustSpread, uPuff, uPixel, uVariance, uHaze, uHasShadow, uHasMirror;
uniform mat4 uBoats[${MAX_HULLS}]; // dal mondo agli assi di ogni barca
uniform vec4 uLines[4];              // forma dello scafo: vedi LOOKS.lines
uniform int uHulls;                // quante sono abbastanza vicine da contare
uniform float uReach;              // distanza della più lontana fra queste
varying vec3 vPos; varying vec2 vBase;

/** Vero se il punto cade dentro uno scafo: lì l'acqua non c'è, nemmeno con la barca sbandata. */
bool insideHull(vec3 p) {
  for (int i = 0; i < ${MAX_HULLS}; i++) {
    if (i >= uHulls) break;
    vec3 q = (uBoats[i] * vec4(p, 1.0)).xyz;
    if (q.z < uLines[3].z || q.z > uLines[3].w || abs(q.x) > uLines[0].y) continue;
    float fore = max(q.z, 0.0) / uLines[0].x, aft = max(-q.z, 0.0) / uLines[0].x;
    float beam = uLines[0].y * (1.0 - uLines[0].z * aft * aft) * pow(max(0.0, 1.0 - pow(fore, uLines[0].w)), uLines[1].x);
    float keel = uLines[1].y + uLines[1].z * aft * aft + uLines[1].w * pow(fore, uLines[2].x);
    float w = beam * pow(clamp((q.y - keel) / uLines[2].y, 0.0, 1.0), uLines[2].z) - uLines[2].w;
    if (abs(q.x) < w && q.y < uLines[3].x + uLines[3].y * q.z) return true; // oltre la falchetta l'acqua sale in coperta
  }
  return false;
}

/** Strato di increspature: riquadro di L metri che corre alla velocità di fase della sua onda media. */
vec2 ripples(vec2 q, float L, float speed, float turn, out float seen, float foot) {
  float c = cos(turn), s = sin(turn);
  vec2 r = vec2(q.x * c + q.y * s, -q.x * s + q.y * c);
  r.x -= uTime * speed;
  seen = 1.0 / (1.0 + pow(foot * 22.0 / L, 2.0));
  vec2 g = (texture2D(uDetail, r / L).rg - 0.5) * 8.0;
  return vec2(g.x * c - g.y * s, g.x * s + g.y * c) * 0.7071;
}

#if MIRROR > 1
/** Inverso della compressione dei toni ACES di three.js: dal colore sullo schermo alla luce. */
vec3 untone(vec3 c) {
  c = mat3(0.643038, 0.059269, 0.005962, 0.311187, 0.931436, 0.063929, 0.045775, 0.009295, 0.930109) * pow(c, vec3(2.2));
  c = clamp(c, 0.0, 0.985);
  vec3 a = 1.0 - 0.983729 * c, b = 0.0245786 - 0.432951 * c, d = 0.000090537 + 0.238081 * c;
  c = (sqrt(b * b + 4.0 * a * d) - b) / (2.0 * a);
  return max(vec3(0.0), mat3(1.764741, -0.147028, -0.036337, -0.675778, 1.160252, -0.162436, -0.088963, -0.013224, 1.198773) * c) * 0.6 / toneMappingExposure;
}
#endif

#if BOAT_SHADOW
float boatShadow(vec3 p) {
  vec4 c = uShadowMatrix * vec4(p, 1.0);
  if (uHasShadow < 0.5 || c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float lit = 0.0, turn = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
  mat2 m = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  for (int i = 0; i < 5; i++) {
    vec2 o = m * vec2(cos(float(i) * 2.4), sin(float(i) * 2.4)) * sqrt(float(i) + 0.5) * 0.0032;
    lit += step(c.z - 0.0006, unpackRGBAToDepth(texture2D(uShadow, c.xy + o)));
  }
  return lit * 0.2;
}
#endif

void main() {
  vec3 toCam = cameraPosition - vPos;
  float dist = length(toCam);
  if (dist < uReach && insideHull(vPos)) discard;
  vec3 V = toCam / dist;
  float foot = dist * uPixel / max(0.12, V.y) * 0.5;    // lato di un pixel sull'acqua

  // Pendenza delle onde simulate e piega delle creste: adesso, 1,4 s fa e 3,6 s fa.
  vec2 slope = vec2(0.0); vec3 fold = vec3(0.0); float kept = 1e-6, whole = 1e-6;
  for (int i = 0; i < LIT_WAVES; i++) {
    vec4 w = uWaves[i];
    float fade = 1.0 - smoothstep(0.25, 1.1, uShape[i].x * dist * 0.004);
    float th = dot(w.xy, vBase) + w.w;
    float c = cos(th), s = sin(th), bend = uShape[i].y * (0.35 + 0.65 * fade);
    slope += w.xy * w.z * c * fade;
    kept += bend * bend; whole += uShape[i].y * uShape[i].y;
    fold += bend * vec3(s, s * uLag[i].x + c * uLag[i].y, s * uLag[i].z + c * uLag[i].w);
  }

  fold *= sqrt(whole / kept); // la statistica dei frangenti non cambia con la distanza

  // Raffica locale: increspa e scurisce l'acqua.
  vec2 cell = vec2(dot(vBase, uGustMap.xy), dot(vBase, vec2(-uGustMap.y, uGustMap.x))) - uGustMap.zw;
  float g = texture2D(uGust, cell / ${GUST_TILE.toFixed(1)}).r * 2.0 - 1.0;
  float wind = max(0.0, uWind + g * uGustSpread);
  // Zampata della raffica: bordo a dita sul fronte, pelle d'acqua scura e fitta dentro.
  vec2 w0 = vec2(dot(vBase, uWindDir), dot(vBase, vec2(-uWindDir.y, uWindDir.x)));
  float claws = 0.5;
  if (uPuff > 0.0) claws = texture2D(uDetail, vec2(w0.x * 0.0045 - uTime * 0.004, w0.y * 0.021)).b * 0.65 + texture2D(uDetail, vec2(w0.x * 0.017 - uTime * 0.02, w0.y * 0.09)).b * 0.35;
  float paw = smoothstep(0.17, 0.44, g + (claws - 0.5) * 1.7) * (0.75 + 0.25 * smoothstep(0.3, 0.9, g)) * uPuff;
  float lull = smoothstep(-0.1, -0.8, g) * uPuff;

  // Barche: schiuma, aria nell'acqua, onde di scafo, superficie spianata.
  vec4 hull = foamMap(vPos.xz);
  #if HULL_WAVES
  vec2 hs = vec2(0.0);
  if (dist < HULL_RANGE) {
    float e = max(0.16, foot);
    hs = vec2(foamMap(vPos.xz + vec2(e, 0.0)).b - foamMap(vPos.xz - vec2(e, 0.0)).b, foamMap(vPos.xz + vec2(0.0, e)).b - foamMap(vPos.xz - vec2(0.0, e)).b) / (2.0 * e);
    slope += clamp(hs, -0.6, 0.6);
  }
  #endif

  // Increspature corte. La varianza totale delle pendenze è quella misurata da Cox e Munk (1954).
  vec2 across = vec2(-uWindDir.y, uWindDir.x), q = vec2(dot(vBase, uWindDir), dot(vBase, across));
  float total = (0.002 + 0.00512 * wind * 0.5144) * (1.0 + 1.9 * paw - 0.50 * lull);
  float rest = max(total * 0.25, total - uVariance) * (1.0 - 0.62 * clamp(hull.a, 0.0, 1.0));
  float a1, a2, a3;
  vec2 r1 = ripples(q, 2.3, 0.42, 0.22, a1, foot), r2 = ripples(q + 7.7, 9.1, 0.95, -0.31, a2, foot), r3 = ripples(q + 31.0, 38.0, 1.9, 0.08, a3, foot);
  float p1 = sqrt(rest * 0.36), p2 = sqrt(rest * 0.36), p3 = sqrt(rest * 0.28);
  vec2 m = r1 * p1 * a1 + r2 * p2 * a2 + r3 * p3 * a3;
  vec2 micro = uWindDir * m.x + across * m.y;
  // Ciò che il pixel non distingue diventa rugosità.
  float lost = 0.0007 + rest * (0.36 * (1.0 - a1 * a1) + 0.36 * (1.0 - a2 * a2) + 0.28 * (1.0 - a3 * a3)) + uVariance * (1.0 - exp(-dist * 0.0011)) * 0.8;
  vec3 N = normalize(vec3(-slope.x - micro.x, 1.0, -slope.y - micro.y));

  float ndv = max(dot(N, V), 0.0), sigma = sqrt(lost);
  // Fresnel mediato sulle pendenze nascoste (Bruneton 2010).
  float fresnel = 0.02 + 0.98 * pow(1.0 - ndv, 5.0 * exp(-2.69 * sigma)) / (1.0 + 22.7 * pow(sigma, 1.5));
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + sigma * 0.55 * (1.0 - V.y);          // si vedono soprattutto le facce rivolte a chi guarda
  R = normalize(R);
  vec3 mirror = skyColor(R, clamp(log2(1.0 + sigma * 420.0), 0.0, 7.0)) * (1.0 - 0.50 * paw + 0.22 * lull);

  // Luce che arriva qui: ombra delle nuvole e della barca.
  #if FINE_WATER
  float cloud = cloudsAt(uSunDir, (vPos.xz - uCenter) * 0.001, 1.5).a;
  #else
  float cloud = 0.0;
  #endif
  float sunny = 0.10 + 0.90 * (1.0 - cloud);
  float shade = 1.0;
  #if BOAT_SHADOW
  shade = boatShadow(vPos + vec3(N.x, 0.0, N.z) * 0.8);
  #endif
  vec3 Es = uSunColor * sunny;

  #if MIRROR
  if (uHasMirror > 0.5) {
    vec4 c = uMirrorMatrix * vec4(vPos - vec3(slope.x + micro.x * 0.4, 0.0, slope.y + micro.y * 0.4) * 3.4, 1.0);
    vec2 uv = c.xy / c.w;
    if (c.w > 0.0 && uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec4 b = texture2D(uMirror, uv);
      #if MIRROR > 1
      b.rgb = untone(b.rgb);
      #endif
      mirror = mix(mirror, b.rgb, clamp(b.a, 0.0, 1.0) * 0.72);
    }
  }
  #endif

  // Corpo dell'acqua: blu profondo, verde dove la luce attraversa la cresta, turchese dove c'è aria.
  float sunIn = max(uSunDir.y, 0.05) * mix(0.55, 1.0, shade);
  vec3 down = Es * sunIn + uSkyLight;
  vec3 body = vec3(0.0016, 0.0105, 0.0215) * down;
  float facing = pow(clamp(dot(V, -normalize(vec3(uSunDir.x, 0.12, uSunDir.z))) * 0.5 + 0.5, 0.0, 1.0), 3.0);
  float lean = clamp(dot(slope, normalize(uSunDir.xz + 1e-4)) * 2.2 + 0.25, 0.0, 1.0);
  body += vec3(0.0014, 0.0150, 0.0135) * (Es * shade * (0.3 + 1.5 * facing * lean) + uSkyLight * 0.6) * clamp(vPos.y * 0.55 + 0.22, 0.0, 1.3);
  float air = clamp(hull.g * 0.75 + smoothstep(uFoam.x, uFoam.x + uFoam.y * 1.8, fold.y) * 0.4, 0.0, 1.0);
  body = mix(body, vec3(0.014, 0.060, 0.074) * down, air * 0.62);
  body *= 1.0 - 0.40 * paw + 0.12 * lull;
  vec3 col = mix(body, mirror, fresnel);

  // Luccichio del sole: distribuzione di Beckmann con la rugosità non risolta.
  vec3 H = normalize(uSunDir + V);
  float nh = max(dot(N, H), 1e-3), nl = max(dot(N, uSunDir), 0.0), a = 2.0 * lost + 0.00012, n2 = nh * nh;
  float D = exp((n2 - 1.0) / (a * n2)) / (3.14159 * a * n2 * n2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  float Vis = 1.0 / (4.0 * mix(max(ndv, 0.03), 1.0, 0.12) * mix(max(nl, 0.03), 1.0, 0.12));
  col += min(Es * shade * shade * D * Fh * Vis * nl, vec3(22.0));

  // Schiuma. La copertura locale decide quanta trina sopravvive: piena sulla cresta, filamenti poco dopo.
  float ta = texture2D(uDetail, vBase * 0.115 + 0.3).a, tb = texture2D(uDetail, vBase * 0.41 + uWindDir * uTime * 0.006).a;
  float lace = ta * 0.62 + tb * 0.38;
  float streak = texture2D(uDetail, vec2(q.x * 0.21, q.y * 0.042)).a;
  float edge = uFoam.x * (1.0 - 0.25 * clamp(g, -1.0, 1.0) - 0.13 * paw), soft = uFoam.y;
  float face = smoothstep(0.10, -0.06, dot(slope, uWindDir)); // frange sul lato che avanza
  float fresh = smoothstep(edge, edge + soft * 1.4, fold.x + (streak - 0.5) * soft * 4.5) * face;
  float recent = smoothstep(edge - soft * 0.2, edge + soft * 1.5, fold.y + (streak - 0.5) * soft * 4.0);
  float old = smoothstep(edge - soft * 0.2, edge + soft * 1.8, fold.z + (ta - 0.5) * soft * 3.0);
  float cover = max(fresh * 0.96, max(recent * 0.55, old * 0.27));
  // Strisce di schiuma allineate al vento: compaiono verso forza 7.
  if (uFoam.z > 0.0) cover = max(cover, uFoam.z * smoothstep(0.50, 0.66, texture2D(uDetail, vec2(q.x * 0.0035 - uTime * 0.0012, q.y * 0.05)).b) * 0.42);
  // Sopra i 22 nodi la raffica strappa acqua polverizzata in veli bassi che corrono sottovento.
  #if FINE_WATER
  if (uWind + uGustSpread > 20.0) {
  float smoke = texture2D(uDetail, vec2(q.x * 0.012 - uTime * 0.13, q.y * 0.07)).b * texture2D(uDetail, vec2(q.x * 0.045 - uTime * 0.37, q.y * 0.19)).b;
  cover = max(cover, smoothstep(0.27, 0.46, smoke) * paw * smoothstep(20.0, 34.0, wind) * 0.5);
  }
  #endif
  cover = 1.0 - (1.0 - cover) * (1.0 - min(0.90, hull.r * (1.0 - 0.22 * clamp(hull.r - 0.5, 0.0, 1.0))));
  float blur = mix(0.13, 0.75, 1.0 - exp(-foot * 2.6));
  float foam = smoothstep(1.0 - cover - blur * 0.5, 1.0 - cover + blur * 0.5, lace) * smoothstep(0.02, 0.14, cover);
  // Rilievo della schiuma, più spessa dove copre di più.
  vec2 e = vec2(0.006, 0.0);
  vec2 bump = vec2(0.0);
  #if FINE_WATER > 1
  bump = vec2(texture2D(uDetail, vBase * 0.41 + e.xy + uWindDir * uTime * 0.006).a - tb, texture2D(uDetail, vBase * 0.41 + e.yx + uWindDir * uTime * 0.006).a - tb) * exp(-foot * 14.0);
  #endif
  vec3 Nf = normalize(vec3(-slope.x - bump.x * 0.8, 1.0, -slope.y - bump.y * 0.8));
  float wrap = max(0.0, (dot(Nf, uSunDir) + 0.22) / 1.22);
  vec3 white = vec3(0.205, 0.216, 0.221) * (Es * shade * wrap + uSkyLight * (0.80 + 0.20 * lace)) * (0.62 + 0.38 * smoothstep(0.0, 0.7, cover) * mix(1.0, lace, 0.35));
  col = mix(col, white, foam * (0.50 + 0.46 * smoothstep(0.1, 0.8, cover)));

  // Brina: creste minute che si accendono e si spengono dentro la zampata.
  #if FINE_WATER > 1
  float frost = texture2D(uDetail, vec2(q.x * 0.33 - uTime * 0.55, q.y * 0.11)).b * texture2D(uDetail, vec2(q.x * 0.9 - uTime * 0.8, q.y * 0.31) + 0.4).b;
  col += (Es * 0.009 + uSkyLight * 0.015) * smoothstep(0.22, 0.46, frost) * paw * (1.0 - foam) * exp(-dist * 0.004);
  #endif

  // Foschia verso l'orizzonte.
  float haze = 1.0 - exp(-pow(dist * uHaze, 1.25));
  col = mix(col, skyClear(normalize(vec3(-V.x, 0.006, -V.z))), haze);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function radialGrid(growth, sectors, inner = 1.2, outer = 9000) {
  const radii = [0];
  for (let r = inner; r < outer; r *= growth) radii.push(r);
  radii.push(outer);
  const pos = [], index = [];
  for (const r of radii) {
    for (let s = 0; s < sectors; s++) { const a = (s / sectors) * Math.PI * 2; pos.push(Math.sin(a) * r, 0, Math.cos(a) * r); }
  }
  for (let i = 0; i < radii.length - 1; i++) {
    for (let s = 0; s < sectors; s++) {
      const a = i * sectors + s, b = i * sectors + ((s + 1) % sectors), c = a + sectors, d = b + sectors;
      index.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  return g;
}

const FAR_AWAY = new THREE.Matrix4().makeTranslation(1e5, 0, 0);

export class Ocean {
  constructor(scene, sky, detail, gustTexture, foamMap) {
    this.sky = sky;
    this.uniforms = {
      ...waveUniforms, ...sky.shared, ...foamMap.uniforms, uSkyLight: { value: sky.light.sky }, uDetail: { value: detail },
      uGust: { value: gustTexture }, uGustMap: { value: new THREE.Vector4() }, uWindDir: { value: new THREE.Vector2(1, 0) }, uFoam: { value: new THREE.Vector3(1, 0.1, 0) },
      uTime: { value: 0 }, uWind: { value: 10 }, uGustSpread: { value: 3 }, uPuff: { value: 0 }, uPixel: { value: 0.001 }, uVariance: { value: 0.01 }, uHaze: { value: 1e-4 },
      uCenter: { value: new THREE.Vector2() }, uGrowth: { value: GROWTH.media },
      uShadow: { value: null }, uShadowMatrix: { value: new THREE.Matrix4() }, uHasShadow: { value: 0 },
      uLines: { value: LOOKS.class40.lines.map((l) => new THREE.Vector4(...l)) }, uHulls: { value: 0 }, uReach: { value: 0 },
      uBoats: { value: Array.from({ length: MAX_HULLS }, () => FAR_AWAY.clone()) },
      uMirror: { value: null }, uMirrorMatrix: { value: new THREE.Matrix4() }, uHasMirror: { value: 0 },
    };
    this.material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: { LIT_WAVES: LIT.media, BOAT_SHADOW: 1, HULL_WAVES: 1, HULL_RANGE: '150.0', MIRROR: 1, FINE_WATER: 1 } });
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.material);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
    this.setQuality('media');
  }
  /** `screen`: il riflesso arriva già compresso nei toni (vedi Mirror). */
  setQuality(q, screen = false) {
    if (q === this.quality && screen === this.screen) return;
    this.quality = q; this.screen = screen;
    this.mesh.geometry.dispose();
    this.mesh.geometry = radialGrid(GROWTH[q], SECTORS[q]);
    this.uniforms.uGrowth.value = GROWTH[q];
    const low = q === 'bassa';
    Object.assign(this.material.defines, { LIT_WAVES: LIT[q], BOAT_SHADOW: low ? 0 : 1, HULL_WAVES: low ? 0 : 1, HULL_RANGE: q === 'media' ? '150.0' : '260.0', MIRROR: low ? 0 : screen ? 2 : 1, FINE_WATER: { bassa: 0, media: 1 }[q] ?? 2 });
    this.material.needsUpdate = true;
  }
  /** `focus` è il punto più dettagliato della griglia, in coordinate di scena. */
  /** Tutte le barche in acqua sono della stessa classe: una sola forma da scavare. */
  setHull(look) { look.lines.forEach((l, i) => this.uniforms.uLines.value[i].set(...l)); }
  update(world, focus, windVec, camera, height, yachts) {
    const u = this.uniforms, { sea, wind } = world;
    u.uCenter.value.set(focus.x, focus.z);
    u.uTime.value = world.time % 4000;
    u.uWind.value = wind.tws;
    u.uGustSpread.value = wind.gust - wind.tws;
    u.uPuff.value = clamp((wind.gust - wind.tws) / Math.max(4, wind.tws * 0.28), 0, 1);
    u.uPixel.value = (2 * Math.tan((camera.fov * Math.PI) / 360)) / Math.max(1, height);
    u.uHaze.value = 1 / lerp(17000, 2600, smoothstep(0.55, 1, this.sky.cover));
    const [ax, az] = wind.axis, map = wind.toMap(origin.x, origin.z);
    const wrap = (v) => ((-v % GUST_TILE) + GUST_TILE) % GUST_TILE;
    u.uGustMap.value.set(ax, az, wrap(map[0]), wrap(map[1]));
    u.uWindDir.value.copy(windVec).normalize();
    // Soglia scelta perché la parte di mare che frange sia quella osservata per questo vento.
    const cover = clamp(whitecapFraction(wind.tws) * 1.1 * clamp(sea.hs / Math.max(0.05, world.base.hs), 0.2, 2), 1e-5, 0.3);
    const t = Math.sqrt(-2 * Math.log(cover)), z = t - (2.30753 + 0.27061 * t) / (1 + 0.99229 * t + 0.04481 * t * t);
    const lit = this.material.defines.LIT_WAVES, deviation = sea.foldDeviation(lit) * sea.gain;
    u.uFoam.value.set(z * deviation, Math.max(0.01, deviation * 0.45), clamp((wind.tws - 25) / 15, 0, 1));
    u.uVariance.value = sea.waves.slice(0, lit).reduce((v, w) => v + (w.k * w.a * sea.gain) ** 2 / 2, 0);
    // Lo shader scava l'acqua solo dentro le barche più vicine: da lontano non si distingue.
    let hulls = 0, reach = 0;
    const close = yachts.length > 1 ? [...yachts].sort((a, b) => a.range - b.range) : yachts;
    for (let i = 0; i < MAX_HULLS; i++) {
      const m = u.uBoats.value[i], y = close[i];
      if (y && y.range < HULL_VIEW) { y.root.updateMatrix(); m.copy(y.root.matrix).invert(); hulls = i + 1; reach = Math.max(reach, y.range + 14); } else m.copy(FAR_AWAY);
    }
    u.uHulls.value = hulls; u.uReach.value = reach;
    const { shadow, castShadow } = this.sky.sun;
    u.uHasShadow.value = castShadow && shadow.map && this.sky.cover < 0.8 ? 1 : 0;
    if (shadow.map) { u.uShadow.value = shadow.map.texture; u.uShadowMatrix.value.copy(shadow.matrix); }
  }
}
