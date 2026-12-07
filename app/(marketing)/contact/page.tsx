import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Quote",
  description:
    "Tell us about your website, app, game or marketing project. A senior team member replies within one business day.",
  alternates: { canonical: "/contact" },
};

const FAQS = [
  {
    q: "How soon will you reply?",
    a: "Within one business day. Your message goes straight to a senior team member, not a sales queue.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes. If your idea is confidential, mention it in your message and we'll send an NDA before discussing details.",
  },
  {
    q: "How do you price projects?",
    a: "After a short call we send a fixed-scope proposal split into milestones, so you know the full cost up front and pay as work is delivered.",
  },
  {
    q: "Can you work with clients in my country?",
    a: "Yes. We're remote-first and work with clients worldwide over email, video calls and shared project boards.",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero eyebrow="Contact" title="Let's talk about your project" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}>
        <p className="mt-5 max-w-2xl text-lg text-night/80">
          Share a few details below. No sales pressure — just honest advice and a clear next step.
        </p>
      </PageHero>

      <Contact />

      <section className="bg-paper-soft py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-night">Before you write</h2>
          <div className="mt-8 divide-y divide-paper-line rounded-2xl border border-paper-line bg-white">
            {FAQS.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-night-muted transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-relaxed text-night-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
