"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { ProjectMockup } from "@/components/portfolio/mockups";
import { Fit } from "@/components/ui/fit";
import { GenerativeCover } from "@/components/ui/generative-cover";
import { AdminApiError, adminFetch } from "@/lib/admin/client";
import type { AdminProject, FieldErrors } from "@/lib/admin/types";
import type { CoverVariant, MockupKind, ProjectCategory } from "@/lib/site-data";
import { Button, Card } from "./ui";

const CATEGORIES: ProjectCategory[] = ["Web", "Mobile", "AI", "Games", "Marketing"];
const MOCKUPS: { value: MockupKind; label: string }[] = [
  { value: "map", label: "Live map (web)" },
  { value: "finance", label: "Finance dashboard (web)" },
  { value: "chat", label: "AI chat (web)" },
  { value: "inbox", label: "Support inbox (web)" },
  { value: "growth", label: "SEO / ads report (web)" },
  { value: "health", label: "Health app (phone)" },
  { value: "menu", label: "Food ordering (phone)" },
  { value: "game", label: "Arcade game (phone)" },
];
const VARIANTS: CoverVariant[] = ["orbits", "waves", "dots", "bars"];

type FormState = {
  name: string;
  slug: string;
  category: ProjectCategory;
  year: string;
  title: string;
  description: string;
  features: string; // comma-separated in the form, array in the API
  stack: string;
  mockup: MockupKind;
  variant: CoverVariant;
  seed: number;
  palette: [string, string, string];
  is_published: boolean;
  sort_order: number;
};

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const splitList = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

function toForm(p?: AdminProject): FormState {
  return {
    name: p?.name ?? "",
    slug: p?.slug ?? "",
    category: p?.category ?? "Web",
    year: p?.year ?? String(new Date().getFullYear()),
    title: p?.title ?? "",
    description: p?.description ?? "",
    features: p?.features.join(", ") ?? "",
    stack: p?.stack.join(", ") ?? "",
    mockup: p?.mockup ?? "map",
    variant: p?.cover.variant ?? "orbits",
    seed: p?.cover.seed ?? 1,
    palette: p?.cover.palette ?? ["#0B1A33", "#2F7FE8", "#1FA55B"],
    is_published: p?.is_published ?? true,
    sort_order: p?.sort_order ?? 0,
  };
}

function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-night">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-night-muted">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

