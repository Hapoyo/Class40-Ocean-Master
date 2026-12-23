/**
 * Menu. Una frase racconta la regata scelta e ogni parola apre il suo comando, uno alla volta.
 * La scena dietro risponde subito: chi usa il menu ascolta `onBoat`, `onWind`, `onLook` e `onView`.
 */
import { NM, formatTime } from '../core/math.js';
import { BOATS, cleanBoat } from '../boats/index.js';
import { COURSES, buildCourse } from '../race/course.js';
import { COUNTDOWNS, FLEET, LEVELS, cleanCountdown, livery, rivalColor } from '../race/race.js';
import { PENALTIES, UNDONE, cleanPenalty } from '../race/turns.js';
import { DAYTIMES } from '../render/sky.js';
import { recordKey, saveSettings, windBand } from '../services/storage.js';
import { PLACES, fetchForecast, forecastAt } from '../services/weather.js';
import { DOUGLAS_NAMES, douglas, seaFromWind } from '../sim/sea.js';
import { beaufort } from '../sim/wind.js';
import { brief } from './brief.js';
import { $, comma, followFinger, put, segmented, slide } from './dom.js';
import { boatGlyph, courseGlyph } from './glyphs.js';
import { drawForecast } from './plotter.js';

/** Mare aperto davanti al vento, in km: in altura l'onda ha più spazio per crescere. */
const FETCH = { altura: 250, libera: 120 };
const LEAVE = 220; // ms che il menu impiega a ritirarsi

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const css = (color) => `#${color.toString(16).padStart(6, '0')}`;
const names = (table) => Object.fromEntries(Object.entries(table).map(([k, v]) => [k, v.name]));
const course = ([id, { name }]) => {
  const { path, marks, line } = courseGlyph(id);
  return [id, name, `<svg viewBox="0 0 64 64" aria-hidden="true"><path class="track" pathLength="1" d="${path}"/>${line ? `<path class="line" d="M${line[0]} ${line[1]}H${line[2]}"/>` : ''}${marks.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}<circle class="boat" r="2.6"><animateMotion dur="7s" repeatCount="indefinite" path="${path}"/></circle></svg>`];
};
const boat = ({ id, name }) => {
  const { hull, keel, main, jib, box } = boatGlyph(id);
  return [id, name, `<svg class="plan" viewBox="${box.join(' ')}" style="--w:${box[2]};--h:${box[3]}" aria-hidden="true"><path d="${main}"/><path class="jib" d="${jib}"/><path d="${hull}"/><path class="keel" d="${keel}"/></svg>`];
};

