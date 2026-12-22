/** Cielo, sole o luna, nuvole, stelle, pioggia e luci coerenti con l'ora scelta. */
import * as THREE from 'three';
import { clamp, smoothstep } from '../core/math.js';
import { LUT_H, LUT_W, sampleSky, skyIrradiance, skyTable } from './atmosphere.js';
import { Clouds } from './clouds.js';
import { SKY_GLSL } from './glsl.js';
import { MIRROR_LAYER } from './mirror.js';

/** `gain` è l'esposizione: l'intensità del sole fuori dall'atmosfera nella scala della scena. */
export const DAYTIMES = {
  alba: { name: 'Alba', elevation: 8, azimuth: 75, gain: 9.5, haze: 2.2, night: 0 },
  giorno: { name: 'Giorno', elevation: 42, azimuth: 150, gain: 5.2, haze: 1.3, night: 0 },
  tramonto: { name: 'Tramonto', elevation: 4.5, azimuth: 285, gain: 11.5, haze: 2.6, night: 0 },
  notte: { name: 'Notte', elevation: 34, azimuth: 200, gain: 1.15, haze: 1, night: 1 },
};

const VERTEX = /* glsl */ `varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }`;
const FRAGMENT = /* glsl */ `
${SKY_GLSL}
uniform float uNight, uDisc;
uniform vec3 uSeaLight;
varying vec3 vDir;
float hash(vec3 q) { return fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() {
  vec3 d = normalize(vDir);
  vec3 col = skyClear(d);
  vec4 cloud = cloudsAt(d, vec2(0.0), 0.45);
  float s = dot(d, uSunDir);
  if (uNight > 0.5) {
    if (d.y > 0.0) {
      vec3 p = d * 190.0, q = floor(p);
      float r = hash(q);
      vec3 at = q + 0.25 + 0.5 * vec3(hash(q + 1.3), hash(q + 2.7), hash(q + 4.1));
      float star = step(0.975, r) * smoothstep(0.16, 0.0, length(p - at)) * (0.16 + 1.8 * pow(fract(r * 917.0), 5.0));
      col += star * mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.86, 0.7), fract(r * 331.0)) * smoothstep(0.0, 0.25, d.y);
    }
    col += uDisc * smoothstep(0.999955, 0.99997, s) * vec3(1.35, 1.32, 1.2);
  } else {
    // Disco di 0,53 gradi con il bordo più scuro, come il sole vero.
    float edge = sqrt(max(0.0, 2.0 * (1.0 - s))) / 0.00467;
    col += uDisc * uSunColor * 26.0 * (1.0 - smoothstep(0.94, 1.06, edge)) * (0.45 + 0.55 * sqrt(max(0.0, 1.0 - edge * edge)));
  }
  col = col * (1.0 - cloud.a) + cloud.rgb;
  // Sotto l'orizzonte conta solo per i riflessi sulla barca: colore medio del mare.
  if (d.y < 0.0) col = mix(mix(uSeaLight, vec3(dot(uSeaLight, vec3(0.3, 0.5, 0.2))), 0.5) * 2.1 + 0.10 * skyClear(vec3(d.x, -d.y, d.z)), skyClear(vec3(d.x, 0.02, d.z)), exp(d.y * 26.0));
  // Un filo di rumore toglie le bande di colore nei gradienti.
  col *= 1.0 + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const PROBE = /* glsl */ `${SKY_GLSL}
