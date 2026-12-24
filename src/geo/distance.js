/** Distanza al quadrato dal punto acceso più vicino, in celle (Felzenszwalb, una riga alla volta). */
export function squared(on, n) {
  const out = new Float32Array(n * n), f = new Float32Array(n), d = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1), BIG = 1e9;
  const line = () => {
    let k = 0; v[0] = 0; z[0] = -BIG; z[1] = BIG;
    for (let q = 1; q < n; q++) {
      let s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k]));
      while (s <= z[k]) { k--; s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k])); }
      k++; v[k] = q; z[k] = s; z[k + 1] = BIG;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + f[v[k]]; }
  };
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) f[j] = on(j * n + i) ? 0 : 1e8; line(); for (let j = 0; j < n; j++) out[j * n + i] = d[j]; }
  for (let j = 0; j < n; j++) { const row = j * n; for (let i = 0; i < n; i++) f[i] = out[row + i]; line(); out.set(d, row); }
  return out;
}
