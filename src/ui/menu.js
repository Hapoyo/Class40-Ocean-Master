/** Schermata iniziale: percorso, vento scelto o previsto, avversari e aiuti. */
import { NM, formatTime } from '../core/math.js';
import { BOATS, cleanBoat } from '../boats/index.js';
import { COURSES, buildCourse } from '../race/course.js';
import { COUNTDOWNS, FLEET, LEVELS, cleanCountdown } from '../race/race.js';
import { PENALTIES, UNDONE, cleanPenalty } from '../race/turns.js';
import { DAYTIMES } from '../render/sky.js';
import { recordKey, saveSettings, windBand } from '../services/storage.js';
import { PLACES, fetchForecast, forecastAt } from '../services/weather.js';
import { DOUGLAS_NAMES, douglas, seaFromWind } from '../sim/sea.js';
import { $, comma, put, segmented } from './dom.js';
import { drawForecast } from './plotter.js';

/** Mare aperto davanti al vento, in km: in altura l'onda ha più spazio per crescere. */
const FETCH = { altura: 250, libera: 120 };

export class Menu {
  constructor(settings, onStart) {
    this.settings = settings; this.forecast = null; this.source = 'locale';
    this.#courses();
    $('setWind').value = settings.wind;
    $('setWind').oninput = () => { settings.wind = +$('setWind').value; this.refresh(); };
    for (const [id, key] of [['setSwell', 'swell'], ['setCurrent', 'current']]) { $(id).value = settings[key]; $(id).oninput = () => { settings[key] = +$(id).value; this.refresh(); }; }
    const towards = { swellFrom: { vento: 'Come il vento', traverso: 'Di traverso', contro: 'Contro vento' }, currentFrom: { vento: 'Col vento', traverso: 'Di traverso', contro: 'Contro vento' } };
    for (const [id, options] of Object.entries(towards)) segmented(id, options, (v) => { settings[id] = v; this.refresh(); })(settings[id]);
    this.daytimes = segmented('daytimes', Object.fromEntries(Object.entries(DAYTIMES).map(([k, v]) => [k, v.name])), (v) => { settings.daytime = v; this.onLook?.(); });
    this.levels = segmented('levels', { nessuno: 'Nessuno', ...Object.fromEntries(Object.entries(LEVELS).map(([k, v]) => [k, v.name])) }, (v) => { settings.level = v; this.refresh(); });
    settings.boat = cleanBoat(settings.boat);
    this.boats = segmented('boats', Object.fromEntries(Object.values(BOATS).map((b) => [b.id, b.name])), (v) => { settings.boat = v; this.refresh(); this.onBoat?.(); }); this.boats(settings.boat);
    settings.countdown = cleanCountdown(settings.countdown);
    this.timer = segmented('countdown', COUNTDOWNS, (v) => { settings.countdown = +v; this.refresh(); }); this.timer(settings.countdown);
    settings.penalties = cleanPenalty(settings.penalties);
    this.fines = segmented('penalties', PENALTIES, (v) => { settings.penalties = v; this.refresh(); }); this.fines(settings.penalties);
    $('setRivals').value = settings.rivals; $('setRivals').oninput = () => { settings.rivals = +$('setRivals').value; this.refresh(); };
    this.mode = segmented('mode', { solo: 'Contro il computer', online: 'Con gli amici' }, (v) => { settings.mode = v; this.refresh(); }); this.mode(settings.mode);
    this.daytimes(settings.daytime); this.levels(settings.level);
    for (const [id, key] of [['setTrim', 'trim'], ['setCrew', 'crew']]) { $(id).checked = settings[key]; $(id).onchange = (e) => { settings[key] = e.target.checked; }; }
    $('source').onchange = (e) => { this.source = e.target.value; $('local').hidden = this.source !== 'locale'; $('live').hidden = this.source !== 'reale'; this.refresh(); };
    this.#weather();
    $('setup').onsubmit = (e) => { e.preventDefault(); this.#submit(onStart); };
    this.refresh();
  }
  #courses() {
    $('courses').replaceChildren(...Object.entries(COURSES).map(([id, c]) => {
      const label = document.createElement('label'), input = document.createElement('input'), span = document.createElement('span'), b = document.createElement('b'), small = document.createElement('small');
      Object.assign(input, { type: 'radio', name: 'course', value: id, checked: id === this.settings.courseId });
      b.textContent = c.name; small.textContent = c.detail;
      span.append(b, small); label.append(input, span);
      input.onchange = () => { this.settings.courseId = id; this.refresh(); };
      return label;
    }));
  }
  #weather() {
    $('place').replaceChildren(...PLACES.map((p, i) => new Option(p.name, i)), new Option('Altro punto', 'x'));
    const fill = () => { const p = PLACES[$('place').value]; if (p) { $('lat').value = comma(p.lat, 2); $('lon').value = comma(p.lon, 2); } };
    $('place').onchange = fill; fill();
    $('lat').oninput = $('lon').oninput = () => { $('place').value = 'x'; };
    $('loadWx').onclick = () => this.loadForecast();
    $('wxHour').oninput = () => this.#showHour();
    addEventListener('resize', () => { if (this.forecast && this.source === 'reale' && !$('menu').hidden) this.#showHour(); });
  }
  async loadForecast() {
    const button = $('loadWx'), status = $('wxStatus');
    button.disabled = true; status.textContent = 'Scarico le previsioni…';
    try {
      this.forecast = await fetchForecast($('lat').value, $('lon').value);
      $('wxHour').max = Math.min(24, this.forecast.rows.length - 1); $('wxHour').value = 0;
      $('wxResult').hidden = false;
      this.#showHour();
    } catch (error) {
      this.forecast = null; $('wxResult').hidden = true;
      status.textContent = window.claude && /raggiungibile/.test(error.message)
        ? 'In questa versione online le previsioni reali sono bloccate. Funzionano nella versione scaricata.' : error.message;
    } finally { button.disabled = false; this.refresh(); }
  }
  #showHour() {
    const i = +$('wxHour').value, r = this.forecast.rows[i];
    $('wxHourOut').textContent = new Date(r.time).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    drawForecast($('wxChart'), this.forecast.rows, i);
    $('wxStatus').textContent = `Vento ${Math.round(r.tws)} kn da ${Math.round(r.twd)}°, raffiche ${Math.round(r.gust)} kn. Onda ${comma(r.total)} m${r.swell.hs > 0.1 ? ` (mare vivo ${comma(r.hs)}, onda lunga ${comma(r.swell.hs)} da ${Math.round(r.swell.from)}°)` : ` da ${Math.round(r.waveFrom)}°`}. Corrente ${comma(r.currentSpeed)} kn.${this.forecast.seaEstimated ? ' Dati del mare assenti: onda stimata dal vento.' : ''}`;
    this.refresh();
  }
  /** Condizioni scelte in questo momento, oppure null se mancano le previsioni. */
  conditions() {
    if (this.source === 'reale') return this.forecast && { ...this.forecast.rows[+$('wxHour').value] };
    const { wind: tws, swell, swellFrom, current, currentFrom, courseId } = this.settings;
    const twd = this.twd ??= Math.round(Math.random() * 35) * 10, fetch = FETCH[courseId] ?? 60, sea = seaFromWind(tws, fetch);
    return { tws, twd, gust: tws * (tws > 25 ? 1.35 : 1.25), shift: 6, fetch, ...sea, waveFrom: twd,
      swell: { hs: swell, tp: 7 + swell * 1.6, from: twd + { vento: 15, traverso: 75, contro: 170 }[swellFrom] },
      currentSpeed: current, currentDir: (twd + { vento: 180, traverso: 90, contro: 0 }[currentFrom]) % 360,
      cover: tws < 12 ? 0.12 : tws < 22 ? 0.35 : tws < 29 ? 0.7 : 0.95 };
  }
  /** Chi prende la guida della sala riparte dalle scelte di chi c'era prima. */
  adopt({ courseId, boat, rivals, countdown, penalties, conditions: c }) {
    const s = this.settings;
    Object.assign(s, { courseId, countdown, penalties: cleanPenalty(penalties), boat: cleanBoat(boat), wind: Math.round(Math.min(38, Math.max(6, c.tws))), current: c.currentSpeed ?? s.current, swell: Math.min(4, c.swell?.hs ?? s.swell) });
    if (rivals) s.rivals = rivals;
    if (this.source !== 'locale') { this.source = 'locale'; $('source').querySelector('[value=locale]').checked = true; $('local').hidden = false; $('live').hidden = true; }
    this.twd = c.twd; $('setWind').value = s.wind; $('setSwell').value = s.swell; $('setCurrent').value = s.current; this.timer(countdown); this.fines(s.penalties); this.boats(s.boat);
    for (const input of $('courses').querySelectorAll('input')) input.checked = input.value === courseId;
    this.refresh();
  }
  refresh() {
    const { settings, lobby } = this, free = settings.courseId === 'libera', online = settings.mode === 'online', guest = online && lobby?.active && !lobby.hosting;
    $('online').hidden = !online;
    for (const input of $('mode').querySelectorAll('input')) input.disabled = !!lobby?.active;
    put($('boatNote'), BOATS[settings.boat].note);
    for (const id of ['boatBox', 'courseBox', 'windBox']) $(id).hidden = guest;
    $('levelBox').hidden = $('timerBox').hidden = $('fineBox').hidden = free || guest;
    put($('fineNote'), settings.penalties === 'giri' ? `Due giri completi per un contatto, uno per una boa toccata: più severo. Ogni giro non fatto costa ${UNDONE} secondi all’arrivo.` : '30 secondi per un contatto, 15 per una boa toccata.');
    $('rivalsRow').hidden = settings.level === 'nessuno'; $('levelNote').textContent = LEVELS[settings.level]?.detail ?? '';
    const friends = online && lobby?.active ? lobby.session.present : 1;
    $('setRivals').max = FLEET - friends; $('setRivals').value = settings.rivals; $('setRivalsOut').textContent = String(Math.min(settings.rivals, FLEET - friends));
    const own = seaFromWind(settings.wind, FETCH[settings.courseId] ?? 60), hs = Math.hypot(own.hs, settings.swell), grade = douglas(hs);
    $('setSwellOut').textContent = `${comma(settings.swell)} m`; $('setCurrentOut').textContent = `${comma(settings.current)} kn`;
    $('setWindOut').textContent = `${settings.wind} kn`;
    $('seaNote').textContent = `Mare ${DOUGLAS_NAMES[grade]}, onda significativa ${comma(hs)} m${settings.swell > 0 ? `, di cui ${comma(settings.swell)} m di onda lunga` : ''}`;
    const c = this.conditions(), tws = c?.tws ?? settings.wind;
    const best = settings.records[recordKey(settings.courseId, tws, settings.boat)];
    const length = free ? 0 : buildCourse(settings.courseId, 0).length / NM;
    $('record').textContent = free ? 'Posa un punto sulla carta per scegliere la meta. Il vento si può cambiare in mare.' : `${comma(length)} miglia di percorso. ${best ? `Il tuo primato in ${BOATS[settings.boat].name} con vento ${windBand(tws)}: ${formatTime(best)}` : `Nessun primato in ${BOATS[settings.boat].name} con vento ${windBand(tws)}`}`;
    $('start').disabled = !c || guest || (online && !lobby?.active);
    $('start').textContent = guest ? `Aspetta il via di ${lobby.session.hostName}` : !c ? 'Scarica prima le previsioni' : online ? (!lobby?.active ? 'Scegli prima una sala' : friends > 1 ? `Dai il via a ${friends} giocatori` : 'Salpa, chi manca resta fuori') : 'Salpa';
    $('start').classList.toggle('long', $('start').textContent.length > 12);
    if (c && online && lobby?.hosting) lobby.session.setConfig({ courseId: settings.courseId, boat: settings.boat, countdown: settings.countdown, penalties: settings.penalties, rivals: settings.level === 'nessuno' ? 0 : settings.rivals, conditions: c });
  }
  #submit(onStart) {
    const conditions = this.conditions();
    if (!conditions) return;
    // Sotto i 6 nodi i comitati di regata non danno la partenza.
    if (conditions.tws < 6 && this.settings.courseId !== 'libera') { $('wxStatus').textContent = `Solo ${comma(conditions.tws)} kn: troppo poco per dare la partenza. Scegli un’altra ora o l’uscita libera.`; $('wxStatus').scrollIntoView({ block: 'center' }); return; }
    if (this.settings.mode === 'online' && !this.lobby?.hosting) return;
    saveSettings(this.settings);
    this.twd = undefined;
    const rows = this.source === 'reale' ? this.forecast.rows : null;
    onStart({ conditions, evolve: rows && ((seconds) => forecastAt(rows, conditions.time + seconds * 1000)) });
  }
}