export class Menu {
  constructor(settings, onStart) {
    Object.assign(this, { settings, onStart, forecast: null, source: 'locale', open: null });
    settings.boat = cleanBoat(settings.boat); settings.countdown = cleanCountdown(settings.countdown); settings.penalties = cleanPenalty(settings.penalties);
    this.words = Object.fromEntries([...$('brief').querySelectorAll('button')].map((b) => [b.dataset.word, b]));
    this.folds = [...document.querySelectorAll('.fold')];
    for (const b of Object.values(this.words)) b.onclick = (e) => this.show(this.open === b.dataset.fold ? null : b.dataset.fold, e.detail === 0);
    $('folds').addEventListener('keydown', (e) => { if (e.key === 'Escape') { const back = this.words[this.open]; this.show(null); back?.focus(); } });
    this.show(null);

    const pick = (id, options, key, after = () => {}) => { const set = segmented(id, options, (v) => { settings[key] = typeof settings[key] === 'number' ? +v : v; after(); this.refresh(); }); set(settings[key]); return set; };
    this.courses = pick('courses', Object.entries(COURSES).map(course), 'courseId', () => this.onWind?.());
    this.boats = pick('boats', Object.values(BOATS).map(boat), 'boat', () => this.onBoat?.());
    this.levels = pick('levels', names(LEVELS), 'level');
    this.timer = pick('countdown', Object.keys(COUNTDOWNS).map((s) => [s, s / 60]), 'countdown'); this.fines = pick('penalties', PENALTIES, 'penalties');
    this.daytimes = pick('daytimes', names(DAYTIMES), 'daytime', () => this.onLook?.());
    const towards = { swellFrom: { vento: 'Come il vento', traverso: 'Di traverso', contro: 'Contro vento' }, currentFrom: { vento: 'Col vento', traverso: 'Di traverso', contro: 'Contro vento' } };
    for (const [id, options] of Object.entries(towards)) pick(id, options, id, () => this.onWind?.());
    this.sliders = { setWind: 'wind', setSwell: 'swell', setCurrent: 'current', setRivals: 'rivals' };
    for (const [id, key] of Object.entries(this.sliders)) $(id).oninput = () => { settings[key] = +$(id).value; this.refresh(true); if (key !== 'rivals') this.onWind?.(); };
    $('sailsRow').innerHTML = Array.from({ length: FLEET }, (_, i) => `<path transform="translate(${i * 20} 0)" d="M9.2 2.5V21H2.6C3.2 14 5.6 7 9.2 2.5ZM11 5.5C13 11 15 16 17.6 21H11ZM1.6 23.4H18.6L16.4 27H4Z"/>`).join('');
    this.#weather();
    for (const id of [...Object.keys(this.sliders), 'wxHour']) followFinger(id);
    $('goOnline').onclick = () => this.setMode('online'); $('goSolo').onclick = () => this.setMode('solo');
    $('setup').onsubmit = (e) => { e.preventDefault(); this.#submit(); };
    this.refresh();
  }

  /** Apre il comando di una parola e chiude gli altri. `enter`: da tastiera ci si entra subito. */
  show(key, enter = false) {
    this.open = key;
    for (const f of this.folds) { const on = f.dataset.fold === key; f.classList.toggle('open', on); f.inert = !on; if (on && enter) (f.querySelector('input:checked') ?? f.querySelector('input'))?.focus(); }
    for (const b of Object.values(this.words)) { const on = b.dataset.fold === key; b.setAttribute('aria-expanded', String(on)); b.classList.toggle('on', on); }
    $('brief').classList.toggle('choosing', !!key);
    if (key && !this.settings.seenMenu) { this.settings.seenMenu = true; saveSettings(this.settings); $('tap').hidden = true; }
    this.onView?.(key);
  }
  setMode(mode) { this.settings.mode = mode; this.show(null); this.refresh(); }

  /* ---- previsioni reali ---- */
  #weather() {
    segmented('source', { locale: 'Lo scelgo io', reale: 'Previsioni reali' }, (v) => {
      this.source = v; this.refresh();
      if (v === 'reale' && !this.forecast) this.loadForecast(); else this.onWind?.();
    })(this.source);
    $('place').replaceChildren(...PLACES.map((p, i) => new Option(p.name, i)), new Option('Altro punto', 'x'));
    const fill = () => {
      const p = PLACES[$('place').value];
      $('point').hidden = $('loadWx').hidden = !!p;
      if (p) { $('lat').value = comma(p.lat, 2); $('lon').value = comma(p.lon, 2); }
      return p;
    };
    $('place').onchange = () => { if (fill()) this.loadForecast(); }; fill();
    $('loadWx').onclick = () => this.loadForecast();
    $('wxHour').oninput = () => this.#showHour();
    addEventListener('resize', () => { if (this.forecast && this.source === 'reale' && !$('menu').hidden) this.#showHour(); });
  }
  async loadForecast() {
    const order = this.order = {}; // se intanto si sceglie un'altra zona vale l'ultima
    this.forecast = null; $('wxResult').hidden = true; put($('wxStatus'), 'Scarico le previsioni…'); this.refresh();
    try {
      const forecast = await fetchForecast($('lat').value, $('lon').value);
      if (this.order !== order) return;
      this.forecast = forecast; $('wxHour').max = Math.min(24, forecast.rows.length - 1); $('wxHour').value = 0; $('wxResult').hidden = false;
      this.#showHour();
    } catch (error) {
      if (this.order !== order) return;
      $('loadWx').hidden = false;
      put($('wxStatus'), window.claude && /raggiungibile/.test(error.message) ? 'In questa versione online le previsioni reali sono bloccate. Funzionano sul sito e nella versione scaricata.' : error.message);
    }
    this.refresh();
  }
  #showHour() {
    const r = this.forecast.rows[+$('wxHour').value]; slide('wxHour');
    drawForecast($('wxChart'), this.forecast.rows, +$('wxHour').value);
    put($('wxStatus'), `Da ${Math.round(r.twd)}°, raffiche ${Math.round(r.gust)} nodi. Onda ${comma(r.total)} m${r.swell.hs > 0.1 ? `, di cui ${comma(r.swell.hs)} di onda lunga` : ''}. Corrente ${comma(r.currentSpeed)} nodi.${this.forecast.seaEstimated ? ' Mare stimato dal vento.' : ''}`);
    this.refresh(true); this.onWind?.();
  }
  /** Zona e ora delle previsioni, per la frase. */
  #where() {
    if (this.source !== 'reale' || !this.forecast) return '';
    return [PLACES[$('place').value]?.name, `ore ${new Date(this.forecast.rows[+$('wxHour').value].time).getHours()}`].filter(Boolean).join(', ');
  }

