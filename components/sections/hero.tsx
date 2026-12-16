"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, GitBranch, Rocket } from "lucide-react";
import { GradientCanvas } from "@/components/ui/gradient-canvas";
import { siteConfig } from "@/lib/seo";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const ROADMAP = [
  { step: "Discover", note: "Goals, users & scope agreed", done: true },
  { step: "Design", note: "Clickable prototype approved", done: true },
  { step: "Develop", note: "Weekly demo on your staging link", done: false },
  { step: "Deploy", note: "Launch on your own infrastructure", done: false },
  { step: "Support", note: "Monitoring, updates & fixes", done: false },
];

/** Code-drawn product mockups — the hero "imagery". Illustrates how we work, no invented metrics. */
function HeroVisual() {
  return (
    <div className="relative mx-auto h-[660px] w-full max-w-[520px] sm:h-[640px] lg:mx-0">
      {/* Project roadmap card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease }}
        className="absolute right-0 top-0 w-[92%] rounded-2xl bg-white p-6 shadow-float ring-1 ring-black/5"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-night-muted">Your project</p>
            <p className="mt-1 font-display text-2xl font-semibold text-night">From idea to launch</p>
          </div>
          <span className="rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold text-brand-orange">
            In progress
          </span>
        </div>
        <ol className="mt-6 space-y-3.5">
          {ROADMAP.map(({ step, note, done }, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="flex items-center gap-3"
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                  done ? "bg-emerald-500/10 text-emerald-600" : i === 2 ? "bg-brand-orange text-white" : "bg-paper-soft text-night-muted"
                }`}
              >
                {done ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-night">{step}</p>
                <p className="truncate text-xs text-night-muted">{note}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </motion.div>

      {/* Phone card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease }}
        className="absolute -bottom-10 left-0 w-[180px] sm:w-[210px]"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-[2rem] bg-night p-2 shadow-float"
        >
          <div className="rounded-[1.6rem] bg-white p-4">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-paper-line" />
            <p className="text-xs text-night-muted">This week</p>
            <p className="font-display text-lg font-semibold text-night">Demo ready</p>
            <div className="mt-4 space-y-3">
              {[
                { icon: GitBranch, label: "Code in your repo", tone: "bg-brand-red/10 text-brand-red" },
                { icon: CheckCircle2, label: "Tests & review done", tone: "bg-emerald-500/10 text-emerald-600" },
                { icon: Rocket, label: "Staging link shared", tone: "bg-brand-amber/15 text-brand-amber-deep" },
              ].map(({ icon: Icon, label, tone }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.25 }}
                  className="flex items-center gap-2.5"
                >
                  <span className={`grid h-7 w-7 place-items-center rounded-lg ${tone}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-medium text-night">{label}</span>
                </motion.div>
              ))}
            </div>
            <div className="mt-5 h-9 rounded-xl bg-night text-center text-xs font-semibold leading-9 text-white">
              Open preview
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const PILLS = ["AI Automation", "Custom SaaS", "Web & Mobile Apps", "CRM & ERP"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-gradient absolute inset-x-0 top-0 h-[640px] sm:h-[760px]">
        <GradientCanvas className="h-full w-full" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-36 lg:grid-cols-[1.05fr_1fr] lg:pt-44 [&>*]:min-w-0">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/25 px-3 py-1 text-sm font-medium text-white backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-white" />
            AI &amp; custom software company
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-night sm:text-7xl"
          >
            We build intelligent software that moves businesses forward.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-night/80"
          >
            Custom SaaS platforms, AI-powered automation and enterprise-grade
            applications designed to simplify operations and accelerate growth.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {PILLS.map((p) => (
              <li key={p} className="rounded-full bg-white/60 px-3 py-1 text-sm font-medium text-night backdrop-blur">
                {p}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={siteConfig.bookingUrl || "/contact"}
              {...(siteConfig.bookingUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
            >
              Book a discovery call
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <Link
              href="/services"
              className="group flex items-center gap-1.5 rounded-full px-4 py-3 font-semibold text-night"
            >
              Explore our solutions
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
