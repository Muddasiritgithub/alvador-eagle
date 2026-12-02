"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * Signature element: a set of great-circle "flight arcs" traced over a
 * faint globe grid — ties together Eagle (flight), Alvador/Germany
 * (precision routing), and "global clients" (world-spanning delivery).
 * This replaces the generic aurora-blob hero used by most AI-site templates.
 */
function FlightArcs() {
  return (
    <svg
      viewBox="0 0 1200 700"
      className="absolute inset-0 h-full w-full opacity-70"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C6CFF" />
          <stop offset="35%" stopColor="#5B8CFF" />
          <stop offset="65%" stopColor="#33D6C0" />
          <stop offset="100%" stopColor="#C9A24B" />
        </linearGradient>
      </defs>

      {/* faint globe meridians */}
      {[100, 250, 400, 550].map((ry, i) => (
        <ellipse
          key={i}
          cx="600"
          cy="350"
          rx="520"
          ry={ry}
          stroke="#232937"
          strokeWidth="1"
          fill="none"
        />
      ))}

      {/* animated flight arcs */}
      {[
        "M 120 480 Q 600 100 1080 420",
        "M 200 560 Q 600 220 1000 180",
        "M 80 300 Q 600 480 1120 260",
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          className="arc-line"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.8, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-ink-radial">
      <FlightArcs />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start px-6 pt-40 pb-32">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 rounded-full border border-ink-border bg-ink-surface/60 px-4 py-1.5 text-sm text-text-muted"
        >
          Software engineering, headquartered for global delivery
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-text-primary sm:text-7xl"
        >
          We build software
          <br />
          that <span className="bg-arc-gradient bg-clip-text text-transparent">crosses borders.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg text-text-muted"
        >
          Alvador Eagle designs and ships production-grade web, mobile, and AI
          systems for teams in the US, UK, and EU — engineered with the same
          discipline as the platforms we run for institutions today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex items-center gap-4"
        >
          <button className="group flex items-center gap-2 rounded-xl bg-gold px-6 py-3 font-medium text-ink transition-transform hover:scale-[1.02]">
            Start a project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button className="rounded-xl border border-ink-border px-6 py-3 font-medium text-text-primary transition-colors hover:bg-ink-surface">
            View our work
          </button>
        </motion.div>
      </div>
    </section>
  );
}