  /* ---- condizioni ---- */
  /** Condizioni scelte in questo momento, oppure null se mancano le previsioni. */
  conditions() {
    if (this.source === 'reale') return this.forecast && { ...this.forecast.rows[+$('wxHour').value] };
    return this.#chosen(this.twd ??= Math.round(Math.random() * 35) * 10);
  }
  /** Le stesse per la barca dietro al menu, con il vento sempre dallo stesso lato: girarlo a ogni ritocco confonde. */
  scene() { return (this.source === 'reale' && this.conditions()) || this.#chosen(320); }
  #chosen(twd) {
    const { wind: tws, swell, swellFrom, current, currentFrom, courseId } = this.settings, fetch = FETCH[courseId] ?? 60;
    return { tws, twd, gust: tws * (tws > 25 ? 1.35 : 1.25), shift: 6, fetch, ...seaFromWind(tws, fetch), waveFrom: twd,
      swell: { hs: swell, tp: 7 + swell * 1.6, from: twd + { vento: 15, traverso: 75, contro: 170 }[swellFrom] },
      currentSpeed: current, currentDir: (twd + { vento: 180, traverso: 90, contro: 0 }[currentFrom]) % 360,
      cover: tws < 12 ? 0.12 : tws < 22 ? 0.35 : tws < 29 ? 0.7 : 0.95 };
  }
  /** Chi prende la guida della sala riparte dalle scelte di chi c'era prima. */
  adopt({ courseId, boat: id, rivals, level, countdown, penalties, conditions: c }) {
    const s = this.settings, whole = (v, lo, hi) => Math.round(Math.min(hi, Math.max(lo, v)));
    Object.assign(s, { courseId, rivals, countdown, penalties: cleanPenalty(penalties), boat: cleanBoat(id), wind: whole(c.tws, 6, 38), current: c.currentSpeed ?? s.current, swell: Math.min(4, c.swell?.hs ?? s.swell) });
    if (LEVELS[level]) s.level = level;
    this.source = 'locale'; this.twd = c.twd;
    $('source').querySelector('[value=locale]').click();
    this.courses(s.courseId); this.boats(s.boat); this.levels(s.level); this.timer(s.countdown); this.fines(s.penalties);
    this.refresh();
  }

