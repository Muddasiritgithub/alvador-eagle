import { Compass, Handshake, KeyRound, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta";
import { GlobalReach } from "@/components/sections/global-reach";
import { Process } from "@/components/sections/process";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Alvador Eagle is a remote-first digital studio: developers, designers, writers and marketers building and growing products for clients worldwide.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Compass,
    title: "Clarity first",
    body: "Plain-language proposals, fixed milestones and weekly demos. You always know what's done and what's next.",
    tone: "text-brand-blue bg-brand-blue/10",
  },
  {
    icon: Sparkles,
    title: "Craft in every detail",
    body: "Fast pages, smooth animations, clean code and copy that reads well. Small details are what clients notice.",
    tone: "text-brand-red bg-brand-red/10",
  },
  {
    icon: KeyRound,
    title: "You own everything",
    body: "Code, designs, accounts and content belong to you from day one. No lock-in, ever.",
    tone: "text-brand-amber-deep bg-brand-amber/15",
  },
  {
    icon: Handshake,
    title: "Partners, not vendors",
    body: "We think about your business goals, not just the task list — and we stay with you after launch.",
    tone: "text-brand-green bg-brand-green/10",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="About us" title="One team for everything you build online" breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}>
        <p className="mt-5 max-w-2xl text-lg text-night/80">
          Alvador Eagle is a remote-first digital studio. Developers, designers, writers and marketers
          work side by side, so your website, app, game, brand and campaigns are planned together —
          not stitched together from five different agencies.
        </p>
      </PageHero>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 [&>*]:min-w-0">
          <Reveal>
            <p className="font-semibold text-brand-red">Our story</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-night sm:text-4xl">
              Why we started Alvador Eagle
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-night-muted">
            <p>
              Too many businesses hire one company for their website, another for their app, a freelancer
              for the logo and an agency for ads — and then spend months getting them to talk to each
              other.
            </p>
            <p>
              We built Alvador Eagle to fix that. Like an eagle that sees the whole landscape, we look at
              your entire digital presence at once, then build each piece so it works with the others:
              the same brand, the same data, the same goals.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-soft py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="font-semibold text-brand-red">What we believe</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-night sm:text-4xl">
              How we treat every client
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {VALUES.map(({ icon: Icon, title, body, tone }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.06} className="h-full rounded-2xl border border-paper-line bg-white p-7">
                  <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-night">{title}</h3>
                  <p className="mt-2 text-night-muted">{body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <GlobalReach />
      <CtaBand />
    </main>
  );
}
