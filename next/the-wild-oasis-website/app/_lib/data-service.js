import { notFound } from "next/navigation";
import { addDays, eachDayOfInterval } from "date-fns";
import { cabins, settings } from "./cabins-data";
import { countries } from "./countries";
import { readStore, writeStore } from "./store";

// Same function names and return shapes as the course's Supabase version,
// so every page and component works unchanged. Only the data source moved.

/////////////
// GET

export async function getCabin(id) {
  const cabin = cabins.find((c) => c.id === Number(id));
  if (!cabin) notFound();
  return cabin;
}

export async function getCabinPrice(id) {
  const cabin = cabins.find((c) => c.id === Number(id));
  return cabin ? { regularPrice: cabin.regularPrice, discount: cabin.discount } : null;
}

export async function getCabins() {
  return [...cabins]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ description, ...rest }) => rest);
}

// Guests are uniquely identified by their email address
export async function getGuest(email) {
  const { guest } = readStore();
  return guest && guest.email === email ? guest : null;
}

export async function getBooking(id) {
  const booking = readStore().bookings.find((b) => b.id === Number(id));
  if (!booking) throw new Error("Booking could not get loaded");
  return booking;
}

export async function getBookings(guestId) {
  return readStore()
    .bookings.filter((b) => b.guestId === guestId)
    .map((b) => {
      const cabin = cabins.find((c) => c.id === b.cabinId);
      return { ...b, cabins: { name: cabin?.name, image: cabin?.image } };
    })
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
}

// Other guests' stays: a deterministic pattern per cabin, relative to today,
// so the calendar always shows some booked dates. Plus this visitor's own stays.
function demoStays(cabinId) {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const seed = Number(cabinId);
  return [0, 1, 2].map((i) => {
    const start = addDays(today, 4 + seed * 2 + i * 17);
    return { startDate: start, endDate: addDays(start, 2 + ((seed + i) % 4)) };
  });
}

export async function getBookedDatesByCabinId(cabinId) {
  const own = readStore().bookings.filter((b) => b.cabinId === Number(cabinId));
  return [...demoStays(cabinId), ...own]
    .map((b) => eachDayOfInterval({ start: new Date(b.startDate), end: new Date(b.endDate) }))
    .flat();
}

export async function getSettings() {
  return settings;
}

export async function getCountries() {
  return countries;
}

/////////////
// CREATE

export async function createGuest(newGuest) {
  const store = readStore();
  store.guest = { id: 1, nationality: "", nationalID: "", countryFlag: "", ...newGuest };
  writeStore(store);
  return store.guest;
}
