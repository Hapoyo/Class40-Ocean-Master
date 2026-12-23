/**
 * Impacchetta un GLB perché si comprima molto meglio, e lo ricostruisce. I vertici vicini si somigliano:
 * si scrivono le differenze, un byte alla volta, e gzip fa il resto. Le posizioni passano a 16 bit, con
 * uno scarto sotto il mezzo millimetro. Il GLB in `src/assets` resta intero e modificabile: lo impacchetta Vite.
 */
const header = (glb) => { const view = new DataView(glb.buffer, glb.byteOffset), size = view.getUint32(12, true); return { doc: JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + size))), data: glb.subarray(28 + size) }; };
/** Come si legge ogni blocco: posizioni, indici, oppure byte affiancati con il loro passo. */
function plan(doc) {
  const list = [];
  for (const { primitives } of doc.meshes) for (const { attributes, indices } of primitives) {
    for (const [name, id] of [...Object.entries(attributes), ['INDEX', indices]]) {
      const a = doc.accessors[id], v = doc.bufferViews[a.bufferView];
      list.push({ kind: name === 'POSITION' ? 'position' : name === 'INDEX' ? 'index' : 'bytes', wide: a.componentType === 5125, count: a.count, at: v.byteOffset, size: v.byteLength });
    }
  }
  return list;
}

export function pack(glb) {
  const { doc, data } = header(glb), parts = [], boxes = [];
  for (const { kind, wide, count, at, size } of plan(doc)) {
    const raw = data.slice(at, at + size);
    if (kind === 'position') {
      const p = new Float32Array(raw.buffer), low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
      for (let i = 0; i < p.length; i++) { low[i % 3] = Math.min(low[i % 3], p[i]); high[i % 3] = Math.max(high[i % 3], p[i]); }
      const span = Math.max(high[0] - low[0], high[1] - low[1], high[2] - low[2]) || 1, out = new Uint8Array(count * 6), last = [0, 0, 0];
      for (let i = 0; i < p.length; i++) { const q = Math.round(((p[i] - low[i % 3]) / span) * 65535), d = (q - last[i % 3]) & 65535, o = (i % 3) * count * 2 + Math.floor(i / 3); last[i % 3] = q; out[o] = d & 255; out[o + count] = d >> 8; }
      boxes.push([...low, span]); parts.push(out);
    } else if (kind === 'index') {
      const n = wide ? new Uint32Array(raw.buffer) : new Uint16Array(raw.buffer, 0, count), out = new Uint8Array(count * 3);
      for (let i = 0, last = 0; i < count; i++) { const d = n[i] - last, z = d < 0 ? -2 * d - 1 : 2 * d; last = n[i]; out[i] = z & 255; out[i + count] = (z >> 8) & 255; out[i + 2 * count] = z >> 16; }
      parts.push(out);
    } else {
      const step = size / count, out = new Uint8Array(size);
      for (let k = 0; k < step; k++) for (let i = 0, last = 0; i < count; i++) { const v = raw[i * step + k]; out[k * count + i] = v - last; last = v; }
      parts.push(out);
    }
  }
  const head = new TextEncoder().encode(JSON.stringify({ doc, boxes })), out = new Uint8Array(4 + head.length + parts.reduce((n, p) => n + p.length, 0));
  new DataView(out.buffer).setUint32(0, head.length, true); out.set(head, 4);
  let at = 4 + head.length; for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}

/** Ricostruisce il GLB: stesse mesh, stessi nomi, posizioni di nuovo in virgola mobile. */
export function unpack(bytes) {
  const size = new DataView(bytes.buffer, bytes.byteOffset).getUint32(0, true), { doc, boxes } = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + size)));
  const json = new TextEncoder().encode(JSON.stringify(doc)), text = (json.length + 3) & ~3, length = doc.buffers[0].byteLength;
  const out = new ArrayBuffer(28 + text + length), view = new DataView(out), all = new Uint8Array(out);
  [0x46546c67, 2, out.byteLength, text, 0x4e4f534a].forEach((v, i) => view.setUint32(i * 4, v, true));
  all.fill(32, 20, 20 + text); all.set(json, 20); view.setUint32(20 + text, length, true); view.setUint32(24 + text, 0x4e4942, true);
  const data = 28 + text; let at = 4 + size, box = 0;
  for (const { kind, wide, count, at: to, size: room } of plan(doc)) {
    if (kind === 'position') {
      const p = new Float32Array(out, data + to, count * 3), b = boxes[box++];
      for (let k = 0; k < 3; k++) for (let i = 0, last = 0, o = at + k * count * 2; i < count; i++) { last = (last + bytes[o + i] + (bytes[o + i + count] << 8)) & 65535; p[i * 3 + k] = b[k] + (last / 65535) * b[3]; }
      at += count * 6;
    } else if (kind === 'index') {
      const n = wide ? new Uint32Array(out, data + to, count) : new Uint16Array(out, data + to, count);
      for (let i = 0, last = 0; i < count; i++) { const z = bytes[at + i] | (bytes[at + i + count] << 8) | (bytes[at + i + 2 * count] << 16); last += z & 1 ? -((z + 1) >> 1) : z >> 1; n[i] = last; }
      at += count * 3;
    } else {
      const step = room / count;
      for (let k = 0; k < step; k++) for (let i = 0, last = 0; i < count; i++) { last = (last + bytes[at + k * count + i]) & 255; all[data + to + i * step + k] = last; }
      at += room;
    }
  }
  return out;
}
