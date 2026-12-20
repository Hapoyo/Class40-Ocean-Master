/** Boe, barca comitato, linea di partenza e waypoint. */
import * as THREE from 'three';
import { MIRROR_LAYER } from './mirror.js';
import { origin } from './space.js';

function label(text, background = '#f0c22e', color = '#14202a') {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = background; g.fillRect(0, 0, 256, 128);
  g.fillStyle = color; g.font = '700 92px "Barlow Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 64, 68); g.fillText(text, 192, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buoy(text, color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.4, 2.9, 28, 1), [
    new THREE.MeshStandardMaterial({ map: label(text, color), roughness: 0.55 }), new THREE.MeshStandardMaterial({ color, roughness: 0.55 }), new THREE.MeshStandardMaterial({ color, roughness: 0.55 })]);
  body.position.y = 1.15; body.castShadow = true;
  const skirt = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.28, 10, 28), new THREE.MeshStandardMaterial({ color: 0x1c262e, roughness: 0.7 }));
  skirt.rotation.x = Math.PI / 2; skirt.position.y = 0.05;
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe9a0 }));
  lamp.position.y = 2.8;
  g.add(body, skirt, lamp);
  return g;
}

function committeeBoat() {
  const g = new THREE.Group();
  const std = (color, roughness = 0.5) => new THREE.MeshStandardMaterial({ color, roughness });
  const shape = new THREE.Shape();
  shape.moveTo(-1.5, -4.6); shape.lineTo(1.5, -4.6); shape.lineTo(1.6, 1.2); shape.quadraticCurveTo(1.3, 3.9, 0, 5); shape.quadraticCurveTo(-1.3, 3.9, -1.6, 1.2);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.5, bevelEnabled: false }), std(0xf3f4f2, 0.35));
  hull.rotation.x = -Math.PI / 2; hull.position.y = -0.45;
  const stripe = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: false }), std(0x1d5c86));
  stripe.rotation.x = -Math.PI / 2; stripe.position.y = 0.62; stripe.scale.set(1.012, 1.008, 1);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 2.9), std(0xf8f8f6, 0.4)); cabin.position.set(0, 1.7, -0.3);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.55, 2.94), std(0x14222c, 0.1)); glass.position.set(0, 1.9, -0.3);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 5, 8), std(0xc8ced0)); mast.position.set(0, 4.6, -1);
  g.add(hull, stripe, cabin, glass, mast);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1, 8, 1), new THREE.MeshStandardMaterial({ color: 0xe8743b, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.geometry.translate(0.75, 0, 0); flag.position.set(0, 6.4, -1);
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
      course.marks.forEach((m, i) => add(buoy(String(i + 1), '#f07a2a'), race.floats[i]));
      const [pinBody, boatBody] = race.floats.slice(-2);
      add(buoy('P', '#f0c22e'), pinBody).userData.size = 0.8;
      this.committee = add(committeeBoat(), boatBody);
      const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3, 6), new THREE.MeshStandardMaterial({ color: 0xc8ced0, roughness: 0.4 }));
      yard.rotation.z = Math.PI / 2; yard.position.set(0, 5.7, -1); this.committee.add(yard);
      this.signals = [[CLASS_FLAG, 1.35, race.signals[0].at, 0], [P_FLAG, -1.35, race.signals[1].at, race.signals[2].at]].map(([draw, x, up, down]) => { const flag = signalFlag(draw); flag.position.set(x, 2.2, -1); flag.visible = false; this.committee.add(flag); return { flag, up, down }; });
      const { pin, committee } = course.line;
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(61 * 3), 3));
      this.line = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffd76a, transparent: true, opacity: 0.85 }));
      this.line.frustumCulled = false; this.lineEnds = [pin, committee];
      this.group.add(this.line);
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
      const [a, b] = this.lineEnds, q = this.line.geometry.attributes.position;
      for (let i = 0; i < 60; i++) {
        const f2 = (Math.floor(i / 2) + (i % 2 ? 0.6 : 0)) / 30, x = a.x + (b.x - a.x) * f2, z = a.z + (b.z - a.z) * f2;
        q.setXYZ(i, x - origin.x, world.sea.heightAt(x, z) + 0.15, z - origin.z);
      }
      q.setXYZ(60, 0, -50, 0); q.needsUpdate = true;
      this.line.geometry.setDrawRange(0, 60);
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
