/** Piccoli aiuti per la pagina. */
export const $ = (id) => document.getElementById(id);
export const comma = (v, digits = 1) => v.toFixed(digits).replace('.', ',');
/** Scrive il testo solo se cambia, per non ridisegnare la pagina a ogni fotogramma. */
export function put(el, text) { if (el.textContent !== text) el.textContent = text; }

/** Gruppo di scelte esclusive. options: { valore: etichetta } oppure coppie [valore, etichetta]. Ritorna una funzione per impostare la scelta. */
export function segmented(id, options, onChange) {
  const box = $(id);
  box.setAttribute('role', 'radiogroup');
  box.replaceChildren(...(Array.isArray(options) ? options : Object.entries(options)).map(([value, name]) => {
    const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span');
    Object.assign(input, { type: 'radio', name: `seg-${id}`, value }); span.textContent = name;
    input.addEventListener('change', () => onChange(value));
    // Dopo un clic la tastiera torna alla barca; chi naviga con i tasti mantiene il fuoco.
    input.addEventListener('click', (e) => { if (e.detail) input.blur(); });
    label.append(input, span);
    return label;
  }));
  const inputs = [...box.querySelectorAll('input')];
  const set = (value) => inputs.forEach((i) => { i.checked = i.value === String(value); });
  set.input = (value) => inputs.find((i) => i.value === String(value));
  return set;
}
