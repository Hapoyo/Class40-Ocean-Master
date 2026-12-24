/**
 * Coste e rilievi veri attorno al campo di regata. Due maglie ricavate dalle quote: fitta vicino, larga fino all'orizzonte.
 * La Terra è curva: a 30 km il piede di un monte sta già sotto il mare. Ciò che è oltre il disco del mare si disegna più vicino e
 * più piccolo, con lo stesso angolo, così resta davanti al cielo e dietro all'acqua.
 */
import * as THREE from 'three';
import { clamp, interp, lerp, smoothstep } from '../core/math.js';
import { SKY_GLSL } from './glsl.js';
import { origin } from './space.js';

const SHALLOWS = 260;                       // m dalla riva entro cui il mare cambia colore
const TRIANGLES = { bassa: 16000, media: 30000, alta: 60000, ultra: 90000 }; // al massimo, per la maglia vicina: un'isola piccola li ha tutti fitti
const EARTH = 6371000 / 0.87;               // raggio apparente: l'aria piega un poco i raggi

/** Zone aride della Terra: riquadri [ovest, sud, est, nord, aridità]. */
const DRY = [[-18, 14, 60, 34, 1], [60, 20, 73, 32, 0.9], [-26, 13, -12, 30, 0.85], [38, -2, 52, 13, 0.85], [-120, 20, -105, 34, 0.9], [-82, -31, -69, -3, 1], [10, -33, 19, -14, 0.95], [112, -33, 142, -18, 0.8], [-10, 30, 42, 41, 0.5], [-10, 41, 42, 45.5, 0.34], [-126, 34, -117, 42, 0.5]];
/** Quanto è arida una costa e da che quota c'è neve, con la stagione di oggi. */
export function climate(lat, lon, day = new Date()) {
  const dry = DRY.reduce((m, [w, s, e, n, v]) => (lon > w && lon < e && lat > s && lat < n ? Math.max(m, v) : m), Math.abs(lat) > 60 ? 0.3 : 0.12);
  const winter = Math.cos(((day.getMonth() + day.getDate() / 30 - 0.6) / 12) * Math.PI * 2) * Math.sign(lat), a = Math.abs(lat);
  return { dry, snow: Math.max(-50, interp([[0, 5000], [28, 4900], [38, 3300], [46, 2500], [60, 1100], [68, 650], [78, 60]], a) - winter * interp([[0, 0], [35, 700], [50, 1300], [70, 900]], a)) };
}

const VERTEX = /* glsl */ `
attribute vec3 slope;
uniform vec2 uMove;
varying vec3 vPlace, vAway, vNormalW; varying float vFar;
void main() {
  vPlace = position; vNormalW = slope;
  vec3 p = vec3(position.x + uMove.x, position.y, position.z + uMove.y), away = p - cameraPosition;
  float d = length(away.xz);
  away.y -= d * d / ${(2 * EARTH).toFixed(1)};
  vAway = away; vFar = d;
  float near = d < 6500.0 ? d : 6500.0 + 2300.0 * (1.0 - exp(-(d - 6500.0) / 16000.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + away * (near / max(d, 1.0)), 1.0);
}`;

