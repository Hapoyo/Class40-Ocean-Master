/**
 * Livrea su una tela sola. Dall'alto: fianco sinistro, fianco dritto e, nell'ultimo quinto, specchio di poppa a sinistra
 * e riquadro col numero in coperta a destra. Le stesse zone sono scritte nel modello da `tools/boatkit.py`.
 */
import * as THREE from 'three';
import { rng } from '../core/math.js';

const W = 2048, SIDE = 512, FOOT = 1024, STRIP = 256; // punti della tela a grandezza piena
const FONT = '"Barlow Condensed", Arial, sans-serif', PAPER = '#f1f1ed', NIGHT = '#12181d';

const mix = (a, b, k) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
const light = (c) => { const { r, g, b } = new THREE.Color(c); return 0.21 * r + 0.72 * g + 0.07 * b; };
/** Bianco o quasi nero, quello che si legge meglio su un colore. */
const inkOn = (c) => (light(c) > 0.42 ? '#141b21' : '#f6f7f4');

/**
 * Disegni delle fiancate. `at(x, f)`: x da 0 a poppa a 1 a prua, f da 0 al galleggiamento a 1 al bordo di prua.
 * Ognuno restituisce il colore delle scritte sul nome e sul numero, il colore del fondo a prua e, se serve, dove mettere il nome.
 */
