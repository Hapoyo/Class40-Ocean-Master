/**
 * Menu. Una frase racconta la regata scelta e ogni parola apre il suo comando, uno alla volta.
 * La scena dietro risponde subito: chi usa il menu ascolta `onBoat`, `onPlace`, `onWind`, `onLook` e `onView`.
 */
import { NM, formatTime } from '../core/math.js';
import { BOATS, cleanBoat } from '../boats/index.js';
import { coordinates, locative, samePlace } from '../geo/geo.js';
import { COURSES, buildCourse } from '../race/course.js';
import { COUNTDOWNS, FLEET, LEVELS, cleanCountdown, livery, rivalColor } from '../race/race.js';
import { RACES, discards, newSeries, over, round, sailed, standings } from '../race/series.js';
import { PENALTIES, UNDONE, cleanPenalty } from '../race/turns.js';
import { DAYTIMES } from '../render/sky.js';
import { PLANS, chosenPlan, forgetRecords, newId, recordKey, saveSettings, windBand } from '../services/storage.js';
import { fetchForecast, forecastAt } from '../services/weather.js';
import { DOUGLAS_NAMES, douglas, seaFromWind } from '../sim/sea.js';
import { beaufort } from '../sim/wind.js';
import { ROSE, brief, quarterOf } from './brief.js';
import { $, comma, followFinger, put, segmented, slide, title } from './dom.js';
import { boatGlyph, courseGlyph } from './glyphs.js';
import { drawForecast } from './plotter.js';

const OPEN = 60;   // km di mare davanti al vento quando non c'è terra vicina
const WIDE = 120;  // km in uscita libera: si va più al largo
const LEAVE = 220; // ms che il menu impiega a ritirarsi
const GAP = 2;     // ore fra una prova e l'altra del campionato, con le previsioni vere

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const css = (color) => `#${color.toString(16).padStart(6, '0')}`;
const names = (table) => Object.fromEntries(Object.entries(table).map(([k, v]) => [k, v.name]));
const course = (id, plan) => {
  const { path, marks, line, pen } = courseGlyph(id, plan);
  return [id, COURSES[id].short, `<svg viewBox="0 0 64 64" aria-hidden="true"><path class="track" pathLength="1" d="${path}"/>${pen ? '<path d="M44 22l8-9 5 4-8 9-6 2z"/>' : ''}${line ? `<path class="line" d="M${line[0]} ${line[1]}H${line[2]}"/>` : ''}${marks.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}${pen ? '' : `<circle class="boat" r="2.6"><animateMotion dur="7s" repeatCount="indefinite" path="${path}"/></circle>`}</svg>`];
};
const boat = ({ id, name }) => {
  const { hull, keel, main, jib, box } = boatGlyph(id);
  return [id, name, `<svg class="plan" viewBox="${box.join(' ')}" style="--w:${box[2]};--h:${box[3]}" aria-hidden="true"><path d="${main}"/><path class="jib" d="${jib}"/><path d="${hull}"/><path class="keel" d="${keel}"/></svg>`];
};
/** Righe della classifica di un campionato: posto, barca, punti prova per prova (fra parentesi gli scarti), totale. */
export function seriesRows(series, me, cells = ['place', 'name', 'points', 'total']) {
  return standings(series).map((e) => {
    const tr = document.createElement('tr'); if (e.id === me) tr.className = 'me';
    for (const key of cells) {
      const td = document.createElement('td');
      if (key === 'points') td.append(...e.points.map((p, i) => { const s = document.createElement(e.dropped.includes(i) ? 's' : 'span'); s.textContent = p; return s; }));
      else td.textContent = key === 'place' ? `${e.place}ª` : key === 'name' ? e.name : e.total;
      tr.append(td);
    }
    return tr;
  });
}

