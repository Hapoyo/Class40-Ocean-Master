/** Spruzzi e flusso del vento apparente. */
import * as THREE from 'three';
import { clamp, headingVec, rad, rng } from '../core/math.js';
import { origin } from './space.js';

const MAX_DROPS = 1600;

/** Quattro sagome di spruzzo: due ventagli di gocce, due sbuffi di nebbia. */
function sprayTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), random = rng(31);
  for (let k = 0; k < 4; k++) {
    const ox = (k % 2) * 128 + 64, oy = Math.floor(k / 2) * 128 + 64, mist = k > 1;
    for (let i = 0; i < (mist ? 130 : 210); i++) {
      const a = random() * Math.PI * 2, d = (mist ? random() : random() ** 0.8) * (mist ? 34 : 54) * (0.55 + 0.45 * Math.sin(a * 3 + k * 2)), r = mist ? 6 + random() * 15 : 0.5 + random() ** 3 * 3.4;
      const x = ox + Math.cos(a) * d, y = oy + Math.sin(a) * d, f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, `rgba(255,255,255,${mist ? 0.10 : 0.85})`); f.addColorStop(mist ? 0.4 : 0.6, `rgba(255,255,255,${mist ? 0.05 : 0.45})`); f.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }
  const t = new THREE.CanvasTexture(c); t.flipY = false; return t;
}

