"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { process } from "@/lib/site-data";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  // Progress line fills as the section scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" className="bg-paper-soft py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-semibold text-brand-red">How we work</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Discover → Design → Develop → Deploy → Support.
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-0 right-0 top-5 hidden h-0.5 bg-paper-line md:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-arc-gradient" />
          </div>

          <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
            {process.map((p, i) => (
              <motion.li
                key={p.step}
                className="relative"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-paper-line bg-white font-mono text-sm font-medium text-night shadow-sm">
                    {p.step}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-night">{p.title}</h3>
                  <p className="mt-2 text-night-muted">{p.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