export class Menu {
  /** `lands`: magazzino delle coste. `onStart(options)` parte con le scelte fatte. */
  constructor(settings, lands, onStart) {
    Object.assign(this, { settings, lands, onStart, forecast: null, forecastOf: null, source: 'locale', open: null, shared: null });
    settings.boat = cleanBoat(settings.boat); settings.countdown = cleanCountdown(settings.countdown); settings.penalties = cleanPenalty(settings.penalties); if (!RACES[settings.races]) settings.races = 1;
    this.words = Object.fromEntries([...$('brief').querySelectorAll('button')].map((b) => [b.dataset.word, b]));
    this.folds = [...document.querySelectorAll('.fold')];
    for (const b of Object.values(this.words)) b.onclick = (e) => this.show(this.open === b.dataset.fold ? null : b.dataset.fold, e.detail === 0);
    $('folds').addEventListener('keydown', (e) => { if (e.key === 'Escape') { const back = this.words[this.open]; this.show(null); back?.focus(); } });
    this.show(null);

    const pick = (id, options, key, after = () => {}) => { const set = segmented(id, options, (v) => { settings[key] = typeof settings[key] === 'number' ? +v : v; after(); this.refresh(); }); set(settings[key]); return set; };
    this.at = this.race.place; this.#courses();
    this.boats = pick('boats', Object.values(BOATS).map(boat), 'boat', () => this.onBoat?.());
    this.levels = pick('levels', names(LEVELS), 'level');
    this.counts = pick('races', RACES, 'races');
    $('mix').checked = settings.mix; $('mix').onchange = () => { settings.mix = $('mix').checked; this.refresh(); };
    this.timer = pick('countdown', Object.keys(COUNTDOWNS).map((s) => [s, s / 60]), 'countdown'); this.fines = pick('penalties', PENALTIES, 'penalties');
    this.daytimes = pick('daytimes', names(DAYTIMES), 'daytime', () => this.onLook?.());
    const towards = { swellFrom: { vento: 'Come il vento', traverso: 'Di traverso', contro: 'Contro vento' }, currentFrom: { vento: 'Col vento', traverso: 'Di traverso', contro: 'Contro vento' } };
    for (const [id, options] of Object.entries(towards)) pick(id, options, id, () => this.onWind?.());
    this.from = segmented('windFrom', [['', 'A caso'], ...ROSE.map((name, i) => [i * 45, name])], (v) => { settings.windFrom = v === '' ? null : +v; this.twd = undefined; this.refresh(); this.onWind?.(); }); this.from(settings.windFrom ?? '');
    this.sliders = { setWind: 'wind', setSwell: 'swell', setCurrent: 'current', setRivals: 'rivals' };
    for (const [id, key] of Object.entries(this.sliders)) $(id).oninput = () => { settings[key] = +$(id).value; this.refresh(true); if (key !== 'rivals') this.onWind?.(); };
    $('sailsRow').innerHTML = Array.from({ length: FLEET }, (_, i) => `<path transform="translate(${i * 20} 0)" d="M9.2 2.5V21H2.6C3.2 14 5.6 7 9.2 2.5ZM11 5.5C13 11 15 16 17.6 21H11ZM1.6 23.4H18.6L16.4 27H4Z"/>`).join('');
    this.#weather();
    for (const id of [...Object.keys(this.sliders), 'wxHour']) followFinger(id);
    $('openGlobe').onclick = $('toGlobe').onclick = () => this.globe();
    $('openSea').onclick = () => this.setPlace(null);
    $('newPlan').onclick = () => this.draw(null); $('editPlan').onclick = () => this.draw(chosenPlan(settings));
    $('endSeries').onclick = () => { if ($('endSeries').dataset.sure) { this.series = null; this.show(null); saveSettings(settings); this.refresh(); } else { $('endSeries').dataset.sure = 1; put($('endSeries'), 'Chiudi davvero? I punti si perdono'); } };
    $('goOnline').onclick = () => this.setMode('online'); $('goSolo').onclick = () => this.setMode('solo');
    $('setup').onsubmit = (e) => { e.preventDefault(); this.submit(); };
    this.refresh();
  }

