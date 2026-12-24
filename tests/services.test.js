import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PLANS, chosenPlan, forgetRecords, loadSettings, recordKey, recordTime, saveSettings, windBand } from '../src/services/storage.js';
import { fetchForecast, findPlaces, forecastAt } from '../src/services/weather.js';

const now = Date.parse('2026-12-19T00:00:00Z');
const time = ['2026-12-19T00:00', '2026-12-19T01:00', '2026-12-19T02:00'];
const wind = { latitude: 40.8, longitude: 13.4, hourly_units: { wind_speed_10m: 'kn' }, hourly: { time, wind_speed_10m: [18, 20, null], wind_direction_10m: [350, 10, 20], wind_gusts_10m: [23, 26, 22], cloud_cover: [10, 50, 90] } };
const sea = { hourly_units: { ocean_current_velocity: 'km/h' }, hourly: { time, wave_height: [1.8, 2.2, 2], wave_direction: [290, 300, 310], wave_period: [8, 9, 9], ocean_current_velocity: [3.6, 1.8, 0], ocean_current_direction: [232, 233, 234] } };
const reply = (body, ok = true, status = 200) => ({ ok, status, json: async () => body });
const mock = (seaReply) => async (url) => (url.includes('marine') ? seaReply : reply(wind));

test('previsioni: unità, ore mancanti e direzione della corrente', async () => {
  const f = await fetchForecast('40,8', '13.4', { fetchImpl: mock(reply(sea)), now });
  assert.equal(f.rows.length, 2, "l'ora senza vento viene scartata");
  assert.ok(Math.abs(f.rows[0].currentSpeed - 1.944) < 0.01 && f.rows[0].currentDir === 232);
  assert.equal(f.rows[0].hs, 1.8); assert.equal(f.rows[0].waveFrom, 290); assert.equal(f.seaEstimated, false);
});

test("l'interpolazione attraversa il nord dal lato corto", async () => {
  const f = await fetchForecast(40.8, 13.4, { fetchImpl: mock(reply(sea)), now });
  const mid = forecastAt(f.rows, now + 30 * 60000);
  assert.ok(Math.abs(mid.twd) < 0.01 || Math.abs(mid.twd - 360) < 0.01); assert.equal(mid.tws, 19);
  assert.equal(forecastAt(f.rows, now + 9e9).tws, 20);
});

test('onda lunga e mare vivo separati quando il servizio li fornisce', async () => {
  const split = { ...sea, hourly: { ...sea.hourly, wind_wave_height: [0.9, 1, 1], wind_wave_direction: [350, 350, 350], wind_wave_period: [4, 4, 4], swell_wave_height: [1.5, 1.7, 1.6], swell_wave_direction: [280, 284, 290], swell_wave_period: [10, 10, 10] } };
  const f = await fetchForecast(40.8, 13.4, { fetchImpl: mock(reply(split)), now });
  assert.equal(f.rows[0].hs, 0.9); assert.deepEqual(f.rows[0].swell, { hs: 1.5, tp: 10, from: 280 }); assert.equal(f.rows[0].total, 1.8);
  assert.equal(forecastAt(f.rows, now + 1800000).swell.from, 282);
});

test('senza dati marini si stima il mare e lo si dichiara', async () => {
  const f = await fetchForecast(45, 9, { fetchImpl: mock(reply({}, false, 400)), now });
  assert.equal(f.seaEstimated, true); assert.ok(f.rows[0].hs > 0.5 && f.rows[0].currentSpeed === 0);
});

test('errori comprensibili', async () => {
  await assert.rejects(fetchForecast(95, 0, { fetchImpl: mock(reply(sea)) }), /Latitudine non valida/);
  await assert.rejects(fetchForecast('', 0, { fetchImpl: mock(reply(sea)) }), /Latitudine non valida/);
  await assert.rejects(fetchForecast(45, 181, { fetchImpl: mock(reply(sea)) }), /Longitudine non valida/);
  await assert.rejects(fetchForecast(45, 0, { fetchImpl: async () => reply({}, false, 503) }), /errore 503/);
  await assert.rejects(fetchForecast(45, 0, { fetchImpl: async () => { throw new TypeError('x'); } }), /non raggiungibile/);
  const slow = (_, { signal }) => new Promise((_, no) => signal.addEventListener('abort', () => no(Object.assign(new Error(), { name: 'AbortError' }))));
  await assert.rejects(fetchForecast(45, 0, { fetchImpl: slow, timeout: 20 }), /non ha risposto in tempo/);
});

