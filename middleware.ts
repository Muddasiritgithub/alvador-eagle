import { NextResponse, type NextRequest } from "next/server";

// Must match SESSION_COOKIE in lib/admin/session.ts (that file is server-only,
// so the name is repeated here for the edge middleware).
const SESSION_COOKIE = "ae_admin_token";

/**
 * Guards the admin area: no session cookie → login page.
 * The cookie is still verified by Laravel on every API call; this only
 * stops signed-out visitors from seeing empty admin screens.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = request.cookies.has(SESSION_COOKIE);
  const onLogin = pathname === "/admin/login";

  if (!signedIn && !onLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  if (signedIn && onLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
