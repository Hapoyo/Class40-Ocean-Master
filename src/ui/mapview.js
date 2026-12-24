/** Carta che si sposta e si ingrandisce con dita, mouse, rotella e tasti. Chi la usa dice che cosa si può afferrare e che cosa disegnare. */
import { clamp } from '../core/math.js';

const GRAB = 26, LIFT = 52, TAP = 6; // raggio di presa, quanto un punto trascinato sta sopra il dito, tolleranza di un tocco: in pixel

export class MapView {
  /**
   * `find(px, py)`: cosa c'è sotto il dito, o null. `onTap(world, thing)`, `onDrag(thing, world)`, `onDrop(thing)`, `onChange()` a ogni movimento.
   * `pad`: spazio coperto da altri pannelli { top, right, bottom, left }.
   */
  constructor(canvas, { find = () => null, onTap = () => {}, onDrag = null, onDrop = () => {}, onChange = () => {}, min = 0.002, max = 4 } = {}) {
    Object.assign(this, { canvas, g: canvas.getContext('2d'), find, onTap, onDrag, onDrop, onChange, min, max, x: 0, z: 0, scale: 0.1, w: 0, h: 0, pad: { top: 0, right: 0, bottom: 0, left: 0 }, pointers: new Map(), held: null });
    canvas.addEventListener('pointerdown', (e) => this.#down(e)); canvas.addEventListener('pointermove', (e) => this.#move(e));
    for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, (e) => this.#up(e, type === 'pointerup'));
    canvas.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY); }, { passive: false });
  }
  get cx() { return (this.w + this.pad.left - this.pad.right) / 2; }
  get cy() { return (this.h + this.pad.top - this.pad.bottom) / 2; }
  /** Metri del mondo -> pixel (nord in alto), e viceversa. */
  toScreen(x, z) { return [this.cx + (x - this.x) * this.scale, this.cy + (z - this.z) * this.scale]; }
  toWorld(px, py) { return { x: this.x + (px - this.cx) / this.scale, z: this.z + (py - this.cy) / this.scale }; }
  /** Prepara la tela alla sua misura; falso se non si vede. */
  ready() {
    const ratio = Math.min(devicePixelRatio || 1, 3), { canvas } = this, w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return false;
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    this.w = w; this.h = h; this.ratio = ratio; this.g.setTransform(ratio, 0, 0, ratio, 0, 0);
    return true;
  }
  /** Inquadra una lista di punti nello spazio libero. */
  fit(points, room = 34) {
    if (!points.length || !this.ready()) return;
    const xs = points.map((p) => p.x), zs = points.map((p) => p.z), a = [Math.min(...xs), Math.min(...zs)], b = [Math.max(...xs), Math.max(...zs)], { pad } = this;
    this.x = (a[0] + b[0]) / 2; this.z = (a[1] + b[1]) / 2;
    this.scale = clamp(Math.min((this.w - pad.left - pad.right - room * 2) / Math.max(200, b[0] - a[0]), (this.h - pad.top - pad.bottom - room * 2) / Math.max(200, b[1] - a[1])), this.min, this.max);
    this.onChange();
  }
  zoom(f, px = this.cx, py = this.cy) { const at = this.toWorld(px, py); this.scale = clamp(this.scale * f, this.min, this.max); this.x = at.x - (px - this.cx) / this.scale; this.z = at.z - (py - this.cy) / this.scale; this.onChange(); }
  pan(dx, dy) { this.x -= dx / this.scale; this.z -= dy / this.scale; this.onChange(); }

  #down(e) {
    this.canvas.setPointerCapture(e.pointerId); this.canvas.focus({ preventScroll: true }); this.pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (this.pointers.size > 1) { this.drag = { pinch: true, moved: 1e3 }; this.held = null; return; }
    const thing = this.find(e.offsetX, e.offsetY, GRAB), [x, y] = thing && this.onDrag ? this.toScreen(thing.x, thing.z) : [0, 0];
    this.drag = { thing, moved: 0, dx: x - e.offsetX, dy: y - e.offsetY, lift: e.pointerType === 'mouse' ? 0 : LIFT, up: 0 };
  }
  #move(e) {
    const before = this.pointers.get(e.pointerId), d = this.drag;
    if (!before) { this.canvas.classList.toggle('grab', !!this.find(e.offsetX, e.offsetY, GRAB)); return; }
    const now = [e.offsetX, e.offsetY], dx = now[0] - before[0], dy = now[1] - before[1];
    this.pointers.set(e.pointerId, now); if (!d) return;
    if (d.pinch) {
      const other = [...this.pointers].find(([id]) => id !== e.pointerId)?.[1]; if (!other) return;
      const a = Math.hypot(before[0] - other[0], before[1] - other[1]), b = Math.hypot(now[0] - other[0], now[1] - other[1]); this.pan(dx / 2, dy / 2);
      if (a > 8 && b > 8) this.zoom(b / a, (now[0] + other[0]) / 2, (now[1] + other[1]) / 2);
      return;
    }
    if ((d.moved += Math.hypot(dx, dy)) <= TAP) return;
    if (d.thing && this.onDrag) {
      // Il punto si stacca dal polpastrello, così si vede dove va.
      d.up = Math.min(1, d.up + 0.12); this.held = d.thing; this.onDrag(d.thing, this.toWorld(now[0] + d.dx * (1 - d.up), now[1] + d.dy * (1 - d.up) - d.lift * d.up)); this.onChange();
    } else { this.canvas.classList.add('moving'); this.pan(dx, dy); }
  }
  #up(e, done) {
    const d = this.drag; this.pointers.delete(e.pointerId); this.canvas.classList.remove('moving'); if (this.pointers.size) return;
    this.drag = null; const { held } = this; this.held = null;
    if (held) this.onDrop(held); else if (done && d && d.moved <= TAP) this.onTap(this.toWorld(e.offsetX, e.offsetY), d.thing);
    this.onChange();
  }
}

