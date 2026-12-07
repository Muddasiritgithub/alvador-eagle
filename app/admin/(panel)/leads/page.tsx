"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Mail, Search, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button, Card, EmailStatus, ErrorState, LoadingState, PageHeader, StatusBadge } from "@/components/admin/ui";
import { adminFetch, formatDate } from "@/lib/admin/client";
import { LEAD_STATUSES, type Lead, type LeadStatus, type Paginated } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

/** Side panel: full enquiry, status change, internal notes, delete. */
function LeadDrawer({
  lead,
  onClose,
  onSaved,
  onDeleted,
}: {
  lead: Lead;
  onClose: () => void;
  onSaved: (lead: Lead) => void;
  onDeleted: () => void;
}) {
  const [status, setStatus] = useState<LeadStatus>(lead.status);
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dirty = status !== lead.status || notes !== (lead.notes ?? "");

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await adminFetch<{ data: Lead }>(`/leads/${lead.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status, notes: notes || null }),
      });
      onSaved(res.data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Delete the enquiry from ${lead.name}? This cannot be undone.`)) return;
    try {
      await adminFetch(`/leads/${lead.id}`, { method: "DELETE" });
      onDeleted();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-40 bg-night/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.aside
        role="dialog"
        aria-label={`Lead from ${lead.name}`}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-white shadow-2xl"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <div className="flex items-start justify-between border-b border-paper-line p-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-night">{lead.name}</h2>
            <p className="text-sm text-night-muted">Received {formatDate(lead.created_at)}</p>
            <div className="mt-2">
              <EmailStatus lead={lead} detailed />
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 hover:bg-paper-soft">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <dl className="grid grid-cols-2 gap-4 text-sm">
            {[
              ["Email", lead.email],
              ["Company", lead.company ?? "—"],
              ["Service", lead.service_label ?? "—"],
              ["Budget", lead.budget ?? "—"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-night-muted">{k}</dt>
                <dd className="mt-0.5 break-words font-medium text-night">{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="text-sm text-night-muted">Message</p>
            <p className="mt-1 whitespace-pre-line rounded-xl bg-paper-soft p-4 text-sm leading-relaxed text-night">
              {lead.message}
            </p>
          </div>

          <a
            href={`mailto:${lead.email}?subject=${encodeURIComponent("Re: your enquiry to Alvador Eagle")}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
          >
            <Mail className="h-4 w-4" /> Reply by email
          </a>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-night">Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value as LeadStatus)} className="admin-input">
              {LEAD_STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-night">Internal notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              placeholder="Only visible to admins — call notes, next steps…"
              className="admin-input resize-none"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>

        <div className="flex items-center justify-between border-t border-paper-line p-4">
          <Button variant="danger" onClick={remove}>
            <Trash2 className="h-4 w-4" /> Delete
          </Button>
          <Button onClick={save} loading={saving} disabled={!dirty}>
            Save changes
          </Button>
        </div>
      </motion.aside>
    </>
  );
}

export default function AdminLeadsPage() {
  const [status, setStatus] = useState<LeadStatus | "">("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState(""); // debounced copy of `search`
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Paginated<Lead> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<Lead | null>(null);

  // Wait 300ms after typing stops before searching.
  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(() => {
    setError(null);
    const params = new URLSearchParams({ page: String(page), per_page: "20" });
    if (status) params.set("status", status);
    if (query) params.set("search", query);
    adminFetch<Paginated<Lead>>(`/leads?${params}`)
      .then(setResult)
      .catch((e: Error) => setError(e.message));
  }, [page, status, query]);

  useEffect(load, [load]);

  const replaceLead = (lead: Lead) => {
    setResult((r) => r && { ...r, data: r.data.map((l) => (l.id === lead.id ? lead : l)) });
    setOpen(null);
  };

  // Reload after a delete so totals and pagination stay correct.
  const removeLead = () => {
    setOpen(null);
    load();
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Leads" description="Every enquiry from the website contact form." />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-full bg-white p-1 ring-1 ring-paper-line">
          {[{ value: "" as const, label: "All" }, ...LEAD_STATUSES].map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => {
                setStatus(s.value);
                setPage(1);
              }}
              className={cn(
                "whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors",
                status === s.value ? "bg-night text-white" : "text-night-muted hover:text-night"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-night-muted" />
          <span className="sr-only">Search leads</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company"
            className="admin-input pl-9"
          />
        </label>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : !result ? (
        <LoadingState />
      ) : result.data.length === 0 ? (
        <Card className="p-12 text-center text-night-muted">No leads match these filters.</Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-paper-line bg-paper-soft text-xs uppercase tracking-wider text-night-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Service</th>
                  <th className="px-5 py-3 font-semibold">Budget</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-line">
                {result.data.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setOpen(lead)}
                    onKeyDown={(e) => e.key === "Enter" && setOpen(lead)}
                    tabIndex={0}
                    className="cursor-pointer transition-colors hover:bg-paper-soft focus:bg-paper-soft focus:outline-none"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-night">{lead.name}</p>
                      <p className="text-night-muted">{lead.company ?? lead.email}</p>
                    </td>
                    <td className="px-5 py-4 text-night">{lead.service_label ?? "—"}</td>
                    <td className="px-5 py-4 text-night">{lead.budget ?? "—"}</td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <StatusBadge status={lead.status} />
                        <EmailStatus lead={lead} />
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-night-muted">{formatDate(lead.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-paper-line px-5 py-3 text-sm text-night-muted">
            <span>
              Page {result.meta.current_page} of {result.meta.last_page} · {result.meta.total} leads
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                aria-label="Previous page"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg p-1.5 hover:bg-paper-soft disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next page"
                disabled={page >= result.meta.last_page}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg p-1.5 hover:bg-paper-soft disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Card>
      )}

      <AnimatePresence>
        {open && (
          <LeadDrawer key={open.id} lead={open} onClose={() => setOpen(null)} onSaved={replaceLead} onDeleted={removeLead} />
        )}
      </AnimatePresence>
    </div>
  );
}
