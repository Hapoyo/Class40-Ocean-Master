/** Colore di una barca sulla carta: quelli che sul fondo scuro si perderebbero si schiariscono. */
export function ink(color) {
  const rgb = [16, 8, 0].map((s) => (color >> s) & 255), light = (0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2]) / 255, k = Math.max(0, 0.42 - light) * 2.2;
  return `rgb(${rgb.map((v) => Math.round(v + (225 - v) * k)).join()})`;
}
