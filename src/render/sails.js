/**
 * Vele disegnate con gli stessi numeri che spingono la barca: incidenza, flusso staccato, riempimento, raffica.
 * La randa ha le stecche e segue la sua forma di progetto. Le vele di prua di chi gioca sono tela simulata, quelle delle altre barche
 * ne imitano i gesti con molto meno lavoro. Assi barca: prua +Z, sinistra +X.
 */
import * as THREE from 'three';
import { KN, approach, clamp, lerp, rad, rng, smoothInterp, smoothstep } from '../core/math.js';
import { Fabric } from './fabric.js';
import { canvas } from './materials.js';
import { Rope } from './ropes.js';
import { belly, headShape, onSail } from './shapes.js';

/** Stecche della randa, come frazione dell'altezza. */
const BATTENS = [0.10, 0.27, 0.44, 0.61, 0.77, 0.90];

const light = (c) => { const { r, g, b } = new THREE.Color(c); return 0.21 * r + 0.72 * g + 0.07 * b; };
/** Campiture della vela nel colore della barca. */
const BLOCKS = {
  /** Penna colorata con un filetto sotto. */
  testa(g, W, H, accent) {
    g.fillStyle = accent; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 120); g.quadraticCurveTo(W * 0.5, 150, 0, 215); g.fill();
    g.globalAlpha = 0.5; g.beginPath(); g.moveTo(0, 232); g.quadraticCurveTo(W * 0.5, 165, W, 134); g.lineTo(W, 142); g.quadraticCurveTo(W * 0.5, 176, 0, 246); g.fill(); g.globalAlpha = 1;
  },
  /** Penna e una fascia bassa in diagonale. */
  fascia(g, W, H, accent) {
    g.fillStyle = accent; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 96); g.lineTo(0, 190); g.fill();
    g.beginPath(); g.moveTo(0, H * 0.985); g.lineTo(W, H * 0.86); g.lineTo(W, H * 0.905); g.lineTo(0, H * 1.03); g.fill();
    g.globalAlpha = 0.45; g.beginPath(); g.moveTo(0, H * 0.955); g.lineTo(W, H * 0.83); g.lineTo(W, H * 0.842); g.lineTo(0, H * 0.967); g.fill(); g.globalAlpha = 1;
  },
  /** Metà bassa piena, come le vele con il marchio di chi paga, e penna. */
  piena(g, W, H, accent) {
    g.fillStyle = accent; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * 0.60); g.bezierCurveTo(W * 0.3, H * 0.66, W * 0.7, H * 0.60, W, H * 0.64); g.lineTo(W, H); g.fill();
    g.globalAlpha = 0.5; g.lineWidth = 9; g.strokeStyle = accent; g.beginPath(); g.moveTo(0, H * 0.583); g.bezierCurveTo(W * 0.3, H * 0.643, W * 0.7, H * 0.583, W, H * 0.623); g.stroke(); g.globalAlpha = 1;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, 74); g.lineTo(0, 118); g.fill();
  },
};
/** I disegni uguali per tutte le barche si fanno una volta sola. */
const common = new Map();
function commonTexture(options) {
  const key = JSON.stringify(options);
  if (!common.has(key)) { const t = sailTexture(options); t.userData.shared = true; common.set(key, t); }
  return common.get(key);
}

/**
 * Disegno della vela: ferzi, fibre che seguono i carichi, rinforzi, stecche, strisce per leggere la forma.
 * `relief` produce la mappa in scala di grigi del rilievo invece del colore.
 */
