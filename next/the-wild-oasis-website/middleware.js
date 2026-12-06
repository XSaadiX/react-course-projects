import { NextResponse } from "next/server";

// Protect the guest area: no demo session cookie -> send to /login
export function middleware(request) {
  if (!request.cookies.has("wo-session"))
    return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/account", "/account/:path*"],
};