export class Spray {
  constructor(scene) {
    this.drops = Array.from({ length: MAX_DROPS }, () => ({ life: 0, max: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, s: 0, kind: 0, turn: 0 }));
    this.next = 0; this.carry = 0;
    const g = new THREE.BufferGeometry();
    this.position = new THREE.BufferAttribute(new Float32Array(MAX_DROPS * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.info = new THREE.BufferAttribute(new Float32Array(MAX_DROPS * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.position); g.setAttribute('info', this.info);
    this.uniforms = { uScale: { value: 400 }, uLight: { value: new THREE.Color() }, uSunLight: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uMap: { value: sprayTexture() } };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `attribute vec4 info; varying vec3 vI; varying float vGlow; uniform float uScale; uniform vec3 uSunDir;
        void main() {
          vec4 mv = viewMatrix * vec4(position, 1.0); vI = vec3(info.x, info.z, info.w);
          // Le gocce brillano in controluce.
          vGlow = 0.35 + 2.2 * pow(max(0.0, dot(normalize(position - cameraPosition), uSunDir)), 6.0);
          gl_Position = projectionMatrix * mv; gl_PointSize = clamp(info.y * uScale / -mv.z, 0.0, 220.0);
        }`,
      fragmentShader: /* glsl */ `varying vec3 vI; varying float vGlow; uniform vec3 uLight, uSunLight; uniform sampler2D uMap;
        void main() {
          float c = cos(vI.z), s = sin(vI.z); vec2 p = mat2(c, s, -s, c) * (gl_PointCoord - 0.5);
          if (max(abs(p.x), abs(p.y)) > 0.49) discard;
          vec2 cell = vec2(mod(vI.y, 2.0), floor(vI.y / 2.0));
          float a = texture2D(uMap, (p + 0.5 + cell) * 0.5).a * vI.x * smoothstep(0.5, 0.34, length(p));
          if (a < 0.004) discard;
          gl_FragColor = vec4(uLight * 0.27 + uSunLight * 0.22 * vGlow, min(a, 0.95));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.points.frustumCulled = false; this.points.renderOrder = 3;
    scene.add(this.points);
  }
  #spawn(boat, y, along, across, out, up, size, life, mist = false) {
    const [fx, fz] = headingVec(boat.heading), k = boat.sog * 0.514444;
    const d = this.drops[this.next]; this.next = (this.next + 1) % MAX_DROPS;
    const side = Math.sign(across) || 1, r = () => Math.random() - 0.5;
    // «across» positivo = dritta.
    d.x = boat.x + fx * along - fz * across + r() * 0.35; d.z = boat.z + fz * along + fx * across + r() * 0.35; d.y = y + Math.random() * 0.12;
    d.vx = fx * k * 0.62 - fz * side * out + r() * 1.3; d.vz = fz * k * 0.62 + fx * side * out + r() * 1.3; d.vy = up * (0.45 + Math.random() * 0.85);
    d.life = d.max = life * (0.6 + Math.random() * 0.7); d.s = size * (0.5 + Math.random()); d.kind = (mist ? 2 : 0) + (Math.random() < 0.5 ? 1 : 0); d.turn = Math.random() * 6.28;
  }
  #emit(x, y, z, vx, vy, vz, size, life, mist) {
    const d = this.drops[this.next]; this.next = (this.next + 1) % MAX_DROPS;
    Object.assign(d, { x, y, z, vx, vy, vz, life, max: life, s: size, kind: (mist ? 2 : 0) + (Math.random() < 0.5 ? 1 : 0), turn: Math.random() * 6.28 });
  }
  /** Colonna d'acqua nel punto di un urto. */
  splash(x, y, z, force) {
    for (let i = 0, n = Math.round(30 + 90 * force); i < n; i++) {
      const a = Math.random() * 6.28, out = Math.random() * (0.8 + 2.4 * force);
      this.#emit(x + Math.cos(a) * 0.4, y + 0.1, z + Math.sin(a) * 0.4, Math.cos(a) * out, 1 + Math.random() * (1.5 + 3.8 * force), Math.sin(a) * out, 0.25 + Math.random() * 0.45, 0.7 + Math.random() * 0.7, Math.random() < 0.25);
    }
  }
  /** Acqua che salta dalla falchetta immersa. rail = [x, y, z, forza, lato] in coordinate di scena. */
  rail(rail, boat, dt) {
    const [fx, fz] = headingVec(boat.heading), k = boat.sog * 0.514444;
    for (const [x, y, z, f, side] of rail) if (Math.random() < dt * (4 + k * 5) * f) {
      const out = -side * (0.4 + Math.random() * 1.4); // sinistra della barca = -dritta
      this.#emit(x + origin.x, y + 0.08, z + origin.z, fx * k * 0.5 - fz * out, 0.6 + Math.random() * (0.8 + k * 0.22), fz * k * 0.5 + fx * out, 0.25 + Math.random() * 0.4, 0.6 + Math.random() * 0.4, Math.random() < 0.2);
    }
  }
  burst(boat, y, force) {
    const n = Math.round(190 * force);
    for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1, along = 2.2 + Math.random() * 3.2, beam = 2.1 * Math.sqrt(Math.max(0.02, 1 - (along / 6) ** 2.4));
      this.#spawn(boat, y + 0.15, along, s * beam, 2 + Math.random() * 4 * force, (2 + Math.random() * 3.4) * force + 0.8, 0.5 + Math.random() * 0.5, 1.2, Math.random() < 0.28);
    }
  }
  update(boat, y, windVec, dt, light, viewport, sunDir, deck = null) {
    const u = this.uniforms;
    u.uScale.value = viewport * 1.3; u.uLight.value.copy(light.sky); u.uSunLight.value.copy(light.sun); u.uSunDir.value.copy(sunDir);
    const v = boat.speed, lee = -Math.sign(boat.awa || 1); // lato sottovento, dove lo scafo affonda
    this.carry += dt * (Math.max(0, v - 4.5) ** 1.5) * 9;
    while (this.carry > 1) {
      this.carry--;
      const side = Math.random() < 0.68 ? lee : -lee, pick = Math.random();
      if (v > 11 && pick < 0.4) this.#spawn(boat, y + 0.05, -6.1, side * Math.random() * 1.9, 0.7, 0.9 + v * 0.07, 0.35 + v * 0.018, 0.7, Math.random() < 0.4);
      else {
        const along = 4.6 - Math.random() ** 1.4 * 5.5, beam = 2.2 * Math.sqrt(Math.max(0.03, 1 - Math.max(0, along / 6) ** 2.4));
        this.#spawn(boat, y + 0.05, along, side * (beam + 0.1), 0.7 + v * 0.11, 0.5 + v * 0.085, 0.16 + v * 0.016, 0.55, Math.random() < 0.18);
      }
    }
    const p = this.position.array, info = this.info.array;
    this.drops.forEach((d, i) => {
      if (d.life > 0) {
        const mist = d.kind > 1, drag = mist ? 2.6 : 0.9;
        d.life -= dt; d.vy -= (mist ? 2.4 : 9.2) * dt;
        const eddy = mist ? 1 + Math.sin(i * 7.7) * 0.55 : 1; // la nebbia si sfilaccia invece di viaggiare in blocco
        d.vx += (windVec.x * 0.7 * eddy - d.vx) * dt * drag; d.vz += (windVec.y * 0.7 * eddy - d.vz) * dt * drag;
        d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
        // La goccia che cade a bordo si ferma lì e bagna la coperta.
        if (deck && d.vy < 0 && d.y < y + 3.4 && Math.abs(d.x - boat.x) < 7 && Math.abs(d.z - boat.z) < 7 && deck.catch(d.x - origin.x, d.y, d.z - origin.z, d.s)) d.life = 0;
      }
      const a = Math.max(0, d.life / d.max);
      p[i * 3] = d.x - origin.x; p[i * 3 + 1] = a ? d.y : -99; p[i * 3 + 2] = d.z - origin.z;
      info[i * 4] = (d.kind > 1 ? 0.20 : 1) * Math.min(1, a * 2.2); info[i * 4 + 1] = d.s * (d.kind > 1 ? 2 : 1) * (2.4 - a * 1.4); info[i * 4 + 2] = d.kind; info[i * 4 + 3] = d.turn;
    });
    this.position.needsUpdate = this.info.needsUpdate = true;
  }
}

/**
 * Veli di raffica: sottili strie d'aria umida che corrono basse sull'acqua solo dentro le celle di
 * rinforzo. Fanno vedere il fronte che arriva e la direzione in cui gira il vento.
 */
export class GustWisps {
  constructor(scene) {
    this.n = 130; this.list = Array.from({ length: this.n }, () => ({ x: 0, z: 0, h: 0, t: 9, life: 0, len: 5, a: 0, dx: 0, dz: 1 }));
    const corner = new Float32Array(this.n * 4 * 2), index = [];
    for (let i = 0; i < this.n; i++) { corner.set([0, -1, 0, 1, 1, 1, 1, -1], i * 8); index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }
    const g = new THREE.BufferGeometry(), dynamic = (size) => new THREE.BufferAttribute(new Float32Array(this.n * 4 * size), size).setUsage(THREE.DynamicDrawUsage);
    this.position = dynamic(3); this.info = dynamic(4);
    g.setAttribute('position', this.position); g.setAttribute('info', this.info); g.setAttribute('corner', new THREE.BufferAttribute(corner, 2)); g.setIndex(index);
    this.uniforms = { uLight: { value: new THREE.Color() } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: /* glsl */ `attribute vec4 info; attribute vec2 corner; varying vec2 vC; varying float vA;
        void main() {
          vec3 dir = vec3(info.x, 0.0, info.y), p = position + dir * corner.x * info.z;
          vec3 side = normalize(cross(dir, cameraPosition - p)); float d = distance(p, cameraPosition);
          vC = corner; vA = info.w * smoothstep(3.0, 14.0, d) * (1.0 - smoothstep(170.0, 260.0, d));
          gl_Position = projectionMatrix * viewMatrix * vec4(p + side * corner.y * (0.22 + info.z * 0.05 + d * 0.0012), 1.0);
        }`,
      fragmentShader: /* glsl */ `varying vec2 vC; varying float vA; uniform vec3 uLight;
        void main() { float a = vA * smoothstep(0.0, 0.5, vC.x) * smoothstep(1.0, 0.5, vC.x) * pow(1.0 - vC.y * vC.y, 2.0); gl_FragColor = vec4(uLight, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 3; scene.add(this.mesh);
  }
  update(world, dt, light) {
    const { wind, player: b, sea } = world, p = this.position.array, info = this.info.array, spread = clamp((wind.gust - wind.tws) / 5, 0, 1);
    this.uniforms.uLight.value.copy(light.sun).multiplyScalar(0.43).add(light.sky).multiplyScalar(0.30);
    this.list.forEach((w, i) => {
      w.t += dt;
      if (w.t > w.life && dt > 0) {
        // Cerca un punto dentro una raffica, con più prove sopravento dove si guarda arrivare.
        const [ux, uz] = headingVec(wind.twd); w.a = 0; w.t = 0; w.life = 0.4 + Math.random() * 0.5;
        for (let k = 0; k < 3; k++) {
          const along = -50 + Math.random() * 230, across = (Math.random() - 0.5) * 220, x = b.x + ux * along - uz * across, z = b.z + uz * along + ux * across, air = wind.at(x, z);
          const g = clamp((air.gust - 0.22) / 0.45, 0, 1) * spread;
          if (g < 0.05) continue;
          const [dx, dz] = headingVec(air.twd + 180), v = air.tws * 0.514444;
          Object.assign(w, { x, z, dx, dz, v, h: 0.35 + Math.random() ** 2 * 2.4, len: 7 + v * 1.6 * Math.random(), life: 1.3 + Math.random() * 1.2, a: g * clamp(air.tws / 16, 0.4, 1.5) * 0.15 });
          break;
        }
      }
      if (w.a) { w.x += w.dx * w.v * dt; w.z += w.dz * w.v * dt; }
      const f = w.a ? w.a * Math.sin(Math.PI * clamp(w.t / w.life, 0, 1)) : 0, y = f > 0.004 ? Math.max(0, sea.displacement(w.x, w.z).y) + w.h : -50;
      for (let c = 0; c < 4; c++) { const k = i * 4 + c; p[k * 3] = w.x - origin.x; p[k * 3 + 1] = y; p[k * 3 + 2] = w.z - origin.z; info[k * 4] = w.dx; info[k * 4 + 1] = w.dz; info[k * 4 + 2] = w.len; info[k * 4 + 3] = f; }
    });
    this.position.needsUpdate = this.info.needsUpdate = true;
  }
}

/** Filetti di vento apparente attorno alle vele: aiuto visivo, non una simulazione fluidodinamica. */
export class WindFlow {
  constructor(parent) {
    this.n = 90;
    this.lanes = Array.from({ length: this.n }, (_, i) => ({ y: 2.2 + ((i * 0.618) % 1) * 15, lane: ((i * 0.377) % 1) * 2 - 1, t: Math.random() }));
    this.position = new THREE.BufferAttribute(new Float32Array(this.n * 12 * 3), 3).setUsage(THREE.DynamicDrawUsage);
    const g = new THREE.BufferGeometry().setAttribute('position', this.position);
    this.lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xbff4ff, transparent: true, opacity: 0.6, depthWrite: false }));
    this.lines.frustumCulled = false; this.lines.visible = false;
    parent.add(this.lines);
  }
  set visible(v) { this.lines.visible = v; }
  get visible() { return this.lines.visible; }
  update(boat, dt) {
    if (!this.visible) return;
    // Direzione in cui va l'aria, in assi barca (prua +Z, sinistra +X).
    const a = rad(boat.awa), dx = Math.sin(a), dz = -Math.cos(a), lee = Math.sign(boat.awa || 1);
    const chord = rad(clamp(boat.mainSheet, 4, 80)), cx = Math.sin(chord) * lee, cz = -Math.cos(chord);
    const p = this.position.array, span = 18;
    let k = 0;
    for (const l of this.lanes) {
      l.t = (l.t + (dt * boat.aws * 0.514444) / span) % 1;
      const at = (t) => {
        const s = (t - 0.5) * span, side = l.lane * 5.5;
        let x = dx * s + dz * side, z = dz * s - dx * side;
        const reach = Math.max(0, 1 - Math.hypot(x, z + 1) / 5.5), slide = reach * 2.4;
        x += (cx - dx) * slide * t * 1.3; z += (cz - dz) * slide * t * 1.3;
        return [x, l.y, z];
      };
      for (let i = 0; i < 6; i++) {
        const t0 = l.t + i * 0.012, t1 = t0 + 0.012;
        p.set(at(t0), k); p.set(at(t1), k + 3); k += 6;
      }
    }
    this.position.needsUpdate = true;
  }
}
