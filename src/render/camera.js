/** Regia: inseguimento, timoniere e vista dall'alto, con orbita e zoom dell'utente. */
import * as THREE from 'three';
import { clamp, rad } from '../core/math.js';
import { origin } from './space.js';

export const CAMERAS = { segui: 'Insegui', timone: 'Timoniere', alto: 'Dall’alto' };
const MODES = Object.keys(CAMERAS);
const ASTERN = { 1: 24, [-1]: -36 }; // gradi: da quanto di lato si guarda la barca che si insegue, sottovento e sopravento
const RUNNING = [112, 100];          // angolo al vento oltre cui, con una vela volante a riva, si passa sopravento, e sotto cui si torna

/** Da che parte sta chi insegue: 1 sottovento, -1 sopravento. In poppa sottovento la randa nasconde il gennaker. */
export function quarter(boat, before = 1) {
  const flying = !!boat.spec?.sails.heads[boat.headsail]?.flying, twa = Math.abs(boat.steady?.twa ?? boat.twa);
  return flying && twa > (before < 0 ? RUNNING[1] : RUNNING[0]) ? -1 : 1;
}

export class CameraRig {
  constructor(camera, element) {
    this.camera = camera; this.mode = 'segui';
    this.yaw = 0; this.pitch = 0; this.zoom = 1;
    this.heading = null; this.focus = new THREE.Vector3(); this.snap = true;
    this.side = this.tack = this.lee = 1; this.off = ASTERN[1]; // bordo su cui si naviga, lato da cui si guarda e angolo di adesso
    this.lift = 8.2; // quota inquadrata; più bassa sugli schermi bassi per non coprire lo scafo
    this.aim = null; // inquadratura verso cui scivolare
    this.framed = false; this.room = 1; this.lean = new THREE.Vector3(); // barca nello spazio libero: distanza giusta e centro spostato con lo sbandamento
    this.size = 1; this.helm = [1.15, 3.15, -8.1]; // grandezza della barca e posto dietro al timoniere
    this.shake = 0; this.time = 0; this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.pointers = new Map();
    element.addEventListener('pointerdown', (e) => { this.pointers.set(e.pointerId, [e.clientX, e.clientY]); element.setPointerCapture?.(e.pointerId); });
    const drop = (e) => this.pointers.delete(e.pointerId);
    element.addEventListener('pointerup', drop); element.addEventListener('pointercancel', drop);
    element.addEventListener('pointermove', (e) => this.#drag(e));
    element.addEventListener('wheel', (e) => { e.preventDefault(); this.aim = null; this.zoom = clamp(this.zoom * Math.exp(e.deltaY * 0.0011), 0.35, 3); }, { passive: false });
    element.addEventListener('dblclick', () => this.recenter());
  }
  #drag(e) {
    const before = this.pointers.get(e.pointerId);
    if (!before) return;
    this.aim = null; // comanda la mano
    const others = [...this.pointers].filter(([id]) => id !== e.pointerId);
    if (others.length) {
      const [ox, oy] = others[0][1];
      const a = Math.hypot(before[0] - ox, before[1] - oy), b = Math.hypot(e.clientX - ox, e.clientY - oy);
      if (a > 10 && b > 10) this.zoom = clamp(this.zoom * (a / b), 0.35, 3);
    } else {
      this.yaw += (e.clientX - before[0]) * 0.3;
      this.pitch = clamp(this.pitch + (e.clientY - before[1]) * 0.2, -35, 60);
    }
    this.pointers.set(e.pointerId, [e.clientX, e.clientY]);
  }
  /** Colpo avvertito da chi guarda: breve, smorzato, più forte a bordo. */
  jolt(force) { if (!this.calm) this.shake = Math.min(1, this.shake + force); }
  recenter() { this.yaw = 0; this.pitch = 0; this.zoom = 1; this.aim = null; }
  /** Scivola verso un'altra inquadratura: angolo attorno alla barca, altezza e distanza. Chi trascina la scena la interrompe. */
  glide(aim) { this.aim = aim; }
  #glide(dt) {
    const { aim } = this, k = this.calm ? 1 : 1 - Math.exp(-dt * 1.9), turn = aim.yaw - this.yaw;
    this.yaw += (turn - Math.round(turn / 360) * 360) * k; this.pitch += (aim.pitch - this.pitch) * k; this.zoom += (aim.zoom - this.zoom) * k;
  }
  next() { this.set(MODES[(MODES.indexOf(this.mode) + 1) % MODES.length]); return CAMERAS[this.mode]; }
  set(mode) { this.mode = mode; this.recenter(); this.snap = true; }

  update(boat, pose, dt, waterAt) {
    const cam = this.camera, k = this.snap ? 1 : 1 - Math.exp(-dt * 2.2);
    if (this.heading === null || this.snap) this.heading = boat.heading;
    if (this.aim) this.#glide(dt);
    let d = boat.heading - this.heading; d -= Math.round(d / 360) * 360;
    this.heading += d * k;
    this.side += (Math.sign(boat.awa || 1) - this.side) * (this.snap ? 1 : Math.min(1, dt * 0.7));
    // Nel menu l'inquadratura è scelta a mano: resta sottovento.
    this.lee = this.framed ? 1 : quarter(boat, this.lee);
    const awa = boat.steady?.awa ?? boat.awa;
    if (Math.abs(awa) < 172 || this.snap) this.tack = Math.sign(awa) || 1; // in poppa piena il lato non cambia a ogni onda
    this.off += (ASTERN[this.lee] * this.tack - this.off) * (this.snap ? 1 : 1 - Math.exp(-dt * 0.55));
    const x = boat.x - origin.x, z = boat.z - origin.z;
    const portrait = clamp(1.25 / cam.aspect, 1, 2.4);

    if (this.mode === 'timone') {
      // Posizione solidale alla barca, dietro al timoniere e sopravento.
      const h = rad(boat.heading), roll = rad(boat.heel) * 0.5, s = this.side;
      const local = new THREE.Vector3(-s * this.helm[0], this.helm[1], this.helm[2] * this.zoom).applyAxisAngle(new THREE.Vector3(0, 0, 1), -roll);
      local.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI - h);
      cam.position.set(x + local.x, pose.heave * 0.7 + local.y, z + local.z);
      const look = h + rad(this.yaw), p = rad(clamp(4 - this.pitch * 0.8, -40, 60));
      cam.fov = 62;
      cam.up.set(0, 1, 0);
      cam.lookAt(cam.position.x + Math.sin(look) * Math.cos(p), cam.position.y + Math.sin(p), cam.position.z - Math.cos(look) * Math.cos(p));
    } else {
      const top = this.mode === 'alto';
      const radius = (top ? 120 * portrait : 33 * this.size * (this.framed ? this.room : portrait)) * this.zoom;
      const yaw = rad(this.heading + (top ? 0 : this.off) + this.yaw);
      const pitch = rad(clamp((top ? 52 : 8) + this.pitch, 2, 88));
      this.focus.set(x, (top ? 0 : this.lift) + pose.heave * 0.35, z);
      if (this.framed) { this.focus.x += this.lean.x; this.focus.z += this.lean.z; }
      const px = this.focus.x - Math.sin(yaw) * Math.cos(pitch) * radius;
      const pz = this.focus.z + Math.cos(yaw) * Math.cos(pitch) * radius;
      const floor = waterAt(px + origin.x, pz + origin.z) + 1.1;
      cam.position.set(px, Math.max(floor, this.focus.y + Math.sin(pitch) * radius), pz);
      cam.fov = 43;
      cam.lookAt(this.focus);
    }
    this.time += dt; this.shake *= Math.exp(-dt * 4.5);
    if (this.shake > 0.004) {
      const a = this.shake * (this.mode === 'timone' ? 0.085 : 0.22), t = this.time;
      cam.position.y += Math.sin(t * 47) * a; cam.position.x += Math.sin(t * 39 + 1) * a * 0.5;
      cam.rotateZ(Math.sin(t * 31) * this.shake * 0.010); cam.rotateX(Math.sin(t * 43 + 2) * this.shake * 0.009);
    }
    cam.updateProjectionMatrix();
    this.snap = false;
  }
}