const FRAGMENT = /* glsl */ `
precision highp float;
${SKY_GLSL}
uniform sampler2D uDetail, uCoast;
uniform vec3 uSkyLight;
uniform vec4 uGround; // aridità, quota della neve, foschia, mezzo lato della griglia fitta
varying vec3 vPlace, vAway, vNormalW; varying float vFar;
void main() {
  vec3 N = normalize(vNormalW), dir = normalize(vAway);
  float dry = uGround.x, near = 1.0 - smoothstep(2500.0, 6000.0, vFar), close = 1.0 - smoothstep(500.0, 1800.0, vFar);
  if (max(abs(vPlace.x), abs(vPlace.z)) < uGround.w - 40.0) {
    vec2 s = (texture2D(uCoast, vPlace.xz / (uGround.w * 2.0) + 0.5).rg - 0.5) * 4.0;
    N = normalize(vec3(-s.x, 1.0, -s.y));
  }
  float n1 = texture2D(uDetail, vPlace.xz / 1900.0).b, n2 = texture2D(uDetail, vPlace.xz / 330.0 + 0.3).b, n3 = mix(0.5, texture2D(uDetail, vPlace.xz / 61.0).b, near), n4 = mix(0.5, texture2D(uDetail, vec2(vPlace.x + vPlace.z, vPlace.y * 3.0) / 23.0).b, close);
  float tuft = mix(0.5, texture2D(uDetail, vPlace.xz / 74.0 + 0.6).a, close), high = vPlace.y;
  // La falesia sta fra la riva e la prima quota: la griglia non la vede, la maglia sì.
  vec3 G = normalize(cross(dFdx(vAway), dFdy(vAway))); G *= sign(G.y + 1e-5);
  float cliff = near * smoothstep(0.02, 0.14, 1.0 - G.y) * (1.0 - smoothstep(14.0, 34.0, high));
  N = normalize(mix(N, G, cliff * 0.7));
  // Sassi, macchia e canali rompono la luce anche dove la griglia è liscia.
  N = normalize(N + vec3(n3 - 0.5, 0.0, n2 - 0.5) * 0.55 * (0.4 + 0.6 * near) + vec3(n4 - 0.5, 0.0, 0.5 - n4) * (0.5 + cliff) + vec3(tuft - 0.5, 0.0, n3 - 0.5) * 0.35 * close);
  float steep = 1.0 - N.y;
  vec3 soil = mix(vec3(0.200, 0.165, 0.092), vec3(0.420, 0.310, 0.190), dry), bush = mix(vec3(0.030, 0.055, 0.017), vec3(0.120, 0.112, 0.050), smoothstep(0.2, 1.0, dry));
  float green = clamp(1.34 - dry * 1.15 + (n1 - 0.5) * 1.3 + (n2 - 0.5) * 1.1 + (n3 - 0.5) * 0.9 + (tuft - 0.5) * 0.8 - steep * 0.7 - cliff * 1.2, 0.0, 1.0);
  vec3 base = mix(soil, bush, smoothstep(0.25, 0.75, green)) * (0.72 + 0.56 * mix(0.5, tuft, 0.75));
  // Strati orizzontali e fessure: la parete di tufo o di calcare vista dal mare.
  float strata = mix(0.5, texture2D(uDetail, vec2((vPlace.x - vPlace.z) / 260.0, high / 9.0 + n3 * 0.6)).b, near), crack = mix(0.5, texture2D(uDetail, vec2((vPlace.x + vPlace.z) / 30.0, high / 70.0)).a, close);
  // Calcare grigio e tufo si alternano a chiazze larghe; dove l'acqua cola la parete è più scura.
  float pale = smoothstep(0.35, 0.65, n1 + (n2 - 0.5) * 0.4), drip = mix(0.5, texture2D(uDetail, vec2((vPlace.x + vPlace.z) / 95.0 + n2 * 0.3, high / 420.0)).b, near);
  vec3 rock = mix(mix(vec3(0.200, 0.180, 0.155), vec3(0.390, 0.300, 0.205), clamp(dry * 1.3, 0.0, 1.0)), vec3(0.330, 0.318, 0.295), pale * 0.75) * (0.50 + 0.50 * n4 + 0.50 * strata) * (0.66 + 0.68 * crack) * (0.62 + 0.76 * drip);
  base = mix(base, rock, max(cliff * 0.95, smoothstep(0.20, 0.42, steep + (n3 - 0.5) * 0.24 + (tuft - 0.5) * 0.16)));
  float shore = 1.0 - smoothstep(1.2, 4.5, high + (n2 - 0.5) * 4.0);
  base = mix(base, vec3(0.420, 0.365, 0.270), shore * (1.0 - smoothstep(0.06, 0.15, steep)) * (1.0 - cliff) * 0.85);
  base *= mix(0.42, 1.0, smoothstep(0.3, 2.0, high));       // la roccia bagnata è più scura
  float snow = smoothstep(-160.0, 220.0, high - uGround.y + (n1 - 0.5) * 420.0 + (n2 - 0.5) * 180.0) * (1.0 - smoothstep(0.32, 0.6, steep));
  base = mix(base, vec3(0.80, 0.84, 0.90), snow);
  float cloud = cloudsAt(uSunDir, vAway.xz * 0.001, 2.0).a;
  float sun = max(0.0, dot(N, uSunDir)) * (0.10 + 0.90 * (1.0 - cloud));
  vec3 col = base * 0.3183 * (uSunColor * sun + uSkyLight * (0.45 + 0.55 * N.y) + (uSunColor * max(0.0, uSunDir.y) + uSkyLight) * 0.05);
  // Aria: più è lontano più prende il colore dell'orizzonte.
  vec3 haze = skyClear(normalize(vec3(dir.x, max(0.006, dir.y), dir.z)));
  col = mix(haze, col, exp(-vFar * uGround.z));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Maglia dei soli pezzi emersi di una griglia, un vertice ogni `k` celle. `inner`: riquadro da saltare perché lo copre l'altra maglia. */
export function landMesh(grid, k, inner = 0) {
  const { n, step, h, shore, half } = grid, m = Math.floor((n - 1) / k) + 1, ids = new Int32Array(m * m).fill(-1), at = (i, j) => Math.min(n - 1, j * k) * n + Math.min(n - 1, i * k);
  const pos = [], nor = [], index = [];
  const add = (i, j) => {
    const id = j * m + i; if (ids[id] >= 0) return ids[id];
    const c = at(i, j), p = Math.min(n - 2, Math.max(1, i * k)), q = Math.min(n - 2, Math.max(1, j * k)), e = q * n + p, wet = (v) => Math.max(0, v), off = shore[c];
    let x = (Math.min(n - 1, i * k) + 0.5) * step - half, z = (Math.min(n - 1, j * k) + 0.5) * step - half;
    // Il primo punto in acqua si accosta alla riva vera: la costa segue la sua linea e dove è alta diventa una falesia.
    if (off > 0 && off < k * step * 1.5) { const u = shore[e + 1] - shore[e - 1], v = shore[e + n] - shore[e - n], l = Math.hypot(u, v) || 1, d = Math.max(0, off - 3); x -= (u / l) * d; z -= (v / l) * d; }
    pos.push(x, off > 0 ? (off < k * step * 1.5 ? -1.5 : -14) : h[c], z);
    const sx = (wet(h[e + 1]) - wet(h[e - 1])) / (2 * step), sz = (wet(h[e + n]) - wet(h[e - n])) / (2 * step), l = Math.hypot(sx, sz, 1);
    nor.push((-sx / l) * 127, (1 / l) * 127, (-sz / l) * 127);
    return (ids[id] = pos.length / 3 - 1);
  };
  const edge = inner / step, mid = n / 2;
  for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) {
    if (inner && Math.max(Math.abs(i * k - mid), Math.abs((i + 1) * k - mid)) < edge && Math.max(Math.abs(j * k - mid), Math.abs((j + 1) * k - mid)) < edge) continue;
    // Una cella conta se ha terra in un angolo o, saltando dei punti, da qualche parte in mezzo.
    let dry = false; for (let b = 0; b <= k && !dry; b++) for (let a = 0; a <= k; a++) if (shore[Math.min(n - 1, j * k + b) * n + Math.min(n - 1, i * k + a)] < 0) { dry = true; break; }
    if (!dry) continue;
    const a = add(i, j), b = add(i + 1, j), c = add(i, j + 1), d = add(i + 1, j + 1);
    index.push(a, c, b, b, c, d);
  }
  if (!index.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('slope', new THREE.BufferAttribute(Int8Array.from(nor), 3, true)); g.setIndex(index);
  return g;
}

/** Carta della costa per gli shader: RG pendenza del terreno, B distanza dalla riva, A vento che arriva. */
function coastTexture(near) {
  const { n, step, h, shore } = near, data = new Uint8Array(n * n * 4).fill(255), wet = (v) => Math.max(0, v);
  for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k++) {
    const l = i ? k - 1 : k, r = i < n - 1 ? k + 1 : k, u = j ? k - n : k, d = j < n - 1 ? k + n : k, o = k * 4;
    data[o] = clamp(127.5 + ((wet(h[r]) - wet(h[l])) / (2 * step)) * 63.75, 0, 255); data[o + 1] = clamp(127.5 + ((wet(h[d]) - wet(h[u])) / (2 * step)) * 63.75, 0, 255);
    data[o + 2] = clamp((shore[k] / SHALLOWS) * 255, 0, 255);
  }
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

export class LandView {
  constructor(scene, sky, detail) {
    this.scene = scene; this.sky = sky; this.land = null; this.meshes = []; this.quality = 'media';
    this.uniforms = { ...sky.shared, uDetail: { value: detail }, uCoast: { value: null }, uSkyLight: { value: sky.light.sky }, uMove: { value: new THREE.Vector2() }, uGround: { value: new THREE.Vector4(0.4, 2000, 1 / 38000, 0) } };
    this.material = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, side: THREE.DoubleSide });
    /** Per il mare: carta della costa e dove sta. */
    this.coast = { map: null, x: 0, z: 0, size: 1 };
  }
  /** `land` può essere la stessa di prima spostata: le maglie si rifanno solo se cambia il posto. */
  set(land, quality = this.quality) {
    const same = land && this.land && land.near === this.land.near && land.far === this.land.far && quality === this.quality;
    this.land = land; this.quality = quality; this.lee = null;
    if (same) return;
    this.dispose();
    if (!land) return;
    const { near, far } = land, parts = [];
    if (near?.dry) { const dry = near.shore.reduce((n, v) => n + (v < 0 ? 1 : 0), 0); parts.push(landMesh(near, clamp(Math.ceil(Math.sqrt((dry * 2.1) / TRIANGLES[quality])), 1, 5))); this.uniforms.uCoast.value = this.coast.map = coastTexture(near); }
    if (far?.dry) parts.push(landMesh(far, 1, near?.dry ? near.half - 400 : 0));
    const { dry, snow } = climate(land.lat, land.lon);
    this.uniforms.uGround.value.set(dry, snow - (land.level ?? 0), 1 / 38000, near?.dry ? near.half : 0);
    this.meshes = parts.filter(Boolean).map((g) => { const m = new THREE.Mesh(g, this.material); m.frustumCulled = false; m.renderOrder = 3; this.scene.add(m); return m; });
  }
  update() {
    const { land } = this;
    if (!land) return;
    this.uniforms.uMove.value.set(-land.dx - origin.x, -land.dz - origin.z);
    this.uniforms.uGround.value.z = 1 / lerp(38000, 2800, smoothstep(0.6, 1, this.sky.cover));
    if (land.near?.dry) { this.coast.x = land.dx + origin.x; this.coast.z = land.dz + origin.z; this.coast.size = land.near.half * 2; }
    // Il ridosso cambia col vento: si riscrive solo quando cambia.
    if (this.coast.map && land.lee && land.lee !== this.lee) {
      this.lee = land.lee;
      const { image } = this.coast.map, { near } = land;
      for (let j = 0, k = 0; j < near.n; j++) for (let i = 0; i < near.n; i++, k++) image.data[k * 4 + 3] = 255 * land.shelter((i + 0.5) * near.step - near.half - land.dx, (j + 0.5) * near.step - near.half - land.dz);
      this.coast.map.needsUpdate = true;
    }
  }
  dispose() { for (const m of this.meshes) { this.scene.remove(m); m.geometry.dispose(); } this.meshes = []; this.coast.map?.dispose(); this.coast.map = this.uniforms.uCoast.value = null; }
}
