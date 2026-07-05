import { NextResponse } from "next/server";

/**
 * Proxy (formerly middleware) — protects routes by checking for the NextAuth
 * session token cookie. Unauthenticated users are redirected to /login.
 */
export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Check for the NextAuth session token cookie
  // NextAuth v4 uses "next-auth.session-token" (http) or "__Secure-next-auth.session-token" (https)
  const token =
    request.cookies.get("next-auth.session-token") ||
    request.cookies.get("__Secure-next-auth.session-token");

  // If no token, redirect to login
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - /login, /signup
     * - /api/auth (NextAuth routes)
     * - /_next (static files, image optimization)
     * - /favicon.ico
     */
    "/((?!login|signup|api/auth|_next/static|_next/image|favicon\\.ico).*)",
  ],
};
