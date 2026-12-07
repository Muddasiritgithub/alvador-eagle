"use client";

import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";

type Token = [text: string, cls?: string];

const K = "text-brand-red";
const S = "text-brand-green";
const F = "text-brand-blue";
const C = "text-text-faint";
const N = "text-brand-amber-soft";

const CODE: Token[][] = [
  [["// routes/api.php — typed, validated, rate-limited", C]],
  [["Route", F], ["::"], ["middleware", F], ["(["], ["'throttle:api'", S], ["])->"], ["group", F], ["("], ["function", K], [" () {"]],
  [["    Route", F], ["::"], ["post", F], ["("], ["'/projects'", S], [", ["], ["ProjectController", N], ["::"], ["class", K], [", "], ["'store'", S], ["]);"]],
  [["});"]],
  [[""]],
  [["// app/Http/Requests/StoreProjectRequest.php", C]],
  [["public function", K], [" "], ["rules", F], ["(): "], ["array", K]],
  [["{"]],
  [["    return", K], [" ["]],
  [["        "], ["'name'", S], ["   => "], ["'required|string|max:120'", S], [","]],
  [["        "], ["'budget'", S], [" => "], ["'nullable|integer|min:1000'", S], [","]],
  [["    ];"]],
  [["}"]],
];

const LOG = [
  ["✓", "Lint, types and 412 tests passed", "text-brand-green"],
  ["✓", "Migrations applied (3 pending → 0)", "text-brand-green"],
  ["→", "Deploying to eu-central, us-east, ap-south", "text-brand-blue"],
  ["✓", "Live in 48s · zero downtime", "text-brand-amber-soft"],
] as const;

const POINTS = [
  "Code review on every pull request, by a senior engineer",
  "Automated tests, preview environments and zero-downtime deploys",
  "You own the repo, the infrastructure and the docs from day one",
];

export function Engineering() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="engineering" className="relative overflow-hidden bg-ink py-28 text-text-primary">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[900px] -translate-x-1/2 rounded-full bg-brand-red/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-2 [&>*]:min-w-0">
        <Reveal>
          <p className="font-semibold text-brand-green">Built by engineers, for the long run</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Engineered like infrastructure, not like a template.
          </h2>
          <p className="mt-5 text-lg text-text-muted">
            Clean architecture, typed APIs and a release pipeline you can trust. The same
            standards we apply to platforms that handle millions of requests a day.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-green/15">
                  <Check className="h-3 w-3 text-brand-green" />
                </span>
                <span className="text-text-primary/90">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div ref={ref} className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-ink-border bg-ink-surface shadow-glass">
            <div className="flex items-center gap-2 border-b border-ink-border px-4 py-3">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-3 w-3 rounded-full bg-ink-border" />
              ))}
              <span className="ml-3 font-mono text-xs text-text-muted">api.php</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
              {CODE.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                >
                  <span className="mr-4 inline-block w-5 select-none text-right text-text-faint">{i + 1}</span>
                  {line.map(([text, cls], j) => (
                    <span key={j} className={cls ?? "text-text-primary"}>
                      {text}
                    </span>
                  ))}
                </motion.div>
              ))}
            </pre>
          </div>

          <div className="rounded-2xl border border-ink-border bg-black/40 p-5 font-mono text-[13px]">
            <p className="text-text-muted">$ git push origin main</p>
            {LOG.map(([mark, text, cls], i) => (
              <motion.p
                key={text}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.45 }}
                className="mt-1.5"
              >
                <span className={cls}>{mark}</span> <span className="text-text-primary/85">{text}</span>
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
