import { NextResponse, type NextRequest } from "next/server";
import { backendFetch, SESSION_COOKIE } from "@/lib/admin/session";

/** POST /api/admin/logout — revokes the token in Laravel and clears the cookie. */
export async function POST(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token) {
    // Best effort: even if the API is down, the cookie is still removed below.
    await backendFetch("/auth/logout", token, { method: "POST" }).catch(() => null);
  }

  const response = new NextResponse(null, { status: 204 });
  response.cookies.delete(SESSION_COOKIE);
  return response;
}
