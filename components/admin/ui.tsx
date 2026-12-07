// Small building blocks shared by the admin pages.

import { Loader2, MailCheck, MailX } from "lucide-react";
import type { ReactNode } from "react";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/lib/admin/types";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-night">{title}</h1>
        {description && <p className="mt-1 text-night-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: LeadStatus }) {
  const s = LEAD_STATUSES.find((x) => x.value === status);
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold", s?.tone)}>
      {s?.label ?? status}
    </span>
  );
}

/** Shows whether the owner was emailed about a lead. */
export function EmailStatus({ lead, detailed = false }: { lead: Lead; detailed?: boolean }) {
  if (lead.notified_at) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold text-brand-green">
        <MailCheck className="h-3.5 w-3.5" />
        {detailed ? `Email sent · ${new Date(lead.notified_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}` : "Email sent"}
      </span>
    );
  }
  return (
    <span
      title={lead.notification_error ?? "No email was sent for this lead"}
      className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-600"
    >
      <MailX className="h-3.5 w-3.5" />
      {detailed ? `Email not sent${lead.notification_error ? ` — ${lead.notification_error}` : ""}` : "Email failed"}
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-paper-line bg-white", className)}>{children}</div>;
}

export function LoadingState() {
  return (
    <div className="flex items-center justify-center gap-2 py-20 text-night-muted">
      <Loader2 className="h-5 w-5 animate-spin" /> Loading…
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
      {message}
      {onRetry && (
        <button type="button" onClick={onRetry} className="ml-3 font-semibold underline">
          Try again
        </button>
      )}
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  loading,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "danger"; loading?: boolean }) {
  return (
    <button
      {...props}
      disabled={props.disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60",
        variant === "primary" && "bg-night text-white hover:bg-night/85",
        variant === "secondary" && "border border-paper-line bg-white text-night hover:bg-paper-soft",
        variant === "danger" && "text-red-600 hover:bg-red-50",
        className
      )}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
