import { Globe2, LifeBuoy, MessagesSquare, ShieldCheck, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/seo";
import { trustPoints } from "@/lib/site-data";

const ICONS: LucideIcon[] = [ShieldCheck, Globe2, MessagesSquare, LifeBuoy];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-paper-soft py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-semibold text-brand-red">Why {siteConfig.name}</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Why businesses choose {siteConfig.name}.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {trustPoints.map((t, i) => {
            const Icon = ICONS[i] ?? ShieldCheck;
            return (
              <Reveal key={t.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-paper-line bg-white p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-night text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-night">{t.title}</h3>
                  <p className="mt-2 text-night-muted">{t.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
