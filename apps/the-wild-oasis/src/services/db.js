// In-browser database for the hosted demo of The Wild Oasis.
// Seeds from the course's sample data (src/data) and persists in localStorage.
import { isFuture, isPast, isToday } from "date-fns";
import { cabins as seedCabins } from "../data/data-cabins";
import { guests as seedGuests } from "../data/data-guests";
import { bookings as seedBookings } from "../data/data-bookings";
import { subtractDates } from "../utils/helpers";

const KEY = "wild-oasis-db-v1";

function flagFromUrl(url) {
  const m = /\/([a-z]{2})\.svg$/.exec(url || "");
  if (!m) return "";
  const emoji = String.fromCodePoint(...m[1].toUpperCase().split("").map((c) => 127397 + c.charCodeAt()));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="30"><text x="20" y="24" font-size="24" text-anchor="middle">${emoji}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function seed() {
  const cabins = seedCabins.map((c, i) => ({ ...c, id: i + 1, created_at: new Date().toISOString() }));
  const guests = seedGuests.map((g, i) => ({ ...g, id: i + 1, countryFlag: flagFromUrl(g.countryFlag), created_at: new Date().toISOString() }));
  const bookings = seedBookings.map((b, i) => {
    const cabin = cabins[b.cabinId - 1];
    const numNights = subtractDates(b.endDate, b.startDate);
    const cabinPrice = numNights * (cabin.regularPrice - cabin.discount);
    const extrasPrice = b.hasBreakfast ? numNights * 15 * b.numGuests : 0;
    let status;
    if (isPast(new Date(b.endDate)) && !isToday(new Date(b.endDate))) status = "checked-out";
    if (isFuture(new Date(b.startDate)) || isToday(new Date(b.startDate))) status = "unconfirmed";
    if ((isFuture(new Date(b.endDate)) || isToday(new Date(b.endDate))) && isPast(new Date(b.startDate)) && !isToday(new Date(b.startDate))) status = "checked-in";
    return { ...b, id: i + 1, numNights, cabinPrice, extrasPrice, totalPrice: cabinPrice + extrasPrice, status };
  });
  const settings = { id: 1, minBookingLength: 3, maxBookingLength: 90, maxGuestsPerBooking: 8, breakfastPrice: 15 };
  const users = [
    { id: "u-saadi", email: "saadi@wildoasis.app", password: "react2026", user_metadata: { fullName: "Saadi Shamallakh", avatar: "" } },
  ];
  return { cabins, guests, bookings, settings, users, session: null, seededAt: new Date().toISOString() };
}

let mem = null;
function load() {
  if (mem) return mem;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      mem = JSON.parse(raw);
      return mem;
    }
  } catch (e) {}
  mem = seed();
  save();
  return mem;
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(mem));
  } catch (e) {}
}

export const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export function db() {
  return load();
}
export function commit() {
  save();
}
export function resetDb() {
  const session = load().session;
  mem = seed();
  mem.session = session;
  save();
}
