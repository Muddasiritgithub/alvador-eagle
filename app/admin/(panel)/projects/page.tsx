"use client";

import { ExternalLink, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/admin/ui";
import { GenerativeCover } from "@/components/ui/generative-cover";
import { adminFetch } from "@/lib/admin/client";
import type { AdminProject } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<AdminProject[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    adminFetch<{ data: AdminProject[] }>("/projects")
      .then((res) => setProjects(res.data))
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(load, [load]);

  const togglePublished = async (p: AdminProject) => {
    try {
      const res = await adminFetch<{ data: AdminProject }>(`/projects/${p.slug}`, {
        method: "PATCH",
        body: JSON.stringify({ is_published: !p.is_published }),
      });
      setProjects((list) => list && list.map((x) => (x.id === p.id ? res.data : x)));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const remove = async (p: AdminProject) => {
    if (!window.confirm(`Delete "${p.name}"? It will be removed from the website.`)) return;
    try {
      await adminFetch(`/projects/${p.slug}`, { method: "DELETE" });
      setProjects((list) => list && list.filter((x) => x.id !== p.id));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Portfolio shown in the “Selected work” section. Changes appear on the website instantly."
        action={
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-full bg-night px-5 py-2.5 text-sm font-semibold text-white hover:bg-night/85"
          >
            <Plus className="h-4 w-4" /> New project
          </Link>
        }
      />

      {error && <ErrorState message={error} onRetry={load} />}
      {!projects && !error && <LoadingState />}

      {projects && projects.length === 0 && (
        <Card className="p-12 text-center text-night-muted">No projects yet — add your first one.</Card>
      )}

      {projects && projects.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.id} className={cn("overflow-hidden", !p.is_published && "opacity-60")}>
              <div className="relative aspect-[16/9]">
                <GenerativeCover {...p.cover} title={p.name} className="h-full w-full" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-night">
                  {p.category} · #{p.sort_order}
                </span>
                {!p.is_published && (
                  <span className="absolute right-3 top-3 rounded-full bg-night px-2.5 py-0.5 text-xs font-semibold text-white">
                    Hidden
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-bold text-night">{p.name}</p>
                <p className="line-clamp-1 text-sm text-night-muted">{p.title}</p>
                <div className="mt-4 flex gap-1">
                  <Link
                    href={`/admin/projects/${p.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-night hover:bg-paper-soft"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Link>
                  {p.is_published && (
                    <a
                      href={`/work/${p.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-night hover:bg-paper-soft"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> View
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => togglePublished(p)}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-night hover:bg-paper-soft"
                  >
                    {p.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {p.is_published ? "Hide" : "Publish"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(p)}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