/* ---- pezzi di disegno comuni ---- */
export const INK = { sea: '#0d2836', grid: 'rgba(214,232,240,.09)', text: '#b4c6cf', white: '#f2f5f4', accent: '#f07a3a', gold: '#ffd27a', wind: '#8fd0ff', bad: '#ff5a4d', good: '#35cf7b' };
/** Griglia a passo tondo; ritorna il passo in metri. */
export function drawGrid(view) {
  const { g, w, h, scale } = view, step = [50, 100, 200, 500, 926, 1852, 3704, 9260].find((s) => s * scale > 46) ?? 18520, a = view.toWorld(0, 0), b = view.toWorld(w, h);
  g.strokeStyle = INK.grid; g.lineWidth = 1; g.beginPath();
  for (let x = Math.ceil(a.x / step) * step; x < b.x; x += step) { const [px] = view.toScreen(x, 0); g.moveTo(px, 0); g.lineTo(px, h); }
  for (let z = Math.ceil(a.z / step) * step; z < b.z; z += step) { const [, py] = view.toScreen(0, z); g.moveTo(0, py); g.lineTo(w, py); }
  g.stroke();
  return step;
}
/** Scala in basso a sinistra: quanto è lungo un quadretto. */
export function drawScale({ g, h, scale, pad }, step) {
  const px = step * scale, y = h - pad.bottom - 14, x = pad.left + 14;
  g.strokeStyle = g.fillStyle = INK.text; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x, y); g.lineTo(x + px, y); g.lineTo(x + px, y - 5); g.stroke();
  g.font = '12px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(step < 926 ? `${step} m` : `${step / 1852} mg`.replace('.', ','), x + 4, y - 3);
}
/** Freccia nel verso in cui soffia il vento, con i nodi accanto. */
export function drawWind(g, x, y, twd, label) {
  g.save(); g.translate(x, y); g.rotate(((twd + 180) * Math.PI) / 180); g.strokeStyle = g.fillStyle = INK.wind; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(0, 13); g.lineTo(0, -6); g.stroke(); g.beginPath(); g.moveTo(0, -14); g.lineTo(6, -3); g.lineTo(-6, -3); g.fill(); g.restore();
  g.fillStyle = INK.wind; g.font = '600 14px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(label, x + 20, y);
}
export function drawBuoy(g, [x, y], text, color = INK.accent, r = 8) {
  g.fillStyle = color; g.strokeStyle = 'rgba(9,26,38,.85)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
  if (text) { g.fillStyle = '#1b0e05'; g.font = `700 ${Math.round(r * 1.5)}px Barlow, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y + 0.5); }
}
/** Barca vista dall'alto. */
export function drawHull(g, [x, y], heading, color, s) {
  g.save(); g.translate(x, y); g.rotate((heading * Math.PI) / 180); g.fillStyle = color; g.strokeStyle = 'rgba(11,30,43,.9)'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(0, -s * 1.35); g.quadraticCurveTo(s * 0.8, -s * 0.2, s * 0.6, s); g.lineTo(-s * 0.6, s); g.quadraticCurveTo(-s * 0.8, -s * 0.2, 0, -s * 1.35); g.fill(); g.stroke(); g.restore();
}
