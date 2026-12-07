// Shapes of the data returned by the Laravel admin API.

import type { Project } from "@/lib/site-data";

export const LEAD_STATUSES = [
  { value: "new", label: "New", tone: "bg-brand-blue/10 text-brand-blue" },
  { value: "contacted", label: "Contacted", tone: "bg-brand-amber/15 text-brand-amber-deep" },
  { value: "qualified", label: "Qualified", tone: "bg-brand-orange/10 text-brand-orange" },
  { value: "proposal_sent", label: "Proposal sent", tone: "bg-purple-500/10 text-purple-600" },
  { value: "won", label: "Won", tone: "bg-brand-green/10 text-brand-green" },
  { value: "lost", label: "Lost", tone: "bg-night/5 text-night-muted" },
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number]["value"];

export type Lead = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string | null;
  service_label: string | null;
  budget: string | null;
  message: string;
  status: LeadStatus;
  source: string;
  notes: string | null;
  created_at: string;
  /** When the "new enquiry" email reached the owner (null = not sent). */
  notified_at: string | null;
  /** Why the email failed, if it did. */
  notification_error: string | null;
};

export type AdminProject = Project & {
  id: number;
  is_published: boolean;
  sort_order: number;
  updated_at: string;
};

export type Paginated<T> = {
  data: T[];
  meta: { current_page: number; last_page: number; total: number; per_page: number };
};

export type Stats = {
  leads: { total: number; last_30_days: number; by_status: Record<LeadStatus, number> };
  projects: { total: number; published: number };
  recent_leads: Lead[];
};

/** Laravel validation errors: { "field": ["message"] } */
export type FieldErrors = Record<string, string[]>;
