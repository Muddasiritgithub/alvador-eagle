"use client";

import { ArrowRight, CalendarDays, FolderKanban, Inbox, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Card, EmailStatus, ErrorState, LoadingState, PageHeader, StatusBadge } from "@/components/admin/ui";
import { adminFetch, formatDate } from "@/lib/admin/client";
import { LEAD_STATUSES, type Stats } from "@/lib/admin/types";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    adminFetch<{ data: Stats }>("/stats")
      .then((res) => setStats(res.data))
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(load, [load]);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!stats) return <LoadingState />;

  const cards = [
    { label: "Total leads", value: stats.leads.total, icon: Inbox, tone: "text-brand-blue bg-brand-blue/10" },
    { label: "Leads (last 30 days)", value: stats.leads.last_30_days, icon: CalendarDays, tone: "text-brand-orange bg-brand-orange/10" },
    { label: "New — awaiting reply", value: stats.leads.by_status.new, icon: Sparkles, tone: "text-brand-red bg-brand-red/10" },
    {
      label: "Published projects",
      value: `${stats.projects.published} / ${stats.projects.total}`,
      icon: FolderKanban,
      tone: "text-brand-green bg-brand-green/10",
    },
  ];

  const total = Math.max(stats.leads.total, 1);

  return (
    <div className="space-y-8">
      <PageHeader title="Dashboard" description="A quick look at enquiries and your portfolio." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <Card key={label} className="p-5">
            <span className={`grid h-9 w-9 place-items-center rounded-lg ${tone}`}>
              <Icon className="h-4 w-4" />
            </span>
            <p className="mt-4 text-sm text-night-muted">{label}</p>
            <p className="font-display text-3xl font-semibold text-night">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <Card className="p-6">
          <h2 className="font-semibold text-night">Pipeline</h2>
          <ul className="mt-5 space-y-4">
            {LEAD_STATUSES.map((s) => {
              const count = stats.leads.by_status[s.value];
              return (
                <li key={s.value}>
                  <div className="flex justify-between text-sm">
                    <span className="text-night">{s.label}</span>
                    <span className="font-semibold text-night">{count}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-paper-soft">
                    <div className="h-full rounded-full bg-arc-gradient" style={{ width: `${(count / total) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-night">Latest enquiries</h2>
            <Link href="/admin/leads" className="flex items-center gap-1 text-sm font-semibold text-brand-blue hover:underline">
              All leads <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {stats.recent_leads.length === 0 ? (
            <p className="mt-6 text-sm text-night-muted">No enquiries yet. They will appear here as soon as someone uses the contact form.</p>
          ) : (
            <ul className="mt-4 divide-y divide-paper-line">
              {stats.recent_leads.map((lead) => (
                <li key={lead.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-night">
                      {lead.name}
                      {lead.company && <span className="font-normal text-night-muted"> · {lead.company}</span>}
                    </p>
                    <p className="text-xs text-night-muted">
                      {lead.service_label ?? "No service selected"} · {formatDate(lead.created_at)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <StatusBadge status={lead.status} />
                    <EmailStatus lead={lead} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
