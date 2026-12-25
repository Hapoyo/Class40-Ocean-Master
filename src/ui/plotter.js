/** Plotter tattico e diagramma polare. Disegno e tocco usano la stessa trasformazione. */
import { clamp, headingVec, rad } from '../core/math.js';
import { laylines } from '../sim/nav.js';
import { drawCoast } from './coast.js';
import { ink } from './ink.js';

const C = { grid: 'rgba(214,232,240,.10)', text: '#b4c6cf', white: '#f2f5f4', accent: '#f07a3a', gold: '#ffd27a', wind: '#8fd0ff', current: '#5fe0c4', port: '#ff5a4d', stbd: '#35cf7b' };

export class Plotter {
  constructor(canvas, big = false) {
    this.big = big; this.view = null; this.pin = null; this.holding = null; // vista scelta a mano, punto provvisorio, punto trascinato
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.mode = 'carta'; this.zoom = 1; this.scale = 0.1; this.center = { x: 0, z: 0 };
    this.trail = []; this.lastTrail = -1e9;
  }
  reset() { this.trail.length = 0; this.lastTrail = -1e9; this.zoom = 1; this.scale = null; this.view = null; this.gustAt = -1e9; }
  /** Coordinate mondo -> pixel CSS (nord in alto). */
  toScreen(x, z) { return [this.w / 2 + (x - this.center.x) * this.scale, this.h / 2 + (z - this.center.z) * this.scale]; }
  toWorld(px, py) { return { x: this.center.x + (px - this.w / 2) / this.scale, z: this.center.z + (py - this.h / 2) / this.scale }; }

