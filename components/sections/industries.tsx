import { Building2, HeartPulse, Landmark, ShoppingBag, Truck, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { industries } from "@/lib/site-data";

const ICONS: LucideIcon[] = [Truck, HeartPulse, ShoppingBag, Landmark, Building2];

export function Industries() {
  return (
    <section id="industries" className="bg-white py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-semibold text-brand-red">Industries we serve</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Software shaped around how your industry works.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 [&>*]:min-w-0">
          {industries.map((ind, i) => {
            const Icon = ICONS[i] ?? Building2;
            return (
              <Reveal key={ind.name} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-paper-line bg-paper-soft p-6">
                  <Icon className="h-6 w-6 text-brand-orange" />
                  <h3 className="mt-5 font-display text-lg font-semibold text-night">{ind.name}</h3>
                  <p className="mt-2 text-sm text-night-muted">{ind.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