const PATTERNS = {
  /** Scafo bianco, poppa colorata tagliata in diagonale. */
  taglio({ fill, base, all }) {
    all(PAPER); fill([[0, 0], [0, 1.4], [0.27, 1.4], [0.44, 0]], base); fill([[0.455, 0], [0.285, 1.4], [0.31, 1.4], [0.48, 0]], mix(base, PAPER, 0.5)); fill([[0.93, 0], [0.93, 1.4], [1, 1.4], [1, 0]], mix(base, 0x000000, 0.42));
    return ['#1b242c', inkOn(base), PAPER];
  },
  /** Scafo tutto colorato, onde che salgono verso prua. */
  onda({ curve, base, all }) {
    all(mix(base, 0x0b1218, 0.28)); curve([0.11, 0.11, 0.65], [0.23, 0.20, 1.05], base); curve([0.11, 0.08, 0.44], [0.15, 0.13, 0.56], '#eef0ee'); curve([0.98, 0.98, 1.1], [1.5, 1.5, 1.5], NIGHT);
    return ['#f4f5f2', '#ffffff', base];
  },
  /** Prua colorata a punta di freccia, scie parallele verso poppa. */
  freccia({ fill, base, all }) {
    all(PAPER); fill([[1, 0], [0.80, 0], [0.72, 0.55], [0.83, 1.4], [1, 1.4]], base);
    for (const [a, w, c] of [[0.768, 0.020, mix(base, 0x000000, 0.35)], [0.734, 0.012, mix(base, PAPER, 0.35)], [0.708, 0.007, mix(base, PAPER, 0.6)]]) fill([[a + w, 0], [a, 0], [a - 0.08, 0.55], [a + 0.03, 1.4], [a + 0.03 + w, 1.4], [a - 0.08 + w, 0.55]], c);
    return ['#1b242c', '#1b242c', base, 0.425];
  },
  /** Fondo scuro e tre bande in diagonale. */
  bande({ fill, base, all }) {
    all(mix(NIGHT, base, 0.10)); for (const [a, w, k] of [[0.10, 0.085, 0], [0.205, 0.045, 0.25], [0.265, 0.020, 0.55]]) fill([[a, 0], [a + 0.12, 1.4], [a + 0.12 + w, 1.4], [a + w, 0]], mix(base, 0xffffff, k));
    fill([[0.955, 0], [0.985, 1.4], [1, 1.4], [1, 0]], base);
    return ['#f6f7f4', inkOn(base), NIGHT];
  },
  /** Sotto scuro, sopra colorato, divisi da un filo chiaro che sale a prua. */
  lama({ curve, base, all }) {
    all(base); curve([-1, -1, -1], [0.13, 0.06, 0.70], mix(base, NIGHT, 0.86)); curve([0.13, 0.06, 0.70], [0.165, 0.10, 0.76], '#f3f4f1'); curve([1.0, 0.98, 1.2], [1.5, 1.5, 1.5], mix(base, 0xffffff, 0.22));
    return [inkOn(base), inkOn(base), NIGHT];
  },
};
const KINDS = Object.keys(PATTERNS), FIRST = { mini650: 'freccia', class40: 'taglio', tp52: 'onda', imoca60: 'lama' };
/** Chi gioca ha il disegno della sua classe; gli altri ne hanno uno ciascuno, legato al nome. */
const patternFor = (id, name, player) => (player ? FIRST[id] : KINDS[[...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % KINDS.length]);

export function hullTexture({ color, name, number, look, player, width = W }) {
  const { spec: { id, length, contour }, livery } = look, canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = width * 0.625;
  const g = canvas.getContext('2d'), k = width / W, [low, tall] = livery.side, bow = contour.sheer(length / 2), base = `#${new THREE.Color(color).getHexString()}`, title = name.toUpperCase();
  const slim = (4 * tall) / length; // un punto è più lungo che alto
  g.scale(k, k);
  for (const port of [true, false]) {
    g.save(); g.translate(0, port ? 0 : SIDE); g.beginPath(); g.rect(0, 0, W, SIDE); g.clip();
    const y = (m) => SIDE - ((m - low) / tall) * SIDE, h = (f) => y(livery.water + f * (bow - livery.water)), dirt = rng(17);
    const all = (style) => { g.fillStyle = style; g.fillRect(0, 0, W, SIDE); };
    const fill = (points, style) => { g.fillStyle = style; g.beginPath(); points.forEach(([x, f]) => g.lineTo(x * W, h(f))); g.fill(); };
    /** Fascia fra due curve, ognuna data dalle quote a poppa, a quattro quinti e a prua: salgono solo dopo il nome. */
    const curve = (a, b, style) => { g.fillStyle = style; g.beginPath(); g.moveTo(0, h(a[0])); g.bezierCurveTo(1000, h(a[0]), 1650, h(a[1]), W, h(a[2])); g.lineTo(W, h(b[2])); g.bezierCurveTo(1650, h(b[1]), 1000, h(b[0]), 0, h(b[0])); g.fill(); };
    const [ink, ink2, bowTone, place = livery.solid ? 0.57 : 0.62] = PATTERNS[patternFor(id, name, player)]({ all, fill, curve, base });
    // Opera viva scura, filetto al galleggiamento, tacche d'immersione.
    g.fillStyle = '#39424a'; g.fillRect(0, y(livery.water - 0.03), W, SIDE); g.fillStyle = '#20262c'; g.fillRect(0, y(livery.water + 0.03), W, y(livery.water - 0.03) - y(livery.water + 0.03));
    g.fillStyle = 'rgba(32,38,44,.55)'; g.fillRect(0, y(livery.water + 0.085), W, 4);
    g.fillStyle = '#e9ebe8'; for (const x of [60, 1960]) for (let i = 0; i < 5; i++) g.fillRect(x, y(livery.water - 0.05 - i * 0.1), i % 2 ? 10 : 18, 6);
    /** Scritta alta `size` metri, stretta se non sta in `room` metri. Sul fianco sinistro la poppa è a destra di chi guarda. */
    const write = (label, x, m, size, room, style, spacing = 0.06) => {
      const px = (size / tall) * SIDE / 0.70; // le maiuscole occupano il 70% del corpo
      g.save(); g.translate(x * W, y(m)); g.fillStyle = style; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${px}px ${FONT}`;
      if ('letterSpacing' in g) g.letterSpacing = `${px * spacing}px`;
      const fit = Math.min(1, ((room / tall) * SIDE) / g.measureText(label).width); g.scale((port ? -slim : slim) * fit, fit); g.fillText(label, 0, px * 0.35); g.restore();
    };
    const mid = livery.water + (contour.sheer(0) - livery.water) * 0.56, high = contour.sheer(0) - livery.water;
    write(title, place, mid, high * (livery.solid ? 0.52 : 0.40), length * (place < 0.5 ? 0.36 : livery.solid ? 0.46 : 0.38), ink);
    write(number, 0.125, mid, high * 0.32, length * 0.15, ink2, 0.03);
    // Marchio di classe in un disco, dove la fiancata è ancora piatta.
    const at = id === 'mini650' ? 0.80 : 0.865, r = high * 0.17;
    g.save(); g.translate(at * W, y(mid + high * 0.10)); g.scale(port ? -slim : slim, 1); g.fillStyle = bowTone === PAPER ? base : '#f4f5f2'; g.beginPath(); g.arc(0, 0, (r / tall) * SIDE, 0, 7); g.fill();
    g.fillStyle = bowTone === PAPER ? inkOn(base) : NIGHT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${(r / tall) * SIDE * (livery.mark.length > 2 ? 0.95 : 1.3)}px ${FONT}`; g.fillText(livery.mark, 0, 3); g.restore();
    // Uso: colature sotto il bordo, alone di sale e alghe sopra il galleggiamento.
    for (let i = 0; i < 46; i++) { const x = dirt() * W, l = 20 + dirt() * 90, top = y(contour.sheer((x / W - 0.5) * length) - 0.10), f = g.createLinearGradient(0, top, 0, top + l); f.addColorStop(0, `rgba(52,56,52,${0.05 + dirt() * 0.06})`); f.addColorStop(1, 'rgba(52,56,52,0)'); g.fillStyle = f; g.fillRect(x, top, 2 + dirt() * 5, l); }
    const film = g.createLinearGradient(0, y(livery.water + 0.24), 0, y(livery.water + 0.05)); film.addColorStop(0, 'rgba(92,98,78,0)'); film.addColorStop(1, 'rgba(92,98,78,.16)'); g.fillStyle = film; g.fillRect(0, y(livery.water + 0.24), W, y(livery.water + 0.05) - y(livery.water + 0.24));
    g.restore();
  }
  transom(g, { livery, base, title, number }); badge(g, { livery, base, number });
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.flipY = false; // nel GLB la v scende
  return t;
}

/** Specchio di poppa visto da dietro, sinistra a sinistra. */
function transom(g, { livery: { panel: [wide, from, tall], water, transom: { name, number: small } }, base, title, number }) {
  const px = FOOT / wide, py = 251 / tall, y = (m) => FOOT + STRIP - 2.5 - (m - from) * py, ink = inkOn(base);
  g.save(); g.beginPath(); g.rect(0, FOOT, FOOT, STRIP); g.clip(); g.fillStyle = base; g.fillRect(0, FOOT, FOOT, STRIP);
  const shade = g.createLinearGradient(0, y(from + tall), 0, y(0)); shade.addColorStop(0, 'rgba(255,255,255,.05)'); shade.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = shade; g.fillRect(0, FOOT, FOOT, STRIP);
  g.fillStyle = '#39424a'; g.fillRect(0, y(water - 0.06), FOOT, STRIP); g.fillStyle = ink; g.globalAlpha = 0.85; g.fillRect(0, y(water + 0.005), FOOT, Math.max(2, 0.02 * py)); g.globalAlpha = 1;
  const write = (label, [x, m, size]) => { const h = (size / 0.7) * py; g.save(); g.translate(FOOT / 2 - x * px, y(m)); g.scale(px / py, 1); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${h}px ${FONT}`; if ('letterSpacing' in g) g.letterSpacing = `${h * 0.05}px`; g.fillText(label, 0, h * 0.35); g.restore(); };
  write(title, name); write(number, small); if (small[0]) write(number, [-small[0], ...small.slice(1)]);
  g.restore();
}

/** Numero velico in coperta: si legge dall'alto guardando verso prua, come vogliono i soccorsi. */
function badge(g, { livery: { emblem: [half, long] }, base, number }) {
  const px = 1000 / (2 * half), py = 251 / long, h = 251 * 0.94, ink = inkOn(base);
  g.save(); g.translate(FOOT, FOOT); g.fillStyle = base; g.fillRect(0, 0, FOOT, STRIP);
  g.strokeStyle = ink; g.globalAlpha = 0.8; g.lineWidth = 5; g.strokeRect(16 + 14, 3 + 10, 1000 - 28, 250 - 20); g.globalAlpha = 1;
  g.translate(516, 128); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = `700 ${h}px ${FONT}`;
  const fit = Math.min(1, (880 / (px / py)) / g.measureText(number).width); g.scale((px / py) * fit, fit); g.fillText(number, 0, h * 0.35); g.restore();
}