  #prepare() {
    const ratio = Math.min(devicePixelRatio || 1, 3), w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return false;
    if (this.canvas.width !== Math.round(w * ratio) || this.canvas.height !== Math.round(h * ratio)) { this.canvas.width = Math.round(w * ratio); this.canvas.height = Math.round(h * ratio); }
    this.w = w; this.h = h;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.ctx.clearRect(0, 0, w, h);
    return true;
  }
  track(boat, time) {
    if (time - this.lastTrail < 2) return;
    this.lastTrail = time;
    this.trail.push([boat.x, boat.z]);
    if (this.trail.length > 2400) this.trail.splice(0, this.trail.length, ...this.trail.filter((_, i) => i % 2 === 0));
  }
  draw(world, goal) {
    if (!this.#prepare()) return;
    if (this.mode === 'carta') this.#chart(world, goal); else this.#polar(world.player);
  }

  /** Raffiche fino a un miglio scarso, cioè quelle che da bordo si riescono a vedere. */
  #gusts(world) {
    const { wind } = world, N = this.big ? 84 : 40, M = Math.max(8, Math.round((N * this.h) / this.w));
    const layer = this.layer ??= document.createElement('canvas'), g = layer.getContext('2d');
    if (layer.width !== N || layer.height !== M) { layer.width = N; layer.height = M; }
    const image = g.createImageData(N, M), strong = clamp((wind.gust - wind.tws) / 4, 0.25, 1);
    for (let j = 0, k = 0; j < M; j++) for (let i = 0; i < N; i++, k += 4) {
      const p = this.toWorld(((i + 0.5) / N) * this.w, ((j + 0.5) / M) * this.h), v = wind.gustAt(p.x, p.z), far = Math.hypot(p.x - world.player.x, p.z - world.player.z);
      image.data.set([143, 208, 255, 255 * 0.50 * strong * clamp((v - 0.12) / 0.6, 0, 1) * clamp((1500 - far) / 500, 0, 1)], k);
    }
    g.putImageData(image, 0, 0);
    this.ctx.imageSmoothingEnabled = true; this.ctx.drawImage(layer, 0, 0, this.w, this.h);
  }

  #fit(world, goal) {
    const b = world.player;
    if (this.view) { this.scale = this.view.scale; this.center.x = this.view.x; this.center.z = this.view.z; return; }
    const focus = goal ?? { x: b.x, z: b.z };
    const dx = Math.abs(focus.x - b.x), dz = Math.abs(focus.z - b.z);
    const margin = Math.min(this.w, this.h) * 0.34;
    const wanted = clamp(Math.min((this.w - margin) / Math.max(dx, 1), (this.h - margin) / Math.max(dz, 1)), 0.004, 0.42) * this.zoom;
    this.scale = this.scale === null ? wanted : this.scale + (wanted - this.scale) * 0.12;
    this.center.x = (b.x + focus.x) / 2; this.center.z = (b.z + focus.z) / 2;
    if (this.zoom > 1.3) { this.center.x = b.x; this.center.z = b.z; }
  }

  #chart(world, goal) {
    const g = this.ctx, { race } = world, b = world.player;
    this.#fit(world, goal);
    if (this.scale > 0.012) this.#gusts(world);
    drawCoast(g, this, world.land);
    // Griglia a passo tondo con scala in metri o miglia.
    const steps = [50, 100, 200, 500, 926, 1852, 3704, 9260];
    const step = steps.find((s) => s * this.scale > 34) ?? 18520;
    g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath();
    const a = this.toWorld(0, 0), z = this.toWorld(this.w, this.h);
    for (let x = Math.ceil(a.x / step) * step; x < z.x; x += step) { const [px] = this.toScreen(x, 0); g.moveTo(px, 0); g.lineTo(px, this.h); }
    for (let y = Math.ceil(a.z / step) * step; y < z.z; y += step) { const [, py] = this.toScreen(0, y); g.moveTo(0, py); g.lineTo(this.w, py); }
    g.stroke();

    if (goal) this.#laylines(world, goal);
    if (!race.free) {
      const { line, finish, marks, buoys } = race.course, { leg } = race.player;
      for (const [a, b, color] of [[line.pin, line.committee, C.gold], ...(finish.buoys ? [[...finish.buoys, C.stbd]] : [])]) { g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); g.moveTo(...this.toScreen(a.x, a.z)); g.lineTo(...this.toScreen(b.x, b.z)); g.stroke(); }
      buoys.forEach((m, i) => {
        // Spenta quando non serve più, cioè quando non resta un giro in cui ripassarci.
        const [x, y] = this.toScreen(m.x, m.z), done = !marks.some((k, n) => n >= leg && k.buoy === i);
        g.globalAlpha = done ? 0.35 : 1; g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill();
        g.fillStyle = C.white; g.font = '600 12px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(String(i + 1), x + 8, y); g.globalAlpha = 1;
      });
    }
    if (this.trail.length > 1) {
      g.strokeStyle = 'rgba(242,245,244,.45)'; g.lineWidth = 1.2; g.beginPath();
      this.trail.forEach(([x, y], i) => { const p = this.toScreen(x, y); if (i) g.lineTo(...p); else g.moveTo(...p); });
      g.lineTo(...this.toScreen(b.x, b.z)); g.stroke();
    }
    for (const e of race.entries.slice(1)) this.#boat(e.boat, ink(e.color), 5);
    this.#route(world);
    if (world.pilot.course !== null && world.pilot.course !== undefined) {
      const [x, y] = this.toScreen(b.x, b.z), [dx, dz] = headingVec(world.pilot.course);
      g.strokeStyle = g.fillStyle = C.stbd; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * 46, y + dz * 46); g.stroke();
      g.beginPath(); g.arc(x + dx * 46, y + dz * 46, 3.5, 0, 7); g.fill();
    }
    this.#boat(b, C.white, this.big ? 11 : 7);
    if (this.pin) this.#target(this.pin, C.accent, this.holding === this.pin);

    // Vento: la freccia indica dove soffia. Corrente: dove va.
    const { twd, tws } = world.playerEnv;
    const top = this.big ? this.h * 0.5 - 60 : 18, left = this.big ? 26 : 16;
    this.#arrow(left, top, twd + 180, C.wind, this.big || this.h > 130 ? `${Math.round(tws)} kn` : '');
    if (world.current.speed > 0.05 && (this.big || this.h > 130)) this.#arrow(left, top + 34, world.current.dir, C.current, `${world.current.speed.toFixed(1).replace('.', ',')} kn`);
    const px = step * this.scale;
    if (!this.big) { g.fillStyle = C.text; g.font = '11px Barlow, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'top'; g.fillText('N', this.w - 7, 5); return; }
    const foot = this.h - 150;
    g.strokeStyle = C.text; g.lineWidth = 1.5; g.beginPath(); g.moveTo(14, foot - 5); g.lineTo(14, foot); g.lineTo(14 + px, foot); g.lineTo(14 + px, foot - 5); g.stroke();
    g.fillStyle = C.text; g.font = '12px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'bottom';
    g.fillText(step < 926 ? `${step} m` : `${step / 1852} mg`.replace('.', ','), 18, foot - 4);
  }

  /** Tappe in ordine, unite alla barca. */
  #route(world) {
    const g = this.ctx, { route } = world;
    if (!route.length) return;
    g.strokeStyle = C.gold; g.lineWidth = 1.6; g.setLineDash([7, 5]); g.beginPath(); g.moveTo(...this.toScreen(world.player.x, world.player.z));
    for (const w of route) g.lineTo(...this.toScreen(w.x, w.z));
    g.stroke(); g.setLineDash([]);
    route.forEach((w, i) => this.#target(w, C.gold, this.holding === w, route.length > 1 ? String(i + 1) : ''));
  }
  /** Punto di rotta: mirino aperto al centro, così il punto esatto resta visibile. */
  #target(w, color, held, text = '') {
    const g = this.ctx, [x, y] = this.toScreen(w.x, w.z), r = this.big ? 13 : 5, arm = this.big ? 9 : 3;
    g.strokeStyle = color; g.lineWidth = this.big ? 2.2 : 1.8; g.beginPath(); g.arc(x, y, r, 0, 7);
    for (const [ux, uy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(x + ux * (r - arm * 0.4), y + uy * (r - arm * 0.4)); g.lineTo(x + ux * (r + arm), y + uy * (r + arm)); }
    g.stroke(); g.fillStyle = color; g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill();
    if (held) { g.globalAlpha = 0.5; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y); g.lineTo(x - r - arm - 4, y); g.moveTo(x + r + arm + 4, y); g.lineTo(this.w, y); g.moveTo(x, 0); g.lineTo(x, y - r - arm - 4); g.moveTo(x, y + r + arm + 4); g.lineTo(x, this.h); g.stroke(); g.globalAlpha = 1; }
    if (text && this.big) { g.font = '600 15px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(text, x + r + 4, y - r * 0.5); }
  }
  #laylines(world, goal) {
    const g = this.ctx, b = world.player, { twd, tws } = world.playerEnv;
    const rel = Math.abs(((Math.atan2(goal.x - b.x, b.z - goal.z) * 180) / Math.PI - twd + 540) % 360 - 180);
    const { polar } = world.ship, best = polar.targets(tws), mode = rel < best.up.twa + 6 ? 'up' : rel > best.down.twa - 6 ? 'down' : null;
    const [gx, gy] = this.toScreen(goal.x, goal.z);
    g.setLineDash([4, 4]); g.lineWidth = 1.3;
    if (mode) {
      laylines(twd, tws, mode, polar, world.current).forEach((h, i) => {
        const [dx, dz] = headingVec(h);
        // Rosso: ultimo bordo con mure a sinistra. Verde: mure a dritta.
        g.strokeStyle = i ? C.port : C.stbd; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + dx * 600, gy + dz * 600); g.stroke();
      });
    } else { g.strokeStyle = C.gold; g.beginPath(); g.moveTo(...this.toScreen(b.x, b.z)); g.lineTo(gx, gy); g.stroke(); }
    g.setLineDash([]);
    const [bx, by] = this.toScreen(b.x, b.z), [cx, cz] = headingVec(b.cog);
    g.strokeStyle = 'rgba(242,245,244,.6)'; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + cx * 34, by + cz * 34); g.stroke();
  }
  #boat(b, color, s) {
    const g = this.ctx, [x, y] = this.toScreen(b.x, b.z);
    g.save(); g.translate(x, y); g.rotate(rad(b.heading));
    g.fillStyle = color; g.strokeStyle = 'rgba(11,30,43,.9)'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(0, -s * 1.35); g.quadraticCurveTo(s * 0.8, -s * 0.2, s * 0.6, s); g.lineTo(-s * 0.6, s); g.quadraticCurveTo(-s * 0.8, -s * 0.2, 0, -s * 1.35); g.fill(); g.stroke();
    g.restore();
  }
  #arrow(x, y, heading, color, label) {
    const g = this.ctx;
    g.save(); g.translate(x, y); g.rotate(rad(heading)); g.strokeStyle = g.fillStyle = color; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(0, 11); g.lineTo(0, -5); g.stroke(); g.beginPath(); g.moveTo(0, -12); g.lineTo(5, -3); g.lineTo(-5, -3); g.fill(); g.restore();
    g.fillStyle = color; g.font = '600 13px Barlow, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(label, x + 17, y);
  }

  #polar(boat) {
    const g = this.ctx, side = Math.sign(boat.twa) || 1, R = Math.min(this.w - 46, (this.h - (this.big ? 150 : 0)) / 2 - 12, 420);
    const cx = this.big ? this.w / 2 - side * Math.min(R * 0.55, this.w / 2 - 16) : side > 0 ? 16 : this.w - 16, cy = this.h * 0.47;
    const { polar } = boat.spec, best = polar.targets(boat.tws);
    let max = 4;
    for (let a = 30; a <= 180; a += 10) max = Math.max(max, polar.speed(boat.tws, a));
    max = Math.max(max, boat.speed) * 1.05;
    const at = (a, v) => [cx + side * Math.sin(rad(a)) * (v / max) * R * 1.2, cy - Math.cos(rad(a)) * (v / max) * R * 1.02];
    g.lineWidth = 1; g.strokeStyle = C.grid; g.fillStyle = C.text; g.font = '11px Barlow, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const ring = max > 12 ? 5 : 2;
    for (let v = ring; v < max; v += ring) {
      g.beginPath(); for (let a = 0; a <= 180; a += 6) { const p = at(a, v); if (a) g.lineTo(...p); else g.moveTo(...p); } g.stroke();
      g.fillText(String(v), ...at(90, v));
    }
    const curve = (color, tws, width) => { g.strokeStyle = color; g.lineWidth = width; g.beginPath(); for (let a = 28; a <= 180; a += 2) { const p = at(a, polar.speed(tws, a)); if (a > 28) g.lineTo(...p); else g.moveTo(...p); } g.stroke(); };
    curve(C.wind, boat.tws, 2);
    g.setLineDash([3, 3]); g.strokeStyle = C.gold;
    for (const t of [best.up, best.down]) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(...at(t.twa, t.speed)); g.stroke(); }
    g.setLineDash([]);
    g.fillStyle = C.accent; g.beginPath(); g.arc(...at(Math.abs(boat.twa), boat.speed), 5, 0, 7); g.fill();
    g.fillStyle = C.gold; g.textAlign = side > 0 ? 'right' : 'left'; g.font = '600 13px Barlow, sans-serif';
    const x = this.big ? clamp(cx + side * (R * 1.2 + 110), 8, this.w - 8) : side > 0 ? this.w - 8 : 8;
    g.fillText(`Bolina ${Math.round(best.up.twa)}°`, x, cy - 40); g.fillText(`Poppa ${Math.round(best.down.twa)}°`, x, cy - 18);
  }
}

