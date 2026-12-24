/** Globo: si gira con un dito, ci si avvicina fino alle coste vere, si tocca il mare per scegliere dove andare. */
import { clamp, deg, headingVec, rad } from '../core/math.js';
import { calm } from '../geo/calm.js';
import { R as EARTH, coordinates, fromVec, parseCoordinates, toVec, wrapLon } from '../geo/geo.js';
import { loadAtlas } from '../geo/mondo.js';
import { DEEPEST, FINER, SIZE, fromTile, metresPerPixel, toTile } from '../geo/tiles.js';
import { level, survey, under } from '../geo/waterline.js';
import { fetchForecast, findPlaces } from '../services/weather.js';
import { quarterOf } from './brief.js';
import { $, comma, put, title } from './dom.js';
import { blockedHere } from './menu.js';
import { SEA, relief } from './relief.js';

const C = { sea: `rgb(${SEA})`, bright: '#17506b', land: '#c1b085', coast: 'rgba(60,46,24,.75)', grid: 'rgba(214,232,240,.10)', white: '#f2f5f4', accent: '#f07a3a', wind: '#8fd0ff' };
const DETAIL = 900;      // m per pixel: più vicino di così arrivano le coste vere
const CLOSE = 130;       // m per punto dei rilievi: più fitti di così vanno ripuliti dai falsi scogli
const CLOSEST = 7;       // m per pixel, il massimo avvicinamento
const SURVEY = 12;       // zoom in cui si misura il livello del mare: i tasselli più fitti sono troppo piccoli e usano la misura di questo
const LAKES = 9;         // zoom da cui le rive dei laghi si leggono nei rilievi
const TAP = 7;           // pixel di tolleranza fra un tocco e un trascinamento
const MARGIN = 1600;     // m al largo quando si sceglie un punto a terra