test('salvataggi: dati corrotti o memoria bloccata non fermano il gioco', () => {
  assert.equal(loadSettings({ getItem: () => '{rotto' }).courseId, 'bastone');
  assert.equal(loadSettings(null).sound, true);
  const old = loadSettings({ getItem: () => '{"version":1,"rivals":4,"wind":20}' }); assert.equal(old.rivals, 10); assert.equal(old.wind, 20);
  // Dalla 6.5 gli avversari partono esperti; dopo l'aggiornamento la scelta di chi gioca resta.
  const v2 = loadSettings({ getItem: () => '{"version":2,"rivals":4,"level":"medio"}' }); assert.equal(v2.level, 'esperto'); assert.equal(v2.rivals, 4);
  assert.equal(loadSettings({ getItem: () => '{"version":3,"level":"facile"}' }).level, 'facile');
  // Dalla 6.7 chi navigava da solo ha zero avversari, e il livello torna un livello.
  for (const v of [2, 3]) { const alone = loadSettings({ getItem: () => `{"version":${v},"level":"nessuno","rivals":7}` }); assert.equal(alone.rivals, 0); assert.equal(alone.level, 'esperto'); }
  assert.equal(loadSettings({ getItem: () => '{"version":4,"level":"medio","rivals":3}' }).rivals, 3);
  assert.equal(saveSettings({}, { setItem() { throw new Error('pieno'); } }), false);
});

test('dalla 7.0: percorsi tolti, percorsi disegnati, posto e campionato', () => {
  const load = (o) => loadSettings({ getItem: () => JSON.stringify(o) });
  const old = load({ version: 4, courseId: 'triangolo', records: { 'triangolo/medio': 900, 'tp52:altura/forte': 5000, 'bastone/medio': 610 } });
  assert.equal(old.courseId, 'bastone'); assert.deepEqual(old.records, { 'bastone/medio': 610 }); assert.equal(old.version, 5);
  const plans = [{ id: 'a1', name: 'Giro', marks: [[0, 900], [500, 200]], laps: 2 }, { name: 'rotto' }, { marks: [['x', 1]] }, { marks: [[10, 700]] }];
  const mine = load({ version: 5, courseId: 'mio', planId: 'a1', plans, place: { lat: 40.8, lon: 13.4, name: 'Ventotene' }, races: 3 });
  assert.equal(mine.plans.length, 2, 'i percorsi rotti si lasciano'); assert.equal(chosenPlan(mine).name, 'Giro'); assert.ok(mine.plans[1].id); assert.equal(mine.place.name, 'Ventotene');
  assert.equal(load({ version: 5, courseId: 'mio' }).courseId, 'bastone', 'senza percorsi disegnati si torna al bastone');
  assert.equal(load({ version: 5, plans: Array(30).fill(plans[0]) }).plans.length, PLANS);
  assert.equal(load({ version: 5, place: { lat: 95, lon: 0 }, series: { of: 4 } }).place, null); assert.equal(load({ version: 5, series: { of: 3, results: 'no' } }).series, null);
  const again = load(JSON.parse(JSON.stringify(mine))); assert.deepEqual(again, mine, 'salvare e rileggere non cambia nulla');
});

test('ogni percorso disegnato ha i suoi primati, e se cambia si azzerano', () => {
  const s = loadSettings(null), plan = { id: 'a1' };
  assert.ok(recordTime(s, 'mio', 14, 1200, 'class40', plan)); assert.ok(recordTime(s, 'mio', 14, 1300, 'class40', { id: 'b2' })); assert.ok(!recordTime(s, 'mio', 12, 1250, 'class40', plan));
  assert.equal(recordKey('mio', 14, 'tp52', plan), 'tp52:mio-a1/medio');
  forgetRecords(s, 'a1'); assert.deepEqual(Object.keys(s.records), ['mio-b2/medio']);
});

test('ricerca di un posto per nome', async () => {
  let asked; const fetchImpl = async (url) => { asked = url; return reply({ results: [{ name: 'Ventotene', latitude: 40.79, longitude: 13.43, admin1: 'Lazio', country: 'Italia' }, { name: 'Roma', latitude: 41.9, longitude: 12.5, admin1: 'Roma', country: 'Italia' }, { name: 'senza posto' }] }); };
  assert.deepEqual(await findPlaces('vento tène', { fetchImpl }), [{ name: 'Ventotene', lat: 40.79, lon: 13.43, detail: 'Lazio, Italia' }, { name: 'Roma', lat: 41.9, lon: 12.5, detail: 'Italia' }]);
  assert.match(asked, /name=vento%20t%C3%A8ne.*language=it/);
  assert.deepEqual(await findPlaces('xyz', { fetchImpl: async () => reply({}) }), []);
  await assert.rejects(findPlaces('x', { fetchImpl: async () => { throw new TypeError('x'); } }), /non raggiungibile/);
});

test('primati separati per percorso e fascia di vento', () => {
  const s = loadSettings(null);
  assert.ok(recordTime(s, 'bastone', 14, 600)); assert.ok(!recordTime(s, 'bastone', 15, 610)); assert.ok(recordTime(s, 'bastone', 15, 590));
  assert.ok(recordTime(s, 'bastone', 25, 900)); assert.equal(windBand(30), 'burrasca');
  assert.equal(s.records['bastone/medio'], 590);
});