  /** Apre il comando di una parola e chiude gli altri. `enter`: da tastiera ci si entra subito. */
  show(key, enter = false) {
    this.open = key;
    for (const f of this.folds) { const on = f.dataset.fold === key; f.classList.toggle('open', on); f.inert = !on; if (on && enter) (f.querySelector('input:checked') ?? f.querySelector('input, button'))?.focus(); }
    for (const b of Object.values(this.words)) { const on = b.dataset.fold === key; b.setAttribute('aria-expanded', String(on)); b.classList.toggle('on', on); }
    $('brief').classList.toggle('choosing', !!key);
    if (key && !this.settings.seenMenu) { this.settings.seenMenu = true; saveSettings(this.settings); $('tap').hidden = true; }
    delete $('endSeries').dataset.sure; put($('endSeries'), 'Chiudi il campionato');
    if (key === 'place') this.#mini();
    this.onView?.(key);
  }
  setMode(mode) { this.settings.mode = mode; this.show(null); this.refresh(); }

  /* ---- la regata scelta ---- */
  /** Campionato in corso: con gli amici sta nella sala, da soli nei salvataggi. */
  get series() { return this.settings.mode === 'online' && this.lobby?.session ? this.shared : this.settings.series; }
  set series(v) { if (this.settings.mode === 'online' && this.lobby?.session) this.shared = v; else this.settings.series = v; }
  /** Prossima prova del campionato in corso, null se non ce n'è. */
  get leg() { const { series } = this; return series && !over(series) ? { ...round(series), of: series.of } : null; }
  /** Tutto ciò che definisce la regata da correre adesso: le scelte del menu, oppure la prova del campionato. */
  get race() {
    const s = this.settings, { leg, series } = this;
    if (!leg) { const plan = chosenPlan(s); return { ...s, plan, place: plan?.at ?? s.place, leg: null }; }
    const { courseId, plan } = leg;
    return { ...s, courseId, plan, place: plan?.at ?? s.place, wind: leg.wind, boat: cleanBoat(series.boat), level: LEVELS[series.level] ? series.level : s.level, rivals: series.rivals, races: series.of, leg };
  }
  /** Percorsi pronti, il proprio e l'uscita libera; sotto, quelli disegnati. */
  #courses() {
    const { settings: s } = this, plan = s.plans.find((p) => p.id === s.planId) ?? null;
    this.courses = segmented('courses', Object.keys(COURSES).map((id) => course(id, plan)), (v) => {
      if (v === 'mio' && !s.plans.length) { this.courses(s.courseId); this.draw(null); return; }
      s.courseId = v; this.refresh(); this.#moved();
    });
    this.courses(s.courseId);
    $('plans').replaceChildren(...s.plans.map((p) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.setAttribute('aria-pressed', String(p.id === s.planId)); b.onclick = () => { s.planId = p.id; this.#courses(); this.refresh(); this.#moved(); }; return b; }));
  }
  /** Apre il foglio del percorso: nuovo se `plan` è null. */
  async draw(plan) {
    const { settings: s } = this;
    if (!plan && s.plans.length >= PLANS) { put($('record'), `Puoi tenere ${PLANS} percorsi: eliminane uno.`); return; }
    const { Editor } = await import('./editor.js');
    this.editor ??= new Editor(this.lands);
    const ship = BOATS[s.boat], c = this.conditions();
    this.editor.show(plan, { place: s.place, wind: this.source === 'reale' && c ? c.twd : s.windFrom, tws: c?.tws ?? s.wind, ship, scale: ship.length / 12.19, count: s.plans.length }, (result) => {
      if (!result) return;
      if (result === 'delete') { s.plans = s.plans.filter((p) => p !== plan); forgetRecords(s, plan.id); s.planId = s.plans[0]?.id ?? null; if (!s.plans.length) s.courseId = 'bastone'; } else {
        const next = { id: plan?.id ?? newId(), ...result };
        if (plan) { s.plans[s.plans.indexOf(plan)] = next; if (JSON.stringify([plan.marks, plan.laps, plan.finish, plan.at]) !== JSON.stringify([next.marks, next.laps, next.finish, next.at])) forgetRecords(s, plan.id); } else s.plans.push(next);
        s.planId = next.id; s.courseId = 'mio';
      }
      saveSettings(s); this.#courses(); this.refresh(); this.#moved();
    });
  }

  /* ---- il posto ---- */
  /** Cambia posto. `forecast`: previsioni già scaricate dal globo. */
  setPlace(place, forecast = null) {
    const { settings: s } = this;
    s.place = place; saveSettings(s);
    if (!place) this.#use('locale'); else if (forecast) { this.#forecast(forecast, place); this.#use('reale'); }
    this.refresh(); this.#moved();
  }
  /** Il posto della regata è cambiato: si va a vedere la costa e, se servono, si riscaricano le previsioni. */
  #moved() {
    const { place } = this.race;
    if (samePlace(place, this.at)) { this.onWind?.(); return; }
    this.at = place; this.twd = undefined;
    if (this.open === 'place') this.#mini();
    if (this.source === 'reale' && !samePlace(this.forecastOf, place)) { if (place) this.loadForecast(); else this.#use('locale'); }
    this.onPlace?.(place);
  }
  async globe() {
    const { GlobeView } = await import('./globe.js');
    this.earth ??= new GlobeView(this.lands.tiles);
    this.earth.show(this.settings.place, (place, forecast) => { const plan = chosenPlan(this.settings); if (plan?.at && !this.leg) { this.settings.courseId = 'bastone'; this.#courses(); } this.setPlace(place, forecast); });
  }
  async #mini() {
    try { const [{ miniGlobe }, { loadAtlas }] = await Promise.all([import('./globe.js'), import('../geo/mondo.js')]); miniGlobe($('miniGlobe'), await loadAtlas(), this.race.place); } catch { /* il disegno piccolo non è indispensabile */ }
  }

  /* ---- previsioni reali ---- */
  #weather() {
    this.sources = segmented('source', { locale: 'Lo scelgo io', reale: 'Previsioni reali' }, (v) => {
      if (v === 'reale' && !this.race.place) { this.sources('locale'); this.show('place'); this.globe(); return; }
      this.#use(v); this.refresh();
      if (v === 'reale' && !samePlace(this.forecastOf, this.race.place)) this.loadForecast(); else this.onWind?.();
    });
    this.sources(this.source);
    $('loadWx').onclick = () => this.loadForecast();
    $('wxHour').oninput = () => this.#showHour();
    addEventListener('resize', () => { if (this.forecast && this.source === 'reale' && !$('menu').hidden) this.#showHour(); });
  }
  #use(source) { this.source = source; this.sources(source); }
  #forecast(forecast, place) { this.forecast = forecast; this.forecastOf = place; $('wxHour').max = Math.min(24, forecast.rows.length - 1); $('wxHour').value = 0; $('wxResult').hidden = false; $('loadWx').hidden = true; queueMicrotask(() => this.#showHour()); }
  async loadForecast() {
    const { place } = this.race, order = this.order = {}; // se intanto si sceglie un altro posto vale l'ultimo
    this.forecast = this.forecastOf = null; $('wxResult').hidden = true; put($('wxStatus'), `Scarico le previsioni ${locative(place.name)}…`); this.refresh();
    try {
      const forecast = await fetchForecast(place.lat, place.lon);
      if (this.order === order) this.#forecast(forecast, place);
    } catch (error) {
      if (this.order !== order) return;
      $('loadWx').hidden = false;
      put($('wxStatus'), blockedHere(error) ?? error.message);
    }
    this.refresh();
  }
  get #row() { return this.forecast?.rows[+$('wxHour').value]; }
  #showHour() {
    const r = this.#row; if (!r) return;
    slide('wxHour'); drawForecast($('wxChart'), this.forecast.rows, +$('wxHour').value);
    put($('wxStatus'), `Da ${quarterOf(r.twd)} (${Math.round(r.twd)}°), raffiche ${Math.round(r.gust)} nodi. Onda ${comma(r.total)} m${r.swell.hs > 0.1 ? `, di cui ${comma(r.swell.hs)} di onda lunga` : ''}. Corrente ${comma(r.currentSpeed)} nodi.${this.forecast.seaEstimated ? ' Mare stimato dal vento.' : ''}`);
    this.refresh(true); this.onWind?.();
  }

  /* ---- condizioni ---- */
  /** Condizioni scelte in questo momento, oppure null se mancano le previsioni. */
  conditions() {
    if (this.source === 'reale') return this.#row ? { ...this.#row } : null;
    return this.#chosen(this.settings.windFrom ?? (this.twd ??= Math.round(Math.random() * 35) * 10));
  }
  /** Le stesse per la barca dietro al menu, con il vento sempre dallo stesso lato: girarlo a ogni ritocco confonde. */
  scene() { return (this.source === 'reale' && this.conditions()) || this.#chosen(this.settings.windFrom ?? 320); }
  /** Chilometri di mare aperto da cui arriva il vento: vicino a una costa li dice la costa. */
  #fetch(twd) { const { place, courseId } = this.race, land = this.lands.ready(place), open = courseId === 'libera' ? WIDE : OPEN; return Math.min(land?.fetch(twd) ?? open, open); }
  #chosen(twd) {
    const { swell, swellFrom, current, currentFrom } = this.settings, { wind: tws } = this.race, fetch = this.#fetch(twd);
    // Dentro un lago o un golfo chiuso l'onda lunga non arriva.
    const long = swell * Math.min(1, fetch / 20);
    return { tws, twd, gust: tws * (tws > 25 ? 1.35 : 1.25), shift: 6, fetch, ...seaFromWind(tws, fetch), waveFrom: twd,
      swell: { hs: long, tp: 7 + swell * 1.6, from: twd + { vento: 15, traverso: 75, contro: 170 }[swellFrom] },
      currentSpeed: current, currentDir: (twd + { vento: 180, traverso: 90, contro: 0 }[currentFrom]) % 360,
      cover: tws < 12 ? 0.12 : tws < 22 ? 0.35 : tws < 29 ? 0.7 : 0.95 };
  }
  /** Fra una prova e l'altra il tempo passa: con le previsioni vere si va avanti di qualche ora, altrimenti il vento gira. */
  pass() {
    this.twd = undefined;
    if (this.source === 'reale' && this.forecast) { $('wxHour').value = Math.min(+$('wxHour').max, +$('wxHour').value + GAP); this.#showHour(); }
  }
  /** Chi prende la guida della sala riparte dalle scelte di chi c'era prima. */
  adopt({ courseId, plan, place, boat: id, rivals, level, countdown, penalties, races, series, conditions: c }, racing = false) {
    const s = this.settings, whole = (v, lo, hi) => Math.round(Math.min(hi, Math.max(lo, v)));
    if (plan) { const known = s.plans.find((p) => p.id === plan.id || (JSON.stringify(p.marks) === JSON.stringify(plan.marks) && p.laps === plan.laps)), mine = known ?? { id: newId(), ...plan }; if (!known) s.plans.push(mine); s.planId = mine.id; }
    Object.assign(s, { courseId, rivals, countdown, place: place ?? null, penalties: cleanPenalty(penalties), boat: cleanBoat(id), wind: whole(c.tws, 6, 38), current: c.currentSpeed ?? s.current, swell: Math.min(4, c.swell?.hs ?? s.swell) });
    if (LEVELS[level]) s.level = level; if (RACES[races]) s.races = races;
    if (!racing) this.shared = series ?? null; // in regata i punti li tiene già il gioco
    this.#use('locale'); this.twd = c.twd;
    this.#courses(); this.boats(s.boat); this.levels(s.level); this.timer(s.countdown); this.fines(s.penalties); this.counts(s.races);
    this.refresh(); this.#moved();
  }

  /** Riscrive frase, note e pulsanti. `quiet`: senza animare le parole, perché si sta trascinando un cursore. */
  refresh(quiet = false) {
    const { settings: s, lobby } = this, online = s.mode === 'online', session = online ? lobby?.session : null, guest = !!session && !lobby.hosting, opening = online && !!lobby?.opening;
    // Di una regata si parla quando si è soli o già in sala.
    const mine = this.race, cfg = guest ? session.cfg : null, present = session?.present ?? 1;
    const plan = guest ? cfg && { ...cfg, daytime: s.daytime, leg: cfg.series ? { no: sailed(cfg.series) + 1, of: cfg.series.of } : null } : online && !session ? null : mine;
    const c = guest ? plan?.conditions : this.conditions(), locked = !!plan?.leg;
    $('online').hidden = !online; $('brief').hidden = $('folds').hidden = !plan; $('start').hidden = online && !session; $('tap').hidden = !plan || guest || s.seenMenu;
    $('goOnline').hidden = online; $('goSolo').hidden = !online || !!session || opening; $('cancelJoin').hidden = !opening; $('leaveRoom').hidden = !session;
    if (this.open && (!plan || (guest && this.open !== 'light'))) this.show(null);
    if (plan) {
      const real = this.source === 'reale' && !guest, words = brief(plan, { tws: c?.tws, from: real || guest || s.windFrom !== null ? c?.twd : undefined, hour: real && c ? `ore ${new Date(c.time).getHours()}` : '', present });
      for (const [key, el] of Object.entries(this.words)) {
        const text = words[key], fresh = el.textContent !== text;
        el.parentElement.hidden = !text; el.disabled = (guest && key !== 'light') || (locked && (key === 'boat' || key === 'rivals'));
        if (!fresh) continue;
        if (el.textContent && text && !quiet && !calm.matches) el.animate([{ transform: 'translateY(.4em)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
        el.textContent = text;
      }
    }
    this.#notes(present, mine);
    $('start').disabled = !c || guest || !!this.waiting;
    put($('start'), this.waiting ?? (guest ? `Aspetta il via di ${session.hostName}` : !c ? 'Aspetto le previsioni' : present > 1 ? `Dai il via a ${present} giocatori` : 'Salpa'));
    $('start').classList.toggle('long', $('start').textContent.length > 12);
    if (c && session && lobby.hosting) session.setConfig({ courseId: mine.courseId, plan: mine.plan, place: mine.place, boat: mine.boat, countdown: s.countdown, penalties: s.penalties, rivals: mine.rivals, level: mine.level, races: mine.races, series: this.series, conditions: c });
  }
  #notes(present, race) {
    const { settings: s } = this, { courseId, plan, place, leg } = race, free = courseId === 'libera', tws = this.conditions()?.tws ?? race.wind;
    const best = s.records[recordKey(courseId, tws, race.boat, plan)], band = windBand(tws), shape = buildCourse(courseId, 0, 5, 1, plan);
    // Percorso e campionato
    $('pickCourse').hidden = !!leg; $('underway').hidden = !leg; $('mine').hidden = s.courseId !== 'mio'; $('racesBox').hidden = free; $('mixBox').hidden = s.races === 1;
    if (leg) { const { series } = this, me = this.settings.mode === 'online' ? this.lobby?.session?.pid : 'io'; $('underRows').replaceChildren(...seriesRows(series, me)); $('underRows').parentElement.hidden = !sailed(series); }
    const length = `${comma(shape.length / NM)} miglia`, about = free ? 'Nessuna regata: la meta la scegli sulla carta e il vento lo cambi in mare.' : plan ? `${plan.marks.length === 1 ? 'Una boa' : `${plan.marks.length} boe`}${plan.laps > 1 ? `, ${plan.laps} giri` : ''}, ${length}.` : `${COURSES[courseId].detail}, ${length}.`;
    const drop = discards(s.races);
    put($('record'), free ? about : leg ? `${about} Il vento cambia a ogni prova${leg.of >= 4 ? ', e dalla quarta si scarta la peggiore' : ''}.` : s.races > 1 ? `${about} Il vento cambia a ogni prova. Punti pari al posto d’arrivo${drop ? ', dalla quarta prova si scarta la peggiore' : ''}.` : `${about} ${best ? `Il tuo primato con vento ${band}: ${formatTime(best)}.` : `Ancora nessun primato con vento ${band}.`}`);
    // Posto
    const land = this.lands.ready(place);
    put($('placeName'), place ? title(place.name) || coordinates(place) : 'Mare aperto');
    put($('placeNote'), !place ? 'Solo acqua fino all’orizzonte. Sul globo scegli un punto qualsiasi: arrivano la costa vera e le previsioni di oggi.' : `${place.name ? `${coordinates(place)}. ` : ''}${plan?.at && !leg ? 'Il percorso scelto si corre qui.' : land ? (land.empty ? 'Nessuna terra in vista.' : 'La costa vera è qui attorno.') : this.lands.failed(place) ? `${window.claude ? 'Dentro Claude la costa non si può scaricare' : 'Non riesco a scaricare la costa'}: si naviga in mare aperto.` : 'Scarico la costa…'}`);
    $('openSea').hidden = !s.place;
    put($('boatNote'), BOATS[race.boat].note);
    // Vento e mare
    $('local').hidden = this.source !== 'locale'; $('live').hidden = this.source !== 'reale'; $('setWind').disabled = !!leg;
    const fetch = this.#fetch(s.windFrom ?? this.twd ?? 0), own = seaFromWind(race.wind, fetch), hs = Math.hypot(own.hs, s.swell * Math.min(1, fetch / 20)), { force, name } = beaufort(race.wind);
    put($('seaNote'), `${leg ? `Il vento della prova è ${race.wind} nodi. ` : ''}Forza ${force}, ${name}. Mare ${DOUGLAS_NAMES[douglas(hs)]}, onda ${comma(hs)} m.`);
    put($('setSwellOut'), `${comma(s.swell)} m`); put($('setCurrentOut'), `${comma(s.current)} kn`);
    // Avversari
    const room = FLEET - present, others = Math.min(race.rivals, room);
    $('setRivals').max = room; $('fleet').style.setProperty('--first', present); $('fleet').style.setProperty('--room', room);
    for (const [id, key] of Object.entries(this.sliders)) slide(id, key === 'wind' ? race.wind : s[key]);
    [...$('sailsRow').children].forEach((el, i) => { el.style.fill = css(i < present ? livery(i).color : rivalColor(i - present)); el.classList.toggle('ashore', i >= present + others); });
    $('levels').hidden = !others; put($('levelNote'), others ? LEVELS[s.level].detail : 'Nessuno in acqua oltre a te.');
    put($('fineNote'), s.penalties === 'giri' ? `Due giri per un contatto, uno per una boa toccata. Ogni giro non fatto costa ${UNDONE} secondi.` : '30 secondi per un contatto, 15 per una boa toccata.');
  }

  /** Opzioni della partenza, uguali per il pulsante del menu e per la prossima prova del campionato. Null se non si può. */
  options() {
    const conditions = this.conditions();
    if (!conditions) return null;
    const rows = this.source === 'reale' ? this.forecast.rows : null;
    return { conditions, evolve: rows && ((seconds) => forecastAt(rows, conditions.time + seconds * 1000)) };
  }
  /** Comincia il campionato, se è stato scelto e non ce n'è uno in corso. */
  begin() {
    const s = this.settings;
    if (this.leg || s.races === 1 || s.courseId === 'libera') { if (this.series && over(this.series)) this.series = null; return; }
    const first = [s.courseId, chosenPlan(s)], turn = [['bastone', null], ['doppio', null]].filter(([id]) => id !== s.courseId);
    this.series = newSeries({ of: s.races, seed: 1 + Math.floor(Math.random() * 1e6), wind: this.conditions().tws, boat: s.boat, level: s.level, rivals: s.rivals, courses: s.mix ? [first, ...turn] : [first] });
  }
  async submit() {
    const options = this.options(), menu = $('menu');
    if (!options || this.waiting || menu.classList.contains('leaving') || (this.settings.mode === 'online' && !this.lobby?.hosting)) return;
    // Sotto i 6 nodi i comitati di regata non danno la partenza.
    if (options.conditions.tws < 6 && this.race.courseId !== 'libera') { this.show('wind'); put($('wxStatus'), `Solo ${comma(options.conditions.tws)} nodi: troppo pochi per dare la partenza. Scegli un’altra ora o l’uscita libera.`); return; }
    const { place } = this.race;
    if (place && !this.lands.ready(place)) { this.waiting = 'Arriva la costa…'; this.refresh(); await this.lands.soon(place); this.waiting = null; this.refresh(); }
    this.begin(); saveSettings(this.settings);
    menu.classList.add('leaving'); this.onLeave?.();
    setTimeout(() => { menu.classList.remove('leaving'); this.show(null); this.onStart(options); this.twd = undefined; }, LEAVE);
  }
}

/** Dentro Claude le pagine non possono chiamare altri siti: lo si dice, invece di dare la colpa alla connessione. */
export const blockedHere = (error) => (window.claude && /raggiungibile/.test(error.message) ? 'In questa versione dentro Claude le previsioni reali sono bloccate. Funzionano sul sito e nella versione scaricata.' : null);
