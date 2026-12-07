// Browser-side helper for admin pages. Calls our own Next.js proxy
// (/api/admin/...), which attaches the token from the httpOnly cookie.

import type { FieldErrors } from "./types";

export class AdminApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors: FieldErrors = {}
  ) {
    super(message);
  }
}

export async function adminFetch<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api/admin${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", Accept: "application/json", ...init.headers },
  });

  // Session expired → back to the login screen.
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new AdminApiError("Session expired", 401);
  }

  if (res.status === 204) return undefined as T;

  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new AdminApiError(body.message ?? "Request failed", res.status, body.errors);
  return body as T;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
