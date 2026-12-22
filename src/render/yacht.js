/** Barca visibile: modello GLB, livrea, vele, timoniere, luci di via e assetto. */
import * as THREE from 'three';
import { clamp, rad } from '../core/math.js';
import { DeckWater } from './deckwater.js';
import { hullMaterial, pixelSize, skinMaterial, wireMaterial } from './materials.js';
import { MIRROR_LAYER } from './mirror.js';
import { SailSet } from './sails.js';
import { origin } from './space.js';

/** Livrea. Dall'alto della texture: fianco sinistro, fianco dritto e, nell'ultimo quinto, lo specchio di poppa. */
function hullTexture({ color, name, number, livery, length, width = 2048 }) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = width * 0.625;
  const g = canvas.getContext('2d'), k = width / 2048, h = 512, slim = (2 / h) / (length / 2048); // un pixel è più lungo che alto
  const base = new THREE.Color(color), css = (c) => `#${c.getHexString()}`;
  g.scale(k, k);
  for (const portSide of [true, false]) {
    g.save();
    g.translate(0, portSide ? 0 : h);
    g.beginPath(); g.rect(0, 0, 2048, h); g.clip();
    const y = (m) => h - ((m + 0.5) / 2) * h; // quota in metri -> pixel
    if (livery === 'onda') {
      // Scafo tutto colorato, due onde più chiare che salgono verso prua e bordo scuro.
      g.fillStyle = css(base.clone().lerp(new THREE.Color(0x0b1218), 0.28)); g.fillRect(0, 0, 2048, h);
      const wave = (from, to, fill) => { g.fillStyle = fill; g.beginPath(); g.moveTo(0, y(from[0])); g.bezierCurveTo(700, y(from[0]), 1250, y(from[1]), 2048, y(from[2])); g.lineTo(2048, y(to[2])); g.bezierCurveTo(1250, y(to[1]), 700, y(to[0]), 0, y(to[0])); g.fill(); };
      wave([0.16, 0.16, 0.95], [0.34, 0.30, 1.50], css(base)); wave([0.16, 0.12, 0.70], [0.22, 0.20, 0.90], '#eef0ee');
      g.fillStyle = '#12181d'; g.fillRect(0, 0, 2048, h - ((1.5 - 0.40) / 2) * h > 0 ? y(1.42) : 0);
    } else {
      g.fillStyle = '#f1f1ed'; g.fillRect(0, 0, 2048, h);
      g.fillStyle = css(base);
      g.beginPath(); g.moveTo(0, y(0.2)); g.lineTo(0, y(1.6)); g.lineTo(560, y(1.6)); g.lineTo(900, y(0.2)); g.fill();
      g.globalAlpha = 0.45;
      g.beginPath(); g.moveTo(930, y(0.2)); g.lineTo(590, y(1.6)); g.lineTo(640, y(1.6)); g.lineTo(980, y(0.2)); g.fill();
      g.globalAlpha = 1;
      g.fillStyle = css(base.clone().multiplyScalar(0.55)); g.fillRect(1900, 0, 148, h);
    }
    g.fillStyle = '#20262c'; g.fillRect(0, y(0.16), 2048, y(0.10) - y(0.16));
    g.fillStyle = '#39424a'; g.fillRect(0, y(0.10), 2048, h);
    const text = (label, x, size, fill, spacing) => {
      g.save(); g.translate(x, y(0.72));
      // Sul fianco sinistro la poppa è a sinistra nella texture ma a destra per chi guarda.
      g.scale(portSide ? -slim : slim, 1);
      g.fillStyle = fill; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = `700 ${size}px "Barlow Condensed", Arial, sans-serif`;
      if ('letterSpacing' in g) g.letterSpacing = spacing;
      g.fillText(label, 0, 0); g.restore();
    };
    if (livery === 'onda') { text(name.toUpperCase(), 1180, 196, '#f4f5f2', '26px'); text(number, 250, 118, '#ffffff', '6px'); }
    else { text(name.toUpperCase(), 1330, 150, '#1b242c', '14px'); text(number, 330, 138, '#ffffff', '6px'); }
    // Doppio filetto sopra il galleggiamento e tacche d'immersione a prua e a poppa.
    g.fillStyle = 'rgba(32,38,44,.55)'; g.fillRect(0, y(0.215), 2048, 4);
    g.fillStyle = '#e9ebe8'; for (const x of [60, 1960]) for (let i = 0; i < 5; i++) g.fillRect(x, y(0.08 - i * 0.1), i % 2 ? 10 : 18, 6);
    // Marchio di classe a prua, in un disco.
    g.save(); g.translate(1760, y(0.86)); g.scale(portSide ? -slim : slim, 1);
    g.fillStyle = livery === 'onda' ? '#f4f5f2' : css(base); g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill();
    g.fillStyle = livery === 'onda' ? '#12181d' : '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 62px "Barlow Condensed", Arial, sans-serif'; g.fillText(livery === 'onda' ? '52' : '40', 0, 4); g.restore();
    g.restore();
  }
  transom(g, { base, css, name, number, livery });
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false;
  // Il GLB ha v verso il basso: la metà alta della tela corrisponde a v < 0.5.
  return t;
}

