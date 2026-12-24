/** Boe, barca comitato, linee di partenza e d'arrivo, waypoint. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { MIRROR_LAYER } from './mirror.js';
import { origin } from './space.js';

/** Colora una geometria nei vertici, così pezzi diversi diventano una mesh sola. */
const tint = (g, color, at = null, turn = null) => {
  const c = new THREE.Color(color), out = g.index ? g.toNonIndexed() : g, n = out.attributes.position.count, colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3)); out.deleteAttribute('uv');
  if (turn) out.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...turn)));
  if (at) out.translate(...at);
  return out;
};
const solid = (parts, roughness = 0.45) => { const m = new THREE.Mesh(mergeGeometries(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness })); m.castShadow = m.receiveShadow = true; return m; };
const pipe = (points, r, sides = 6) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.12), points.length * 5, r, sides);

/** Telo gonfiato: colore, numero, cuciture e pieghe attorno alle valvole. */
function label(text, background = '#f0c22e', color = '#14202a') {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d'), base = new THREE.Color(background), tone = (f) => `#${base.clone().multiplyScalar(f).getHexString()}`;
  g.fillStyle = background; g.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 8; i++) {
    const x = i * 128, f = g.createLinearGradient(x - 26, 0, x + 26, 0);
    f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.5, 'rgba(0,0,0,.20)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = f; g.fillRect(x - 26, 0, 52, 256); g.fillStyle = tone(0.62); g.fillRect(x - 1.5, 0, 3, 256);
  }
  g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(0, 26, 1024, 12); g.fillRect(0, 218, 1024, 12);
  // Riga d'acqua: alghe e sale scuriscono il fondo.
  const w = g.createLinearGradient(0, 180, 0, 256); w.addColorStop(0, 'rgba(40,52,30,0)'); w.addColorStop(1, 'rgba(40,52,30,.55)'); g.fillStyle = w; g.fillRect(0, 180, 1024, 76);
  g.fillStyle = color; g.font = '700 150px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 4; i++) { g.save(); g.translate(128 + i * 256, 122); g.scale(1.45, 1); g.fillText(text, 0, 0); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Boa gonfiabile da regata: corpo bombato, fettucce con maniglie, salsicciotto alla base, cima d'ormeggio. */
function buoy(text, color) {
  const g = new THREE.Group(), profile = [[1.30, -0.35], [1.40, -0.15], [1.43, 0.35], [1.38, 1.1], [1.30, 1.85], [1.20, 2.35], [1.02, 2.58]].map(([r, y]) => new THREE.Vector2(r, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 32), new THREE.MeshStandardMaterial({ map: label(text, color), roughness: 0.38 }));
  body.castShadow = body.receiveShadow = true;
  const dark = '#1c262e', shade = `#${new THREE.Color(color).multiplyScalar(0.8).getHexString()}`, parts = [
    tint(new THREE.LatheGeometry([[1.02, 2.58], [0.72, 2.66], [0, 2.68]].map(([r, y]) => new THREE.Vector2(r, y)), 32), shade),
    tint(new THREE.TorusGeometry(1.42, 0.22, 10, 36), dark, [0, 0.02, 0], [Math.PI / 2, 0, 0]),
    tint(new THREE.CylinderGeometry(0.05, 0.07, 0.42, 10), '#e8ecec', [0, 2.86, 0]), tint(new THREE.SphereGeometry(0.13, 12, 8), '#ffe9a0', [0, 3.12, 0]),
    tint(pipe([[0.9, -0.1, 0.9], [1.0, -0.9, 1.1], [1.1, -2.2, 1.4]], 0.022), '#c9c3a8'),
  ];
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4, at = (r, y, d = 0) => [Math.sin(a + d) * r, y, Math.cos(a + d) * r];
    parts.push(tint(pipe([at(1.44, 0.10), at(1.435, 0.35), at(1.40, 0.8), at(1.385, 1.1), at(1.345, 1.5), at(1.305, 1.85), at(1.255, 2.1), at(1.205, 2.35), at(1.03, 2.60), at(0.6, 2.69)], 0.028, 5), dark), tint(pipe([at(1.37, 1.30), at(1.50, 1.36), at(1.50, 1.62), at(1.33, 1.70)], 0.026, 6), dark));
  }
  g.add(body, solid(parts, 0.6));
  return g;
}

