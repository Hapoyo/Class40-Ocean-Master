/** Risposte finte del servizio meteo: tre giorni di libeccio fra 12 e 17 nodi, e due posti trovati per nome. */
const HOURS = 72;
const day = (i) => (i % 24) / 24, series = (f) => Array.from({ length: HOURS }, (_, i) => f(i));

export function reply(url) {
  if (url.includes('geocoding')) return { results: [{ name: 'Capri', latitude: 40.5532, longitude: 14.2422, admin1: 'Campania', country: 'Italia' }, { name: 'Capriolo', latitude: 45.63, longitude: 9.93, admin1: 'Lombardia', country: 'Italia' }] };
  const start = Math.floor(Date.now() / 36e5) * 36e5 - 36e5, time = series((i) => new Date(start + i * 36e5).toISOString().slice(0, 16));
  if (url.includes('marine')) return { hourly_units: { ocean_current_velocity: 'km/h' }, hourly: { time, wave_height: series((i) => 0.9 + 0.3 * day(i)), wave_direction: series(() => 240), wave_period: series(() => 5), ocean_current_velocity: series(() => 0.7), ocean_current_direction: series(() => 310), wind_wave_height: series(() => 0.6), wind_wave_direction: series(() => 235), wind_wave_period: series(() => 3.6), swell_wave_height: series(() => 0.6), swell_wave_direction: series(() => 260), swell_wave_period: series(() => 7) } };
  return { latitude: 40.8, longitude: 13.4, hourly_units: { wind_speed_10m: 'kn' }, hourly: { time, wind_speed_10m: series((i) => 12 + 5 * day(i)), wind_direction_10m: series((i) => 230 + (i % 12)), wind_gusts_10m: series((i) => 17 + 5 * day(i)), cloud_cover: series(() => 20) } };
}
