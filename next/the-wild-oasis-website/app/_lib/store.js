// Per-visitor "database" kept in an httpOnly cookie.
// Every visitor gets their own guest profile and reservations, so the public demo
// never needs Supabase keys and nobody can see anyone else's data.
import "server-only";
import { cookies } from "next/headers";

const KEY = "wo-store";
const MAX_BOOKINGS = 8;

const empty = () => ({ guest: null, bookings: [], nextId: 1 });

export function readStore() {
  const raw = cookies().get(KEY)?.value;
  if (!raw) return empty();
  try {
    const data = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    return { ...empty(), ...data };
  } catch {
    return empty();
  }
}

export function writeStore(data) {
  const trimmed = { ...data, bookings: data.bookings.slice(-MAX_BOOKINGS) };
  cookies().set(KEY, Buffer.from(JSON.stringify(trimmed)).toString("base64url"), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function clearStore() {
  cookies().delete(KEY);
}
