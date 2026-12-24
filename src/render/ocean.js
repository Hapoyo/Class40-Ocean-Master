/** Superficie del mare: onde di Gerstner, riflesso di cielo e barche, ombre, luccichio, raffiche visibili e schiuma. */
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/math.js';
import { whitecapFraction } from '../sim/sea.js';
import { GUST_TILE } from '../sim/wind.js';
import { SKY_GLSL, WAVES_GLSL, waveUniforms } from './glsl.js';
import { origin } from './space.js';

/** La griglia è divisa in anelli e spicchi: si disegnano solo quelli inquadrati. Raggio esterno e numero di spicchi. */
const BANDS = [[9, 1], [45, 8], [220, 10], [Infinity, 14]];
const GROWTH = { bassa: 1.075, media: 1.055, alta: 1.042, ultra: 1.032 };
/** Onde usate per luce e schiuma: le più corte le rende già la texture di dettaglio. */
const LIT = { bassa: 10, media: 12, alta: 15, ultra: 17 };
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
${SKY_GLSL}
uniform vec2 uCenter;
uniform float uGrowth, uHaze;
centroid varying vec3 vPos; varying vec2 vBase; centroid varying vec4 vHaze; centroid varying float vCloud;
void main() {
  vec2 p = position.xz + uCenter;
  float cell = length(position.xz) * (uGrowth - 1.0) * 1.2;
  vec3 d = waveDisplace(p, cell);
  vBase = p;
  vPos = vec3(p.x + d.x, d.y, p.y + d.z);
  vPos.y += foamMap(vPos.xz).b * (1.0 - smoothstep(0.8, 2.5, cell));
  // Foschia e ombra delle nuvole cambiano piano: basta calcolarle ai vertici.
  vec3 away = vPos - cameraPosition;
  vHaze = vec4(skyClear(normalize(vec3(away.x, 0.006 * length(away), away.z))), 1.0 - exp(-pow(length(away) * uHaze, 1.25)));
  #if FINE_WATER
  vCloud = cloudsAt(uSunDir, (vPos.xz - uCenter) * 0.001, 1.5).a;
  #else
  vCloud = 0.0;
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}`;

const FRAGMENT = /* glsl */ `
precision highp float;
#include <packing>
${WAVES_GLSL}
${SKY_GLSL}
${FOAM_GLSL}
uniform sampler2D uDetail, uGust, uShadow, uMirror, uDish;
uniform mat4 uShadowMatrix, uMirrorMatrix;
uniform vec4 uGustMap; // asse sottovento e spostamento della mappa
uniform vec4 uLag[WAVES];
uniform vec2 uShape[WAVES]; // numero d'onda e peso nella piega della cresta
uniform vec2 uWindDir, uCenter;
uniform vec3 uFoam; // soglia di frangimento, morbidezza, strisce
uniform vec3 uSkyLight;
uniform float uTime, uWind, uGustSpread, uPuff, uPixel, uVariance, uHasShadow, uHasMirror;
#if COAST
uniform sampler2D uCoast;
uniform vec3 uCoastAt; // spostamento e lato della carta della costa
#endif
centroid varying vec3 vPos; varying vec2 vBase; centroid varying vec4 vHaze; centroid varying float vCloud;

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
  vec3 V = toCam / dist;
  float foot = dist * uPixel / max(0.12, V.y) * 0.5;    // lato di un pixel sull'acqua
  vec2 gx = dFdx(vBase), gy = dFdy(vBase);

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
  // Sotto costa: ridosso, acqua bassa e chiara, risacca.
  float open = 1.0, shoal = 0.0, surf = 0.0;
  #if COAST
  vec2 at0 = (vBase + uCoastAt.xy) / uCoastAt.z + 0.5;
  if (at0.x > 0.0 && at0.x < 1.0 && at0.y > 0.0 && at0.y < 1.0) {
    vec2 coast = texture2D(uCoast, at0).ba;
    open = coast.y; shoal = 1.0 - coast.x;
    if (shoal > 0.6) {
      float m = (1.0 - shoal) * 260.0, wash = texture2D(uDetail, vBase / 47.0 + uTime * 0.008).b, pulse = sin(uTime * 0.55 + wash * 9.0 + m * 0.16);
      surf = smoothstep(26.0, 3.0, m + (wash - 0.5) * 34.0 + pulse * 5.0) * (0.45 + 0.55 * smoothstep(-0.4, 0.9, pulse));
    }
  }
  #endif
  float wind = max(0.0, uWind * open + g * uGustSpread * (0.5 + 0.5 * open));
  // Zampata della raffica: bordo a dita sul fronte, pelle d'acqua scura e fitta dentro.
  vec2 w0 = vec2(dot(vBase, uWindDir), dot(vBase, vec2(-uWindDir.y, uWindDir.x)));
  float claws = 0.5;
  if (uPuff > 0.0) claws = texture2D(uDetail, vec2(w0.x * 0.0045 - uTime * 0.004, w0.y * 0.021)).b * 0.65 + texture2D(uDetail, vec2(w0.x * 0.017 - uTime * 0.02, w0.y * 0.09)).b * 0.35;
  float paw = smoothstep(0.17, 0.44, g + (claws - 0.5) * 1.7) * (0.75 + 0.25 * smoothstep(0.3, 0.9, g)) * uPuff;
  float lull = smoothstep(-0.1, -0.8, g) * uPuff;

  // Barche: schiuma, aria nell'acqua, onde di scafo, superficie spianata.
  vec4 hull = foamMap(vPos.xz);
  #if HULL_WAVES
  vec2 nearBy = abs((vPos.xz - uNear.xy) * uNear.z);
  if (max(nearBy.x, nearBy.y) < 0.49) {
    float e = max(0.16, foot); vec2 at = (vPos.xz - uNear.xy) * uNear.z + 0.5;
    vec2 hs = (vec2(textureLod(uFoamNear, at + vec2(e, 0.0) * uNear.z, 0.0).b, textureLod(uFoamNear, at + vec2(0.0, e) * uNear.z, 0.0).b) - textureLod(uFoamNear, at, 0.0).b) / e;
    slope += clamp(hs, -0.6, 0.6) * (1.0 - smoothstep(0.42, 0.49, max(nearBy.x, nearBy.y)));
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
  #if FINE_WATER > 1
  // Pelle minuta dell'acqua, solo dove i pixel sono abbastanza piccoli da mostrarla.
  if (foot < 0.022) { float a4; vec2 r4 = ripples(q + 3.1, 0.62, 0.24, 0.9, a4, foot); m += r4 * sqrt(rest * 0.30) * a4 * (1.0 - smoothstep(0.012, 0.022, foot)); }
  #endif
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
  vec3 mirror = textureLod(uDish, R.xz / (1.0 + R.y) * 0.5 + 0.5, clamp(log2(1.0 + sigma * 150.0), 0.0, 6.0)).rgb * (1.0 - 0.50 * paw + 0.22 * lull);

  // Luce che arriva qui: ombra delle nuvole e della barca.
  float cloud = vCloud;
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
      #if FINE_WATER > 1
      // Una seconda lettura più mossa spezza i bordi dell'immagine come fa l'acqua increspata.
      vec4 c2 = uMirrorMatrix * vec4(vPos - vec3(slope.x + micro.x * 0.3, 0.0, slope.y + micro.y * 0.3) * 6.5, 1.0);
      b = b * 0.6 + texture2D(uMirror, c2.xy / c2.w) * 0.4;
      #endif
      #if MIRROR > 1
      b.rgb = untone(b.rgb);
      #endif
      mirror = mix(mirror, b.rgb, clamp(b.a, 0.0, 1.0) * 0.72);
    }
  }
  #endif

  // Schiuma. La copertura locale decide quanta trina sopravvive: piena sulla cresta, filamenti poco dopo.
  // Dove di sicuro non ce n'è si salta tutto: è la maggior parte del mare.
  float edge = uFoam.x * (1.0 - 0.25 * clamp(g, -1.0, 1.0) - 0.13 * paw), soft = uFoam.y, foam = 0.0, thick = 0.0, halo = 0.0, fizz = 0.5;
  vec2 bump = vec2(0.0);
  edge += (1.0 - open) * soft * 4.0; // al ridosso le creste non frangono
  if (max(fold.x + soft * 2.3, max(fold.y + soft * 2.0, fold.z + soft * 1.5)) > edge - soft * 0.2 || hull.r > 0.012 || uFoam.z > 0.0 || surf > 0.01) {
    vec2 drift = uWindDir * uTime * 0.006;
    float ta = textureGrad(uDetail, vBase * 0.115 + 0.3, gx * 0.115, gy * 0.115).a, tb = textureGrad(uDetail, vBase * 0.41 + drift, gx * 0.41, gy * 0.41).a;
    float streak = textureLod(uDetail, vec2(q.x * 0.21, q.y * 0.042), log2(max(1.0, foot * 60.0))).a;
    fizz = textureGrad(uDetail, vBase * 1.37 - drift, gx * 1.37, gy * 1.37).a;
    float face = smoothstep(0.10, -0.06, dot(slope, uWindDir)); // frange sul lato che avanza
    float fresh = smoothstep(edge, edge + soft * 1.4, fold.x + (streak - 0.5) * soft * 4.5) * face;
    float recent = smoothstep(edge - soft * 0.2, edge + soft * 1.5, fold.y + (streak - 0.5) * soft * 4.0);
    float old = smoothstep(edge - soft * 0.2, edge + soft * 1.8, fold.z + (ta - 0.5) * soft * 3.0);
    float cover = max(fresh * 0.94, max(recent * 0.55, old * 0.27));
    // Strisce di schiuma allineate al vento: compaiono verso forza 7.
    if (uFoam.z > 0.0) cover = max(cover, uFoam.z * smoothstep(0.50, 0.66, textureLod(uDetail, vec2(q.x * 0.0035 - uTime * 0.0012, q.y * 0.05), log2(max(1.0, foot * 26.0))).b) * 0.42);
    // Sopra i 22 nodi la raffica strappa acqua polverizzata in veli bassi che corrono sottovento.
    #if FINE_WATER
    if (paw > 0.02 && uWind + uGustSpread > 20.0) {
      float smoke = textureLod(uDetail, vec2(q.x * 0.012 - uTime * 0.13, q.y * 0.07), log2(max(1.0, foot * 36.0))).b * textureLod(uDetail, vec2(q.x * 0.045 - uTime * 0.37, q.y * 0.19), log2(max(1.0, foot * 97.0))).b;
      cover = max(cover, smoothstep(0.27, 0.46, smoke) * paw * smoothstep(20.0, 34.0, wind) * 0.5);
    }
    #endif
    cover = max(cover, surf * 0.9);
    cover = 1.0 - (1.0 - cover) * (1.0 - min(0.93, hull.r * (1.0 - 0.22 * clamp(hull.r - 0.5, 0.0, 1.0))));
    float lace = ta * 0.52 + tb * 0.34 + fizz * 0.14, far = 1.0 - exp(-foot * 2.6), w = mix(0.055, 0.40, far);
    float raw = lace - (1.0 - cover);                     // quanto si è dentro la chiazza
    thick = smoothstep(0.0, 0.40, raw);
    // Bollicine: la pellicola sottile è bucata, quella spessa è piena.
    float holes = mix(smoothstep(0.10, 0.50, fizz + thick * 0.75), 0.82, clamp(foot * 7.0, 0.0, 1.0));
    foam = smoothstep(-w, w, raw) * smoothstep(0.02, 0.14, cover) * mix(0.50 + 0.30 * tb, 0.98, thick) * holes;
    halo = smoothstep(-0.50, 0.10, raw) * smoothstep(0.03, 0.35, cover); // attorno l'acqua è piena d'aria
    #if FINE_WATER > 1
    // Rilievo della schiuma, più spessa dove copre di più.
    const vec2 e = vec2(0.005, 0.0);
    bump = vec2(textureGrad(uDetail, vBase * 0.41 + drift + e.xy, gx * 0.41, gy * 0.41).a - tb, textureGrad(uDetail, vBase * 0.41 + drift + e.yx, gx * 0.41, gy * 0.41).a - tb) * exp(-foot * 14.0) * 1.3;
    #endif
  }

  // Corpo dell'acqua: blu profondo, verde dove la luce attraversa la cresta, turchese dove c'è aria.
  float sunIn = max(uSunDir.y, 0.05) * mix(0.55, 1.0, shade);
  vec3 down = Es * sunIn + uSkyLight;
  vec3 body = vec3(0.0016, 0.0105, 0.0215) * down;
  float facing = pow(clamp(dot(V, -normalize(vec3(uSunDir.x, 0.12, uSunDir.z))) * 0.5 + 0.5, 0.0, 1.0), 3.0);
  float lean = clamp(dot(slope, normalize(uSunDir.xz + 1e-4)) * 2.2 + 0.25, 0.0, 1.0);
  body += vec3(0.0014, 0.0150, 0.0135) * (Es * shade * (0.3 + 1.5 * facing * lean) + uSkyLight * 0.6) * clamp(vPos.y * 0.55 + 0.22, 0.0, 1.3);
  float air = clamp(hull.g * 0.75 + halo * 0.55 + smoothstep(uFoam.x, uFoam.x + uFoam.y * 1.8, fold.y) * 0.4, 0.0, 1.0);
  body = mix(body, vec3(0.014, 0.060, 0.074) * down, air * 0.62);
  body = mix(body, vec3(0.010, 0.066, 0.070) * down, shoal * shoal * 0.62);
  body *= 1.0 - 0.40 * paw + 0.12 * lull;
  vec3 col = mix(body, mirror, fresnel);

  // Luccichio del sole: distribuzione di Beckmann con la rugosità non risolta.
  vec3 H = normalize(uSunDir + V);
  float nh = max(dot(N, H), 1e-3), nl = max(dot(N, uSunDir), 0.0), a = 2.0 * lost + 0.00012, n2 = nh * nh;
  float D = exp((n2 - 1.0) / (a * n2)) / (3.14159 * a * n2 * n2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  float Vis = 1.0 / (4.0 * mix(max(ndv, 0.03), 1.0, 0.12) * mix(max(nl, 0.03), 1.0, 0.12));
  col += min(Es * shade * shade * D * Fh * Vis * nl, vec3(22.0));

  // La schiuma spessa è bianca e opaca, la pellicola sottile lascia passare il colore dell'acqua.
  if (foam > 0.0) {
    vec3 Nf = normalize(vec3(-slope.x - bump.x, 1.0, -slope.y - bump.y));
    float wrap = max(0.0, (dot(Nf, uSunDir) + 0.22) / 1.22);
    vec3 white = mix(vec3(0.150, 0.178, 0.186), vec3(0.212, 0.219, 0.221), thick) * (Es * shade * wrap + uSkyLight * (0.74 + 0.26 * thick)) * (0.80 + 0.20 * fizz);
    col = mix(col, white, foam * 0.96);
  }

  // Brina: creste minute che si accendono e si spengono dentro la zampata.
  #if FINE_WATER > 1
  if (paw > 0.01 && dist < 900.0) {
  float frost = textureLod(uDetail, vec2(q.x * 0.33 - uTime * 0.55, q.y * 0.11), log2(max(1.0, foot * 100.0))).b * textureLod(uDetail, vec2(q.x * 0.9 - uTime * 0.8, q.y * 0.31) + 0.4, log2(max(1.0, foot * 280.0))).b;
  col += (Es * 0.009 + uSkyLight * 0.015) * smoothstep(0.22, 0.46, frost) * paw * (1.0 - foam) * exp(-dist * 0.004);
  }
  #endif

  // Foschia verso l'orizzonte.
  col = mix(col, vHaze.rgb, clamp(vHaze.a, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/**
 * Coperchio invisibile del pozzetto: tiene fuori il mare, che altrimenti si vedrebbe dentro la barca sbandata.
 * Dove lo sguardo entra dall'alto ed esce dalla poppa aperta non copre: lì il mare c'è davvero.
 */
function lidMaterial() {
  return new THREE.ShaderMaterial({
    colorWrite: false, uniforms: { uWell: { value: new THREE.Vector3() } }, // poppa, mezza larghezza, fondo
    vertexShader: 'varying vec3 vAt; varying vec3 vEye; void main() { vAt = position; vEye = (inverse(instanceMatrix) * vec4(cameraPosition, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uWell; varying vec3 vAt; varying vec3 vEye;
      void main() {
        vec3 d = vAt - vEye;
        if (d.z < -1e-4) { vec3 q = vAt + d * ((uWell.x - vAt.z) / d.z); if (abs(q.x) < uWell.y && q.y > uWell.z) discard; }
        gl_FragColor = vec4(0.0);
      }`,
  });
}

/** Griglia polare attorno a chi gioca, tagliata in pezzi che condividono gli stessi vertici. */
export function radialGrid(growth, sectors, inner = 1.2, outer = 9000) {
  const radii = [0];
  for (let r = inner; r < outer; r *= growth) radii.push(r);
  radii.push(outer);
  const pos = new Float32Array(radii.length * sectors * 3);
  radii.forEach((r, i) => { for (let s = 0; s < sectors; s++) { const a = (s / sectors) * Math.PI * 2, k = (i * sectors + s) * 3; pos[k] = Math.sin(a) * r; pos[k + 2] = Math.cos(a) * r; } });
  const position = new THREE.BufferAttribute(pos, 3), pieces = [];
  let from = 0;
  for (const [limit, wedges] of BANDS) {
    let to = from; while (to < radii.length - 1 && (radii[to] < limit || to === from)) to++;
    for (let w = 0; w < wedges; w++) {
      const s0 = Math.round((sectors * w) / wedges), s1 = Math.round((sectors * (w + 1)) / wedges), index = [];
      for (let i = from; i < to; i++) for (let s = s0; s < s1; s++) { const a = i * sectors + s, b = i * sectors + ((s + 1) % sectors), c = a + sectors, d = b + sectors; index.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', position); g.setIndex(index);
      const box = new THREE.Box3(), p = new THREE.Vector3();
      for (const k of index) box.expandByPoint(p.fromBufferAttribute(position, k));
      g.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); g.boundingSphere.radius += 8; // spazio per le onde
      pieces.push(g);
    }
    from = to; if (from >= radii.length - 1) break;
  }
  return pieces;
}

export class Ocean {
  constructor(scene, sky, detail, gustTexture, foamMap) {
    this.sky = sky;
    this.uniforms = {
      ...waveUniforms, ...sky.shared, ...foamMap.uniforms, uSkyLight: { value: sky.light.sky }, uDish: sky.dish, uDetail: { value: detail },
      uGust: { value: gustTexture }, uGustMap: { value: new THREE.Vector4() }, uWindDir: { value: new THREE.Vector2(1, 0) }, uFoam: { value: new THREE.Vector3(1, 0.1, 0) },
      uTime: { value: 0 }, uWind: { value: 10 }, uGustSpread: { value: 3 }, uPuff: { value: 0 }, uPixel: { value: 0.001 }, uVariance: { value: 0.01 }, uHaze: { value: 1e-4 },
      uCenter: { value: new THREE.Vector2() }, uGrowth: { value: GROWTH.media },
      uShadow: { value: null }, uShadowMatrix: { value: new THREE.Matrix4() }, uHasShadow: { value: 0 },
      uCoast: { value: null }, uCoastAt: { value: new THREE.Vector3(0, 0, 1) },
      uMirror: { value: null }, uMirrorMatrix: { value: new THREE.Matrix4() }, uHasMirror: { value: 0 },
    };
    this.material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, defines: { LIT_WAVES: LIT.media, BOAT_SHADOW: 1, HULL_WAVES: 1, MIRROR: 1, FINE_WATER: 1, COAST: 0 } });
    this.mesh = new THREE.Group(); scene.add(this.mesh);
    // Il mare si disegna dopo le barche: ciò che coprono non va calcolato.
    this.lid = null;
    this.setQuality('media');
  }
  /** Carta della costa, se c'è terra vicina. Senza, il mare non ne sa nulla e non costa nulla. */
  setCoast(coast) {
    this.coast = coast; this.uniforms.uCoast.value = coast.map;
    const on = coast.map ? 1 : 0;
    if (this.material.defines.COAST !== on) { this.material.defines.COAST = on; this.material.needsUpdate = true; }
  }
  /** `screen`: il riflesso arriva già compresso nei toni (vedi Mirror). */
  setQuality(q, screen = false) {
    if (q === this.quality && screen === this.screen) return;
    this.quality = q; this.screen = screen;
    for (const m of [...this.mesh.children]) { this.mesh.remove(m); m.geometry.dispose(); }
    for (const g of radialGrid(GROWTH[q], SECTORS[q])) { const m = new THREE.Mesh(g, this.material); m.renderOrder = 5; this.mesh.add(m); }
    this.uniforms.uGrowth.value = GROWTH[q];
    const low = q === 'bassa';
    Object.assign(this.material.defines, { LIT_WAVES: LIT[q], BOAT_SHADOW: low ? 0 : 1, HULL_WAVES: low ? 0 : 1, MIRROR: low ? 0 : screen ? 2 : 1, FINE_WATER: { bassa: 0, media: 1 }[q] ?? 2 });
    this.material.needsUpdate = true;
  }
  /**
   * Il pozzetto è una buca sotto il livello dei bordi. Un coperchio invisibile, disegnato prima del mare, gli impedisce
   * di riempirla: costa due triangoli per barca invece di una prova su ogni pixel d'acqua.
   */
  setHull({ lid: [aft, fore, half, sheer, slope], deck }, n) {
    if (this.lid) { this.mesh.parent.remove(this.lid); this.lid.geometry.dispose(); this.lid.dispose(); }
    const y = (z) => sheer + slope * z, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-half, y(aft), aft, half, y(aft), aft, half, y(fore), fore, -half, y(fore), fore], 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
    this.lid = new THREE.InstancedMesh(g, Ocean.mask ??= lidMaterial(), n);
    Ocean.mask.uniforms.uWell.value.set(aft, deck.closed ? 0 : half, deck.floorAt(0, aft + 0.5)); // chiuso a poppa: niente uscita da scoprire
    this.lid.frustumCulled = false; this.lid.renderOrder = 4; this.mesh.parent.add(this.lid);
  }
  /** `focus` è il punto più dettagliato della griglia, in coordinate di scena. */
  update(world, focus, windVec, camera, height, yachts) {
    const u = this.uniforms, { sea, wind } = world;
    u.uCenter.value.set(focus.x, focus.z); this.mesh.position.set(focus.x, 0, focus.z);
    u.uTime.value = world.time % 4000;
    if (this.coast?.map) u.uCoastAt.value.set(this.coast.x, this.coast.z, this.coast.size);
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
    const lit = this.material.defines.LIT_WAVES, deviation = sea.foldDeviation(lit);
    u.uFoam.value.set(z * deviation, Math.max(0.01, deviation * 0.45), clamp((wind.tws - 25) / 15, 0, 1));
    u.uVariance.value = sea.waves.slice(0, lit).reduce((v, w) => v + (w.k * w.a) ** 2 / 2, 0);
    yachts.forEach((y, i) => { y.root.updateMatrix(); this.lid.setMatrixAt(i, y.root.matrix); }); this.lid.instanceMatrix.needsUpdate = true;
    const { shadow, castShadow } = this.sky.sun;
    u.uHasShadow.value = castShadow && shadow.map && this.sky.cover < 0.8 ? 1 : 0;
    if (shadow.map) { u.uShadow.value = shadow.map.texture; u.uShadowMatrix.value.copy(shadow.matrix); }
  }
}
