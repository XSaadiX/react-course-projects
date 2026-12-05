// Offline stand-in for the Open-Meteo APIs (external APIs can't be reached from this host).
// Each city: [name, countryCode, timezone, janHigh, janLow, julHigh, julLow, rainyShare(0-1), snowy]
// Values are approximate climate normals in °C; the forecast is generated from them.
const CITIES = [
  ["Cairo", "EG", "Africa/Cairo", 19, 9, 35, 22, 0.03, false],
  ["Alexandria", "EG", "Africa/Cairo", 18, 10, 30, 23, 0.15, false],
  ["Dubai", "AE", "Asia/Dubai", 24, 14, 41, 30, 0.04, false],
  ["Abu Dhabi", "AE", "Asia/Dubai", 24, 13, 42, 29, 0.03, false],
  ["Riyadh", "SA", "Asia/Riyadh", 20, 8, 43, 28, 0.04, false],
  ["Jeddah", "SA", "Asia/Riyadh", 29, 19, 38, 27, 0.03, false],
  ["Doha", "QA", "Asia/Qatar", 22, 14, 42, 30, 0.04, false],
  ["Kuwait City", "KW", "Asia/Kuwait", 19, 8, 46, 30, 0.05, false],
  ["Muscat", "OM", "Asia/Muscat", 25, 17, 40, 31, 0.03, false],
  ["Manama", "BH", "Asia/Bahrain", 20, 14, 38, 30, 0.04, false],
  ["Amman", "JO", "Asia/Amman", 12, 4, 32, 18, 0.2, false],
  ["Gaza", "PS", "Asia/Gaza", 18, 9, 30, 22, 0.2, false],
  ["Jerusalem", "PS", "Asia/Hebron", 12, 6, 29, 18, 0.22, false],
  ["Beirut", "LB", "Asia/Beirut", 17, 11, 31, 24, 0.3, false],
  ["Istanbul", "TR", "Europe/Istanbul", 9, 3, 28, 19, 0.4, true],
  ["London", "GB", "Europe/London", 8, 2, 23, 14, 0.5, true],
  ["Manchester", "GB", "Europe/London", 7, 2, 20, 12, 0.6, true],
  ["Dublin", "IE", "Europe/Dublin", 8, 3, 20, 12, 0.55, true],
  ["Berlin", "DE", "Europe/Berlin", 3, -2, 24, 14, 0.4, true],
  ["Marburg", "DE", "Europe/Berlin", 3, -2, 23, 13, 0.45, true],
  ["Amsterdam", "NL", "Europe/Amsterdam", 6, 1, 22, 13, 0.55, true],
  ["Paris", "FR", "Europe/Paris", 7, 3, 25, 15, 0.4, true],
  ["Rome", "IT", "Europe/Rome", 12, 3, 31, 18, 0.25, false],
  ["Madrid", "ES", "Europe/Madrid", 10, 3, 33, 18, 0.2, true],
  ["Warsaw", "PL", "Europe/Warsaw", 0, -5, 24, 14, 0.45, true],
  ["Stockholm", "SE", "Europe/Stockholm", 0, -4, 22, 14, 0.4, true],
  ["New York", "US", "America/New_York", 4, -3, 29, 21, 0.35, true],
  ["San Francisco", "US", "America/Los_Angeles", 14, 8, 21, 13, 0.2, false],
  ["Toronto", "CA", "America/Toronto", -1, -7, 27, 17, 0.35, true],
  ["Tokyo", "JP", "Asia/Tokyo", 10, 1, 31, 24, 0.3, true],
  ["Singapore", "SG", "Asia/Singapore", 30, 24, 31, 25, 0.55, false],
  ["Sydney", "AU", "Australia/Sydney", 26, 19, 17, 8, 0.35, false],
];

function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function geocode(query) {
  const q = query.trim().toLowerCase();
  const c = CITIES.find((c) => c[0].toLowerCase().startsWith(q));
  if (!c) return null;
  return { name: c[0], country_code: c[1], timezone: c[2], raw: c };
}

export const cityNames = CITIES.map((c) => c[0]);

export function forecast(geo) {
  const [, , , jh, jl, uh, ul, wet, snowy] = geo.raw;
  const today = new Date();
  const seed = [...geo.name].reduce((a, ch) => a + ch.charCodeAt(0), 0) * 1000 + today.getDate() + today.getMonth() * 31;
  const rnd = seeded(seed);
  const time = [], max = [], min = [], code = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const doy = (d - new Date(d.getFullYear(), 0, 0)) / 864e5;
    const t = (1 - Math.cos(((doy - 15) / 365) * 2 * Math.PI)) / 2; // 0 in mid-Jan, 1 in mid-Jul
    const hi = jh + (uh - jh) * t + (rnd() - 0.5) * 4;
    const lo = jl + (ul - jl) * t + (rnd() - 0.5) * 3;
    const r = rnd();
    let c = 0;
    if (r < wet * 0.6) c = snowy && hi < 3 ? 73 : r < wet * 0.2 ? 63 : 61;
    else if (r < wet) c = 3;
    else if (r < wet + 0.25) c = 2;
    else if (r < wet + 0.45) c = 1;
    time.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
    max.push(hi);
    min.push(Math.min(lo, hi - 3));
    code.push(c);
  }
  return { time, temperature_2m_max: max, temperature_2m_min: min, weathercode: code };
}