  /** Riscrive frase, note e pulsanti. `quiet`: senza animare le parole, perché si sta trascinando un cursore. */
  refresh(quiet = false) {
    const { settings: s, lobby } = this, online = s.mode === 'online', session = online ? lobby?.session : null, guest = !!session && !lobby.hosting, opening = online && !!lobby?.opening;
    // Di una regata si parla quando si è soli o già in sala.
    const plan = guest ? session.cfg && { ...session.cfg, daytime: s.daytime } : online && !session ? null : s, present = session?.present ?? 1;
    const c = guest ? plan?.conditions : this.conditions();
    $('online').hidden = !online; $('brief').hidden = $('folds').hidden = !plan; $('start').hidden = online && !session; $('tap').hidden = !plan || guest || s.seenMenu;
    $('goOnline').hidden = online; $('goSolo').hidden = !online || !!session || opening; $('cancelJoin').hidden = !opening; $('leaveRoom').hidden = !session;
    if (this.open && (!plan || (guest && this.open !== 'light'))) this.show(null);
    if (plan) {
      const words = brief(plan, { tws: c?.tws, place: guest ? '' : this.#where(), present });
      for (const [key, el] of Object.entries(this.words)) {
        const text = words[key], fresh = el.textContent !== text;
        el.parentElement.hidden = !text; el.disabled = guest && key !== 'light';
        if (!fresh) continue;
        if (el.textContent && text && !quiet && !calm.matches) el.animate([{ transform: 'translateY(.4em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
        el.textContent = text;
      }
    }
    this.#notes(present, quiet);
    $('start').disabled = !c || guest;
    put($('start'), guest ? `Aspetta il via di ${session.hostName}` : !c ? 'Aspetto le previsioni' : present > 1 ? `Dai il via a ${present} giocatori` : 'Salpa');
    $('start').classList.toggle('long', $('start').textContent.length > 12);
    if (c && session && lobby.hosting) session.setConfig({ courseId: s.courseId, boat: s.boat, countdown: s.countdown, penalties: s.penalties, rivals: s.rivals, level: s.level, conditions: c });
  }
  #notes(present) {
    const { settings: s } = this, free = !COURSES[s.courseId].legs.length, ship = BOATS[s.boat], tws = this.conditions()?.tws ?? s.wind;
    const best = s.records[recordKey(s.courseId, tws, s.boat)], band = windBand(tws);
    put($('record'), free ? 'Nessuna regata: la meta la scegli sulla carta e il vento lo cambi in mare.' : `${COURSES[s.courseId].detail}, ${comma(buildCourse(s.courseId, 0).length / NM)} miglia. ${best ? `Il tuo primato con vento ${band}: ${formatTime(best)}.` : `Ancora nessun primato con vento ${band}.`}`);
    put($('boatNote'), ship.note);
    $('local').hidden = this.source !== 'locale'; $('live').hidden = this.source !== 'reale';
    const own = seaFromWind(s.wind, FETCH[s.courseId] ?? 60), hs = Math.hypot(own.hs, s.swell), { force, name } = beaufort(s.wind);
    put($('seaNote'), `Forza ${force}, ${name}. Mare ${DOUGLAS_NAMES[douglas(hs)]}, onda ${comma(hs)} m.`);
    put($('setSwellOut'), `${comma(s.swell)} m`); put($('setCurrentOut'), `${comma(s.current)} kn`);
    const room = FLEET - present, others = Math.min(s.rivals, room);
    $('setRivals').max = room; $('fleet').style.setProperty('--first', present); $('fleet').style.setProperty('--room', room);
    for (const [id, key] of Object.entries(this.sliders)) slide(id, s[key]);
    [...$('sailsRow').children].forEach((el, i) => { el.style.fill = css(i < present ? livery(i).color : rivalColor(i - present)); el.classList.toggle('ashore', i >= present + others); });
    $('levels').hidden = !others; put($('levelNote'), others ? LEVELS[s.level].detail : 'Nessuno in acqua oltre a te.');
    put($('fineNote'), s.penalties === 'giri' ? `Due giri per un contatto, uno per una boa toccata. Ogni giro non fatto costa ${UNDONE} secondi.` : '30 secondi per un contatto, 15 per una boa toccata.');
  }

  #submit() {
    const conditions = this.conditions(), menu = $('menu');
    if (!conditions || menu.classList.contains('leaving') || (this.settings.mode === 'online' && !this.lobby?.hosting)) return;
    // Sotto i 6 nodi i comitati di regata non danno la partenza.
    if (conditions.tws < 6 && this.settings.courseId !== 'libera') { this.show('wind'); put($('wxStatus'), `Solo ${comma(conditions.tws)} nodi: troppo pochi per dare la partenza. Scegli un’altra ora o l’uscita libera.`); return; }
    saveSettings(this.settings); this.twd = undefined;
    const rows = this.source === 'reale' ? this.forecast.rows : null;
    menu.classList.add('leaving'); this.onLeave?.();
    setTimeout(() => { menu.classList.remove('leaving'); this.show(null); this.onStart({ conditions, evolve: rows && ((seconds) => forecastAt(rows, conditions.time + seconds * 1000)) }); }, LEAVE);
  }
}
