import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { backendFetch, SESSION_COOKIE } from "@/lib/admin/session";
import { PROJECTS_CACHE_TAG } from "@/lib/api";

type Context = { params: Promise<{ path: string[] }> };

/**
 * Proxy: /api/admin/<anything> → Laravel /api/admin/<anything>
 * Adds the admin's token from the httpOnly cookie, and refreshes the public
 * portfolio cache whenever a project is changed.
 */
async function proxy(request: NextRequest, { params }: Context) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ message: "Not signed in." }, { status: 401 });

  const { path } = await params;
  const target = `/admin/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`;
  const hasBody = !["GET", "HEAD", "DELETE"].includes(request.method);

  let res: Response;
  try {
    res = await backendFetch(target, token, {
      method: request.method,
      body: hasBody ? await request.text() : undefined,
    });
  } catch {
    return NextResponse.json({ message: "The API server is not reachable." }, { status: 503 });
  }

  // Edited, created or deleted a project → homepage & service pages show it right away.
  if (res.ok && request.method !== "GET" && path[0] === "projects") {
    revalidateTag(PROJECTS_CACHE_TAG);
  }

  const response =
    res.status === 204
      ? new NextResponse(null, { status: 204 })
      : new NextResponse(await res.text(), {
          status: res.status,
          headers: { "Content-Type": "application/json" },
        });

  // Token expired or revoked in Laravel → drop the stale cookie.
  if (res.status === 401) response.cookies.delete(SESSION_COOKIE);
  return response;
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };
