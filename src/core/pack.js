/**
 * Formato compatto dei modelli 3D. Il GLB in `src/assets` resta intero e modificabile: quando si compila, Vite ne
 * ricava questo file, circa dieci volte più piccolo, e il gioco lo riapre senza bisogno di un lettore di GLB.
 * - Posizioni al millimetro, normali e tinte a 8 bit, luce ambiente a 6 bit.
 * - I triangoli si percorrono da vicino a vicino: ognuno dice quale lato recente continua e quale vertice lo chiude.
 * - Un vertice nuovo si prevede dai tre già noti, come in un parallelogramma, e si scrive solo lo scarto.
 * Gli scarti stanno in file di byte separate, che gzip comprime molto bene.
 */
const EDGES = 15, POINTS = 14; // lati e vertici recenti richiamabili con mezzo byte; 15 = nessuno
const MM = 1000, LIGHT = 63;

/** Ultimi lati e vertici visti: chi scrive e chi legge li tengono identici. */
class Recent {
  constructor() { this.edges = new Int32Array(48); this.points = new Int32Array(16); this.e = this.p = 0; }
  edge(a, b, c) { const k = (this.e++ & 15) * 3; this.edges[k] = a; this.edges[k + 1] = b; this.edges[k + 2] = c; }
  point(a) { this.points[this.p++ & 15] = a; }
  /** Posizione nel cerchio dell'n-esimo lato, dal più recente. */
  edgeAt(n) { return ((this.e - 1 - n) & 15) * 3; }
  pointAt(n) { return this.points[(this.p - 1 - n) & 15]; }
}
/** Con segno e senza segno: 0, -1, 1, -2, 2… diventano 0, 1, 2, 3, 4… */
const fold = (d) => (d < 0 ? -2 * d - 1 : 2 * d), unfold = (u) => (u & 1 ? -((u + 1) >> 1) : u >> 1);
const byte = (v) => ((v + 128) & 255) - 128;
const clamp = (v) => (v > 127 ? 127 : v < -127 ? -127 : v);
/** La terza componente di una normale lunga 127, con il segno dei vicini. */
const third = (x, y, sign) => Math.round(Math.sqrt(Math.max(0, 16129 - x * x - y * y))) * (sign < 0 ? -1 : 1);

/** Nodi letti dal GLB, ognuno con la sua posizione e i suoi pezzi, uno per materiale. Vanno bene anche i file riesportati da Blender. */
function read(glb) {
  const view = new DataView(glb.buffer, glb.byteOffset), size = view.getUint32(12, true), doc = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + size))), data = glb.subarray(28 + size);
  const kinds = { 5120: [Int8Array, 127], 5121: [Uint8Array, 255], 5123: [Uint16Array, 65535], 5125: [Uint32Array], 5126: [Float32Array, 1] };
  /** Numeri di un blocco, `width` per volta. `full`: quanto deve valere un intero, per normali, tinte e coordinate della livrea. */
  const list = (id, width, full) => {
    const { count, componentType, bufferView, byteOffset: skip = 0 } = doc.accessors[id], { byteOffset: from = 0, byteLength, byteStride } = doc.bufferViews[bufferView], [Kind, unit] = kinds[componentType], bytes = Kind.BYTES_PER_ELEMENT;
    const room = Math.floor((byteLength - skip) / bytes) * bytes, all = new Kind(data.slice(from + skip, from + skip + room).buffer), step = byteStride ? byteStride / bytes : width, out = new Float64Array(count * width);
    for (let i = 0; i < count; i++) for (let k = 0; k < width; k++) { const v = all[i * step + k]; out[i * width + k] = full && unit !== full ? Math.round((v / unit) * full) : v; }
    return out;
  };
  const materials = Object.fromEntries(doc.materials.map(({ name, pbrMetallicRoughness: m }) => [name, [...(m.baseColorFactor ?? [1, 1, 1]).slice(0, 3), m.roughnessFactor ?? 1, m.metallicFactor ?? 1]]));
  const parts = ({ mesh }) => (mesh === undefined ? [] : doc.meshes[mesh].primitives.map(({ attributes: a, indices, material }) => ({
    material: doc.materials[material].name, position: list(a.POSITION, 3), normal: list(a.NORMAL, 3, 127), color: list(a.COLOR_0, 4, 255), uv: a.TEXCOORD_0 === undefined ? null : list(a.TEXCOORD_0, 2, 65535), index: list(indices, 1),
  })));
  const nodes = doc.scenes[doc.scene ?? 0].nodes.map((n) => doc.nodes[n]).map((node) => {
    const { name, matrix, translation, rotation, scale, children = [] } = node, below = children.map((c) => doc.nodes[c]);
    for (const c of below) if (c.matrix || c.translation || c.rotation || c.scale) throw new Error(`${c.name}: applica posizione, rotazione e scala prima di esportare.`);
    return [name, { matrix, translation, rotation, scale }, [node, ...below].flatMap(parts)];
  });
  return { materials, nodes };
}