/** Disegno della sfera in proiezione ortografica, con il nord in alto. */
export class Earth {
  constructor(canvas, atlas, tiles = null) { Object.assign(this, { canvas, atlas, tiles, g: canvas.getContext('2d'), lat: 32, lon: 13, r: 100, art: new Map() }); }
  size() {
    const ratio = Math.min(devicePixelRatio || 1, 3), w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (this.canvas.width !== Math.round(w * ratio) || this.canvas.height !== Math.round(h * ratio)) { this.canvas.width = Math.round(w * ratio); this.canvas.height = Math.round(h * ratio); }
    this.w = w; this.h = h; this.ratio = ratio;
    return w > 0 && h > 0;
  }
  /** Assi della vista: est, nord e verso chi guarda, più il centro del disco sullo schermo. */
  #aim() {
    const a = rad(this.lat), b = rad(this.lon);
    this.c = toVec(this.lat, this.lon); this.e = [-Math.sin(b), Math.cos(b), 0]; this.n = [-Math.sin(a) * Math.cos(b), -Math.sin(a) * Math.sin(b), Math.cos(a)];
    this.cx = this.w / 2; this.cy = this.middle ?? this.h / 2;
  }
  project(v) { const { c, e, n, r } = this; return [this.cx + (v[0] * e[0] + v[1] * e[1]) * r, this.cy - (v[0] * n[0] + v[1] * n[1] + v[2] * n[2]) * r, v[0] * c[0] + v[1] * c[1] + v[2] * c[2]]; }
  /** Punto della Terra sotto un pixel, null se si guarda nel vuoto. */
  at(px, py) {
    this.#aim();
    const x = (px - this.cx) / this.r, y = -(py - this.cy) / this.r, q = 1 - x * x - y * y;
    if (q < 0) return null;
    const z = Math.sqrt(q), { c, e, n } = this;
    return fromVec([0, 1, 2].map((i) => e[i] * x + n[i] * y + c[i] * z));
  }

  draw({ spot = null, wind = null, pulse = 0, names = true } = {}) {
    if (!this.size()) return;
    this.#aim();
    const { g, w, h, r, cx, cy, ratio } = this;
    g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, w, h);
    const whole = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)), full = r > whole;
    if (full) { g.fillStyle = C.sea; g.fillRect(0, 0, w, h); } else {
      const glow = g.createRadialGradient(cx, cy, r * 0.97, cx, cy, r * 1.16); glow.addColorStop(0, 'rgba(120,190,225,.55)'); glow.addColorStop(0.25, 'rgba(90,165,210,.20)'); glow.addColorStop(1, 'rgba(90,165,210,0)');
      g.fillStyle = glow; g.beginPath(); g.arc(cx, cy, r * 1.16, 0, 7); g.fill();
    }
    g.save(); g.beginPath(); if (full) g.rect(0, 0, w, h); else g.arc(cx, cy, r, 0, 7); g.clip();
    if (r < 4000) { const k = clamp((4000 - r) / 2500, 0, 1), light = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, 0, cx, cy, r * 1.05); g.fillStyle = C.sea; g.fillRect(0, 0, w, h); light.addColorStop(0, C.bright); light.addColorStop(0.75, C.sea); light.addColorStop(1, '#0a2433'); g.globalAlpha = k; g.fillStyle = light; g.fillRect(cx - r, cy - r, r * 2, r * 2); g.globalAlpha = 1; }
    const sight = r > whole ? Math.asin(whole / r) : Math.PI / 2, detail = this.tiles && EARTH / r < DETAIL;
    this.#graticule(sight);
    this.#shapes(r < 520 ? this.atlas.far : r < 3000 ? this.atlas.middle : this.atlas.near, sight, C.land, r > 260);
    const view = detail && this.#window();
    // Da vicino la riva dei laghi si legge nei rilievi, più precisa del disegno: il disegno resta sotto finché non arrivano.
    if (view && view.z >= LAKES) { this.#shapes(this.atlas.lakes, sight, C.sea, false); this.#ground(view); } else { if (view) this.#ground(view); this.#shapes(this.atlas.lakes, sight, C.sea, false); }
    this.#night();
    if (names) this.#names(spot);
    g.restore();
    if (spot) this.#spot(spot, wind, pulse);
  }
  #graticule(sight) {
    const { g } = this, step = sight > 0.8 ? 30 : sight > 0.3 ? 10 : sight > 0.08 ? 5 : sight > 0.02 ? 1 : 0;
    if (!step) return;
    const reach = deg(sight) * 1.3, span = Math.min(180, reach / Math.max(0.12, Math.cos(rad(Math.min(89, Math.abs(this.lat) + reach * 0.5))))), lat0 = Math.max(-80, Math.floor((this.lat - reach) / step) * step), lat1 = Math.min(80, this.lat + reach), lon0 = Math.floor((this.lon - span) / step) * step, lon1 = this.lon + span;
    g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath();
    const trace = (points) => { let on = false; for (const p of points) { const [x, y, z] = this.project(p); if (z < 0) { on = false; continue; } if (on) g.lineTo(x, y); else g.moveTo(x, y); on = true; } };
    const fine = step / 6;
    for (let lon = lon0; lon <= lon1; lon += step) trace(Array.from({ length: Math.ceil((lat1 - lat0) / fine) + 1 }, (_, i) => toVec(Math.min(lat1, lat0 + i * fine), lon)));
    for (let lat = lat0; lat <= lat1; lat += step) trace(Array.from({ length: Math.ceil((lon1 - lon0) / fine) + 1 }, (_, i) => toVec(lat, lon0 + i * fine)));
    g.stroke();
  }
  /** Terre o laghi: tutti in un tracciato solo, così fra due pezzi della stessa terra non resta una fessura. */
  #shapes(list, sight, color, coast) {
    const { g, c, e, n, r, cx, cy } = this, lines = [];
    g.beginPath();
    for (const s of list) {
      const facing = s.center[0] * c[0] + s.center[1] * c[1] + s.center[2] * c[2];
      if (facing < Math.cos(Math.min(Math.PI, sight + s.radius))) continue;
      const { xyz } = s, count = xyz.length / 3;
      if (s.radius * r < 0.7) continue; // più piccolo di un pixel
      let behind = false;
      for (let i = 0, p = 0; i < count; i++, p += 3) {
        const X = xyz[p], Y = xyz[p + 1], Z = xyz[p + 2]; let x = X * e[0] + Y * e[1], y = X * n[0] + Y * n[1] + Z * n[2];
        // Oltre l'orizzonte il punto si appoggia sul bordo del disco.
        if (X * c[0] + Y * c[1] + Z * c[2] < 0) { const l = Math.hypot(x, y) || 1; x /= l; y /= l; behind = true; }
        x = cx + x * r; y = cy - y * r; if (i) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.closePath(); if (coast && !behind) lines.push(s);
    }
    g.fillStyle = color; g.fill();
    if (!coast) return;
    g.beginPath();
    for (const { xyz, cut } of lines) {
      const count = xyz.length / 3; let pen = false;
      for (let i = 0; i <= count; i++) {
        const p = (i % count) * 3, X = xyz[p], Y = xyz[p + 1], Z = xyz[p + 2], x = cx + (X * e[0] + Y * e[1]) * r, y = cy - (X * n[0] + Y * n[1] + Z * n[2]) * r;
        if (pen) g.lineTo(x, y); else g.moveTo(x, y);
        pen = !cut[i % count];
      }
    }
    g.strokeStyle = C.coast; g.lineWidth = 0.8; g.stroke();
  }

  /* ---- da vicino: rilievi e coste vere ---- */
  /** Tasselli che si vedono: zoom giusto e intervallo di colonne e righe. */
  #window() {
    const z = clamp(Math.round(Math.log2((2 * Math.PI * this.r * Math.cos(rad(this.lat))) / (SIZE * 1.15))), 5, DEEPEST), box = [1e9, 1e9, -1e9, -1e9];
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { const p = this.at((this.w * i) / 4, (this.h * j) / 4); if (!p) continue; const [x, y] = toTile(clamp(p.lat, -84, 84), this.lon + wrapLon(p.lon - this.lon), z); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y); }
    return { z, x0: Math.floor(box[0]), y0: Math.max(0, Math.floor(box[1])), x1: Math.floor(box[2]), y1: Math.min(2 ** z - 1, Math.floor(box[3])) };
  }
  #ground({ z, x0, y0, x1, y1 }) {
    const n = 2 ** z, mod = (x, m) => ((x % m) + m) % m, wanted = new Set(), over = Math.max(0, z - SURVEY);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 60) return;
    const ask = (z, x, y) => { wanted.add(`${z}/${x}/${y}`); if (!this.failed && !this.flying) this.tiles.get(z, x, y).catch((e) => { if (!e.dropped) this.#pause(); }); }; // lasciato perché si è già altrove: non è un guasto
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const real = mod(x, n); ask(z, real, y); if (over) ask(SURVEY, real >> over, y >> over);
      // Finché il tassello non arriva si mostra il pezzo di uno più largo già presente.
      for (let up = 0; up < 5 && z - up >= 5; up++) {
        const k = 2 ** up, art = this.#paint(z - up, Math.floor(real / k), Math.floor(y / k));
        if (!art) continue;
        this.#place(art, z, x, y, (real % k) / k, (y % k) / k, 1 / k); break;
      }
    }
    this.tiles.forget((t) => wanted.has(t.key) || t.z < 5);
  }
  /** La rete non risponde: si riprova da soli, sempre meno spesso. */
  #pause() { if (this.failed) return; this.failed = true; this.patience = Math.min(60, (this.patience ?? 4) * 2); setTimeout(() => { this.failed = false; this.onRetry?.(); }, this.patience * 1000); }
  /** L'atlante sotto un tassello. */
  #under({ z, x, y }) { const lat = (f) => fromTile(x, y + clamp(f, -y, 2 ** z - y), z).lat; return under(this.atlas, { size: metresPerPixel(lat(0.5), z) * SIZE, lat, lon: (f) => fromTile(x + f, y, z).lon }); }
  /** Immagine di un tassello, null se manca o se i suoi dati non hanno il mare: allora si vede la costa dell'atlante. */
  #paint(z, x, y) {
    const { tiles } = this, tile = tiles.ready(z, x, y), up = Math.max(0, z - SURVEY), k = 2 ** up, whole = up ? tiles.ready(SURVEY, x >> up, y >> up) : tile;
    if (!tile || !whole) return null;
    let view = null; const found = (whole.found ??= survey(whole.data, SIZE, (view = this.#under(whole)), FINER)), lost = found.broken || (found.doubt && tiles.around(whole).some((t) => t.found?.broken));
    if (tile.lost !== lost) {
      const metres = metresPerPixel(fromTile(x, y + 0.5, z).lat, z); if (up || !view) view = this.#under(tile);
      tile.lost = lost; tile.clean = lost ? null : level(tile.data.slice(), SIZE, view, found, FINER, [(x % k) / k, (y % k) / k, 1 / k]);
      if (tile.clean && metres < CLOSE) calm(tile.clean, SIZE, metres, 0.8 * FINER);
      tile.art = tile.clean && relief(tile.clean, SIZE, { metres, unit: FINER, sea: SEA }).canvas;
    }
    return tile.art;
  }
  /** Un tassello è piatto, la Terra no: quelli larghi si posano a quarti. */
  #place(art, z, x, y, u, v, part) {
    const { g, ratio } = this, cuts = z < 7 ? 4 : z < 9 ? 2 : 1, s = 1 / cuts, src = SIZE * part * s;
    for (let j = 0; j < cuts; j++) for (let i = 0; i < cuts; i++) {
      const corner = (a, b) => { const p = fromTile(x + (i + a) * s, y + (j + b) * s, z); return this.project(toVec(p.lat, p.lon)); }, o = corner(0, 0), a = corner(1, 0), b = corner(0, 1), c = corner(1, 1);
      if (o[2] < 0) continue;
      // Il lato verso l'equatore è più lungo: si disegna largo quanto quello, e un filo di più, così fra due pezzi non resta una fessura.
      const long = (p, q, r, t) => Math.max(1, Math.hypot(t[0] - r[0], t[1] - r[1]) / Math.hypot(q[0] - p[0], q[1] - p[1])) + 0.004;
      g.setTransform(ratio * (a[0] - o[0]), ratio * (a[1] - o[1]), ratio * (b[0] - o[0]), ratio * (b[1] - o[1]), ratio * o[0], ratio * o[1]);
      g.drawImage(art, (u + part * s * i) * SIZE, (v + part * s * j) * SIZE, src, src, 0, 0, long(o, a, b, c), long(o, b, a, c));
    }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  /** Quota sotto un punto se il tassello c'è già, altrimenti null. */
  height({ lat, lon }) {
    for (let z = DEEPEST; z >= 8; z--) { const [x, y] = toTile(lat, lon, z), t = this.tiles?.ready(z, Math.floor(x), Math.floor(y)); if (t && t.clean !== null) return (t.clean ?? t.data)[Math.floor((y % 1) * SIZE) * SIZE + Math.floor((x % 1) * SIZE)] / FINER; }
    return null;
  }

  /** Dove adesso è notte: tre veli, uno per ogni crepuscolo. */
  #night() {
    const { g, r } = this;
    if (r > 2500) return;
    const now = this.now ?? new Date(), day = (now - Date.UTC(now.getUTCFullYear(), 0, 0)) / 864e5, sun = toVec(-23.44 * Math.cos(((day + 10) / 365.24) * Math.PI * 2), wrapLon(180 - (now.getUTCHours() + now.getUTCMinutes() / 60) * 15));
    const up = Math.abs(sun[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], u = cross(sun, up), ul = Math.hypot(...u), a = u.map((q) => q / ul), b = cross(sun, a);
    g.fillStyle = `rgba(3,10,18,${0.2 * clamp((2500 - r) / 1200, 0, 1)})`;
    for (const below of [0, 6, 12]) {
      const s = Math.sin(rad(below)), k = Math.cos(rad(below)), rim = Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * Math.PI * 2; return this.project([0, 1, 2].map((q) => (a[q] * Math.cos(t) + b[q] * Math.sin(t)) * k - sun[q] * s)); });
      // Il lato in ombra: il terminatore davanti e il bordo del disco dalla parte opposta al sole.
      const seen = rim.filter((p) => p[2] >= 0), dark = this.c[0] * sun[0] + this.c[1] * sun[1] + this.c[2] * sun[2] < -s;
      if (!seen.length) { if (dark) { g.beginPath(); g.arc(this.cx, this.cy, r, 0, 7); g.fill(); } continue; }
      const start = rim.findIndex((p, i) => p[2] >= 0 && rim[(i + 71) % 72][2] < 0); if (start < 0) continue;
      const line = []; for (let i = 0; i < 72; i++) { const p = rim[(start + i) % 72]; if (p[2] < 0) break; line.push(p); }
      if (line.length < 2) continue;
      const first = line[0], last = line.at(-1), ang = (p) => Math.atan2(p[1] - this.cy, p[0] - this.cx), [sx, sy] = this.project(sun);
      const from = ang(last), to = ang(first); let mid = from + (((to - from) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) / 2; const away = Math.cos(mid) * (sx - this.cx) + Math.sin(mid) * (sy - this.cy) < 0;
      g.beginPath(); line.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.arc(this.cx, this.cy, r, from, to, !away); g.fill();
    }
  }
  #names(spot) {
    const { g, r, w, h } = this, rank = r < 420 ? 1 : r < 1500 ? 2 : 3, taken = [];
    g.font = '600 13px "Barlow Condensed", Barlow, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round';
    if (this.tiles) taken.push([w - 62, this.h / 2 - 62, w, this.h / 2 + 62]); // sotto i pulsanti dello zoom
    if (spot) { const [x, y] = this.project(toVec(spot.lat, spot.lon)); taken.push([x - 26, y - 26, x + 26, y + 26]); }
    for (const p of [...this.atlas.places].sort((a, b) => a.rank - b.rank)) {
      if (p.rank > rank) continue;
      const [x, y, z] = this.project(p.vec);
      if (z < 0.25 || x < 0 || x > w - 20 || y < 60 || y > h) continue;
      const wide = (p.wide ??= g.measureText(p.name).width), box = [x - 6, y - 9, x + wide + 12, y + 9];
      if (taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1])) continue;
      taken.push(box);
      g.globalAlpha = clamp((z - 0.25) * 4, 0, 1); g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
      g.strokeStyle = 'rgba(9,28,40,.8)'; g.lineWidth = 3; g.strokeText(p.name, x + 6, y); g.fillStyle = C.white; g.fillText(p.name, x + 6, y); g.globalAlpha = 1;
    }
  }
  #spot(spot, wind, pulse) {
    const { g } = this, [x, y, z] = this.project(toVec(spot.lat, spot.lon));
    if (z < 0) return;
    g.strokeStyle = C.accent; g.lineWidth = 2.4; g.beginPath(); g.arc(x, y, 11, 0, 7); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(x + u * 8, y + v * 8); g.lineTo(x + u * 18, y + v * 18); } g.stroke();
    g.fillStyle = C.accent; g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill();
    if (pulse > 0) { g.globalAlpha = pulse; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 11 + (1 - pulse) * 34, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (wind) {
      // Freccia nel verso in cui soffia, con la punta sul posto scelto.
      const [ux, uy] = headingVec(wind.twd + 180), a = [x - ux * 24, y - uy * 24], b = [x - ux * 58, y - uy * 58];
      g.strokeStyle = g.fillStyle = C.wind; g.lineWidth = 3; g.beginPath(); g.moveTo(...b); g.lineTo(x - ux * 32, y - uy * 32); g.stroke(); g.beginPath(); g.moveTo(...a); g.lineTo(a[0] - ux * 13 - uy * 6, a[1] - uy * 13 + ux * 6); g.lineTo(a[0] - ux * 13 + uy * 6, a[1] - uy * 13 - ux * 6); g.fill();
    }
  }
}

