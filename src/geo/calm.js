/**
 * I rilievi arrivano ricampionati con un filtro che attorno alle pareti lascia delle onde: un solco sotto lo zero ai piedi della
 * roccia e poi, un centinaio di metri più al largo, un anello di falsi scogli alto qualche metro. Qui si toglie.
 */
const REACH = 260, BESIDE = 130;   // m: fin dove arrivano le onde del filtro, e quanto è vicino il solco
const CREST = 0.04, HOLLOW = 0.015; // altezza dell'anello e profondità del solco, rispetto alla parete
const PIECE = 0.07;                 // un pezzo staccato intero si giudica con più larghezza

/** Massimo entro `r` celle in ogni verso; con `sign` -1 il minimo. Costa uguale qualunque sia `r` (van Herk). */
function extreme(h, n, r, sign) {
  const w = 2 * r + 1, m = Math.ceil((n + 2 * r) / w) * w, p = new Float32Array(m), pre = new Float32Array(m), suf = new Float32Array(m + 1), out = new Float32Array(n * n);
  const line = (from, start, step, s) => {
    p.fill(-1e9); for (let i = 0; i < n; i++) p[i + r] = from[start + i * step] * s;
    for (let i = 0; i < m; i++) pre[i] = i % w && pre[i - 1] > p[i] ? pre[i - 1] : p[i];
    for (let i = m - 1; i >= 0; i--) suf[i] = (i + 1) % w && suf[i + 1] > p[i] ? suf[i + 1] : p[i];
    for (let i = 0; i < n; i++) out[start + i * step] = Math.max(suf[i], pre[i + 2 * r]);
  };
  for (let j = 0; j < n; j++) line(h, j * n, 1, sign);
  for (let i = 0; i < n; i++) line(out, i, n, 1);
  if (sign < 0) for (let k = 0; k < out.length; k++) out[k] = -out[k];
  return out;
}

/**
 * Toglie i falsi scogli da `n`×`n` quote sopra il livello dell'acqua, in qualunque unità. `metres`: lato di una cella,
 * `wet`: quota sotto cui è comunque acqua. Le isole basse lontane dalle pareti non si toccano.
 */
export function calm(h, n, metres, wet) {
  const high = extreme(h, n, Math.max(1, Math.round(REACH / metres)), 1), low = extreme(h, n, Math.max(1, Math.round(BESIDE / metres)), -1);
  for (let k = 0; k < h.length; k++) if (h[k] > 0 && h[k] < CREST * high[k] && low[k] < -HOLLOW * high[k]) h[k] = 0;
  // Ciò che resta dell'anello sono pezzetti staccati: si giudicano interi.
  const seen = new Uint8Array(n * n), part = [];
  for (let k = 0; k < h.length; k++) {
    if (seen[k] || h[k] <= wet) continue;
    let top = 0, wall = 0, pit = 0; part.length = 0; part.push(k); seen[k] = 1;
    for (let i = 0; i < part.length; i++) {
      const c = part[i], x = c % n, y = (c - x) / n; top = Math.max(top, h[c]); wall = Math.max(wall, high[c]); pit = Math.min(pit, low[c]);
      for (let b = Math.max(0, y - 1); b <= Math.min(n - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(n - 1, x + 1); a++) { const e = b * n + a; if (!seen[e] && h[e] > wet) { seen[e] = 1; part.push(e); } }
    }
    if (top < PIECE * wall && pit < -HOLLOW * wall) for (const c of part) h[c] = 0;
  }
  return h;
}
