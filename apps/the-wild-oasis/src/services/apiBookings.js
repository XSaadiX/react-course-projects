import { getToday } from "../utils/helpers";
import { PAGE_SIZE } from "../utils/constants";
import { db, commit, delay } from "./db";

function withRelations(b, full = false) {
  const d = db();
  const cabin = d.cabins.find((c) => c.id === b.cabinId) || { name: "deleted" };
  const guest = d.guests.find((g) => g.id === b.guestId) || { fullName: "Unknown guest" };
  return {
    ...b,
    cabins: full ? cabin : { name: cabin.name },
    guests: full ? guest : { fullName: guest.fullName, email: guest.email, nationality: guest.nationality, countryFlag: guest.countryFlag },
  };
}

const OPS = {
  eq: (a, b) => a === b,
  gte: (a, b) => a >= b,
  lte: (a, b) => a <= b,
  gt: (a, b) => a > b,
  lt: (a, b) => a < b,
};

export async function getBookings({ filter, sortBy, page }) {
  await delay();
  let list = db().bookings.slice();
  if (filter) list = list.filter((b) => OPS[filter.method || "eq"](b[filter.field], filter.value));
  if (sortBy) {
    const dir = sortBy.direction === "asc" ? 1 : -1;
    list.sort((a, b) => (a[sortBy.field] > b[sortBy.field] ? 1 : a[sortBy.field] < b[sortBy.field] ? -1 : 0) * dir);
  }
  const count = list.length;
  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    list = list.slice(from, from + PAGE_SIZE);
  }
  return { data: list.map((b) => withRelations(b)), count };
}

export async function getBooking(id) {
  await delay(200);
  const b = db().bookings.find((b) => b.id === Number(id));
  if (!b) throw new Error("Booking not found");
  return withRelations(b, true);
}

export async function getBookingsAfterDate(date) {
  await delay(200);
  const end = getToday({ end: true });
  return db().bookings
    .filter((b) => b.created_at >= date && b.created_at <= end)
    .map(({ created_at, totalPrice, extrasPrice }) => ({ created_at, totalPrice, extrasPrice }));
}

export async function getStaysAfterDate(date) {
  await delay(200);
  const today = getToday();
  return db().bookings
    .filter((b) => b.startDate >= date && b.startDate <= today)
    .map((b) => withRelations(b));
}

export async function getStaysTodayActivity() {
  await delay(200);
  const today = getToday().slice(0, 10);
  return db().bookings
    .filter(
      (b) =>
        (b.status === "unconfirmed" && b.startDate.slice(0, 10) === today) ||
        (b.status === "checked-in" && b.endDate.slice(0, 10) === today)
    )
    .sort((a, b) => (a.created_at > b.created_at ? 1 : -1))
    .map((b) => withRelations(b));
}

export async function updateBooking(id, obj) {
  await delay(250);
  const d = db();
  const i = d.bookings.findIndex((b) => b.id === Number(id));
  if (i < 0) throw new Error("Booking could not be updated");
  d.bookings[i] = { ...d.bookings[i], ...obj };
  commit();
  return d.bookings[i];
}

export async function deleteBooking(id) {
  await delay(250);
  const d = db();
  d.bookings = d.bookings.filter((b) => b.id !== Number(id));
  commit();
  return null;
}
