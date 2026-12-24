/** Scena completa: collega il mondo simulato agli oggetti visibili e gestisce la qualità grafica. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { KN, headingVec } from '../core/math.js';
import { CameraRig } from './camera.js';
import { GustWisps, Spray } from './effects.js';
import { FoamMap } from './foam.js';
import { makeDetailTexture, makeGustTexture, syncWaves } from './glsl.js';
import { LandView } from './land.js';
import { CourseView } from './marks.js';
import { Ocean } from './ocean.js';
import { Sky } from './sky.js';
import { pixelSize, seaGlow } from './materials.js';
import { Mirror } from './mirror.js';
import { Pacer } from './pace.js';
import { origin, recenter } from './space.js';
import { LOOKS } from './looks.js';
import { loadModel } from './model.js';
import { Yacht } from './yacht.js';

export const QUALITY = {
  bassa: { name: 'Bassa', ratio: 1, shadows: false, bloom: 0, mirror: 0, filter: 1 },
  media: { name: 'Media', ratio: 1.5, shadows: true, bloom: 0, mirror: 384, filter: 2 },
  alta: { name: 'Alta', ratio: 2, shadows: true, bloom: 0.16, mirror: 640, filter: 4 },
  ultra: { name: 'Ultra', ratio: 3, shadows: true, bloom: 0.2, mirror: 1024, filter: 8 },
};

export function detectQuality() {
  const phone = matchMedia('(pointer: coarse)').matches;
  const cores = navigator.hardwareConcurrency ?? 4, memory = navigator.deviceMemory ?? 8;
  if (phone || cores <= 4 || memory <= 4) return 'media';
  return 'alta';
}

export class Stage {
  constructor(mount) {
    this.mount = mount;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: matchMedia('(pointer: coarse)').matches ? 'default' : 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.92;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(this.renderer.domElement);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.3, 12000);
    this.rig = new CameraRig(this.camera, this.renderer.domElement);
    this.detail = makeDetailTexture();
    this.sky = new Sky(this.scene, this.renderer, this.detail);
    this.land = new LandView(this.scene, this.sky, this.detail);
    this.spray = new Spray(this.scene);
    this.wisps = new GustWisps(this.scene);
    this.foam = new FoamMap(this.renderer, this.detail);
    this.mirror = new Mirror(this.renderer);
    this.models = {}; this.yachts = []; this.poses = [];
    this.windVec = new THREE.Vector2();
    this.focus = new THREE.Vector3(); this.view = new THREE.Frustum(); this.matrix = new THREE.Matrix4(); this.ball = new THREE.Sphere();
    seaGlow.uGlowMap.value = this.detail; seaGlow.uGlowSun = this.sky.shared.uSunDir;
    this.pacer = new Pacer(); this.turn = 0; this.fps = 60; this.free = null; this.slide = [0, 0];
    this.quality = 'media';
  }
  /** Modello di una classe di barche, scaricato una volta sola. */
  load(id) { return this.models[id] ??= loadModel(LOOKS[id]).then((m) => { this.models[id].ready = m; }).catch((e) => { delete this.models[id]; throw e; }); }

  setWorld(world) {
    const { ship } = world, look = LOOKS[ship.id], model = this.models[ship.id]?.ready;
    this.world = world;
    this.yachts.forEach((y) => y.dispose()); this.yachts = [];
    // Connessione lenta: la regata parte e la barca compare appena il modello è arrivato.
    if (!model) { this.load(ship.id).then(() => { if (this.world === world) this.setWorld(world); }).catch((e) => this.onFail?.(e)); return; }
    this.course?.dispose(); this.gust?.dispose();
    this.gust = makeGustTexture(world.wind.grid);
    if (!this.ocean) this.ocean = new Ocean(this.scene, this.sky, this.detail, this.gust, this.foam);
    this.ocean.uniforms.uGust.value = this.gust;
    this.setLand(world.land);
    this.ocean.setQuality(this.quality, !QUALITY[this.quality].bloom);
    this.yachts = world.race.entries.map((e) => new Yacht(this.scene, model, look, { color: e.color, name: e.name === 'Tu' ? 'Ocean Master' : e.name, sail: e.sail, player: !!e.player, detail: this.detail }));
    this.foam.setBoats(world.race.entries.length, ship); this.ocean.setHull(look, world.race.entries.length); this.sky.setReach(13 * look.scale);
    this.rig.size = look.scale; this.rig.helm = look.camera.helm; this.#frame();
    this.poses = world.race.entries.map(() => ({ heave: 0, pitch: 0 }));
    this.course = new CourseView(this.scene, world.race);
    this.rig.snap = true;
    this.setNight();
    this.#warm();
  }
  /** Prepara adesso i programmi grafici di tutto ciò che c'è in scena, anche nascosto: farlo in regata sarebbe uno scatto. */
  #warm() {
    const { renderer } = this;
    this.camera.updateMatrixWorld();
    renderer.setRenderTarget(this.composer?.renderTarget1 ?? null);
    renderer.compile(this.scene, this.camera);
    renderer.setRenderTarget(null);
  }
  /** Terra attorno al campo di regata: si può mettere anche a mondo già in moto, quando i rilievi arrivano dalla rete. */
  setLand(land) { this.land.set(land ?? null, this.quality); this.ocean?.setCoast(this.land.coast); }
  setSky(daytime, cover) { this.sky.set(daytime, cover); this.setNight(); }
  setNight() { const n = this.sky.light.night > 0; this.yachts.forEach((y) => y.setNight(n)); }

  setQuality(name) {
    this.quality = name;
    const q = QUALITY[name];
    this.renderer.shadowMap.enabled = q.shadows;
    this.sky.sun.castShadow = q.shadows;
    this.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); });
    if (this.world) this.setLand(this.world.land);
    this.ocean?.setQuality(name, !q.bloom); this.foam.setQuality(name); this.sky.setQuality(name); this.mirror.setSize(q.mirror, !q.bloom);
    this.detail.anisotropy = q.filter; this.detail.needsUpdate = true;
    this.composer?.passes.forEach((pass) => pass.dispose()); this.composer?.dispose(); this.composer = null;
    if (q.bloom) {
      const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
      this.composer = new EffectComposer(this.renderer, target);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      const glow = new UnrealBloomPass(new THREE.Vector2(4, 4), q.bloom, 0.5, 0.92), bright = glow.materialHighPassFilter;
      // Il sole su un verricello è un pixel mille volte più chiaro del resto: senza un tetto il bagliore ne fa un quadratino bianco.
      bright.fragmentShader = bright.fragmentShader.replace('texture2D( tDiffuse, vUv )', 'min(texture2D(tDiffuse, vUv), 48.0)');
      this.composer.addPass(glow);
      this.composer.addPass(new OutputPass());
    }
    this.resize();
  }
  resize() {
    const w = this.mount.clientWidth || innerWidth, h = this.mount.clientHeight || innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, QUALITY[this.quality].ratio) * this.pacer.scale * (this.saving ? 0.92 : 1);
    this.renderer.setPixelRatio(ratio); this.renderer.setSize(w, h);
    if (this.composer) { this.composer.setPixelRatio(ratio); this.composer.setSize(w, h); }
    this.camera.aspect = w / h;
    this.height = h * ratio;
    this.#frame(); this.#lens(1);
  }
  /** Zona dello schermo lasciata libera dal menu: la barca ci scivola dentro, grande quanto basta. Senza zona occupa tutto. */
  compose(free) { const first = !this.free; this.free = free; if (first || !free) this.#lens(1); }
  #lens(k) {
    const { free, slide, rig, camera } = this, w = this.mount.clientWidth || innerWidth, h = this.mount.clientHeight || innerHeight, tall = 2 * Math.tan((43 * Math.PI) / 360);
    // Sul telefono in verticale i comandi occupano il basso: in regata la barca sale un poco.
    const goal = free ? [w / 2 - free.x - free.w / 2, h / 2 - free.y - free.h / 2] : [0, this.sailing && h > w ? h * 0.03 : 0];
    slide.forEach((v, i) => { slide[i] = v + (goal[i] - v) * k; });
    camera.setViewOffset(w, h, slide[0], slide[1], w, h);
    // Una barca è alta una ventina di metri e lunga quasi altrettanto con le vele di prua.
    rig.framed = !!free;
    if (!free) return;
    const room = Math.max((20.5 * h) / (free.h * 0.86 * tall), (19 * h) / (free.w * 0.9 * tall)) / 33, { root } = this.yachts[0] ?? {};
    rig.room += (room - rig.room) * k;
    // Sbandata, metà dell'albero sta di lato: si inquadra quel punto, seguendolo piano perché il rollio resti visibile.
    if (root) rig.lean.lerp((this.mid ??= new THREE.Vector3()).set(0, rig.lift, 0).applyQuaternion(root.quaternion), k === 1 ? 1 : k * 0.2);
  }
  #frame() { this.rig.lift = ((this.mount.clientHeight || innerHeight) < 500 ? 4.6 : 8.2) * this.rig.size; }

  /**
   * Se il dispositivo non tiene il ritmo si riduce prima la risoluzione, un poco alla volta, e solo dopo la qualità.
   * Quando torna a reggere si risale.
   */
  #watchSpeed(dt) {
    if (!this.watching || document.hidden) return;
    const verdict = this.pacer.judge(dt, this.fps);
    if (verdict === 'scala') this.resize();
    const order = Object.keys(QUALITY), i = order.indexOf(this.quality);
    if (verdict === 'meno' && this.adaptive && i > 0) { this.pacer.level = 1; this.pacer.reset(); this.setQuality(order[i - 1]); this.onQuality?.(order[i - 1]); }
  }

  render(dt, goal, simulating = true, gap = dt) {
    const { world } = this;
    if (!this.yachts.length) return;
    const { player } = world;
    this.#watchSpeed(gap);
    const ox = origin.x, oz = origin.z;
    recenter(player.x, player.z);
    // A 60 fotogrammi riflessi e mappe della schiuma si rinnovano a turno: l'occhio non lo nota.
    // Le ombre no: in un sessantesimo la barca avanza di una spanna, e un'ombra vecchia macchia le vele.
    const moved = ox !== origin.x || oz !== origin.z, full = moved || this.fps <= 30 || !this.turn;
    this.turn++;
    syncWaves(world.sea, origin);
    const env = world.playerEnv;
    const [wx, wz] = headingVec(env.twd + 180);
    this.windVec.set(wx * env.tws * KN, wz * env.tws * KN);
    world.race.entries.forEach(({ boat }, i) => { this.poses[i].heave = boat.heave; this.poses[i].pitch = boat.pitch; });
    this.focus.set(player.x - origin.x, 4 * this.rig.size, player.z - origin.z);
    if (this.free) this.#lens(1 - Math.exp(-dt * 5));
    this.rig.update(player, this.poses[0], dt, (x, z) => world.sea.heightAt(x, z));
    const step = simulating ? dt : 0;
    pixelSize.value = (2 * Math.tan((this.camera.fov * Math.PI) / 360)) / Math.max(1, this.height);
    seaGlow.uGlowTime.value = world.time % 1000;
    // Le barche fuori campo non si disegnano e non muovono vele né equipaggio, salvo le vicine che possono fare ombra.
    this.camera.updateMatrixWorld(); this.view.setFromProjectionMatrix(this.matrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
    world.race.entries.forEach(({ boat }, i) => {
      const { ball } = this, size = this.rig.size; ball.center.set(boat.x - origin.x, 8 * size, boat.z - origin.z); ball.radius = 15 * size;
      const distance = this.camera.position.distanceTo(this.yachts[i].root.position);
      this.yachts[i].update(boat, this.poses[i], world.time, step, this.sky.light, distance, !i || distance < 40 || this.view.intersectsSphere(ball));
    });
    const deck = this.yachts[0].water;
    deck?.update(Math.min(step, 0.05), player, this.yachts[0].root, world.sea, origin, this.sky.cover > 0.85);
    this.spray.update(player, this.poses[0].heave, this.windVec, step, this.sky.light, this.height, this.sky.shared.uSunDir.value, deck);
    if (deck && step) this.spray.rail(deck.rail, player, step);
    this.wisps.update(world, step, this.sky.light);
    this.course.update(world, goal, env.twd, world.time);
    this.land.update();
    this.sky.update(step, this.camera, this.focus, this.windVec);
    this.foam.update(world.race.entries, world.time, step, player, world.race.floats, moved || this.turn % (this.fps <= 30 ? 2 : 4) === 1, moved || this.fps <= 30 || this.turn % 2 === 0);
    this.ocean.update(world, this.focus, this.windVec, this.camera, this.height, this.yachts);
    if (QUALITY[this.quality].mirror) { if (full || this.turn % 2 === 1) this.mirror.update(this.scene, this.camera, this.poses[0].heave, this.ocean.uniforms); }
    else this.ocean.uniforms.uHasMirror.value = 0;
    if (this.composer) this.composer.render(dt); else this.renderer.render(this.scene, this.camera);
  }
  /** Colpo di prua: acqua in aria, in coperta e sulla superficie. */
  slam(boat, force) {
    this.spray.burst(boat, boat.heave, force); this.foam.slam(0, force); this.yachts[0]?.water?.wash(force); this.yachts[0]?.sails.jolt(force); this.rig.jolt(force * 0.55);
    const [fx, fz] = headingVec(boat.heading); this.foam.ripple(boat.x + fx * boat.spec.length * 0.37, boat.z + fz * boat.spec.length * 0.37, force * 0.8, 1.4);
  }
  /** Urto fra corpi nel punto (x, z). `boats` = indici delle barche coinvolte. */
  impact(x, z, force, boats) {
    this.spray.splash(x, this.world.sea.heightAt(x, z), z, force); this.foam.ripple(x, z, 0.35 + force, 0.8);
    for (const i of boats) this.yachts[i]?.knock(force);
    if (boats.includes(0)) this.rig.jolt(0.25 + force * 0.75);
  }
  /** Positivo se il punto sta a destra di chi guarda. */
  sideOf(x, z) { const d = this.camera.getWorldDirection(this.tmp2 ??= new THREE.Vector3()), px = x - origin.x - this.camera.position.x, pz = z - origin.z - this.camera.position.z; return d.x * pz - d.z * px; }
  /** Proietta un punto del mondo sullo schermo; null se è alle spalle. */
  project(x, y, z) {
    const v = (this.tmp ??= new THREE.Vector3()).set(x - origin.x, y, z - origin.z).project(this.camera);
    return v.z > 1 ? null : { x: (v.x * 0.5 + 0.5) * this.mount.clientWidth, y: (-v.y * 0.5 + 0.5) * this.mount.clientHeight };
  }
}
