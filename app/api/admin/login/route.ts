import { NextResponse, type NextRequest } from "next/server";
import { backendFetch, SESSION_COOKIE, sessionCookieOptions } from "@/lib/admin/session";

/**
 * POST /api/admin/login — exchanges email + password for a Laravel token
 * and stores it in an httpOnly cookie. The token never reaches the browser's JS.
 */
export async function POST(request: NextRequest) {
  const { email, password } = await request.json().catch(() => ({}));

  let res: Response;
  try {
    res = await backendFetch("/auth/login", undefined, {
      method: "POST",
      body: JSON.stringify({ email, password, device_name: "admin-panel" }),
    });
  } catch {
    return NextResponse.json({ message: "The API server is not reachable. Is Laravel running?" }, { status: 503 });
  }

  const body = await res.json().catch(() => ({}));
  if (!res.ok) return NextResponse.json(body, { status: res.status });

  if (body.user?.role !== "admin") {
    return NextResponse.json({ message: "This account does not have admin access." }, { status: 403 });
  }

  const response = NextResponse.json({ user: body.user });
  response.cookies.set(SESSION_COOKIE, body.token, sessionCookieOptions);
  return response;
}