void main() { float a = 0.0; for (int i = 0; i < 4; i++) a += cloudsAt(normalize(uSunDir + vec3(float(i % 2) - 0.5, 0.0, float(i / 2) - 0.5) * 0.02), vec2(0.0), 2.0).a; gl_FragColor = vec4(1.0 - a * 0.25); }`;

/** Mezza volta vista dal basso su un disco (proiezione paraboloide): il mare la legge con un solo campione, senza trigonometria. */
const DISH = /* glsl */ `${SKY_GLSL}
varying vec2 vP;
void main() { float r = dot(vP, vP); gl_FragColor = vec4(min(skyColor(normalize(vec3(2.0 * vP.x, abs(1.0 - r), 2.0 * vP.y)), 0.6), vec3(60.0)), 1.0); }`;

export class Sky {
  constructor(scene, renderer, detail) {
    this.scene = scene; this.renderer = renderer;
    this.clouds = new Clouds(renderer, detail);
    this.lut = new THREE.DataTexture(new Uint16Array(LUT_W * LUT_H * 2 * 4), LUT_W, LUT_H * 2, THREE.RGBAFormat, THREE.HalfFloatType);
    this.lut.minFilter = this.lut.magFilter = THREE.LinearFilter;
    /** Uniform condivisi da tutti gli shader che guardano il cielo. */
    this.shared = { uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color() }, uSkyLut: { value: this.lut }, ...this.clouds.uniforms };
    this.uniforms = { ...this.shared, uNight: { value: 0 }, uDisc: { value: 1 }, uSeaLight: { value: new THREE.Color() } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24),
      new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: this.uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT }));
    this.dome.frustumCulled = false; this.dome.renderOrder = 10; // per ultimo: solo dove non c'è altro davanti
    scene.add(this.dome);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 10, far: 260 });
    this.sun.shadow.bias = -0.0003; this.sun.shadow.normalBias = 0.025;
    this.sun.layers.enable(MIRROR_LAYER);
    scene.add(this.sun, this.sun.target);

    // Sonda: quanta luce del sole passa fra le nuvole in questo momento.
    this.probe = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
    this.probeScene = new THREE.Scene();
    this.probeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.shared, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: PROBE, depthTest: false })));
    this.probeCamera = new THREE.Camera();
    this.dishScene = new THREE.Scene();
    this.dishScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.shared, vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: DISH, depthTest: false })));
    this.dishScene.children[0].frustumCulled = false; this.dishTurn = 0; this.dish = { value: null };
    this.probeScene.children[0].frustumCulled = false;
    this.probeTimer = 0; this.through = 1; this.throughGoal = 1;

    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envTarget = null; this.tables = new Map();
    this.light = { sun: new THREE.Color(), sky: new THREE.Color(), night: 0, shade: 1 };
    this.#makeRain();
  }
  #makeRain() {
    const n = 1400, pos = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const x = (Math.random() - 0.5) * 60, y = Math.random() * 40, z = (Math.random() - 0.5) * 60;
      pos.set([x, y, z, x, y - 0.8, z], i * 6);
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, depthWrite: false }));
    this.rain.frustumCulled = false; this.rain.visible = false;
    this.scene.add(this.rain);
  }
  /** Mezza ampiezza, in metri, della zona con ombre attorno alla barca. */
  setReach(r) { const c = this.sun.shadow.camera; Object.assign(c, { left: -r, right: r, top: r, bottom: -r }); c.updateProjectionMatrix(); }
  setQuality(q) {
    const size = { bassa: 256, media: 384 }[q] ?? 640;
    if (size !== this.dishSize) {
      this.dishSize = size; this.dishTarget?.dispose(); this.dishTurn = 0;
      this.dishTarget = new THREE.WebGLRenderTarget(size, size, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
      this.dish.value = this.dishTarget.texture;
    }
    this.clouds.setQuality(q);
    this.sun.shadow.mapSize.setScalar({ media: 1024, ultra: 4096 }[q] ?? 2048);
    this.sun.shadow.map?.dispose(); this.sun.shadow.map = null;
  }
  /** cover: copertura nuvolosa 0-1; sopra 0.85 piove. */
  set(daytime, cover) {
    const p = DAYTIMES[daytime] ?? DAYTIMES.giorno;
    this.preset = p; this.cover = clamp(cover, 0, 1);
    const u = this.uniforms, e = (p.elevation * Math.PI) / 180, a = (p.azimuth * Math.PI) / 180;
    const dir = u.uSunDir.value.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)), sd = dir.toArray();
    if (!this.tables.has(p)) this.tables.set(p, skyTable(Math.sin(e), p.haze));
    const table = this.tables.get(p);
    // Di notte la luce della luna si vede fredda, come la percepisce l'occhio.
    const tint = p.night ? [0.62, 0.86, 1.25] : [1.02, 0.965, 1.07]; // tre sole lunghezze d'onda danno un orizzonte verdastro
    const grey = smoothstep(0.4, 0.95, this.cover);
    const raw = (c) => new THREE.Color(...c.map((v, k) => v * p.gain * tint[k]));
    const horizontal = table.sun.map((v) => v * Math.sin(e));
    const full = raw(table.sun), clearSky = raw(skyIrradiance(table.data, sd));
    const overcast = raw(horizontal.map((v, k) => v * 0.30 + [0.02, 0.022, 0.026][k]));
    const l = overcast.r * 0.3 + overcast.g * 0.55 + overcast.b * 0.15;
    overcast.lerp(new THREE.Color(l * 0.95, l * 1.01, l * 1.03), 0.92);

    const half = this.lut.image.data, dull = overcast.clone().multiplyScalar(1 / Math.PI);
    for (let i = 0; i < half.length; i += 4) {
      for (let k = 0; k < 3; k++) {
        const v = table.data[i + k] * p.gain * tint[k], mie = i >= half.length / 2;
        half[i + k] = THREE.DataUtils.toHalfFloat(Math.min(60000, mie ? v * (1 - grey * 0.97) : v * (1 - grey) + dull.toArray()[k] * grey * 1.1));
      }
      half[i + 3] = 15360; // 1.0
    }
    this.lut.needsUpdate = true;

    const direct = 1 - 0.97 * grey;
    this.full = full.clone().multiplyScalar(direct);
    this.light.sky.copy(clearSky).lerp(overcast, grey); this.light.night = p.night;
    u.uSunColor.value.copy(this.full); u.uNight.value = p.night; u.uDisc.value = 1 - grey;
    u.uSeaLight.value.setRGB(0.010, 0.030, 0.046).multiply(this.light.sky.clone().add(raw(horizontal).multiplyScalar(direct)));
    this.rain.visible = this.cover > 0.85;
    this.rain.material.color.copy(this.light.sky).multiplyScalar(0.5);

    const at = (d) => raw(sampleSky(table.data, sd, d)), side = [sd[2], 0.05, -sd[0]];
    const haze = at(side).lerp(dull, grey);
    const lum = full.r * 0.3 + full.g * 0.55 + full.b * 0.15;
    this.clouds.bake({ sunDir: dir, sun: full.clone().lerp(new THREE.Color(lum * 0.94, lum, lum * 1.05), grey), cover: this.cover, haze, top: clearSky.clone().multiplyScalar(0.36), base: haze.clone().multiplyScalar(0.55).add(u.uSeaLight.value) });
    this.through = this.throughGoal = 1; this.probeTimer = 0; this.serial = (this.serial ?? 0) + 1;
    this.#captureEnvironment(); this.dishTurn = 0;
    this.#applySun();
  }
  /** Riflessi e luce diffusa delle superfici: cattura del cielo appena impostato, senza il disco del sole. */
  #captureEnvironment() {
    const disc = this.uniforms.uDisc.value;
    this.uniforms.uDisc.value = 0;
    this.envScene.add(this.dome); this.dome.position.set(0, 0, 0);
    const target = this.pmrem.fromScene(this.envScene, 0, 0.1, 50);
    this.scene.add(this.dome); this.uniforms.uDisc.value = disc;
    this.envTarget?.dispose(); this.envTarget = target;
    this.scene.environment = target.texture; this.scene.environmentIntensity = 1;
  }
  #applySun() {
    const c = this.light.sun.copy(this.full).multiplyScalar(0.12 + 0.88 * this.through), top = Math.max(c.r, c.g, c.b, 1e-4);
    this.sun.color.setRGB(c.r / top, c.g / top, c.b / top); this.sun.intensity = top;
    this.light.shade = this.through;
  }
  /** Il cielo si muove piano: per i riflessi basta rifarlo ogni tanto. */
  #dishUp() {
    if (!this.dishTarget || this.dishTurn-- > 0) return;
    this.dishTurn = 11;
    const r = this.renderer, before = r.getRenderTarget();
    r.setRenderTarget(this.dishTarget); r.render(this.dishScene, this.probeCamera); r.setRenderTarget(before);
  }
  async #measure() {
    const r = this.renderer, before = r.getRenderTarget(), serial = this.serial, out = new Uint8Array(4);
    r.setRenderTarget(this.probe); r.render(this.probeScene, this.probeCamera); r.setRenderTarget(before);
    try { await r.readRenderTargetPixelsAsync(this.probe, 0, 0, 1, 1, out); if (serial === this.serial) this.throughGoal = out[0] / 255; } catch { this.throughGoal = 1; }
  }
  update(dt, camera, focus, windVec) {
    const u = this.uniforms;
    this.clouds.update(dt, windVec); this.#dishUp();
    if ((this.probeTimer -= dt) <= 0) { this.probeTimer = 0.7; this.#measure(); }
    this.through += (this.throughGoal - this.through) * Math.min(1, dt * 0.8);
    this.#applySun();
    this.dome.position.copy(camera.position);
    // Il centro dell'ombra scatta di un texel alla volta: i bordi non tremano.
    this.sun.position.copy(focus).addScaledVector(u.uSunDir.value, 70);
    this.sun.target.position.copy(focus);
    if (this.rain.visible) {
      this.rain.position.set(camera.position.x, camera.position.y - 16, camera.position.z);
      const p = this.rain.geometry.attributes.position, a = p.array;
      for (let i = 0; i < a.length; i += 6) {
        a[i + 1] -= 9 * dt; a[i] += windVec.x * dt * 0.8; a[i + 2] += windVec.y * dt * 0.8;
        if (a[i + 1] < 0) a[i + 1] += 40;
        if (Math.abs(a[i]) > 30) a[i] -= Math.sign(a[i]) * 60;
        if (Math.abs(a[i + 2]) > 30) a[i + 2] -= Math.sign(a[i + 2]) * 60;
        a[i + 3] = a[i] - windVec.x * 0.035; a[i + 4] = a[i + 1] + 0.4; a[i + 5] = a[i + 2] - windVec.y * 0.035;
      }
      p.needsUpdate = true;
    }
  }
}