/** Create / edit a portfolio project, with a live preview of the card artwork. */
export function ProjectForm({ project }: { project?: AdminProject }) {
  const router = useRouter();
  const isEdit = Boolean(project);
  const [form, setForm] = useState<FormState>(() => toForm(project));
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));
  const err = (key: string) => errors[key]?.[0];

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    setMessage(null);

    const payload = {
      name: form.name,
      slug: form.slug,
      category: form.category,
      year: form.year,
      title: form.title,
      description: form.description,
      features: splitList(form.features),
      stack: splitList(form.stack),
      mockup: form.mockup,
      cover: { variant: form.variant, seed: form.seed, palette: form.palette },
      is_published: form.is_published,
      sort_order: form.sort_order,
    };

    try {
      await adminFetch(isEdit ? `/projects/${project!.slug}` : "/projects", {
        method: isEdit ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      router.push("/admin/projects");
      router.refresh();
    } catch (e) {
      if (e instanceof AdminApiError && e.status === 422) {
        setErrors(e.errors);
        setMessage("Please fix the highlighted fields.");
      } else {
        setMessage((e as Error).message);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-8 xl:grid-cols-[1fr_420px] [&>*]:min-w-0">
      <Card className="space-y-5 p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Project name" error={err("name")}>
            <input
              className="admin-input"
              value={form.name}
              onChange={(e) => {
                set("name", e.target.value);
                if (!slugTouched) set("slug", slugify(e.target.value));
              }}
              required
            />
          </Field>
          <Field label="URL slug" error={err("slug")} hint="Lowercase letters, numbers and dashes">
            <input
              className="admin-input font-mono"
              value={form.slug}
              onChange={(e) => {
                setSlugTouched(true);
                set("slug", slugify(e.target.value));
              }}
              required
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Category" error={err("category")}>
            <select className="admin-input" value={form.category} onChange={(e) => set("category", e.target.value as ProjectCategory)}>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Year" error={err("year")}>
            <input className="admin-input" value={form.year} onChange={(e) => set("year", e.target.value)} inputMode="numeric" maxLength={4} required />
          </Field>
          <Field label="Display order" error={err("sort_order")} hint="Lower shows first">
            <input
              type="number"
              min={0}
              className="admin-input"
              value={form.sort_order}
              onChange={(e) => set("sort_order", Number(e.target.value))}
            />
          </Field>
        </div>

        <Field label="Headline" error={err("title")}>
          <input className="admin-input" value={form.title} onChange={(e) => set("title", e.target.value)} required maxLength={160} />
        </Field>
        <Field label="Description" error={err("description")}>
          <textarea
            className="admin-input resize-none"
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            required
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Key features" error={err("features") ?? err("features.0")} hint="Comma-separated, up to 6">
            <input className="admin-input" value={form.features} onChange={(e) => set("features", e.target.value)} />
          </Field>
          <Field label="Tech stack" error={err("stack") ?? err("stack.0")} hint="Comma-separated, up to 8">
            <input className="admin-input" value={form.stack} onChange={(e) => set("stack", e.target.value)} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Product screen" error={err("mockup")}>
            <select className="admin-input" value={form.mockup} onChange={(e) => set("mockup", e.target.value as MockupKind)}>
              {MOCKUPS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Cover pattern" error={err("cover.variant")}>
            <select className="admin-input" value={form.variant} onChange={(e) => set("variant", e.target.value as CoverVariant)}>
              {VARIANTS.map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </Field>
          <Field label="Pattern seed" error={err("cover.seed")} hint="Change for a new variation">
            <input
              type="number"
              min={0}
              className="admin-input"
              value={form.seed}
              onChange={(e) => set("seed", Number(e.target.value))}
            />
          </Field>
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-night">Cover colours (background, main, highlight)</legend>
          <div className="flex gap-3">
            {form.palette.map((c, i) => (
              <input
                key={i}
                type="color"
                value={c}
                aria-label={`Cover colour ${i + 1}`}
                onChange={(e) => {
                  const next = [...form.palette] as FormState["palette"];
                  next[i] = e.target.value.toUpperCase();
                  set("palette", next);
                }}
                className="h-10 w-16 cursor-pointer rounded-lg border border-paper-line bg-white p-1"
              />
            ))}
          </div>
          {err("cover.palette") && <p className="mt-1 text-xs text-red-600">{err("cover.palette")}</p>}
        </fieldset>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) => set("is_published", e.target.checked)}
            className="h-4 w-4 accent-night"
          />
          <span className="text-sm font-medium text-night">Show on the website</span>
        </label>

        {message && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p>}

        <div className="flex justify-end gap-3 border-t border-paper-line pt-5">
          <Button type="button" variant="secondary" onClick={() => router.push("/admin/projects")}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            {isEdit ? "Save changes" : "Create project"}
          </Button>
        </div>
      </Card>

      {/* Live preview of how the card artwork will look on the site */}
      <div className="xl:sticky xl:top-10 xl:self-start">
        <p className="mb-3 text-sm font-medium text-night-muted">Live preview</p>
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl shadow-float">
          <GenerativeCover
            variant={form.variant}
            seed={form.seed}
            palette={form.palette}
            title={form.name || "New project"}
            className="absolute inset-0 h-full w-full"
          />
          <Fit>
            <ProjectMockup kind={form.mockup} />
          </Fit>
          <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            {form.category} · {form.year}
          </span>
        </div>
        <p className="mt-4 font-display text-xl font-bold text-night">{form.name || "Project name"}</p>
        <p className="text-night-muted">{form.title || "Headline"}</p>
      </div>
    </form>
  );
}