/** Grafico di vento, raffiche e onde delle previsioni. */
export function drawForecast(canvas, rows, selected) {
  const ratio = Math.min(devicePixelRatio || 1, 3), w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w) return;
  canvas.width = w * ratio; canvas.height = h * ratio;
  const g = canvas.getContext('2d'); g.scale(ratio, ratio);
  const L = 26, R = 28, T = 22, B = 20, n = rows.length - 1;
  const maxWind = Math.max(10, ...rows.map((r) => r.gust)) * 1.08, maxSea = Math.max(1, ...rows.map((r) => r.total)) * 1.5;
  const x = (i) => L + (i / n) * (w - L - R), yw = (v) => h - B - (v / maxWind) * (h - T - B), ys = (v) => h - B - (v / maxSea) * (h - T - B);
  g.font = '12px Barlow, sans-serif'; g.textBaseline = 'middle'; g.lineWidth = 1;
  for (let v = 0; v <= maxWind; v += maxWind > 30 ? 10 : 5) { g.strokeStyle = C.grid; g.beginPath(); g.moveTo(L, yw(v)); g.lineTo(w - R, yw(v)); g.stroke(); g.fillStyle = C.text; g.textAlign = 'right'; g.fillText(String(v), L - 5, yw(v)); }
  g.fillStyle = 'rgba(95,224,196,.22)'; g.beginPath(); g.moveTo(x(0), h - B); rows.forEach((r, i) => g.lineTo(x(i), ys(r.total))); g.lineTo(x(n), h - B); g.fill();
  const line = (key, color, dash) => { g.setLineDash(dash); g.strokeStyle = color; g.lineWidth = 2; g.beginPath(); rows.forEach((r, i) => (i ? g.lineTo(x(i), yw(r[key])) : g.moveTo(x(i), yw(r[key])))); g.stroke(); g.setLineDash([]); };
  line('gust', C.accent, [4, 4]); line('tws', C.wind, []);
  g.textAlign = 'center'; g.fillStyle = C.text;
  rows.forEach((r, i) => { const d = new Date(r.time); if (d.getHours() % 6 === 0) g.fillText(`${d.getHours()}:00`, clamp(x(i), L + 14, w - R - 10), h - 9); });
  g.strokeStyle = C.white; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x(selected), T - 4); g.lineTo(x(selected), h - B); g.stroke();
  g.textAlign = 'left'; g.font = '600 13px Barlow, sans-serif';
  g.fillStyle = C.wind; g.fillText('Vento kn', L, 10); g.fillStyle = C.accent; g.fillText('Raffica', L + 62, 10); g.fillStyle = C.current; g.textAlign = 'right'; g.fillText(`Onda max ${Math.max(...rows.map((r) => r.total)).toFixed(1).replace('.', ',')} m`, w - 6, 10);
}