function sailTexture({ color, text, title, ink, accent, block, reefs, battens, radial, relief, width = 1024 }) {
  const sheet = document.createElement('canvas');
  const W = 512, H = 1024, k = width / 512;
  sheet.width = width; sheet.height = width * 2;
  const g = sheet.getContext('2d'), random = rng(radial ? 5 : 3);
  g.scale(k, k);
  const y = (v) => H * (1 - v);
  const base = new THREE.Color(color), tone = (f) => `#${base.clone().multiplyScalar(f).getHexString()}`;
  g.fillStyle = relief ? '#808080' : color; g.fillRect(0, 0, W, H);
  const line = (points, w, style) => { g.beginPath(); points.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.lineWidth = w; g.strokeStyle = style; g.stroke(); };
  const sag = (v, bow, n = 24) => Array.from({ length: n + 1 }, (_, i) => [(W * i) / n, y(v) - Math.sin((Math.PI * i) / n) * bow]);

  if (radial) {
    // Spicchi dai tre angoli, come nelle vele leggere vere.
    const fan = (x0, v0, from, to, n, reach) => {
      for (let i = 0; i < n; i++) {
        const a0 = from + ((to - from) * i) / n, a1 = from + ((to - from) * (i + 1)) / n, p = (a) => [x0 + Math.cos(a) * reach, y(v0) - Math.sin(a) * reach];
        if (!relief) { g.beginPath(); g.moveTo(x0, y(v0)); g.lineTo(...p(a0)); g.lineTo(...p(a1)); g.fillStyle = accent && i % 4 === 1 ? accent : tone(0.94 + 0.10 * random()); g.fill(); }
        line([[x0, y(v0)], p(a0)], relief ? 2.6 : 1.3, relief ? 'rgba(255,255,255,.35)' : 'rgba(30,20,15,.30)');
      }
    };
    const seam = relief ? 'rgba(255,255,255,.35)' : 'rgba(30,20,15,.30)', [low, high] = [0.19, 0.40];
    // In basso i raggi di mura e bugna, che si incontrano sulla mezzeria.
    for (const [x0, from, to] of [[0, 0.02, Math.PI / 2], [W, Math.PI / 2, Math.PI - 0.02]]) { g.save(); g.beginPath(); g.rect(x0 / 2, y(low), W / 2, H); g.clip(); fan(x0, 0, from, to, 11, 560); g.restore(); }
    line([[W / 2, y(0)], [W / 2, y(low)]], relief ? 2.6 : 1.3, seam);
    // In mezzo tre ferzi interi, liberi per il nome.
    for (let i = 0; i < 3; i++) { const v = lerp(low, high, i / 3); if (!relief) { g.fillStyle = tone(0.97 + 0.05 * random()); g.fillRect(0, y(lerp(low, high, (i + 1) / 3)), W, (H * (high - low)) / 3 + 1); } line(sag(v, 0), relief ? 3 : 1.5, seam); }
    // In alto gli spicchi che scendono dalla penna, uguali ai due lati.
    for (let i = 0; i < 13; i++) {
      const x0 = (W * i) / 13, x1 = (W * (i + 1)) / 13;
      if (!relief) { g.fillStyle = accent && i % 4 === 2 ? accent : tone(0.95 + 0.09 * random()); g.fillRect(x0, 0, x1 - x0, y(high)); }
      line([[x0, 0], [x0, y(high)]], relief ? 2.6 : 1.3, seam);
    }
    line(sag(high, 0), relief ? 3 : 1.6, seam);
  } else {
    if (!relief) {
      for (let i = 0; i < 11; i++) { g.fillStyle = `rgba(${i % 2 ? '120,128,132' : '255,255,250'},${0.05 + random() * 0.05})`; g.fillRect(0, y((i + 1) / 11), W, H / 11); }
      // Fibre dei carichi: partono dagli angoli e si aprono nella tela.
      const ends = [[0, 0], [W, 0], [W * 0.5, 1]];
      for (let i = 0; i < 210; i++) {
        const [a, b] = [ends[i % 3], ends[(i + 1) % 3]], t = random(), bend = (random() - 0.5) * 120;
        const x0 = a[0] + (random() - 0.5) * 26, x1 = b[0] + (random() - 0.5) * 26;
        g.beginPath(); g.moveTo(x0, y(a[1])); g.quadraticCurveTo((x0 + x1) / 2 + bend + (t - 0.5) * 260, y((a[1] + b[1]) / 2 + (t - 0.5) * 0.5), x1, y(b[1]));
        g.lineWidth = 0.5 + random() * 0.5; g.strokeStyle = `rgba(46,54,60,${0.04 + random() * 0.07})`; g.stroke();
      }
    }
    if (accent && !relief) BLOCKS[block ?? 'testa'](g, W, H, accent);
    for (let i = 1; i < 11; i++) {
      line(sag(i / 11, 14), relief ? 5 : 2.6, relief ? 'rgba(255,255,255,.30)' : 'rgba(60,70,78,.16)');
      if (!relief) { line(sag(i / 11 + 0.0016, 14), 0.5, 'rgba(60,70,78,.38)'); line(sag(i / 11 - 0.0016, 14), 0.5, 'rgba(60,70,78,.38)'); }
    }
    // Rinforzi sovrapposti agli angoli.
    for (const [x0, v0, dir] of [[0, 0, 1], [W, 0, -1], [0, 1, 1], [W, 1, -1]]) {
      for (let i = 0; i < 6; i++) {
        const r = 30 + i * 21;
        g.beginPath(); g.moveTo(x0, y(v0)); g.lineTo(x0 + dir * r, y(v0)); g.quadraticCurveTo(x0 + dir * r * 0.82, y(v0) + (v0 ? 1 : -1) * r * 1.2, x0, y(v0) + (v0 ? 1 : -1) * r * 1.7); g.closePath();
        g.fillStyle = relief ? 'rgba(255,255,255,.07)' : 'rgba(70,78,82,.055)'; g.fill();
        g.lineWidth = 0.7; g.strokeStyle = relief ? 'rgba(255,255,255,.18)' : 'rgba(50,60,66,.30)'; g.stroke();
      }
    }
    if (battens) for (const v of BATTENS) {
      line(sag(v, 0), relief ? 9 : 8, relief ? 'rgba(255,255,255,.55)' : 'rgba(235,238,238,.55)');
      if (!relief) { line(sag(v + 0.0042, 0), 0.7, 'rgba(40,50,58,.5)'); line(sag(v - 0.0042, 0), 0.7, 'rgba(40,50,58,.5)'); }
    }
    // Strisce di tiraggio: servono a leggere il grasso della vela.
    if (!relief) for (const v of battens ? [0.35, 0.56, 0.76] : [0.28, 0.52, 0.74]) line(sag(v, 0), 3, 'rgba(22,30,38,.72)');
    if (!relief) { line([[W - 2, 0], [W - 2, H]], 4, 'rgba(60,70,76,.35)'); line([[2, 0], [2, H]], 5, 'rgba(60,70,76,.45)'); line([[0, H - 2], [W, H - 2]], 4, 'rgba(60,70,76,.3)'); }
  }
  if (reefs) {
    for (const r of reefs.slice(1)) {
      line(sag(r, 0), relief ? 6 : 5, relief ? 'rgba(255,255,255,.2)' : 'rgba(96,104,108,.28)');
      for (const x0 of [10, W - 10]) { g.beginPath(); g.arc(x0, y(r), 7, 0, 7); g.fillStyle = relief ? '#c0c0c0' : '#3a4248'; g.fill(); if (!relief) { g.beginPath(); g.arc(x0, y(r), 3.6, 0, 7); g.fillStyle = '#c8cdd0'; g.fill(); } }
      for (let i = 1; i < 6; i++) { g.beginPath(); g.arc((W * i) / 6, y(r), 2.4, 0, 7); g.fillStyle = relief ? '#b0b0b0' : 'rgba(40,48,54,.8)'; g.fill(); }
    }
  }
  if (relief) {
    // Pieghe morbide: la tela vera non è mai del tutto liscia.
    for (let i = 0; i < 46; i++) {
      const left = random() < 0.5, x0 = left ? 0 : W, v = random(), len = 70 + random() * 190, dy = (random() - 0.5) * 120;
      const f = g.createLinearGradient(x0, 0, x0 + (left ? len : -len), 0); f.addColorStop(0, `rgba(${random() < 0.5 ? '255,255,255' : '0,0,0'},.13)`); f.addColorStop(1, 'rgba(128,128,128,0)');
      g.beginPath(); g.moveTo(x0, y(v)); g.lineTo(x0 + (left ? len : -len), y(v) + dy); g.lineWidth = 5 + random() * 13; g.strokeStyle = f; g.stroke();
    }
  }
  if (text && !relief) {
    g.save();
    g.translate(256, 462);
    g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 108px "Barlow Condensed", Arial, sans-serif';
    const [nation, number] = text.split(' ');
    g.fillText(nation, 0, -52); g.fillText(number, 0, 56);
    g.restore();
  }
  if (title && !relief) {
    // Nome della barca al posto dello sponsor: largo quanto la vela, sempre leggibile sul suo fondo.
    g.save(); g.translate(W * (radial ? 0.5 : 0.55), y(0.29)); // sulla randa un po' indietro: all'inferitura la tela gira e nasconde la prima lettera
    g.fillStyle = radial || block !== 'piena' ? ink : light(accent) > 0.42 ? '#141b21' : '#f6f7f4'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 84px "Barlow Condensed", Arial, sans-serif';
    if ('letterSpacing' in g) g.letterSpacing = '5px';
    g.scale(Math.min(1, (radial ? 362 : 346) / g.measureText(title).width), 1); g.fillText(title, 0, 4); g.restore();
  }
  const t = new THREE.CanvasTexture(sheet);
  if (!relief) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Superficie a griglia aggiornata a ogni fotogramma. `reach` = sfera che la contiene sempre, per non disegnarla fuori campo. */
class Cloth {
  constructor(parent, rows, cols, { map, relief, letters }, reach, rough = 0.58, through = 0.34) {
    this.rows = rows; this.cols = cols;
    const n = (rows + 1) * (cols + 1), uv = new Float32Array(n * 2), index = [];
    for (let r = 0, i = 0; r <= rows; r++) for (let c = 0; c <= cols; c++, i++) { uv[i * 2] = c / cols; uv[i * 2 + 1] = r / rows; }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = r * (cols + 1) + c, u = k + cols + 1; index.push(k, k + 1, u, k + 1, u + 1, u); }
    this.geometry = new THREE.BufferGeometry();
    this.position = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.position);
    // Le normali esistono da subito: aggiunte dopo il primo disegno, la vela resterebbe nera.
    this.normal = new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('normal', this.normal);
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geometry.setIndex(index);
    this.geometry.boundingSphere = reach;
    this.material = canvas(new THREE.MeshStandardMaterial({ map, bumpMap: relief, bumpScale: 2.2, side: THREE.DoubleSide, roughness: rough, metalness: 0 }), through, !!letters);
    this.group = new THREE.Mesh(this.geometry, this.material); this.group.castShadow = this.group.receiveShadow = true;
    parent.add(this.group);
  }
  /**
   * Scrive la forma dalle sezioni `shape(s)`: origine, corda, angolo, profondità. Angolo positivo = vela verso sinistra; `lee` da -1 a 1
   * dice da che parte sta la pancia. `luffing`: tela che sbatte; `curl`: ingresso che rifiuta, con la pancia al contrario vicino all'inferitura.
   */
  write(shape, { lee, luffing, curl = 0, time, v0 = 0, limit, flutter = 0 }) {
    const p = this.position.array, uv = this.geometry.attributes.uv.array;
    for (let r = 0, i = 0; r <= this.rows; r++) {
      const s = r / this.rows, sec = shape(s), fold = curl * (0.8 + 0.25 * Math.sin(time * 2.6 + s * 8) + 0.1 * Math.sin(time * 13 - s * 11)) * 1.1 * sec.depth * sec.chord;
      for (let c = 0; c <= this.cols; c++, i += 3) {
        const u = c / this.cols;
        const wave = luffing * Math.sin(time * 15 - u * 9 + s * 6) * 0.085 * sec.chord * Math.pow(u, 0.6) + Math.sin(time * 4.2 + s * 5 - u * 4) * 0.008 * sec.chord * u
          + flutter * Math.sin(time * 27 + s * 23 - u * 15) * 0.011 * sec.chord * u ** 5; // balumina che frulla in raffica
        onSail(sec, u, lee, p, i, wave - belly(sec, u) * luffing * 0.85 - (u < 0.42 ? fold * Math.sin(Math.PI * (u / 0.42) ** 0.7) : 0));
        if (limit) p[i + 2] = limit(p[i] * Math.sign(lee), p[i + 2], p[i + 1]);
        uv[(i / 3) * 2 + 1] = lerp(v0, 1, s);
      }
    }
    if (v0 !== this.v0) { this.v0 = v0; this.geometry.attributes.uv.needsUpdate = true; }
    this.#finish();
  }
  /** Prende la forma dalla tela simulata. */
  wear(fabric) { fabric.skin(this.position.array); this.#finish(); }
  #finish() { this.position.needsUpdate = true; this.#normals(); }
  /** Normali dalle differenze fra vicini di griglia: molto più leggere del calcolo per triangoli. */
  #normals() {
    const { rows, cols } = this, p = this.position.array, n = this.normal.array, w = cols + 1;
    for (let r = 0, i = 0; r <= rows; r++) for (let c = 0; c <= cols; c++, i += 3) {
      const a = (c < cols ? i + 3 : i), b = (c > 0 ? i - 3 : i), u = (r < rows ? i + w * 3 : i), d = (r > 0 ? i - w * 3 : i);
      const ax = p[a] - p[b], ay = p[a + 1] - p[b + 1], az = p[a + 2] - p[b + 2], bx = p[u] - p[d], by = p[u + 1] - p[d + 1], bz = p[u + 2] - p[d + 2];
      const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, s = 1 / (Math.hypot(x, y, z) || 1);
      n[i] = x * s; n[i + 1] = y * s; n[i + 2] = z * s;
    }
    this.normal.needsUpdate = true;
  }
  point(r, c, out) { const i = (r * (this.cols + 1) + c) * 3, p = this.position.array; return out.set(p[i], p[i + 1], p[i + 2]); }
  dispose() { this.geometry.dispose(); if (!this.material.map.userData.shared) this.material.map.dispose(); this.material.dispose(); }
}

