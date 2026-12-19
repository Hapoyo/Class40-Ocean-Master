/** Barca visibile: modello GLB, livrea, vele, timoniere, luci di via e assetto. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import modelUrl from '../assets/class40.glb?url';
import { clamp, rad } from '../core/math.js';
import { DeckWater } from './deckwater.js';
import { dress } from './materials.js';
import { MIRROR_LAYER } from './mirror.js';
import { SailSet } from './sails.js';
import { origin } from './space.js';

const REQUIRED = ['BASE', 'DETAIL', 'BOOM', 'RUDDER_PORT', 'RUDDER_STARBOARD', 'BASE_HULL', 'HELM', 'CREW', 'DISPLAY'];

async function fetchModel(url) {
  if (url.startsWith('data:')) return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0)).buffer;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Modello 3D non trovato (HTTP ${response.status}).`);
  return response.arrayBuffer();
}

/** Carica e verifica il modello: nodi richiesti e misure entro la stazza. */
export async function loadModel(url = modelUrl) {
  const gltf = await new GLTFLoader().parseAsync(await fetchModel(url), '');
  const model = gltf.scene;
  const missing = REQUIRED.filter((n) => !model.getObjectByName(n));
  if (missing.length) throw new Error(`Modello 3D incompleto: mancano ${missing.join(', ')}.`);
  const size = new THREE.Box3().setFromObject(model.getObjectByName('BASE_HULL')).getSize(new THREE.Vector3());
  if (Math.abs(size.z - 12.19) > 0.1 || size.x > 4.55) throw new Error(`Scafo fuori misura: ${size.z.toFixed(2)} × ${size.x.toFixed(2)} m.`);
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    // Geometrie e materiali sono condivisi da tutte le barche.
    if (!o.material.userData.shared) dress(o.material);
    o.geometry.userData.shared = o.material.userData.shared = true;
    if (o.material.name === 'wire' || o.material.name === 'glass') o.receiveShadow = false;
  });
  return model;
}

