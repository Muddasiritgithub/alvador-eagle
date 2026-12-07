// Thin client for the Laravel backend (see /backend). Every call goes through
// `apiFetch` so the base URL, JSON headers and error shape live in one place.

import { projects as fallbackProjects, type Project } from "./site-data";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/** Laravel returns validation errors as { message, errors: { field: [msg] } }. */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors: Record<string, string[]> = {}
  ) {
    super(message);
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(body.message ?? "Something went wrong", res.status, body.errors);
  }
  return body as T;
}

/**
 * Portfolio projects for the homepage (runs on the server).
 * Cached for 5 minutes; if the API is down or slow, the site falls back to the
 * bundled list in lib/site-data.ts so the page never renders empty.
 */
export const PROJECTS_CACHE_TAG = "projects";

export async function getProjects(): Promise<Project[]> {
  try {
    const serverApiUrl = process.env.API_URL ?? API_URL; // runs on the server only
    const res = await fetch(`${serverApiUrl}/api/projects`, {
      headers: { Accept: "application/json" },
      // Refreshed every 5 minutes, or instantly when an admin edits a project.
      next: { revalidate: 300, tags: [PROJECTS_CACHE_TAG] },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { data: Project[] };
    return body.data.length > 0 ? body.data : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}

/** One project by slug (uses the same cached list, so no extra API call). */
export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

export type LeadInput = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  service?: string;
  message: string;
  website?: string; // honeypot — always empty for real visitors
};

export function createLead(input: LeadInput) {
  return apiFetch<{ message: string }>("/leads", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
