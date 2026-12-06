// Demo authentication: a signed-in "session" is a small httpOnly cookie.
// The course version used NextAuth + Google; this keeps the same `auth()` shape
// (session.user.{name,email,image,guestId}) so pages didn't need to change,
// and needs no OAuth secrets to deploy.
import "server-only";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "wo-session";

export async function auth() {
  // Read cookies outside try/catch so Next can mark these routes as dynamic
  const raw = cookies().get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    const user = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    return { user: { ...user, guestId: 1 } };
  } catch {
    return null;
  }
}

export function startSession(user) {
  cookies().set(SESSION_COOKIE, Buffer.from(JSON.stringify(user)).toString("base64url"), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function endSession() {
  cookies().delete(SESSION_COOKIE);
}