/** Specchio di poppa: 4,6 m di larghezza per 1,3 di altezza, visto da dietro. */
function transom(g, { base, css, name, number, livery }) {
  const top = 1024, h = 256, y = (m) => top + h - ((m + 0.05) / 1.3) * 251 - 2.5, slim = (h / 1.3) / (2048 / 4.6);
  g.save(); g.beginPath(); g.rect(0, top, 2048, h); g.clip();
  g.fillStyle = css(base); g.fillRect(0, top, 2048, h);
  const shade = g.createLinearGradient(0, y(1.2), 0, y(0)); shade.addColorStop(0, 'rgba(255,255,255,.05)'); shade.addColorStop(1, 'rgba(0,0,0,.16)');
  g.fillStyle = shade; g.fillRect(0, top, 2048, h);
  g.fillStyle = '#39424a'; g.fillRect(0, y(0.06), 2048, h); g.fillStyle = livery === 'onda' ? '#eef0ee' : '#f1f1ed'; g.fillRect(0, y(0.115), 2048, y(0.075) - y(0.115));
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff';
  const text = (label, x, m, size) => { g.save(); g.translate(1024 + x * (2048 / 4.6), y(m)); g.scale(1 / slim, 1); g.font = `700 ${size}px "Barlow Condensed", Arial, sans-serif`; g.fillText(label, 0, 0); g.restore(); };
  if (livery === 'onda') { text(name.toUpperCase(), 0, 0.46, 46); text(number, 0, 0.23, 25); }
  else { text(name.toUpperCase(), 0.36, 0.38, 38); text(number, -1.72, 0.80, 25); text(number, 1.72, 0.72, 25); }
  g.restore();
}

