/** Previsioni meteo-marine da Open-Meteo per un punto, con interpolazione oraria. */
import { angleDiff, lerp, wrap360 } from '../core/math.js';
import { seaFromWind } from '../sim/sea.js';

const KNOTS = { kn: 1, 'km/h': 0.539957, 'm/s': 1.943844, 'mp/h': 0.868976, mph: 0.868976 };

const number = (v) => (v === null || v === undefined || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
const parseTime = (v) => Date.parse(/(?:Z|[+-]\d{2}:?\d{2})$/i.test(v ?? '') ? v : `${v}Z`);
const toKnots = (value, unit) => (value === null ? null : value * (KNOTS[unit] ?? 1));

function coordinate(value, limit, label) {
  const n = number(typeof value === 'string' ? value.replace(',', '.') : value);
  if (n === null || Math.abs(n) > limit) throw new RangeError(`${label} non valida: deve essere tra -${limit} e ${limit}.`);
  return n;
}

async function getJson(url, label, fetchImpl, signal) {
  const response = await fetchImpl(url, { headers: { Accept: 'application/json' }, signal });
  if (!response?.ok) throw new Error(`${label}: il servizio ha risposto con errore ${response?.status ?? 'sconosciuto'}.`);
  const data = await response.json();
  if (data?.error) throw new Error(`${label}: ${data.reason || 'dati non disponibili'}.`);
  return data;
}

/** Posti con questo nome, dal più conosciuto: { name, lat, lon, detail }. */
export async function findPlaces(text, { fetchImpl = globalThis.fetch, timeout = 9000 } = {}) {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), timeout);
  try {
    const data = await getJson(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(text)}&count=7&language=it&format=json`, 'Ricerca', fetchImpl, controller.signal);
    return (data.results ?? []).filter((r) => Number.isFinite(r.latitude) && Number.isFinite(r.longitude)).map((r) => ({ name: r.name, lat: r.latitude, lon: r.longitude, detail: [r.admin1, r.country].filter((v, i, all) => v && v !== r.name && all.indexOf(v) === i).join(', ') }));
  } catch (error) { throw explain(error); } finally { clearTimeout(timer); }
}
/** Gli errori di rete detti in modo comprensibile. */
function explain(error) {
  if (error?.name === 'AbortError') return new Error('Il servizio meteo non ha risposto in tempo. Riprova.');
  return error instanceof TypeError ? new Error('Servizio meteo non raggiungibile. Controlla la connessione.') : error;
}

/**
 * Scarica le prossime `hours` ore. Il vento è indispensabile; se il mare manca
 * (laghi, punti sotto costa) si stima dal vento e `seaEstimated` diventa vero.
 */
export async function fetchForecast(latitude, longitude, { fetchImpl = globalThis.fetch, now = Date.now(), hours = 36, timeout = 15000 } = {}) {
  const lat = coordinate(latitude, 90, 'Latitudine'), lon = coordinate(longitude, 180, 'Longitudine');
  if (typeof fetchImpl !== 'function') throw new Error('Connessione non disponibile in questo browser.');
  const common = `latitude=${lat}&longitude=${lon}&timezone=UTC&forecast_days=3`;
  const windUrl = `https://api.open-meteo.com/v1/forecast?${common}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m,cloud_cover&wind_speed_unit=kn`;
  const seaUrl = `https://marine-api.open-meteo.com/v1/marine?${common}&cell_selection=sea&hourly=wave_height,wave_direction,wave_period,ocean_current_velocity,ocean_current_direction,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  let wind, sea;
  try {
    [wind, sea] = await Promise.all([
      getJson(windUrl, 'Vento', fetchImpl, controller.signal),
      getJson(seaUrl, 'Mare', fetchImpl, controller.signal).catch((error) => { if (error.name === 'AbortError') throw error; return null; }),
    ]);
  } catch (error) { throw explain(error); } finally { clearTimeout(timer); }

  const seaIndex = new Map((sea?.hourly?.time ?? []).map((t, i) => [t, i]));
  const w = wind.hourly ?? {}, s = sea?.hourly ?? {};
  const windUnit = wind.hourly_units?.wind_speed_10m ?? 'kn', currentUnit = sea?.hourly_units?.ocean_current_velocity ?? 'km/h';
  let estimated = 0;
  const rows = [];
  for (let i = 0; i < (w.time?.length ?? 0) && rows.length < hours; i++) {
    const time = parseTime(w.time[i]);
    const tws = toKnots(number(w.wind_speed_10m?.[i]), windUnit), twd = number(w.wind_direction_10m?.[i]);
    if (!Number.isFinite(time) || time < now - 3600_000 || tws === null || twd === null) continue;
    const k = seaIndex.get(w.time[i]);
    const at = (key) => (k === undefined ? null : number(s[key]?.[k]));
    const guess = seaFromWind(tws, 120), total = at('wave_height'), own = at('wind_wave_height'), long = at('swell_wave_height');
    if (total === null) estimated++;
    // Se il servizio separa mare vivo e onda lunga si usano entrambi, altrimenti tutto il mare è mare vivo.
    const split = own !== null && long !== null;
    rows.push({
      time, tws, twd: wrap360(twd), gust: Math.max(tws, toKnots(number(w.wind_gusts_10m?.[i]), windUnit) ?? tws * 1.25),
      cover: (number(w.cloud_cover?.[i]) ?? 30) / 100, total: total ?? guess.hs,
      hs: Math.max(0.03, split ? own : total ?? guess.hs),
      tp: Math.max(1.2, (split ? at('wind_wave_period') : at('wave_period')) ?? guess.tp),
      waveFrom: wrap360((split ? at('wind_wave_direction') : at('wave_direction')) ?? twd),
      swell: { hs: split ? long : 0, tp: Math.max(4, at('swell_wave_period') ?? 9), from: wrap360(at('swell_wave_direction') ?? at('wave_direction') ?? twd) },
      currentSpeed: Math.max(0, toKnots(at('ocean_current_velocity'), currentUnit) ?? 0), currentDir: wrap360(at('ocean_current_direction') ?? 0),
    });
  }
  if (!rows.length) throw new Error('Nessuna previsione del vento per questo punto.');
  return { lat: number(wind.latitude) ?? lat, lon: number(wind.longitude) ?? lon, rows, seaEstimated: estimated > rows.length / 2, fetchedAt: now };
}

/** Condizioni interpolate a un istante; fuori intervallo vale la riga più vicina. */
export function forecastAt(rows, time) {
  const last = rows.length - 1;
  if (time <= rows[0].time) return { ...rows[0] };
  if (time >= rows[last].time) return { ...rows[last] };
  let i = 0;
  while (rows[i + 1].time < time) i++;
  const a = rows[i], b = rows[i + 1], f = (time - a.time) / (b.time - a.time);
  const out = { time };
  for (const k of ['tws', 'gust', 'cover', 'total', 'hs', 'tp', 'currentSpeed']) out[k] = lerp(a[k], b[k], f);
  for (const k of ['twd', 'waveFrom', 'currentDir']) out[k] = wrap360(a[k] + angleDiff(b[k], a[k]) * f);
  out.swell = { hs: lerp(a.swell.hs, b.swell.hs, f), tp: lerp(a.swell.tp, b.swell.tp, f), from: wrap360(a.swell.from + angleDiff(b.swell.from, a.swell.from) * f) };
  return out;
}

/** Dentro Claude le pagine non possono chiamare altri siti: lo si dice, invece di dare la colpa alla connessione. */
export const blockedHere = (error) => (window.claude && /raggiungibile/.test(error.message) ? 'In questa versione dentro Claude le previsioni reali sono bloccate. Funzionano sul sito e nella versione scaricata.' : null);
