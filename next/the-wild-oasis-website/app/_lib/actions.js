"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, endSession, startSession } from "./auth";
import { createGuest, getBookings, getGuest } from "./data-service";
import { readStore, writeStore, clearStore } from "./store";

function avatarFor(name) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect width='64' height='64' rx='32' fill='#C69963'/><text x='32' y='41' font-family='sans-serif' font-size='24' font-weight='700' text-anchor='middle' fill='#141C24'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export async function updateGuest(formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");

  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalID))
    throw new Error("Please provide a valid national ID");

  const store = readStore();
  store.guest = { ...store.guest, nationality, countryFlag, nationalID };
  writeStore(store);

  revalidatePath("/account/profile");
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const store = readStore();
  const newBooking = {
    ...bookingData,
    id: store.nextId,
    created_at: new Date().toISOString(),
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: String(formData.get("observations") ?? "").slice(0, 280),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };
  store.bookings.push(newBooking);
  store.nextId += 1;
  writeStore(store);

  revalidatePath(`/cabins/${bookingData.cabinId}`);
  redirect("/cabins/thankyou");
}

export async function deleteBooking(bookingId) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const guestBookings = await getBookings(session.user.guestId);
  if (!guestBookings.some((b) => b.id === bookingId))
    throw new Error("You are not allowed to delete this booking");

  const store = readStore();
  store.bookings = store.bookings.filter((b) => b.id !== bookingId);
  writeStore(store);

  revalidatePath("/account/reservations");
}

export async function updateBooking(formData) {
  const bookingId = Number(formData.get("bookingId"));

  // 1) Authentication
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  // 2) Authorization
  const guestBookings = await getBookings(session.user.guestId);
  if (!guestBookings.some((b) => b.id === bookingId))
    throw new Error("You are not allowed to update this booking");

  // 3) Building update data + 4) Mutation
  const store = readStore();
  store.bookings = store.bookings.map((b) =>
    b.id === bookingId
      ? {
          ...b,
          numGuests: Number(formData.get("numGuests")),
          observations: String(formData.get("observations") ?? "").slice(0, 280),
        }
      : b
  );
  writeStore(store);

  // 6) Revalidation
  revalidatePath(`/account/reservations/edit/${bookingId}`);
  revalidatePath("/account/reservations");

  // 7) Redirecting
  redirect("/account/reservations");
}

export async function signInAction(formData) {
  const name = String(formData.get("fullName") || "Saadi Shamallakh").trim().slice(0, 40) || "Guest";
  const email = `${name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "") || "guest"}@wildoasis.demo`;

  startSession({ name, email, image: avatarFor(name) });

  // Same idea as the NextAuth signIn callback: create the guest on first sign-in
  const existing = await getGuest(email);
  if (!existing) await createGuest({ email, fullName: name });

  redirect("/account");
}

export async function signOutAction() {
  endSession();
  redirect("/");
}

export async function resetDemoAction() {
  clearStore();
  endSession();
  redirect("/");
}
