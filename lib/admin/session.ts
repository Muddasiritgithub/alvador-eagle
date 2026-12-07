// Server-only helpers for the admin panel's session.
// The Laravel token lives in an httpOnly cookie, so browser JavaScript can never read it.

import "server-only";

export const SESSION_COOKIE = "ae_admin_token";

/** Laravel base URL as seen from the Next.js server. */
export const BACKEND_URL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const, // never sent on cross-site requests (CSRF protection)
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 days — matches the token expiry in Laravel
};

/** Call the Laravel API with the admin's token. */
export function backendFetch(path: string, token: string | undefined, init: RequestInit = {}) {
  return fetch(`${BACKEND_URL}/api${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
}
