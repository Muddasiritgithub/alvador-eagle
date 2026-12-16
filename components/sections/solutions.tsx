import { ArrowRight, Bot, Code2, PenTool, TrendingUp, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { serviceGroups, services } from "@/lib/site-data";

const ICONS: LucideIcon[] = [Code2, Bot, PenTool, TrendingUp];

/** Homepage "Business solutions": the 10 services grouped into 4 areas. */
export function Solutions() {
  return (
    <section id="solutions" className="bg-paper-soft py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-semibold text-brand-red">Business solutions</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Four ways we help businesses move faster.
          </h2>
          <p className="mt-5 text-lg text-night-muted">
            Engineers, designers and marketers working as one team — from the software
            that runs your operations to the campaigns that bring in customers.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
          {serviceGroups.map((g, i) => {
            const Icon = ICONS[i] ?? Code2;
            return (
              <Reveal key={g.title} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-paper-line bg-white p-7 transition-shadow duration-300 hover:shadow-float">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-orange/10 text-brand-orange">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-sm text-night-muted">{g.number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-night">{g.title}</h3>
                  <p className="mt-2 text-night-muted">{g.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {g.services.map((key) => {
                      const s = services.find((x) => x.key === key);
                      if (!s) return null;
                      return (
                        <li key={key}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="group inline-flex items-center gap-1 rounded-full border border-paper-line px-3 py-1 text-sm text-night transition-colors hover:border-night"
                          >
                            {s.title}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
          >
            Explore our solutions
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
