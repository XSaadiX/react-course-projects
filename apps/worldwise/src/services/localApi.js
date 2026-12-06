// Tiny localStorage "API" that stands in for json-server in the hosted demo.
const KEY = "worldwise-cities";
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));

const SEED = [
  { id: 1, cityName: "Cairo", country: "Egypt", emoji: "🇪🇬", date: "2026-12-06T10:00:00.000Z", notes: "Pyramids at sunrise, then koshary downtown.", position: { lat: 30.0444, lng: 31.2357 } },
  { id: 2, cityName: "Dubai", country: "United Arab Emirates", emoji: "🇦🇪", date: "2026-02-20T10:00:00.000Z", notes: "Old Dubai souks and the creek by abra.", position: { lat: 25.2048, lng: 55.2708 } },
  { id: 3, cityName: "Lisbon", country: "Portugal", emoji: "🇵🇹", date: "2026-05-14T10:00:00.000Z", notes: "Sample entry from the course data.", position: { lat: 38.7279, lng: -9.1409 } },
  { id: 4, cityName: "Berlin", country: "Germany", emoji: "🇩🇪", date: "2026-08-02T10:00:00.000Z", notes: "Sample entry from the course data.", position: { lat: 52.53, lng: 13.38 } },
];

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return SEED;
}
function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {}
}

export async function getCities() {
  await wait();
  return read();
}
export async function getCity(id) {
  await wait(150);
  const c = read().find((c) => String(c.id) === String(id));
  if (!c) throw new Error("not found");
  return c;
}
export async function createCity(city) {
  await wait();
  const list = read();
  const created = { ...city, id: Date.now() };
  write([...list, created]);
  return created;
}
export async function deleteCity(id) {
  await wait(150);
  write(read().filter((c) => c.id !== id));
}
export function resetCities() {
  write(SEED);
  return SEED;
}