/** Globo piccolo e fermo, per il menu. */
export function miniGlobe(canvas, atlas, place) {
  const earth = new Earth(canvas, atlas); if (!earth.size()) return;
  Object.assign(earth, { lat: clamp(place?.lat ?? 32, -60, 60), lon: place?.lon ?? 13, r: Math.min(earth.w, earth.h) * 0.43 });
  earth.draw({ names: false }); if (!place) return;
  const { g } = earth, [x, y] = earth.project(toVec(place.lat, place.lon)); g.fillStyle = C.accent; g.strokeStyle = '#0b1e2b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.stroke();
}

export class GlobeView {
  constructor(tiles) {
    this.tiles = tiles; this.pointers = new Map(); this.spot = null; this.pulse = 0; this.speed = [0, 0];
    const c = $('earth');
    c.addEventListener('pointerdown', (e) => this.#down(e)); c.addEventListener('pointermove', (e) => this.#move(e));
    for (const type of ['pointerup', 'pointercancel']) c.addEventListener(type, (e) => this.#up(e, type === 'pointerup'));
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.flight = null; this.#zoom(Math.exp(-e.deltaY * 0.0016), e.offsetX, e.offsetY); }, { passive: false });
    c.addEventListener('keydown', (e) => this.#key(e));
    $('globeIn').onclick = () => this.#glideTo(2.2); $('globeOut').onclick = () => this.#glideTo(1 / 2.2);
    $('closeGlobe').onclick = () => this.hide(); $('goSpot').onclick = () => { const { spot, forecast } = this; this.hide(); this.done(spot, forecast); };
    $('dice').onclick = () => this.#dice();
    $('seek').onsubmit = (e) => { e.preventDefault(); this.#seek(true); }; $('seekText').oninput = () => { clearTimeout(this.typing); this.typing = setTimeout(() => this.#seek(), 320); };
    $('globe').addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') { if ($('found').hidden) this.hide(); else $('found').hidden = true; } });
    new ResizeObserver(() => { if (!$('globe').hidden) this.#wake(); }).observe(c);
  }
  async show(place, done) {
    this.done = done; this.back = document.activeElement; $('globe').hidden = false; document.body.dataset.sheet = 'globe'; $('seekText').value = ''; $('found').hidden = true;
    put($('spotName'), 'Un momento…'); put($('spotNote'), ''); $('goSpot').disabled = true;
    try { this.earth ??= new Earth($('earth'), await loadAtlas(), this.tiles); } catch (error) { put($('spotName'), 'Globo non disponibile'); put($('spotNote'), error.message); return; }
    const { earth } = this; earth.onRetry = () => this.#wake(); this.tiles.onLoad = () => { earth.patience = 4; this.#wake(); };
    earth.size(); this.#layout();
    earth.lat = place?.lat ?? 34; earth.lon = place?.lon ?? 13; earth.r = this.fit;
    this.spot = null; this.forecast = null; this.speed = [0, 0]; this.flight = null;
    if (place) this.choose(place, place.name, false); else { put($('spotName'), 'Dove si va?'); put($('spotNote'), 'Gira il globo e tocca il mare. Più ti avvicini, più la costa è precisa.'); }
    $('earth').focus({ preventScroll: true }); this.#wake();
  }
  hide() { $('globe').hidden = true; delete document.body.dataset.sheet; this.tiles.onLoad = () => {}; this.order = null; cancelAnimationFrame(this.beat); this.beat = 0; this.back?.focus?.({ preventScroll: true }); }
  /** Il globo sta nello spazio libero fra la ricerca e il pannello. */
  #layout() {
    const { earth } = this, foot = document.querySelector('#globe .chart-foot').getBoundingClientRect(), wide = earth.w > earth.h * 1.15, top = 64, low = wide ? earth.h : foot.top;
    earth.middle = wide ? earth.h / 2 : (top + low) / 2; this.fit = Math.max(110, Math.min(earth.w * 0.46, ((wide ? earth.h : low) - top) * 0.47));
  }
  #limits(r) { return clamp(r, this.fit * 0.75, EARTH / CLOSEST); }

  /* ---- movimento ---- */
  #wake() { this.beat ||= requestAnimationFrame((t) => this.#frame(t)); }
  #frame(now) {
    this.beat = 0; if ($('globe').hidden || !this.earth) return;
    const { earth } = this, dt = Math.min(0.05, (now - (this.last ?? now)) / 1000 || 0.016); this.last = now;
    earth.size(); this.#layout();
    let alive = false;
    if (this.flight) alive = this.#fly(dt);
    else if (!this.pointers.size && Math.hypot(...this.speed) > 4) { this.#turn(this.speed[0] * dt, this.speed[1] * dt); this.speed = this.speed.map((v) => v * Math.exp(-dt * 3.2)); alive = true; }
    if (this.pulse > 0) { this.pulse = Math.max(0, this.pulse - dt * 0.9); alive = true; }
    earth.flying = !!this.flight; // in volo non si scarica nulla: i rilievi servono dove ci si ferma
    earth.draw({ spot: this.spot, wind: this.forecast?.rows[0], pulse: this.pulse });
    if (alive) this.#wake(); else this.last = undefined;
  }
  #turn(dx, dy) { const { earth } = this; earth.lon = wrapLon(earth.lon - deg(dx / earth.r / Math.max(0.2, Math.cos(rad(earth.lat))))); earth.lat = clamp(earth.lat + deg(dy / earth.r), -80, 80); }
  #zoom(f, px, py) {
    const { earth } = this, before = earth.at(px, py); earth.r = this.#limits(earth.r * f);
    // Il punto sotto il dito resta sotto il dito.
    if (before) { const now = earth.at(px, py); if (now) { earth.lon = wrapLon(earth.lon + wrapLon(before.lon - now.lon)); earth.lat = clamp(earth.lat + before.lat - now.lat, -80, 80); } }
    this.#wake();
  }
  #glideTo(f) { const { earth } = this; this.flight = { from: { lat: earth.lat, lon: earth.lon, r: earth.r }, to: { lat: earth.lat, lon: earth.lon, r: this.#limits(earth.r * f) }, t: 0, time: 0.35, hop: 0 }; this.#wake(); }
  /** Volo verso un punto: si sale quanto basta per vedere la strada e si riscende. */
  fly(to, r) {
    const { earth } = this, from = { lat: earth.lat, lon: earth.lon, r: earth.r }, dot = toVec(from.lat, from.lon).reduce((s, v, i) => s + v * toVec(to.lat, to.lon)[i], 0), arc = Math.acos(clamp(dot, -1, 1));
    const goal = this.#limits(r), low = Math.min(from.r, goal), over = clamp(this.fit * 0.9 / Math.max(0.35, arc), this.fit * 0.75, low);
    this.speed = [0, 0]; this.flight = { from, to: { ...to, r: goal }, t: 0, time: clamp(0.7 + arc * 0.9 + Math.abs(Math.log(goal / from.r)) * 0.12, 0.6, 2.6), hop: arc * from.r > earth.w ? Math.log(low / over) : 0 }; this.#wake();
  }
  #fly(dt) {
    const f = this.flight, { earth } = this; f.t = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1, f.t + dt / f.time);
    const k = f.t < 0.5 ? 4 * f.t ** 3 : 1 - (-2 * f.t + 2) ** 3 / 2, a = toVec(f.from.lat, f.from.lon), b = toVec(f.to.lat, f.to.lon), w = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
    const p = w < 1e-5 ? f.to : fromVec(a.map((v, i) => (Math.sin((1 - k) * w) * v + Math.sin(k * w) * b[i]) / Math.sin(w)));
    earth.lat = clamp(p.lat, -80, 80); earth.lon = p.lon; earth.r = Math.exp(Math.log(f.from.r) * (1 - k) + Math.log(f.to.r) * k - f.hop * 4 * k * (1 - k));
    if (f.t < 1) return true;
    this.flight = null; return false;
  }
  #down(e) { this.pointers.set(e.pointerId, [e.offsetX, e.offsetY]); $('earth').setPointerCapture(e.pointerId); $('earth').focus({ preventScroll: true }); $('found').hidden = true; this.flight = null; this.speed = [0, 0]; this.moved = this.pointers.size > 1 ? 1e3 : 0; this.at = performance.now(); }
  #move(e) {
    const before = this.pointers.get(e.pointerId); if (!before) return;
    const now = [e.offsetX, e.offsetY], other = [...this.pointers].find(([id]) => id !== e.pointerId)?.[1], dx = now[0] - before[0], dy = now[1] - before[1];
    this.moved += Math.hypot(dx, dy);
    if (other) {
      const a = Math.hypot(before[0] - other[0], before[1] - other[1]), b = Math.hypot(now[0] - other[0], now[1] - other[1]); this.#turn(dx / 2, dy / 2);
      if (a > 8 && b > 8) this.#zoom(b / a, (now[0] + other[0]) / 2, (now[1] + other[1]) / 2);
    } else if (this.moved > TAP) { this.#turn(dx, dy); const t = performance.now(), dt = Math.max(8, t - this.at) / 1000; this.at = t; this.speed = [this.speed[0] * 0.6 + (dx / dt) * 0.4, this.speed[1] * 0.6 + (dy / dt) * 0.4]; }
    this.pointers.set(e.pointerId, now); this.#wake();
  }
  #up(e, done) {
    this.pointers.delete(e.pointerId); if (this.pointers.size) { this.moved = 1e3; return; }
    if (performance.now() - this.at > 90) this.speed = [0, 0]; // fermo prima di lasciare: niente spinta
    if (done && this.moved <= TAP) { const p = this.earth?.at(e.offsetX, e.offsetY); if (p) this.choose(p, ''); }
    this.#wake();
  }
  #key(e) {
    const k = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
    if (k) this.#turn(...k); else if (e.key === '+' || e.key === '=') this.#glideTo(1.6); else if (e.key === '-') this.#glideTo(1 / 1.6); else if (e.key === 'Enter') this.choose({ lat: this.earth.lat, lon: this.earth.lon }, ''); else return;
    e.preventDefault(); this.#wake();
  }

