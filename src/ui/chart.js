/** Carta a tutto schermo: ci si sposta, si ingrandisce e si posa il punto di rotta con precisione. */
import { KN, angleDiff, bearing, clamp, distance, pad3 } from '../core/math.js';
import { polarSpeed, vmgTargets } from '../sim/polars.js';
import { $, put } from './dom.js';
import { range } from './hud.js';

const GRAB = 30, LIFT = 56; // raggio di presa e quanto il punto sta sopra il dito, in pixel

/** Minuti stimati per un punto, bordeggiando se è troppo al vento o troppo in poppa. */
export function estimate(world, from, to) {
  const { tws, twd } = world.playerEnv, d = distance(from.x, from.z, to.x, to.z), brg = bearing(from.x, from.z, to.x, to.z);
  const twa = angleDiff(twd, brg), a = Math.abs(twa), best = vmgTargets(tws);
  const speed = a < best.up.twa ? best.up.vmg / Math.max(0.5, Math.cos((a * Math.PI) / 180)) : a > best.down.twa ? Math.abs(best.down.vmg) / Math.max(0.5, -Math.cos((a * Math.PI) / 180)) : polarSpeed(tws, a);
  return { d, brg, twa, tack: a < best.up.twa, seconds: d / Math.max(0.3, speed * KN) };
}
const lasting = (s) => (s < 90 ? `${Math.round(s / 10) * 10} s` : s < 5400 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${String(Math.round((s % 3600) / 60)).padStart(2, '0')}`);

export class Chart {
  constructor(game, plotter) {
    this.game = game; this.plot = plotter; this.pin = null; this.open = false; this.pointers = new Map();
    const c = plotter.canvas;
    c.addEventListener('pointerdown', (e) => this.#down(e)); c.addEventListener('pointermove', (e) => this.#move(e));
    for (const type of ['pointerup', 'pointercancel']) c.addEventListener(type, (e) => this.#up(e, type === 'pointerup'));
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoomAt(Math.exp(-e.deltaY * 0.0014), e.offsetX, e.offsetY); }, { passive: false });
    c.addEventListener('keydown', (e) => this.#key(e));
    $('zoomIn').onclick = () => this.zoomAt(1.6); $('zoomOut').onclick = () => this.zoomAt(1 / 1.6);
    $('centerChart').onclick = () => { this.plot.view = null; };
    $('closeChart').onclick = () => this.hide();
    $('goPin').onclick = () => this.#confirm(false); $('addPin').onclick = () => this.#confirm(true);
    $('dropPin').onclick = () => { this.pin = null; this.refresh(); };
    $('clearWp').onclick = () => { game.world.route = []; game.say('Rotta tolta'); this.refresh(); };
    $('chartMode').onclick = () => { const polar = plotter.mode === 'carta'; plotter.mode = polar ? 'polare' : 'carta'; this.refresh(); };
  }
  show() { this.open = true; this.pin = null; this.plot.view = null; this.plot.mode = 'carta'; $('bigchart').hidden = false; this.refresh(); this.plot.canvas.focus({ preventScroll: true }); }
  hide() { this.open = false; this.pin = null; this.pointers.clear(); this.drag = null; $('bigchart').hidden = true; this.plot.canvas.blur(); }

  /** Da qui in poi la vista la decide chi guarda, non la barca. */
  #free() { const p = this.plot; return p.view ??= { x: p.center.x, z: p.center.z, scale: p.scale }; }
  zoomAt(f, px = this.plot.w / 2, py = this.plot.h / 2) {
    const p = this.plot, v = this.#free(), at = p.toWorld(px, py), scale = clamp(v.scale * f, 0.0015, 6);
    v.x = at.x - (px - p.w / 2) / scale; v.z = at.z - (py - p.h / 2) / scale; v.scale = scale;
    Object.assign(p.center, { x: v.x, z: v.z }); p.scale = scale;
  }
  /** Punto afferrabile vicino al tocco: prima quello provvisorio, poi le tappe già in rotta. */
  #near(px, py) {
    const hit = (w) => { const [x, y] = this.plot.toScreen(w.x, w.z); return Math.hypot(x - px, y - py) < GRAB; };
    if (this.pin && hit(this.pin)) return this.pin;
    return this.game.world.route.find(hit) ?? null;
  }
  #down(e) {
    if (this.plot.mode !== 'carta') return;
    this.plot.canvas.setPointerCapture(e.pointerId); this.plot.canvas.focus({ preventScroll: true });
    this.pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (this.pointers.size > 1) { this.drag = { kind: 'pinch' }; return; }
    const point = this.#near(e.offsetX, e.offsetY);
    if (point) { const [x, y] = this.plot.toScreen(point.x, point.z); this.drag = { kind: 'point', point, dx: x - e.offsetX, dy: y - e.offsetY, lift: e.pointerType === 'mouse' ? 0 : LIFT, moved: 0 }; }
    else this.drag = { kind: 'pan', moved: 0 };
    this.active = point;
  }
  #move(e) {
    const c = this.plot.canvas, before = this.pointers.get(e.pointerId);
    if (!before) { c.classList.toggle('grab', !!this.#near(e.offsetX, e.offsetY)); return; }
    const p = this.plot, d = this.drag, now = [e.offsetX, e.offsetY], mx = now[0] - before[0], my = now[1] - before[1];
    if (d?.kind === 'pinch') {
      const other = [...this.pointers].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const a = Math.hypot(before[0] - other[0], before[1] - other[1]), b = Math.hypot(now[0] - other[0], now[1] - other[1]), v = this.#free();
        v.x -= mx / 2 / v.scale; v.z -= my / 2 / v.scale; Object.assign(p.center, { x: v.x, z: v.z });
        if (a > 8 && b > 8) this.zoomAt(b / a, (now[0] + other[0]) / 2, (now[1] + other[1]) / 2);
      }
    } else if (d) {
      d.moved += Math.hypot(mx, my);
      if (d.moved > 5) {
        if (d.kind === 'pan') { if (!d.on) { d.on = true; this.#free(); } const v = this.#free(); v.x -= mx / v.scale; v.z -= my / v.scale; Object.assign(p.center, { x: v.x, z: v.z }); c.classList.add('moving'); }
        else {
          // Il punto si stacca dal polpastrello, così si vede dove va.
          d.up = Math.min(1, (d.up ?? 0) + 0.12); this.#free();
          const w = p.toWorld(now[0] + d.dx * (1 - d.up), now[1] + d.dy * (1 - d.up) - d.lift * d.up); d.point.x = w.x; d.point.z = w.z;
        }
      }
    }
    this.pointers.set(e.pointerId, now);
    this.refresh();
  }
  #up(e, done) {
    const d = this.drag;
    this.pointers.delete(e.pointerId); this.plot.canvas.classList.remove('moving');
    if (this.pointers.size) return;
    this.drag = null;
    if (done && d?.kind === 'pan' && d.moved <= 5 && this.plot.mode === 'carta') { this.#free(); this.pin = this.plot.toWorld(e.offsetX, e.offsetY); this.active = this.pin; }
    this.refresh();
  }
  #key(e) {
    const k = e.key, step = (e.shiftKey ? 20 : 2) / this.plot.scale, v = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (v) {
      const w = this.pin ?? (this.game.world.route.includes(this.active) ? this.active : null);
      if (w) { this.#free(); w.x += v[0] * step; w.z += v[1] * step; } else { const c = this.#free(); c.x += v[0] * 40 / c.scale; c.z += v[1] * 40 / c.scale; }
    } else if (k === '+' || k === '=') this.zoomAt(1.4);
    else if (k === '-') this.zoomAt(1 / 1.4);
    else if (k === 'Enter' && this.pin) this.#confirm(false);
    else if (k === 'Delete' || k === 'Backspace') { this.pin = null; }
    else return;
    e.preventDefault(); e.stopPropagation(); this.refresh();
  }
  #confirm(append) {
    if (!this.pin) return;
    this.game.setWaypoint({ ...this.pin }, append);
    this.pin = null; this.active = null;
    if (append) this.refresh(); else this.hide();
  }

  refresh() {
    if (!this.open) return;
    const { world } = this.game, b = world.player, { pin, plot } = this, has = world.route.length > 0, polar = plot.mode === 'polare';
    const [state, title, info] = this.game.controls.pilotStatus();
    put($('chartInfo'), `${title}. ${info}`); $('chartInfo').dataset.state = state;
    put($('chartMode'), polar ? 'Carta' : 'Polare');
    for (const id of ['zoomIn', 'zoomOut', 'centerChart']) $(id).hidden = polar;
    $('goPin').hidden = $('dropPin').hidden = !pin; $('addPin').hidden = !pin || !has; $('clearWp').hidden = !!pin || !has;
    document.querySelector('.chart-foot').hidden = polar;
    const tell = (from, to) => { const e = estimate(world, from, to); return `${pad3(e.brg)}°, ${range(e.d)}, circa ${lasting(e.seconds)}${e.tack ? ', bordeggiando' : `, ${Math.round(Math.abs(e.twa))}° al vento`}`; };
    if (pin) put($('pinInfo'), `Punto a ${tell(b, pin)}. Trascinalo per spostarlo.`);
    else if (has) {
      let total = 0, last = b; for (const w of world.route) { total += estimate(world, last, w).seconds; last = w; }
      put($('pinInfo'), world.route.length > 1 ? `${world.route.length} tappe, circa ${lasting(total)}. Prima tappa a ${tell(b, world.route[0])}.` : `In rotta: ${tell(b, world.route[0])}.`);
    } else put($('pinInfo'), 'Tocca la carta per posare il punto. Trascina per spostarti.');
    plot.pin = pin; plot.holding = this.drag?.kind === 'point' && this.drag.moved > 5 ? this.drag.point : null;
  }
}