/** Alle andature larghe la randa si appoggia alle crocette sottovento invece di attraversarle. Le stecche la fanno girare larga attorno alle sartie. */
const restOn = ({ from, sweep, tip }, { tack, rake = 0 }) => (out, z, y) => {
  const stop = from - rake * (y - tack[1]) - sweep * out + Math.max(0, out - tip) * 0.7, soft = 0.09 + 0.36 * Math.min(1, out / tip), over = z - stop;
  return out < 0 || over < -soft ? z : stop - soft * Math.exp(-(over + soft) / soft);
};

export class SailSet {
  constructor(parent, boom, look, { color = '#e8743b', number = 'ITA 40', name = '', detail = true } = {}) {
    this.boom = boom; this.look = look; this.plan = look.spec.sails; this.rest = restOn(look.spreaders, look.main); this.boomHome = boom.position.x; this.wing = 0;
    const { cloth } = look;
    this.group = new THREE.Group(); parent.add(this.group);
    const q = detail ? 1 : 0.45;
    const size = (r, c) => [Math.round(r * q), Math.round(c * q)];
    const width = detail ? 1024 : 512;
    const set = ({ color: c, accent, text, title, ink, block, ...plain }) => ({ letters: text || title, map: (text || accent ? sailTexture : commonTexture)({ color: c, accent, text, title, ink, block, ...plain, width }), relief: commonTexture({ ...plain, color: '#808080', width: 512, relief: true }) });
    const reach = this.reach = new THREE.Sphere(new THREE.Vector3(0, 9.5 * look.scale, 1.5 * look.scale), 15 * look.scale);
    const second = `#${new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.82).getHexString()}`;
    const title = name.toUpperCase();
    this.main = new Cloth(this.group, ...size(30, 18), set({ color: cloth.main, text: number, title, ink: cloth.ink, accent: color, block: cloth.block, reefs: this.plan.cut, battens: true }), reach, 0.58, cloth.through);
    this.head = new Cloth(this.group, ...size(28, 16), set({ color: cloth.head, ...(detail && { accent: color, block: 'fascia' }) }), reach, 0.58, cloth.through);
    this.kite = new Cloth(this.group, ...size(28, 24), set({ color, accent: second, title, ink: light(color) > 0.42 ? '#141b21' : '#f6f7f4', radial: true }), reach, 0.66, 0.62);
    // Vele di prua che restano avvolte sul loro strallo quando non servono.
    const a = new THREE.Vector3(), b = new THREE.Vector3(), roll = new THREE.MeshStandardMaterial({ color: cloth.head, roughness: 0.8 });
    this.furled = (look.furls ?? []).map((id) => {
      a.fromArray(look.heads[id].tack); b.fromArray(look.heads[id].head);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * look.scale, 0.085 * look.scale, 1, 9), roll); m.userData.sail = id;
      m.position.addVectors(a, b).multiplyScalar(0.5); m.scale.y = a.distanceTo(b); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.castShadow = true;
      this.group.add(m); return m;
    });
    // Le scotte del fiocco si appoggiano a coperta e tuga invece di attraversarle.
    const lying = { n: 23, floor: (x, z) => { const y = look.deck.floorAt(x, z); return y === null ? null : y + 0.025; } };
    // Il paranco della randa ha più rinvii: da vicino si vedono tutti.
    this.mainLines = Array.from({ length: detail ? look.lines3.tackle ?? 1 : 1 }, () => new Rope(this.group, 0xd85b34, reach));
    this.headLine = new Rope(this.group, 0xe8e2cf, reach, detail ? lying : {});
    this.kiteLine = new Rope(this.group, 0x3f8fb8, reach);
    if (detail) this.lazyLine = new Rope(this.group, 0xe8e2cf, reach, lying); // scotta sopravento, sempre in bando
    this.lee = 1; this.luffMain = 0; this.luffHead = 0; this.curlMain = 0; this.fill = 1; this.slack = 0;
    if (detail) { this.fabrics = {}; this.flown = null; this.blocks = [[0, 0, 0], [0, 0, 0]]; this.lengths = [99, 99]; this.knot = [0, 0, 0]; this.wall = {}; }
    this.swing = null; this.swingRate = 0; this.mainLee = 1; this.gust = 0; this.force = [0, -9.8, 0];
    this.tmp = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    if (detail) this.#makeTelltales();
  }
  /** Filetti sul fiocco e fiamme sulla balumina della randa: nastri di lana e di spinnaker, tutti in un disegno. */
  #makeTelltales() {
    this.telltales = [];
    for (const v of [0.2, 0.45, 0.7]) for (const side of [1, -1]) this.telltales.push({ v, side, color: side > 0 ? 0xd02020 : 0x10a050, width: 0.011 });
    for (const v of BATTENS.slice(1, 5)) this.telltales.push({ v, leech: true, side: 1, color: 0xf08a3c, width: 0.026 });
    const n = this.telltales.length * 14, color = new Float32Array(n * 3), index = [], c = new THREE.Color(), g = new THREE.BufferGeometry();
    this.telltales.forEach((t, k) => {
      c.set(t.color); for (let i = 0; i < 14; i++) c.toArray(color, (k * 14 + i) * 3);
      for (let i = 0; i < 6; i++) { const q = k * 14 + i * 2; index.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    });
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0.577), 3)); g.setAttribute('color', new THREE.BufferAttribute(color, 3));
    g.setIndex(index); g.boundingSphere = this.reach;
    this.ribbons = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 })); this.ribbons.userData.rope = true;
    this.group.add(this.ribbons);
  }
  /** Aggiorna forma e posizione di tutte le vele dallo stato della barca. */
  update(boat, time, dt) {
    const target = Math.sign(boat.awa || 1), a = Math.abs(boat.awa), ease = Math.min(1, dt * 5);
    this.lee += (target - this.lee) * Math.min(1, dt * 2.4);
    const lee = this.lee, { main: MAIN, heads } = this.look, cuts = this.plan.cut, id = boat.headsail, sail = this.plan.heads[id];
    // Quanto morde il vento su ogni vela: 1 = incidenza ideale, 0 = tela nel letto del vento.
    const biteMain = (a - boat.mainSheet - boat.wash) / this.plan.mainIdeal, bite = (a - boat.headSheet) / sail.ideal;
    this.luffMain += (boat.mainFlap - this.luffMain) * ease; this.luffHead += (boat.headFlap - this.luffHead) * ease;
    this.curlMain += (smoothstep(0.72, 0.3, biteMain) - this.curlMain) * ease;
    // Una vela lasca si dispone nel letto del vento invece di restare all'angolo di scotta.
    const limitMain = Math.min(boat.mainSheet, Math.max(2, a - 2)), limitHead = Math.min(boat.headSheet, Math.max(5, a - 2));

    const cut = cuts[boat.reef], next = cuts[boat.reefTarget > boat.reef ? boat.reef + 1 : Math.max(0, boat.reef - 1)];
    const progress = boat.reefTimer > 0 ? 1 - boat.reefTimer / this.look.spec.handling.reefTime : 0;
    const v0 = lerp(cut, next, boat.reef === boat.reefTarget ? 0 : progress);
    // Le crocette acquartierate fermano la randa poco oltre i 66 gradi.
    const stop = rad(Math.min(limitMain, 66)), angle = this.#boomSwing(boat, stop, dt);
    const twist = Math.min(rad(MAIN.twist + limitMain * 0.06 + this.gust * 5), rad(74) - stop);
    // Con il vento che sale l'equipaggio smagrisce la randa: carrucole di base, cunningham e paterazzo.
    const flat = 1.08 - 0.3 * smoothstep(9, 27, boat.aws);
    // L'albero alare ruota con la randa e porta con sé l'inferitura e la trozza.
    const { track = 0, rake = 0 } = MAIN, turn = this.wing = track ? clamp(angle * 0.55, -0.42, 0.42) : 0, aside = Math.sin(turn) * track, ahead = (1 - Math.cos(turn)) * track;
    this.main.write((s) => {
      const v = lerp(v0, 1, s), up = (v - v0) * MAIN.luff;
      return { x: aside, y: MAIN.tack[1] + up, z: MAIN.tack[2] + ahead - up * rake, chord: smoothInterp(MAIN.chord, v), angle: angle + twist * s * this.mainLee, depth: MAIN.depth * flat * (0.8 + 0.5 * s) * (1 + this.gust * 0.12), rise: 0, droop: 0 };
    }, { lee: this.mainLee, luffing: this.luffMain, curl: this.curlMain * (1 - this.luffMain), time, v0, limit: this.rest, flutter: this.gust });
    this.boom.rotation.y = -angle; this.boom.position.x = this.boomHome + aside;

    const kite = !!sail.flying, spinnaker = id === 'gennaker', cloth = kite ? this.kite : this.head, def = heads[id], hoist = boat.headAvailable, up = hoist > 0.03;
    this.kite.group.visible = this.kiteLine.mesh.visible = kite && up;
    this.head.group.visible = this.headLine.mesh.visible = !kite && up;
    for (const f of this.furled) f.visible = id !== f.userData.sail || hoist < 0.6;
    const sheet = rad(limitHead);
    // Lassù la vela portante resta sottovento alla penna della randa, altrimenti si attraverserebbero.
    const flare = kite ? Math.max(0, Math.abs(angle) + twist + 0.14 - sheet - rad(def.twist)) : 0;
    // Strambata della vela portante: la bugna gira davanti allo strallo e la vela si riapre dall'altra parte.
    this.kiteLee ??= target;
    if (!kite || hoist < 0.5) this.kiteLee = target;
    else if (this.kiteLee !== target && (this.round || a > 90)) { this.round = true; this.kiteLee = clamp(target, this.kiteLee - dt * 0.8, this.kiteLee + dt * 0.8); }
    if (this.kiteLee === target) this.round = false;
    const round = kite && this.round, wide = round ? Math.abs(this.kiteLee) : 1, open = wide * wide * (3 - 2 * wide), side = round ? (this.kiteLee < 0 ? -1 : 1) : this.fabrics ? target : lee;
    this.slack = 0;
    if (up) {
      const look = { sheet, side, open, hoist, gust: this.gust, flare, spinnaker };
      if (this.fabrics) this.#blow(boat, cloth, def, headShape(def, look), { side, open, bite, kite, hoist, angle, twist, time }, dt);
      else {
        const fill = this.fill += (boat.fill - this.fill) * ease, curl = kite ? boat.curl : smoothstep(0.9, 0.4, bite) * (1 - this.luffHead);
        cloth.write(headShape(def, { ...look, full: fill }), { lee: side * open, luffing: Math.max(this.luffHead, (1 - open) * 0.7, (1 - fill) * 0.75), curl, time, flutter: this.gust * (spinnaker ? 1.8 : 1) });
      }
    } else this.flown = null;
    this.#lines(boat, cloth, kite, round ? this.kiteLee : lee, angle, time, dt);
    this.#flyTelltales(boat, time, lee, kite || hoist < 0.9);
  }
  /** Tela simulata di una vela di prua, tagliata la prima volta che serve. */
  #fabric(id, def, { rows, cols }) {
    if (!this.fabrics[id]) {
      const { flying } = this.plan.heads[id], spinnaker = id === 'gennaker', luff = spinnaker ? 'libera' : flying ? 'cavo' : 'strallo';
      this.fabrics[id] = new Fabric({ rows: 14, cols: flying ? 11 : 8, luff, dense: (flying ? 0.45 : 0.7) * this.look.scale ** 0.3 }).cut(headShape(def, { sheet: rad(spinnaker ? 58 : 14), spinnaker })).weave(rows, cols);
    }
    return this.fabrics[id];
  }
  /**
   * Vela di prua di chi gioca. Finché porta tende alla forma di progetto; quando il vento non la tiene più decide la tela: l'inferitura
   * si arriccia, la vela si sgonfia, sbatte, si riapre. La scotta la trattiene per la bugna e in virata passa da un lato all'altro.
   */
  #blow(boat, cloth, def, shape, { side, open, bite, kite, hoist, angle, twist, time }, dt) {
    const fabric = this.#fabric(boat.headsail, def, cloth), wind = boat.aws * KN, air = rad(boat.awa), heel = rad(boat.heel), { gust, blocks, lengths, knot } = this;
    const holds = smoothstep(1, 4.5, wind) * (kite ? smoothstep(0.25, 0.95, boat.fill) : smoothstep(0.02, 0.5, bite)) * (open < 1 ? 0.45 : 1), firm = Math.max(holds, 1 - smoothstep(0.86, 1, hoist));
    // Al limite l'inferitura respira: è il segno che la vela è regolata bene.
    const curl = kite ? Math.max(boat.curl, 0.55 * smoothstep(1.14, 0.66, bite)) : smoothstep(0.95, 0.42, bite);
    fabric.aim(shape, side * open, (s, u) => firm * (1 - clamp(curl * (1 + 0.5 * Math.sin(time * 2.1 + s * 9)), 0, 1) * smoothstep(0.42, 0.02, u)) * (1 - 0.5 * gust * smoothstep(0.75, 1, u)));
    const guy = this.look.lines3[kite ? 'kite' : 'jib'], tight = side > 0 ? 0 : 1, q = fabric.clew * 3, fresh = this.flown !== fabric;
    if (fresh) { this.flown = fabric; fabric.settle(); lengths[0] = lengths[1] = 99; }
    onSail(shape(0), 1, side * open, knot);
    blocks.forEach((b, k) => {
      b[0] = guy[0] * (k ? -1 : 1); b[1] = guy[1]; b[2] = guy[2];
      if (k !== tight) { lengths[k] = 99; return; }
      const now = Math.hypot(fabric.now[q] - b[0], fabric.now[q + 1] - b[1], fabric.now[q + 2] - b[2]), goal = Math.hypot(knot[0] - b[0], knot[1] - b[1], knot[2] - b[2]) * 1.01;
      lengths[k] = fresh ? goal : approach(Math.min(lengths[k], now + 1.5), goal, dt * (kite ? 5 : 4) * this.look.scale);
      this.slack = clamp(lengths[k] / Math.max(0.3, now) - 1, 0, 0.6) * (1 - 0.95 * holds); // in forza è tesa
    });
    const { main: M } = this.look, tip = shape(1), { wall } = this;
    Object.assign(wall, { angle, twist: twist * this.mainLee, lee: this.mainLee < 0 ? -1 : 1, tilt: Math.tan(heel) });
    fabric.step(dt, { tack: def.tack, head: [tip.x, tip.y, tip.z], blocks, lengths }, { wind: [Math.sin(air) * wind * (1 - 0.75 * boat.blanket), 0, -Math.cos(air) * wind * (1 - 0.75 * boat.blanket)], down: [Math.sin(heel) * 9.8, -Math.cos(heel) * 9.8, 0], sag: kite ? 0.015 : 0.003,
      keep: this.keep ??= (p, i) => this.#clear(p, i, M) });
    cloth.wear(fabric);
  }
  /** Tiene la tela fuori da albero, randa, coperta e acqua. */
  #clear(p, i, { tack, luff, rake = 0, chord }) {
    const { wall } = this, x = p[i], y = p[i + 1], v = (y - tack[1]) / luff;
    if (y < 2.6 * this.look.scale) { const floor = Math.max(this.look.deck.floorAt(x, p[i + 2]) ?? -9, x * wall.tilt + 0.15) + 0.04; if (y < floor) p[i + 1] = floor; }
    const z = p[i + 2] - tack[2] + (y - tack[1]) * rake, fat = 0.2 * this.look.scale;
    if (z > fat || v > 1.02 || Math.abs(x) > 12) return;
    const far = Math.hypot(x, z); if (far < fat) { const m = fat / (far || 1); p[i] = x * m; p[i + 2] += z * (m - 1); return; }
    if (v < 0) return;
    const a = wall.angle + wall.twist * v, sa = Math.sin(a), ca = Math.cos(a), along = x * sa - z * ca, wide = smoothInterp(chord, Math.min(1, v)), k = along / wide; if (k < 0 || k > 1.05) return;
    const off = (x * ca + z * sa) * wall.lee, least = 0.12 + 0.45 * wide * k * Math.max(0, 1 - k); if (off < least && off > -1.6) { const push = (least - off) * 0.5 * wall.lee; p[i] += ca * push; p[i + 2] += sa * push; }
  }
  /** Colpo di prua: le vele di prua scattano in avanti e in basso, poi la scotta le riprende. */
  jolt(force) { this.flown?.jolt(0, -1.6 * force, 3.2 * force); }
  /**
   * Il boma è un pendolo: il vento lo spinge sottovento, la scotta lo ferma di colpo, il rollio lo
   * fa pesare da una parte. In strambata attraversa la barca accelerando e sbatte a fine corsa.
   */
  #boomSwing(boat, stop, dt) {
    const side = Math.sign(boat.awa || 1);
    if (this.swing === null) { this.swing = stop * side; this.mainLee = side; this.aws = boat.aws; }
    const steps = Math.max(1, Math.ceil(dt / 0.012)), h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const push = side * (1.5 + (boat.aws * 0.17) ** 2 * 0.55) * (Math.abs(boat.awa) < 10 ? Math.abs(boat.awa) / 10 : 1), weight = Math.sin(rad(boat.heel)) * 3.2;
      this.swingRate += (push + weight - this.swingRate * 1.1) * h;
      this.swing += this.swingRate * h;
      if (Math.abs(this.swing) > stop) {
        const hit = Math.abs(this.swingRate), out = Math.sign(this.swing);
        // Scotta in forza: rientra con la manovra, rimbalza se è arrivato veloce.
        if (this.swingRate * out > 0) this.swingRate *= hit > 0.7 ? -0.24 : 0;
        const over = Math.abs(this.swing) - stop;
        this.swing -= out * Math.min(over, Math.max(over * 9 * h, h * 0.9));
        if (hit > 1.1) this.snatch = Math.max(this.snatch ?? 0, Math.min(1, hit / 4));
      }
    }
    // La pancia scatta dall'altra parte solo quando il vento prende la vela sull'altro lato.
    const want = Math.abs(this.swing) > 0.10 || Math.abs(boat.awa) > 25 ? side : Math.sin(side * 1.2);
    this.mainLee += (want - this.mainLee) * Math.min(1, dt * 5.5);
    // Intensità della raffica come scarto del vento dalla sua media breve.
    this.aws += (boat.aws - this.aws) * Math.min(1, dt / 6);
    this.gust += (clamp((boat.aws - this.aws) / Math.max(4, this.aws * 0.16), 0, 1) - this.gust) * Math.min(1, dt * 3);
    return this.swing;
  }
  #lines(boat, cloth, kite, lee, angle, time, dt) {
    const [a, b] = this.tmp, heel = rad(boat.heel), air = rad(boat.awa), blow = (boat.aws * 0.5144) ** 2 * 0.055;
    // Gravità e vento apparente negli assi della barca, più le pulsazioni dell'aria.
    const puff = blow * (1 + 0.45 * Math.sin(time * 7.3) + 0.3 * Math.sin(time * 12.1 + 1));
    const force = this.force;
    force[0] = Math.sin(heel) * 9.8 + Math.sin(air) * puff; force[1] = -Math.cos(heel) * 9.8 + Math.sin(time * 9) * blow * 0.3; force[2] = -Math.cos(air) * puff;
    const { boom, car, jib, kite: guy, lazy } = this.look.lines3;
    a.set(Math.sin(angle) * boom[0], boom[1], boom[2] - Math.cos(angle) * boom[0]);
    b.set(clamp(a.x, -car[0], car[0]), car[1], car[2]);
    const loose = clamp((rad(Math.min(boat.mainSheet, 66)) - Math.abs(this.swing)) * 0.5, 0, 0.35);
    this.mainLines.forEach((line, i, { length }) => { const off = (i - (length - 1) / 2) * 0.075; a.x += off; b.x += off; line.set(a, b, loose + this.luffMain * 0.05, force, dt); a.x -= off; b.x -= off; });
    cloth.point(0, cloth.cols, a);
    if (kite) b.set(lee * guy[0], guy[1], guy[2]); else b.set(lee * jib[0], jib[1], jib[2]);
    // La scotta fa la pancia quando la vela non tira.
    (kite ? this.kiteLine : this.headLine).set(a, b, this.fabrics ? this.slack : this.luffHead * 0.12 + (1 - this.fill) * 0.2 + Math.max(0, 1 - Math.abs(lee)) * 0.25, force, dt);
    if (this.lazyLine) {
      this.lazyLine.mesh.visible = !kite && boat.headAvailable > 0.5;
      if (this.lazyLine.mesh.visible) { b.set(-lee * lazy[0], lazy[1], lazy[2]); const c = this.around ??= new THREE.Vector3(0, this.look.deck.floorAt(0, lazy[3]) + 0.04, lazy[3]); this.lazyLine.set(a, b, 0.03, force, dt, c); } // gira davanti all'albero
    }
  }
  /** Orizzontali se il flusso è attaccato, agitati sul lato che stalla; le fiamme si nascondono dietro la balumina se la randa è troppo cazzata. */
  #flyTelltales(boat, time, lee, hidden) {
    if (!this.telltales) return;
    this.ribbons.visible = this.close !== false;
    if (!this.ribbons.visible) return;
    const err = boat.headSheet - boat.idealHead, slack = boat.mainSheet - boat.idealMain, [a, b, n] = this.tmp, p = this.ribbons.geometry.attributes.position;
    this.telltales.forEach(({ v, side, leech, width }, k) => {
      const c = leech ? this.main : this.head, r = Math.round(v * c.rows), w = !leech && hidden ? 0 : width;
      if (leech) { c.point(r, c.cols - 1, b); c.point(r, c.cols, a); b.sub(a).negate().normalize(); } else { c.point(r, 1, a); c.point(r, 3, b); b.sub(a).normalize(); }
      n.set(b.z, 0, -b.x).normalize();
      if (Math.sign(n.x) !== side) n.negate();
      const windward = side !== Math.sign(lee), upset = leech ? clamp(boat.mainStall * 1.6 + (-slack - 9) / 16, 0, 1) : clamp(windward ? (err - 4) / 10 : boat.headStall * 1.5 + (-err - 10) / 20, 0, 1);
      const long = leech ? 0.105 : 0.07, off = leech ? 0 : 0.035;
      for (let i = 0; i < 7; i++) {
        const t = i * long, wave = leech ? Math.sin(time * 17 - i * 1.15 + v * 11) * (0.05 + 0.13 * upset) * (i / 6) : 0;
        const flap = leech ? Math.sin(time * 11 - i * 0.9 + v * 7) * 0.03 * (i / 6) : upset * Math.sin(time * 19 - i * 1.3 + v * 9) * 0.16 * i / 6;
        const run = t * (1 - upset * 0.55), x = a.x + b.x * run + n.x * (off + wave) + (leech ? -lee * upset * t * 0.7 : 0), y = a.y + b.y * run + flap + (leech ? 0 : upset * t * 0.75), z = a.z + b.z * run + n.z * (off + wave);
        p.setXYZ(k * 14 + i * 2, x, y + w, z); p.setXYZ(k * 14 + i * 2 + 1, x, y - w, z);
      }
    });
    p.needsUpdate = true;
  }
  dispose() { [this.main, this.head, this.kite].forEach((c) => c.dispose()); }
}