/** Livrea: metà alta della texture = fianco sinistro, metà bassa = fianco dritto. */
function hullTexture({ color, name, number, width = 2048 }) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = width / 2;
  const g = canvas.getContext('2d'), k = width / 2048, h = 512;
  const base = new THREE.Color(color), css = (c) => `#${c.getHexString()}`;
  g.scale(k, k);
  for (const portSide of [true, false]) {
    g.save();
    g.translate(0, portSide ? 0 : h);
    g.beginPath(); g.rect(0, 0, 2048, h); g.clip();
    const y = (m) => h - ((m + 0.5) / 2) * h; // quota in metri -> pixel
    g.fillStyle = '#f1f1ed'; g.fillRect(0, 0, 2048, h);
    g.fillStyle = css(base);
    g.beginPath(); g.moveTo(0, y(0.2)); g.lineTo(0, y(1.6)); g.lineTo(560, y(1.6)); g.lineTo(900, y(0.2)); g.fill();
    g.globalAlpha = 0.45;
    g.beginPath(); g.moveTo(930, y(0.2)); g.lineTo(590, y(1.6)); g.lineTo(640, y(1.6)); g.lineTo(980, y(0.2)); g.fill();
    g.globalAlpha = 1;
    g.fillStyle = css(base.clone().multiplyScalar(0.55)); g.fillRect(1900, 0, 148, h);
    g.fillStyle = '#20262c'; g.fillRect(0, y(0.16), 2048, y(0.10) - y(0.16));
    g.fillStyle = '#39424a'; g.fillRect(0, y(0.10), 2048, h);
    const text = (label, x, size, fill, spacing) => {
      g.save(); g.translate(x, y(0.72));
      // Sul fianco sinistro la poppa è a sinistra nella texture ma a destra per chi guarda.
      if (portSide) g.scale(-1, 1);
      g.fillStyle = fill; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 ${size}px "Barlow Condensed", Arial, sans-serif`;
      if ('letterSpacing' in g) g.letterSpacing = spacing;
      g.fillText(label, 0, 0); g.restore();
    };
    text(name.toUpperCase(), 1330, 108, '#1b242c', '10px');
    text(number, 330, 120, '#ffffff', '4px');
    g.restore();
  }
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
  // Il GLB ha v verso il basso: la metà alta della tela corrisponde a v < 0.5.
  return t;
}

/** Schermi in pozzetto: mostrano i dati veri della barca. */
class Displays {
  constructor(mesh) {
    this.canvas = document.createElement('canvas'); this.canvas.width = 768; this.canvas.height = 160;
    this.texture = new THREE.CanvasTexture(this.canvas); this.texture.colorSpace = THREE.SRGBColorSpace; this.texture.anisotropy = 4;
    this.panels = new THREE.Group(); this.timer = 0;
    for (let i = 0; i < 3; i++) {
      const g = new THREE.PlaneGeometry(0.256, 0.156), uv = g.attributes.uv;
      for (let k = 0; k < 4; k++) uv.setX(k, (i + uv.getX(k)) / 3);
      const p = new THREE.Mesh(g, Displays.material(this.texture));
      p.position.set(0.30 - i * 0.30, 0, -0.0225); p.rotation.y = Math.PI; this.panels.add(p);
    }
    mesh.add(this.panels);
  }
  static material(map) { return new THREE.MeshStandardMaterial({ color: 0x050708, emissive: 0xffffff, emissiveMap: map, roughness: 0.12 }); }
  update(boat, dt, night) {
    this.panels.children.forEach((p) => { p.material.emissiveIntensity = night ? 0.22 : 1.1; });
    if ((this.timer -= dt) > 0) return;
    this.timer = 0.5;
    const g = this.canvas.getContext('2d'), it = (v, n) => v.toFixed(n).replace('.', ',');
    g.fillStyle = '#05080a'; g.fillRect(0, 0, 768, 160); g.textAlign = 'center';
    const s = boat.steady ?? boat;
    [['SOG', it(s.sog ?? boat.sog, 1), '#f2f6f7'], ['TWA', `${Math.round(Math.abs(s.twa ?? boat.twa))}°`, boat.twa > 0 ? '#4be08a' : '#ff6b5c'], ['TWS', it(s.tws ?? boat.tws ?? 0, 1), '#ffd479']].forEach(([label, value, color], i) => {
      g.fillStyle = '#8fa3ae'; g.font = '600 30px "Barlow Condensed", Arial, sans-serif'; g.fillText(label, 128 + i * 256, 34);
      g.fillStyle = color; g.font = '700 116px "Barlow Condensed", Arial, sans-serif'; g.fillText(value, 128 + i * 256, 140);
    });
    this.texture.needsUpdate = true;
  }
  dispose() { this.texture.dispose(); }
}

export class Yacht {
  constructor(scene, model, { color = 0xe8743b, name = 'Ocean Master', sail = 'ITA 40', player = false, detail = null } = {}) {
    this.player = player;
    this.root = new THREE.Group();
    this.root.rotation.order = 'YXZ'; // imbardata, poi beccheggio, poi sbandamento: assi della barca
    this.model = model.clone(true);
    this.water = player && detail ? new DeckWater(detail) : null;
    const soaked = new Map(); this.airs = [];
    this.root.add(this.model);
    const texture = hullTexture({ color, name, number: sail, width: player ? 2048 : 1024 });
    this.model.traverse((o) => {
      if (!o.isMesh) return;
      const key = o.material.name;
      // Sulla barca di chi gioca le superfici fisse si bagnano.
      const fixed = this.water && ['BASE', 'DETAIL'].includes(o.parent?.name) && key !== 'wire' && key !== 'glass';
      if (fixed && !['hull', 'accent', 'suit'].includes(key)) {
        if (!soaked.has(key)) { const m = dress(o.material.clone(), this.water.uniforms); m.userData.shared = false; soaked.set(key, m); }
        o.material = soaked.get(key);
      }
      if (key === 'hull' || key === 'accent' || key === 'suit') {
        o.material = dress(o.material.clone(), fixed ? this.water.uniforms : null);
        if (key === 'accent') this.airs.push(o.material.userData.air.uAir.value);
        o.material.userData.shared = false;
        if (key === 'hull') { o.material.map = texture; o.material.color.set(0xffffff); } else o.material.color.set(key === 'suit' ? (player ? 0xd9482b : 0x2f6f8f) : color);
      }
      if (!player && o.parent?.name === 'DETAIL') o.castShadow = false;
    });
    this.texture = texture;
    this.detail = this.model.getObjectByName('DETAIL');
    this.rudders = ['RUDDER_PORT', 'RUDDER_STARBOARD'].map((n) => this.model.getObjectByName(n));
    this.rudderRest = this.rudders.map((r) => r.quaternion.clone());
    this.sails = new SailSet(this.root, this.model.getObjectByName('BOOM'), { color: `#${new THREE.Color(color).getHexString()}`, number: sail, detail: player });
    this.helmsman = this.model.getObjectByName('HELM'); this.mate = this.model.getObjectByName('CREW');
    if (player) this.displays = new Displays(this.model.getObjectByName('DISPLAY'));
    this.helmSide = 1;
    this.bodies = [{ a: 0, b: 0, va: 0, vb: 0, k: 34 }, { a: 0, b: 0, va: 0, vb: 0, k: 22 }]; this.dip = 0; this.dipRate = 0; this.seen = { heel: 0, pitch: 0, speed: 0 };
    this.#makeLights();
    // Nel riflesso contano scafo, vele ed equipaggio: la ferramenta minuta non si distinguerebbe.
    this.root.traverse((o) => { if (o.parent !== this.detail) o.layers.enable(MIRROR_LAYER); });
    scene.add(this.root);
    this.scene = scene;
  }
  #makeLights() {
    const tex = Yacht.glow ??= (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 1, 32, 32, 31);
      r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    })();
    this.lights = new THREE.Group();
    const lamp = (color, x, y, z, s) => {
      const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      p.position.set(x, y, z); p.scale.setScalar(s); this.lights.add(p);
    };
    lamp(0xff3020, 0.2, 2.1, 6.0, 0.9);    // rosso a sinistra (+X)
    lamp(0x20ff70, -0.2, 2.1, 6.0, 0.9);   // verde a dritta
    lamp(0xffffff, 0, 1.75, -6.1, 0.9);    // coronamento
    if (this.player) {
      const glow = new THREE.PointLight(0xffb070, 1.6, 7, 1.8);
      glow.position.set(0, 2.1, -2.6); this.lights.add(glow);
      const deck = new THREE.PointLight(0xdfe8ff, 3.5, 14, 1.6);
      deck.position.set(0, 9, 1.2); this.lights.add(deck);
    }
    this.lights.visible = false;
    this.root.add(this.lights);
  }
  setNight(on) { this.lights.visible = on; }

  /**
   * Corpi dell'equipaggio come molle: accelerazioni di rollio, beccheggio e colpi li sbilanciano,
   * poi si rimettono in equilibrio. Le gambe cedono quando la coperta sale di colpo.
   */
  #balance(boat, pose, dt) {
    if (dt <= 0) return;
    const { seen } = this, hr = boat.heelRate ?? 0, pr = rad(pose.pitch - seen.pitch) / dt, surge = clamp((boat.speed - seen.speed) / dt, -12, 12), lift = boat.sea?.heaveRate ?? 0;
    const shock = clamp((lift - (seen.lift ?? lift)) / dt, -14, 14);
    Object.assign(seen, { pitch: pose.pitch, speed: boat.speed, lift });
    for (const s of this.bodies) {
      const h = Math.min(dt, 0.04);
      s.va += (-s.a * s.k - s.va * 5.5 + clamp(pr, -2, 2) * 5 - surge * 0.35 - clamp(shock, -6, 6) * 0.12) * h; s.vb += (-s.b * s.k - s.vb * 5.5 - clamp(hr, -2, 2) * 6) * h;
      s.a = clamp(s.a + s.va * h, -0.32, 0.32); s.b = clamp(s.b + s.vb * h, -0.32, 0.32);
    }
    this.dipRate += (-this.dip * 90 - this.dipRate * 13 + clamp(shock, 0, 10) * 0.9) * Math.min(dt, 0.04);
    this.dip = clamp(this.dip + this.dipRate * Math.min(dt, 0.04), 0, 0.12);
  }
  /** Urto: tutti a bordo lo sentono. */
  knock(force) { for (const s of this.bodies) { s.va += force * 2.2; s.vb += (Math.random() - 0.5) * force * 3; } this.dipRate += force * 0.6; }

  update(boat, pose, time, dt, light, cameraDistance) {
    this.root.position.set(boat.x - origin.x, pose.heave, boat.z - origin.z);
    this.root.rotation.set(-rad(pose.pitch), Math.PI - rad(boat.heading), -rad(boat.heel));
    const steer = boat.rudder * rad(24);
    const axis = Yacht.axis ??= new THREE.Vector3(0, 1, 0), q = Yacht.q ??= new THREE.Quaternion();
    this.rudders.forEach((r, i) => r.quaternion.copy(this.rudderRest[i]).multiply(q.setFromAxisAngle(axis, steer)));
    this.range = cameraDistance;
    // Con undici barche in acqua la minuteria si disegna solo dove si può distinguere.
    this.detail.visible = cameraDistance < (this.player ? 110 : 75);
    this.helmsman.visible = this.mate.visible = cameraDistance < (this.player ? 260 : 150);
    // Il timoniere siede sul lato sopravento, rivolto verso prua.
    const windward = -Math.sign(boat.awa || 1);
    this.helmSide += (windward - this.helmSide) * Math.min(1, dt * 1.6);
    const s = this.helmSide;
    this.#balance(boat, pose, dt);
    const [one, two] = this.bodies, upright = clamp(rad(boat.heel) * 0.55, -0.5, 0.5), sway = Math.sin(time * 0.9) * 0.02 + clamp(rad(pose.pitch) * 0.6, -0.12, 0.12);
    // In raffica il timoniere si butta fuori e segue la barra con le spalle.
    const hike = this.sails.gust * 0.10 * s, steerLean = boat.rudder * 0.16;
    this.helmsman.position.set(s * (1.50 + this.sails.gust * 0.06), 1.17 + (1 - Math.abs(s)) * -0.45 - this.dip * 0.2, -5.05);
    this.helmsman.rotation.set(sway + one.a, -s * 0.28 - steerLean, upright + one.b - hike); this.helmsman.scale.x = s < 0 ? -1 : 1;
    // Il secondo lavora al verricello sopravento, in piedi nel pozzetto.
    // Quando la scotta si muove, gira la maniglia con tutto il busto.
    const moving = dt > 0 ? Math.abs((boat.mainSheet + boat.headSheet) - (this.sheets ?? boat.mainSheet + boat.headSheet)) / dt : 0; this.sheets = boat.mainSheet + boat.headSheet;
    this.grind = (this.grind ?? 0) + (clamp(moving / 5, 0, 1) - (this.grind ?? 0)) * Math.min(1, dt * 2.5);
    const turn = Math.sin(time * 8.5) * this.grind;
    this.mate.position.set(s * 1.02, 0.61 - this.dip - Math.abs(turn) * 0.02, -3.45); this.mate.rotation.set(sway + two.a + Math.cos(time * 8.5) * 0.06 * this.grind, s * 0.95 + turn * 0.16, upright + two.b); this.mate.scale.x = s < 0 ? -1 : 1;
    this.displays?.update(boat, dt, light.night > 0);
    // Le vele lontane si ricalcolano una volta ogni tre fotogrammi.
    this.rest = (this.rest ?? 0) + dt; this.turn3 = ((this.turn3 ?? Math.floor(Math.random() * 3)) + 1) % 3;
    if (cameraDistance < 160 || this.turn3 === 0 || dt === 0) { this.sails.update(boat, time, this.rest); this.rest = 0; }
    for (const v of this.airs) v.set(-rad(boat.awaSteady), boat.aws * 0.5144, time % 1000);
  }
  dispose() {
    this.scene.remove(this.root);
    this.sails.dispose(); this.texture.dispose(); this.displays?.dispose(); this.water?.dispose();
    this.root.traverse((o) => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      for (const m of [].concat(o.material ?? [])) if (!m.userData.shared) m.dispose();
    });
  }
}