/** Schermi in pozzetto: mostrano i dati veri della barca. */
class Displays {
  constructor(mesh, { size, at, z }) {
    this.canvas = document.createElement('canvas'); this.canvas.width = 768; this.canvas.height = 160;
    this.texture = new THREE.CanvasTexture(this.canvas); this.texture.colorSpace = THREE.SRGBColorSpace; this.texture.anisotropy = 4;
    this.panels = new THREE.Group(); this.timer = 0;
    for (let i = 0; i < 3; i++) {
      const g = new THREE.PlaneGeometry(...size), uv = g.attributes.uv;
      for (let k = 0; k < 4; k++) uv.setX(k, (i + uv.getX(k)) / 3);
      const p = new THREE.Mesh(g, Displays.material(this.texture));
      p.position.set(...at[i], z); p.rotation.y = Math.PI; this.panels.add(p);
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
  constructor(scene, model, look, { color = 0xe8743b, name = 'Ocean Master', sail = 'ITA 40', player = false, detail = null } = {}) {
    this.player = player; this.look = look;
    this.root = new THREE.Group();
    this.root.rotation.order = 'YXZ'; // imbardata, poi beccheggio, poi sbandamento: assi della barca
    this.model = model.clone(true);
    this.water = player && detail ? new DeckWater(detail, look.deck) : null;
    this.root.add(this.model);
    const texture = hullTexture({ color, name, number: sail, livery: look.livery, length: look.size.z, width: player ? 2048 : 1024 });
    // Tinta e vento della barca, comuni a tutti i suoi pezzi. Su quella di chi gioca le superfici fisse si bagnano.
    this.paint = { uAccent: { value: new THREE.Color(color) }, uSuit: { value: new THREE.Color(player ? 0xd9482b : 0x2f6f8f) }, uAir: { value: new THREE.Vector3() }, uVane: { value: new THREE.Vector3(...look.vane) } };
    const dry = skinMaterial(this.paint), wet = this.water ? skinMaterial(this.paint, this.water.uniforms) : dry;
    const hull = hullMaterial(texture, this.water?.uniforms), wire = Yacht.wire ??= wireMaterial(); wire.userData.shared = true;
    this.model.traverse((o) => {
      if (!o.isMesh) return;
      const { part } = o.userData, home = o.parent.name;
      o.material = part === 'hull' ? hull : part === 'wire' ? wire : home === 'BASE' || home === 'DETAIL' || home === 'TRIM' ? wet : dry;
      // Fuori dalla zona delle ombre non serve proiettarle: lì contano solo le barche vicine a chi gioca.
      if (home === 'FAR') { o.castShadow = player; o.layers.set(MIRROR_LAYER); }
      if ((!player && home === 'DETAIL') || home.endsWith('TRIM')) o.castShadow = false;
    });
    this.texture = texture;
    this.detail = this.model.getObjectByName('DETAIL');
    const node = (n) => this.model.getObjectByName(n);
    this.far = node('FAR'); this.isFar = false;
    this.fine = ['BASE', 'DISPLAY', ...look.rudders, ...(look.wheels ?? []), ...(look.runners ?? [])].map(node);
    this.rudders = look.rudders.map((n) => this.model.getObjectByName(n));
    this.rudderRest = this.rudders.map((r) => r.quaternion.clone());
    this.sails = new SailSet(this.root, this.model.getObjectByName('BOOM'), look, { color: `#${new THREE.Color(color).getHexString()}`, number: sail, detail: player });
    this.#muster(look);
    if (player) this.displays = new Displays(node('DISPLAY'), look.displays);
    this.helmSide = 1;
    this.bodies = [{ a: 0, b: 0, va: 0, vb: 0, k: 34 }, { a: 0, b: 0, va: 0, vb: 0, k: 22 }]; this.dip = 0; this.dipRate = 0; this.seen = { heel: 0, pitch: 0, speed: 0 };
    this.#makeLights();
    // Bulloni, arridatoi, legature: si accendono solo da pochi metri. Quelli del boma lo seguono.
    this.trim = [node('TRIM'), node('BOOM_TRIM')];
    // Nel riflesso contano scafo leggero, boma, vele ed equipaggio semplificato: il resto non si distinguerebbe.
    for (const o of [node('BOOM'), this.sails.group]) o.traverse((m) => { if (!m.userData.rope) m.layers.enable(MIRROR_LAYER); });
    { const t = this.trim[1]; t.position.set(0, 0, 0); node('BOOM').add(t); }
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
    const { bow, stern, cockpit, mast } = this.look.lamps;
    lamp(0xff3020, ...bow, 0.9);                       // rosso a sinistra (+X)
    lamp(0x20ff70, -bow[0], bow[1], bow[2], 0.9);      // verde a dritta
    lamp(0xffffff, ...stern, 0.9);                     // coronamento
    if (this.player) {
      const glow = new THREE.PointLight(0xffb070, 1.6, 7, 1.8);
      glow.position.set(...cockpit); this.lights.add(glow);
      const deck = new THREE.PointLight(0xdfe8ff, 3.5, 14, 1.6);
      deck.position.set(...mast); this.lights.add(deck);
    }
    this.lights.traverse((o) => o.layers.enable(MIRROR_LAYER)); this.lights.visible = false;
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

  /** Due a bordo: timoniere seduto sopravento e compagno al verricello. */
  #pair(boat, { s, one, two, upright, sway }, time) {
    // In raffica il timoniere si butta fuori e segue la barra con le spalle.
    const hike = this.sails.gust * 0.10 * s, steerLean = boat.rudder * 0.16;
    const d = this.dummy; d.rotation.order = 'XYZ';
    d.position.set(s * (1.50 + this.sails.gust * 0.06), 1.17 + (1 - Math.abs(s)) * -0.45 - this.dip * 0.2, -5.05);
    d.rotation.set(sway + one.a, -s * 0.28 - steerLean, upright + one.b - hike); d.scale.set(s < 0 ? -1 : 1, 1, 1); this.#seat(this.helmsman, 0);
    // Il secondo lavora al verricello sopravento, in piedi nel pozzetto.
    const turn = Math.sin(time * 8.5) * this.grind;
    d.position.set(s * 1.02, 0.61 - this.dip - Math.abs(turn) * 0.02, -3.45); d.rotation.set(sway + two.a + Math.cos(time * 8.5) * 0.06 * this.grind, s * 0.95 + turn * 0.16, upright + two.b); this.#seat(this.mate, 0);
  }
  /**
   * Persone a bordo. Chi ha la stessa posa è una sagoma ripetuta, un disegno solo per tutti, in due versioni: quella fine per la vista
   * ravvicinata, quella leggera per lontananza e riflesso.
   */
  #muster({ crew }) {
    const troop = (name, n) => {
      const [fine, light] = [name, `${name}_FAR`].map((k, i) => {
        const node = this.model.getObjectByName(k), [source] = node.children;
        let body = source;
        if (n > 1) {
          body = new THREE.InstancedMesh(source.geometry, source.material, n); source.removeFromParent(); node.add(body);
          body.instanceMatrix.setUsage(THREE.DynamicDrawUsage); body.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.2, -3.35), 4.8);
        }
        body.castShadow = this.player && !i; body.receiveShadow = !i; if (i) body.layers.set(MIRROR_LAYER);
        return body;
      });
      if (n > 1) light.instanceMatrix = fine.instanceMatrix; // stesse posizioni per tutte e due
      return { fine, light };
    };
    this.helmsman = troop('HELM', 1); this.mate = troop('CREW', crew?.grind.length ?? 1);
    this.hands = [this.helmsman, this.mate]; this.dummy = new THREE.Object3D();
    if (!crew) return;
    this.rail = troop('RAIL', crew.rail.length); this.hands.push(this.rail);
    this.hikers = crew.rail.map((z, i) => ({ z, at: i % 2 ? 1 : -1, phase: i * 1.7, size: 0.96 + ((i * 37) % 9) / 100 }));
  }
  /** Mette la persona `i` di un gruppo dove dice `dummy`. */
  #seat(troop, i) {
    const { dummy: d } = this;
    if (!troop.fine.isInstancedMesh) { for (const m of [troop.fine, troop.light]) { m.position.copy(d.position); m.quaternion.copy(d.quaternion); m.scale.copy(d.scale); } return; }
    d.updateMatrix(); troop.fine.setMatrixAt(i, this.dummy.matrix); troop.fine.instanceMatrix.needsUpdate = true;
  }
  #fullCrew(boat, { s, one, two, upright, sway }, time, dt) {
    const { crew, deck } = this.look, { hikers, dummy } = this, n = hikers.length, [hx, hy, hz] = crew.helm;
    dummy.rotation.order = 'XYZ'; dummy.position.set(s * hx, hy - this.dip, hz); dummy.rotation.set(sway + one.a, -boat.rudder * 0.12, upright + one.b); dummy.scale.set(s < 0 ? -1 : 1, 1, 1); this.#seat(this.helmsman, 0);
    dummy.scale.setScalar(1);
    const turn = time * 8.5;
    crew.grind.forEach(([x, y, z, yaw], i) => {
      const k = this.grind * (i === 2 ? 0.5 : 1);
      // I due alla stessa colonnetta girano in opposizione.
      dummy.position.set(x, y - this.dip - Math.abs(Math.sin(turn + i)) * 0.03 * k, z);
      dummy.rotation.set((yaw ? -1 : 1) * (sway + two.a) + Math.cos(turn) * 0.09 * k * (yaw ? -1 : 1), yaw + Math.sin(turn) * 0.10 * k, (yaw ? -1 : 1) * (upright + two.b)); this.#seat(this.mate, i);
    });
    // Quanti stanno a sinistra (+X): `ballast` va da -1, tutti a sinistra, a 1, tutti a dritta.
    const left = Math.round((n * (1 - clamp(boat.ballast, -1, 1))) / 2);
    hikers.forEach((h, i) => {
      // Chi sta a poppa è il primo a spostarsi.
      const goal = (i % 2 ? i >> 1 : n - 1 - (i >> 1)) < left ? 1 : -1;
      if (dt === 0 && !this.rode) h.at = goal;
      h.at += clamp(goal - h.at, -dt * 1.5, dt * 1.5);
      const side = h.at >= 0 ? 1 : -1, cross = 1 - Math.abs(h.at), seated = clamp(1 - cross * 3.5, 0, 1);
      const edge = deck.contour.halfBeam(h.z) - 0.40, x = h.at * edge, y = (deck.floorAt(x, h.z) ?? 1.15) + 0.01;
      dummy.position.set(x, Math.max(y, 0.7 + seated * 0.45) + (1 - seated) * (0.28 + Math.abs(Math.sin(time * 9 + h.phase)) * 0.05) - this.dip * 0.2, h.z);
      // Seduti guardano fuori bordo; nel passaggio restano bassi e vanno verso il nuovo lato.
      const facing = cross > 0 && goal !== side ? goal : side, breath = Math.sin(time * 0.8 + h.phase) * 0.025;
      dummy.rotation.set(seated * (clamp(rad(boat.heel) * -side * 0.15, -0.1, 0.1) + breath + this.sails.gust * 0.10 + one.b * -side * 0.4), facing * Math.PI / 2 + sway * 0.6 * facing + Math.sin(h.phase) * 0.10, two.a * 0.4 * facing);
      dummy.rotation.order = 'YXZ'; dummy.scale.setScalar(h.size); this.#seat(this.rail, i);
    });
    this.rode = true;
  }
  /** Ruote che girano con il timone, volante sottovento in bando. */
  #tackle(boat, steer, windward, dt) {
    const { wheels, runners } = this.look;
    if (wheels) { this.wheels ??= wheels.map((n) => this.model.getObjectByName(n)); for (const w of this.wheels) w.rotation.z = steer * 5; }
    if (!runners) return;
    this.runners ??= runners.map((n, i) => ({ node: this.model.getObjectByName(n), side: i ? -1 : 1, slack: 0 }));
    for (const r of this.runners) {
      r.slack += ((r.side === windward ? 0 : 1) - r.slack) * (dt ? Math.min(1, dt * 1.8) : 1);
      r.node.rotation.x = -0.335 * r.slack; r.node.scale.y = 1 - 0.065 * r.slack; // portata avanti, accanto alle sartie
    }
  }

  /**
   * Quanto dettaglio serve a questa distanza. `grain` = metri coperti da un pixel: conta lo schermo, non solo i metri.
   * Sotto i 5 cm si disegna la barca intera, oltre basta il modello leggero.
   */
  #level(distance) {
    const grain = pixelSize.value * distance, ease = this.player ? 2.2 : 1, far = grain > (this.isFar ? 0.046 : 0.052) * ease;
    this.detail.visible = grain < 0.042 * ease; this.close = grain < 0.03 * ease;
    for (const n of this.trim) n.visible = grain < 0.017 * ease;
    if (far !== this.isFar || !this.sorted) {
      this.isFar = far; this.sorted = true;
      for (const n of this.fine) n.visible = !far;
      this.far.traverse((o) => o.layers.set(MIRROR_LAYER)); if (far) this.far.traverse((o) => o.layers.enable(0));
    }
    const crew = grain < 0.30 * ease, fine = grain < 0.032 * ease;
    for (const { fine: a, light: b } of this.hands) { a.visible = crew && fine; b.visible = crew; if (fine) b.layers.disable(0); else b.layers.enable(0); }
    return crew;
  }

  /** `seen` falso: la barca è fuori campo, basta tenerne il conto. */
  update(boat, pose, time, dt, light, cameraDistance, seen = true) {
    this.root.position.set(boat.x - origin.x, pose.heave, boat.z - origin.z);
    this.root.rotation.set(-rad(pose.pitch), Math.PI - rad(boat.heading), -rad(boat.heel));
    const steer = boat.rudder * rad(24);
    const axis = Yacht.axis ??= new THREE.Vector3(0, 1, 0), q = Yacht.q ??= new THREE.Quaternion();
    this.rudders.forEach((r, i) => r.quaternion.copy(this.rudderRest[i]).multiply(q.setFromAxisAngle(axis, steer)));
    this.range = cameraDistance;
    this.root.visible = seen; this.rest = Math.min(0.5, (this.rest ?? 0) + dt);
    if (!seen) return;
    const near = this.#level(cameraDistance);
    // Il timoniere siede sul lato sopravento, rivolto verso prua.
    const windward = -Math.sign(boat.awa || 1);
    this.helmSide += (windward - this.helmSide) * Math.min(1, dt * 1.6);
    const s = this.helmSide;
    this.#balance(boat, pose, dt);
    const [one, two] = this.bodies, upright = clamp(rad(boat.heel) * 0.55, -0.5, 0.5), sway = Math.sin(time * 0.9) * 0.02 + clamp(rad(pose.pitch) * 0.6, -0.12, 0.12);
    // Quando la scotta si muove chi è al verricello gira la maniglia con tutto il busto.
    const moving = dt > 0 ? Math.abs((boat.mainSheet + boat.headSheet) - (this.sheets ?? boat.mainSheet + boat.headSheet)) / dt : 0; this.sheets = boat.mainSheet + boat.headSheet;
    this.grind = (this.grind ?? 0) + (clamp(moving / 5, 0, 1) - (this.grind ?? 0)) * Math.min(1, dt * 2.5);
    if (this.look.crew) { if (near || !dt) this.#fullCrew(boat, { s, one, two, upright, sway }, time, dt); } else if (near || !dt) this.#pair(boat, { s, one, two, upright, sway }, time);
    this.#tackle(boat, steer, windward, dt);
    this.displays?.update(boat, dt, light.night > 0);
    // Le vele lontane si ricalcolano una volta ogni tre fotogrammi.
    this.turn3 = ((this.turn3 ?? Math.floor(Math.random() * 3)) + 1) % 3;
    if (!this.isFar || this.turn3 === 0 || dt === 0) { this.sails.close = this.close; this.sails.update(boat, time, this.rest); this.rest = 0; }
    this.paint.uAir.value.set(-rad(boat.awaSteady), boat.aws * 0.5144, time % 1000);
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