  /* ---- scelta ---- */
  /** Sceglie un punto: se è a terra si va all'acqua più vicina, poi si chiedono le previsioni. */
  async choose(point, name = '', fly = true) {
    const { atlas } = this.earth, high = this.earth.height(point), lake = atlas.lakeAt(point) >= 0, ashore = !lake && (high === null ? atlas.isLand(point) : high > 0.8);
    const water = ashore ? atlas.water(atlas.isLand(point) ? point : { ...point, lat: point.lat + 1e-6 }, MARGIN) : point;
    if (!water || Math.abs(water.lat) > 78) { put($('spotName'), 'Qui non si naviga'); put($('spotNote'), water ? 'Fra i ghiacci la barca non passa.' : 'Il mare è troppo lontano: tocca un punto più vicino all’acqua.'); this.spot = null; $('goSpot').disabled = true; this.#wake(); return; }
    const place = this.spot = { lat: water.lat, lon: water.lon, name: name || atlas.nameAt(water) }, order = this.order = {};
    this.pulse = 1; this.forecast = null; $('goSpot').disabled = false;
    put($('spotName'), title(place.name) || 'In mare aperto'); put($('spotNote'), `${coordinates(place)}. Scarico le previsioni…`);
    if (fly && (ashore || name)) this.fly(place, name ? Math.max(this.earth.r, EARTH / 90) : this.earth.r);
    this.#wake();
    try {
      const forecast = await fetchForecast(place.lat, place.lon);
      if (this.order !== order) return;
      this.forecast = forecast; const r = forecast.rows[0];
      put($('spotNote'), `${coordinates(place)}. Adesso ${Math.round(r.tws)} nodi da ${quarterOf(r.twd)}, raffiche ${Math.round(r.gust)}, onda ${comma(r.total)} m.`); this.#wake();
    } catch (error) { if (this.order === order) put($('spotNote'), `${coordinates(place)}. ${blockedHere(error) ?? error.message} Il vento lo scegli tu.`); }
  }
  #dice() { const p = this.earth.atlas.random(); this.choose(p, '', false); this.fly(p, Math.max(this.fit * 2.4, 900)); }
  async #seek(first = false) {
    const text = $('seekText').value.trim(), list = $('found'), exact = parseCoordinates(text);
    if (exact) { list.hidden = true; if (first) this.choose(exact, ''); return; }
    if (text.length < 2) { list.hidden = true; return; }
    const plain = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), known = this.earth.atlas.places.filter((p) => plain(p.name).startsWith(plain(text))).slice(0, 3).map((p) => ({ name: p.name, lat: p.lat, lon: p.lon, detail: '' }));
    const ask = this.asked = {}; let more = [], failed = null;
    try { more = await findPlaces(text); } catch (error) { failed = error; }
    if (this.asked !== ask) return;
    const all = [...known, ...more.filter((m) => !known.some((k) => plain(k.name) === plain(m.name) && Math.abs(k.lat - m.lat) < 0.5 && Math.abs(k.lon - m.lon) < 0.5))].slice(0, 7);
    if (first && all.length) { this.#go(all[0]); return; }
    list.replaceChildren(...(all.length ? all : [{ name: failed ? blockedHere(failed) ?? failed.message : 'Nessun posto con questo nome.' }]).map((p) => {
      const li = document.createElement('li'); if (p.lat === undefined) { li.textContent = p.name; return li; }
      const b = document.createElement('button'), s = document.createElement('small'); b.type = 'button'; b.textContent = p.name; s.textContent = p.detail; b.append(s); b.onclick = () => this.#go(p); li.append(b); return li;
    })); list.hidden = false;
  }
  #go(p) { $('found').hidden = true; $('seekText').value = ''; $('seekText').blur(); this.choose(p, p.name); }
}