export function pack(glb) {
  const { materials, nodes } = read(glb), links = [], jumps = [], planes = Array.from({ length: 13 }, () => []), maps = Array.from({ length: 4 }, () => []);
  const wide = (to, k, d) => { const u = fold(d); if (u > 65535) throw new Error('Modello troppo grande per il formato compatto.'); to[k * 2].push(u & 255); to[k * 2 + 1].push(u >> 8); };

  const weave = ({ position, normal, color, uv, index: list }) => {
    const total = position.length / 3, P = Int32Array.from(position, (v) => Math.round(v * MM)), sides = new Map();
    // Triangoli che al millimetro si chiudono su una linea: non si vedrebbero comunque.
    const same = (a, b) => P[a * 3] === P[b * 3] && P[a * 3 + 1] === P[b * 3 + 1] && P[a * 3 + 2] === P[b * 3 + 2];
    const index = list.filter((_, i) => { const [a, b, c] = list.subarray(i - (i % 3), i - (i % 3) + 3); return !same(a, b) && !same(b, c) && !same(a, c); }), faces = index.length / 3;
    for (let f = 0; f < faces; f++) for (let k = 0; k < 3; k++) { const key = index[f * 3 + k] * total + index[f * 3 + (k + 1) % 3], list = sides.get(key); if (list) list.push(f); else sides.set(key, [f]); }
    const done = new Uint8Array(faces), place = new Int32Array(total).fill(-1), recent = new Recent();
    let count = 0, before = -1, scan = 0, jump = 0;
    /** Scrive gli scarti del vertice v rispetto alla previsione dai vertici a, b, c, oppure dall'ultimo scritto. */
    const add = (v, a, b, c) => {
      const near = a !== undefined, last = before, guess = (list, width, k) => (near ? list[a * width + k] + list[b * width + k] - list[c * width + k] : last < 0 ? 0 : list[last * width + k]);
      for (let k = 0; k < 3; k++) wide(planes, k, P[v * 3 + k] - guess(P, 3, k));
      const n = (u, k) => normal[u * 3 + k], x = n(v, 0), y = n(v, 1), up = near ? n(a, 2) + n(b, 2) : last < 0 ? 1 : n(last, 2);
      planes[6].push(fold(byte(x - clamp(guess(normal, 3, 0))))); planes[7].push(fold(byte(y - clamp(guess(normal, 3, 1))))); planes[8].push(fold(byte(n(v, 2) - third(x, y, up))));
      const tone = (u, k) => (u < 0 ? 0 : k < 3 ? color[u * 4 + k] : Math.round(color[u * 4 + 3] / 255 * LIGHT));
      for (let k = 0; k < 4; k++) planes[9 + k].push(fold(byte(tone(v, k) - tone(last, k))));
      if (uv) for (let k = 0; k < 2; k++) wide(maps, k, ((uv[v * 2 + k] - guess(uv, 2, k) + 32768) & 65535) - 32768);
      place[v] = count++; before = v;
    };
    const name = (v, a, b, c) => {
      if (place[v] < 0) { add(v, a, b, c); recent.point(v); return 0; }
      for (let n = 0; n < Math.min(POINTS, recent.p); n++) if (recent.pointAt(n) === v) return n + 1;
      let u = fold(place[v] - jump); jump = place[v];
      while (u > 127) { jumps.push((u & 127) | 128); u >>= 7; }
      jumps.push(u); recent.point(v); return 15;
    };
    /** Il triangolo libero che continua uno dei lati recenti. */
    const next = () => {
      for (let n = 0; n < Math.min(EDGES, recent.e); n++) { const k = recent.edgeAt(n), list = sides.get(recent.edges[k + 1] * total + recent.edges[k]); for (const f of list ?? []) if (!done[f]) return [f, n, k]; }
      while (done[scan]) scan++;
      return [scan, 15, 0];
    };
    for (let f = 0; f < faces; f++) {
      const [face, n, k] = next(); done[face] = 1;
      let [a, b, c] = index.subarray(face * 3, face * 3 + 3);
      if (n < 15) {
        const { edges } = recent, x = edges[k], y = edges[k + 1], opposite = edges[k + 2];
        while (a !== y || b !== x) [a, b, c] = [b, c, a];
        links.push((n << 4) | name(c, a, b, opposite));
      } else { const one = name(a), two = name(b), three = name(c); links.push(0xf0 | one, (two << 4) | three); recent.edge(a, b, c); }
      recent.edge(b, c, a); recent.edge(c, a, b);
    }
    return [count, faces];
  };

  const head = { materials, nodes: nodes.map(([name, place, parts]) => [name, place, parts.map((p) => [p.material, ...weave(p), +!!p.uv])]) };
  Object.assign(head, { links: links.length, jumps: jumps.length });
  const text = new TextEncoder().encode(JSON.stringify(head)), blocks = [links, jumps, ...planes, ...maps], out = new Uint8Array(4 + text.length + blocks.reduce((n, b) => n + b.length, 0));
  new DataView(out.buffer).setUint32(0, text.length, true); out.set(text, 4);
  let at = 4 + text.length; for (const b of blocks) { out.set(b, at); at += b.length; }
  return out;
}

