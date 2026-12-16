import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { homeFaqs } from "@/lib/site-data";

export function Faq() {
  return (
    <section id="faq" className="bg-white py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
        <Reveal>
          <p className="font-semibold text-brand-red">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Questions clients ask before we start.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="divide-y divide-paper-line border-y border-paper-line">
            {homeFaqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-night">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-night-muted transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-night-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
