/** Piccoli aiuti per la pagina. */
export const $ = (id) => document.getElementById(id);
export const comma = (v, digits = 1) => v.toFixed(digits).replace('.', ',');
/** Nome come titolo: "mar Tirreno" diventa "Mar Tirreno". */
export const title = (name) => name && name[0].toUpperCase() + name.slice(1);
/** Scrive il testo solo se cambia, per non ridisegnare la pagina a ogni fotogramma. */
export function put(el, text) { if (el.textContent !== text) el.textContent = text; }

/** Cursore: il tratto già percorso si colora. Con `value` lo sposta anche. */
export function slide(id, value) {
  const el = $(id);
  if (value !== undefined) el.value = value;
  el.style.setProperty('--v', `${((el.value - el.min) / (el.max - el.min || 1)) * 100}%`);
}

/** Con il dito il cursore va dove lo si tocca e lo segue. Su iPhone quello nativo si muove solo prendendo il pomello. */
export function followFinger(id) {
  const el = $(id), half = 11; // mezzo pomello
  const move = (e) => {
    e.preventDefault();
    const { left, width } = el.getBoundingClientRect(), [min, max, step] = [+el.min, +el.max, +el.step || 1], f = Math.min(1, Math.max(0, (e.targetTouches[0].clientX - left - half) / (width - 2 * half)));
    const before = el.value; el.value = min + Math.round((f * (max - min)) / step) * step;
    if (el.value !== before) el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  for (const type of ['touchstart', 'touchmove']) el.addEventListener(type, move, { passive: false });
}

/**
 * Gruppo di scelte esclusive. options: { valore: etichetta } oppure terne [valore, etichetta, disegno].
 * L'evidenza scorre da una scelta all'altra. Ritorna una funzione per impostare la scelta.
 */
export function segmented(id, options, onChange) {
  const box = $(id);
  box.setAttribute('role', 'radiogroup');
  box.replaceChildren(...(Array.isArray(options) ? options : Object.entries(options)).map(([value, name, art]) => {
    const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span');
    Object.assign(input, { type: 'radio', name: `seg-${id}`, value }); span.textContent = name;
    input.addEventListener('change', () => onChange(value));
    // Dopo un clic la tastiera torna alla barca; chi naviga con i tasti mantiene il fuoco.
    input.addEventListener('click', (e) => { if (e.detail) input.blur(); });
    label.append(input, span);
    if (art) span.insertAdjacentHTML('beforebegin', art);
    return label;
  }));
  const inputs = [...box.querySelectorAll('input')];
  const mark = (i) => { box.style.setProperty('--i', i); box.classList.toggle('none', i < 0); };
  box.style.setProperty('--n', inputs.length); mark(-1);
  box.onchange = () => mark(inputs.findIndex((i) => i.checked));
  const set = (value) => { inputs.forEach((i) => { i.checked = i.value === String(value); }); mark(inputs.findIndex((i) => i.checked)); };
  set.input = (value) => inputs.find((i) => i.value === String(value));
  return set;
}