/** Riapre il file: materiali e, per ogni nodo, dove sta e i suoi pezzi con posizioni in metri, normali, tinte e indici. */
export function unpack(bytes) {
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), { materials, nodes, links, jumps } = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)));
  const sum = (pick) => nodes.reduce((n, [, , parts]) => n + parts.reduce((m, p) => m + pick(p), 0), 0), all = sum((p) => p[1]), mapped = sum((p) => p[1] * p[3]);
  let link = 4 + size, leap = link + links, at = leap + jumps, map = at + all * 13; // da dove si legge ogni cosa: passi, salti, vertici, coordinate della livrea

  const weave = ([material, total, faces, hasMap]) => {
    const P = new Int32Array(total * 3), normal = new Int8Array(total * 4), color = new Uint8Array(total * 4), uv = hasMap ? new Uint16Array(total * 2) : null, index = new Uint32Array(faces * 3), recent = new Recent(), { edges } = recent;
    let count = 0, jump = 0, i = 0;
    const wide = (from, step, k) => unfold(bytes[from + k * 2 * step] | (bytes[from + (k * 2 + 1) * step] << 8));
    const add = (a, b, c) => {
      const v = count++, near = a >= 0, last = v - 1, from = at++;
      const guess = (list, width, k) => (near ? list[a * width + k] + list[b * width + k] - list[c * width + k] : last < 0 ? 0 : list[last * width + k]);
      for (let k = 0; k < 3; k++) P[v * 3 + k] = guess(P, 3, k) + wide(from, all, k);
      const x = normal[v * 4] = byte(clamp(guess(normal, 4, 0)) + unfold(bytes[from + 6 * all])), y = normal[v * 4 + 1] = byte(clamp(guess(normal, 4, 1)) + unfold(bytes[from + 7 * all]));
      normal[v * 4 + 2] = byte(third(x, y, near ? normal[a * 4 + 2] + normal[b * 4 + 2] : last < 0 ? 1 : normal[last * 4 + 2]) + unfold(bytes[from + 8 * all]));
      for (let k = 0; k < 4; k++) color[v * 4 + k] = (last < 0 ? 0 : color[last * 4 + k]) + unfold(bytes[from + (9 + k) * all]);
      if (uv) { for (let k = 0; k < 2; k++) uv[v * 2 + k] = guess(uv, 2, k) + wide(map, mapped, k); map++; }
      recent.point(v); return v;
    };
    const point = (code, a = -1, b = 0, c = 0) => {
      if (!code) return add(a, b, c);
      if (code < 15) return recent.pointAt(code - 1);
      let u = 0, shift = 0, more; do { more = bytes[leap++]; u |= (more & 127) << shift; shift += 7; } while (more > 127);
      jump += unfold(u); recent.point(jump); return jump;
    };
    for (let f = 0; f < faces; f++) {
      const step = bytes[link++], n = step >> 4; let a, b, c;
      if (n < 15) { const k = recent.edgeAt(n), opposite = edges[k + 2]; a = edges[k + 1]; b = edges[k]; c = point(step & 15, a, b, opposite); }
      else { const rest = bytes[link++]; a = point(step & 15); b = point(rest >> 4); c = point(rest & 15); recent.edge(a, b, c); }
      recent.edge(b, c, a); recent.edge(c, a, b);
      index[i++] = a; index[i++] = b; index[i++] = c;
    }
    for (let v = 3; v < color.length; v += 4) color[v] = Math.round((color[v] / LIGHT) * 255);
    return { material, position: Float32Array.from(P, (v) => v / MM), normal, color, uv, index };
  };
  return { materials, nodes: nodes.map(([name, place, parts]) => ({ name, place, parts: parts.map(weave) })) };
}