/** Barca comitato: scafo a spigolo con cavallino, tuga vetrata, battagliole, parabordi, due fuoribordo. */
function committeeBoat() {
  const g = new THREE.Group(), WHITE = '#f3f4f2', BLUE = '#1d5c86', DARK = '#14222c', STEEL = '#cfd5d7', GREY = '#8d979c';
  const zs = Array.from({ length: 19 }, (_, i) => -4.6 + (9.8 * i) / 18), fore = (z) => Math.max(0, (z - 0.4) / 4.8);
  const half = (z) => 1.62 * Math.sqrt(Math.max(0, 1 - fore(z) ** 2.3)), sheer = (z) => 0.98 + 0.62 * Math.max(0, (z + 2.5) / 7.7) ** 1.7, chine = (z) => 0.06 + 0.72 * fore(z) ** 1.8, keel = (z) => -0.52 + 1.25 * fore(z) ** 3;
  /** Superficie fra due linee dello scafo, per i due lati. */
  const skin = (a, b, color) => [1, -1].map((s) => {
    const p = [], quad = (A, B, C, D) => (s < 0 ? p.push(...A, ...B, ...C, ...B, ...D, ...C) : p.push(...A, ...C, ...B, ...B, ...C, ...D));
    for (let i = 0; i < zs.length - 1; i++) { const [u, v] = [zs[i], zs[i + 1]].map((z) => [a(z), b(z)].map(([x, y]) => [s * x, y, z])); quad(u[0], v[0], u[1], v[1]); }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); m.computeVertexNormals(); return tint(m, color);
  });
  const edge = (z, up = 0, out = 0) => [half(z) + out, sheer(z) + up], box = (w, h, d, color, at, turn) => tint(new THREE.BoxGeometry(w, h, d), color, at, turn);
  const parts = [
    ...skin((z) => [0, keel(z)], (z) => [half(z) * 0.90, chine(z)], '#22303a'), ...skin((z) => [half(z) * 0.90, chine(z)], (z) => [half(z) * 0.985, sheer(z) - 0.30], WHITE),
    ...skin((z) => [half(z) * 0.985, sheer(z) - 0.30], (z) => [half(z) * 0.995, sheer(z) - 0.12], BLUE), ...skin((z) => [half(z) * 0.995, sheer(z) - 0.12], (z) => edge(z), WHITE),
    ...skin((z) => edge(z), (z) => [0, sheer(z) + 0.05], '#b4bbba'), box(3.1, 1.3, 0.05, '#e3e6e4', [0, 0.36, -4.6]), box(3.12, 0.18, 0.06, BLUE, [0, 0.77, -4.6]), box(1.9, 0.03, 2.3, '#a9b2b4', [0, 1.06, -3.1]),
  ];
  // Tuga con parabrezza inclinato e vetri fra i montanti.
  const cabin = new THREE.Shape([[-1.9, 0], [1.9, 0], [1.55, 0.55], [0.75, 1.48], [-1.8, 1.48]].map(([z, y]) => new THREE.Vector2(z, y)));
  parts.push(tint(new THREE.ExtrudeGeometry(cabin, { depth: 2.0, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }).translate(0, 0, -1.0), WHITE, [0, 1.02, 0.1], [0, -Math.PI / 2, 0]));
  for (const s of [1, -1]) for (const [z, w] of [[-1.05, 1.0], [0.08, 1.0]]) parts.push(box(0.02, 0.56, w, DARK, [s * 1.057, 2.05, z]));
  parts.push(box(1.80, 1.02, 0.02, DARK, [0, 2.03, 1.315], [-0.71, 0, 0]), box(2.35, 0.07, 3.1, WHITE, [0, 2.60, -0.42]), box(0.62, 1.22, 0.03, DARK, [0.45, 1.72, -1.77]), box(0.70, 0.50, 0.03, DARK, [-0.45, 2.06, -1.77]), box(0.05, 1.05, 0.06, WHITE, [0, 2.03, 1.33], [-0.71, 0, 0]));
  // Archetto con radar, antenne e faro.
  parts.push(tint(pipe([[1.0, 2.6, -1.7], [0.95, 3.35, -1.85], [0, 3.45, -1.88], [-0.95, 3.35, -1.85], [-1.0, 2.6, -1.7]], 0.045, 8), STEEL), tint(new THREE.CylinderGeometry(0.30, 0.32, 0.20, 18), WHITE, [0, 3.58, -1.88]), tint(new THREE.CylinderGeometry(0.012, 0.018, 2.4, 6), WHITE, [0.8, 4.5, -1.85], [0.08, 0, 0]),
    tint(new THREE.CylinderGeometry(0.035, 0.05, 5.4, 8), STEEL, [0, 4.4, -1]), tint(new THREE.CylinderGeometry(0.025, 0.025, 3, 6), STEEL, [0, 5.7, -1], [0, 0, Math.PI / 2]));
  // Battagliola e pulpito.
  for (const s of [1, -1]) {
    const line = (h) => [-0.4, 0.8, 2.0, 3.1, 4.1].map((z) => [s * (half(z) - 0.10), sheer(z) + h, z]);
    for (const h of [0.35, 0.68]) parts.push(tint(pipe([...line(h), [s * 0.10, sheer(4.95) + h, 4.95]], 0.018), STEEL));
    for (const [x, y, z] of line(0)) parts.push(tint(new THREE.CylinderGeometry(0.016, 0.016, 0.68, 6), STEEL, [x, y + 0.34, z]));
    for (const z of [-2.9, -0.8, 1.2]) parts.push(tint(new THREE.CapsuleGeometry(0.115, 0.42, 4, 10), '#24415a', [s * (half(z) + 0.11), 0.66, z]), tint(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 4), WHITE, [s * (half(z) + 0.04), 1.08, z]));
    parts.push(box(0.34, 0.62, 0.50, '#20282e', [s * 0.42, 1.16, -4.95]), box(0.36, 0.10, 0.44, GREY, [s * 0.42, 1.50, -4.95]), box(0.12, 1.1, 0.24, '#20282e', [s * 0.42, 0.35, -4.95]));
  }
  parts.push(tint(new THREE.TorusGeometry(0.27, 0.075, 8, 20), '#e8743b', [1.10, 1.45, -1.55], [0, Math.PI / 2, 0]), box(1.7, 0.42, 0.5, '#eceeeb', [0, 1.25, -4.1]), box(0.7, 0.6, 0.5, WHITE, [0, 1.3, -2.15]));
  g.add(solid(parts, 0.42));
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1, 8, 1), new THREE.MeshStandardMaterial({ color: 0xe8743b, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.geometry.translate(0.75, 0, 0); flag.position.set(0, 6.5, -1);
  g.add(flag); g.userData.flag = flag;
  return g;
}

/** Bandiere della partenza: il 40 su bianco per la classe, quadrato bianco su blu per la P. */
function signalFlag(draw) {
  const c = document.createElement('canvas'); c.width = 192; c.height = 128;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2, 8, 1), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }));
  m.geometry.translate(0.9, 0, 0); m.castShadow = true;
  return m;
}
const CLASS_FLAG = (g) => { g.fillStyle = '#f5f6f4'; g.fillRect(0, 0, 192, 128); g.fillStyle = '#14324a'; g.fillRect(0, 0, 192, 14); g.fillRect(0, 114, 192, 14); g.font = '700 92px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('40', 96, 68); };
const P_FLAG = (g) => { g.fillStyle = '#1746a0'; g.fillRect(0, 0, 192, 128); g.fillStyle = '#f5f6f4'; g.fillRect(62, 40, 68, 48); };

export class CourseView {
  constructor(scene, race) {
    const { course, free } = race;
    this.group = new THREE.Group(); scene.add(this.group); this.scene = scene;
    this.items = [];
    this.q = new THREE.Quaternion(); this.axis = new THREE.Vector3();
    const add = (object, body) => {
      object.traverse((o) => o.layers.enable(MIRROR_LAYER));
      object.userData.size = 1;
      this.group.add(object); this.items.push({ object, body });
      return object;
    };
    if (!free) {
      course.buoys.forEach((m, i) => add(buoy(String(i + 1), '#f07a2a'), race.floats[i]));
      course.finish.buoys?.forEach((m, i) => { add(buoy('A', '#2f9e6b'), race.floats[course.buoys.length + i]).userData.size = 0.8; });
      const [pinBody, boatBody] = race.floats.slice(-2);
      add(buoy('P', '#f0c22e'), pinBody).userData.size = 0.8;
      this.committee = add(committeeBoat(), boatBody);
      this.signals = [[CLASS_FLAG, 1.35, race.signals[0].at, 0], [P_FLAG, -1.35, race.signals[1].at, race.signals[2].at]].map(([draw, x, up, down]) => { const flag = signalFlag(draw); flag.position.set(x, 2.2, -1); flag.visible = false; this.committee.add(flag); return { flag, up, down }; });
      const { pin, committee } = course.line;
      this.lines = [[pin, committee], course.finish.buoys].filter(Boolean).map((ends) => {
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(60 * 3), 3));
        const mesh = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffd76a, transparent: true, opacity: 0.85 }));
        mesh.frustumCulled = false; this.group.add(mesh);
        return { mesh, ends };
      });
    }
    this.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.8, 60, 12, 1, true), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uColor: { value: new THREE.Color(0xffc069) } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'varying vec2 vUv; uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 0.34 * (1.0 - vUv.y)); }',
    }));
    this.beam.renderOrder = 4; scene.add(this.beam);
  }
  update(world, goal, windHeading, time) {
    for (const { object, body: f } of this.items) {
      object.position.set(f.x - origin.x, f.y, f.z - origin.z);
      const lean = Math.hypot(f.tiltX, f.tiltZ), heading = f.heavy ? Math.PI - (windHeading * Math.PI) / 180 : 0;
      object.quaternion.setFromAxisAngle(this.axis.set(f.tiltZ / (lean || 1), 0, -f.tiltX / (lean || 1)), lean).multiply(this.q.setFromAxisAngle(this.axis.set(0, 1, 0), heading - f.yaw));
      // La plastica gonfia si schiaccia e vibra quando prende un colpo.
      const squash = f.heavy ? 0 : f.knock * 0.10 * Math.cos(time * 17), k = object.userData.size;
      object.scale.set(k * (1 + squash), k * (1 - squash * 0.8), k * (1 - squash * 0.4));
    }
    if (this.committee) {
      const f = this.committee.userData.flag, p = f.geometry.attributes.position;
      f.rotation.y = Math.PI / 2;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 3 - time * 9) * 0.12 * p.getX(i));
      p.needsUpdate = true;
      const left = -world.race.clock;
      for (const s of this.signals) {
        const on = left <= s.up && left > s.down; s.h = (s.h ?? (on ? 1 : 0)); s.h += ((on ? 1 : 0) - s.h) * 0.06;
        s.flag.visible = s.h > 0.02; if (!s.flag.visible) continue;
        s.flag.position.y = 2.2 + 2.8 * s.h; s.flag.rotation.y = Math.PI / 2;
        const v = s.flag.geometry.attributes.position; for (let i = 0; i < v.count; i++) v.setZ(i, Math.sin(v.getX(i) * 2.8 - time * 8 + s.up) * 0.13 * v.getX(i)); v.needsUpdate = true;
      }
      for (const { mesh, ends: [a, b] } of this.lines) {
        // Lontano dalla barca il tratteggio non si vede: non serve seguire le onde.
        mesh.visible = Math.hypot((a.x + b.x) / 2 - origin.x, (a.z + b.z) / 2 - origin.z) < 1500;
        if (!mesh.visible) continue;
        const q = mesh.geometry.attributes.position;
        for (let i = 0; i < 60; i++) {
          const f2 = (Math.floor(i / 2) + (i % 2 ? 0.6 : 0)) / 30, x = a.x + (b.x - a.x) * f2, z = a.z + (b.z - a.z) * f2;
          q.setXYZ(i, x - origin.x, world.sea.heightAt(x, z) + 0.15, z - origin.z);
        }
        q.needsUpdate = true;
      }
    }
    this.beam.visible = !!goal;
    if (goal) this.beam.position.set(goal.x - origin.x, 30, goal.z - origin.z);
  }
  dispose() {
    this.scene.remove(this.group, this.beam);
    this.group.traverse((o) => { o.geometry?.dispose(); [].concat(o.material ?? []).forEach((m) => { m.map?.dispose(); m.dispose(); }); });
    this.beam.geometry.dispose(); this.beam.material.dispose();
  }
}
