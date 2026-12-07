"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GitBranch, Rocket } from "lucide-react";
import { GradientCanvas } from "@/components/ui/gradient-canvas";

const CHART = [12, 18, 15, 24, 22, 31, 28, 38, 35, 46, 44, 58];

function chartPath(width: number, height: number) {
  const max = Math.max(...CHART);
  const step = width / (CHART.length - 1);
  return CHART.map((v, i) => `${i === 0 ? "M" : "L"} ${(i * step).toFixed(1)} ${(height - (v / max) * height).toFixed(1)}`).join(" ");
}

const ease = [0.21, 0.47, 0.32, 0.98] as const;

/** Code-drawn product mockups — the hero "imagery". */
function HeroVisual() {
  const line = chartPath(320, 110);
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[520px] sm:h-[440px] lg:mx-0">
      {/* Dashboard card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease }}
        className="absolute right-0 top-0 w-[92%] rounded-2xl bg-white p-6 shadow-float ring-1 ring-black/5"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-night-muted">Platform throughput</p>
            <p className="mt-1 font-display text-3xl font-semibold text-night">2.48M</p>
            <p className="text-sm text-night-muted">
              requests / day <span className="font-semibold text-emerald-600">+31.2%</span>
            </p>
          </div>
          <div className="flex gap-1 rounded-full bg-paper-soft p-1 text-xs font-medium">
            <span className="rounded-full bg-white px-2.5 py-1 text-night shadow-sm">30d</span>
            <span className="px-2.5 py-1 text-night-muted">90d</span>
          </div>
        </div>
        <svg viewBox="0 0 320 120" className="mt-6 w-full overflow-visible">
          <defs>
            <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8352B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E8352B" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E8352B" />
              <stop offset="100%" stopColor="#1FA55B" />
            </linearGradient>
          </defs>
          {[0, 40, 80].map((y) => (
            <line key={y} x1="0" x2="320" y1={y + 5} y2={y + 5} stroke="#E6EAF1" strokeDasharray="3 4" />
          ))}
          <motion.path
            d={`${line} L 320 110 L 0 110 Z`}
            fill="url(#heroArea)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          />
          <motion.path
            d={line}
            fill="none"
            stroke="url(#heroLine)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.7, ease: "easeInOut" }}
          />
        </svg>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-paper-line pt-4 text-sm">
          {[
            ["p95 latency", "84ms"],
            ["Error rate", "0.02%"],
            ["Regions", "3"],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-night-muted">{k}</p>
              <p className="font-semibold text-night">{v}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Phone card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55, ease }}
        className="absolute -bottom-4 left-0 w-[180px] sm:w-[210px]"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-[2rem] bg-night p-2 shadow-float"
        >
          <div className="rounded-[1.6rem] bg-white p-4">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-paper-line" />
            <p className="text-xs text-night-muted">Release</p>
            <p className="font-display text-lg font-semibold text-night">v2.4 shipped</p>
            <div className="mt-4 space-y-3">
              {[
                { icon: GitBranch, label: "Merged 14 PRs", tone: "bg-brand-red/10 text-brand-red" },
                { icon: CheckCircle2, label: "412 tests passed", tone: "bg-emerald-500/10 text-emerald-600" },
                { icon: Rocket, label: "Live in 3 regions", tone: "bg-brand-amber/15 text-brand-amber-deep" },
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
              View changelog
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating status chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.8, type: "spring", stiffness: 260, damping: 20 }}
        className="absolute bottom-16 right-2 hidden items-center gap-2 rounded-full sm:flex bg-white px-4 py-2 text-sm font-medium text-night shadow-float ring-1 ring-black/5"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>
        All systems operational
      </motion.div>
    </div>
  );
}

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
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-night">10</span>
            IT services, one dedicated team
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-night sm:text-7xl"
          >
            Build, launch and grow your business online
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-night/80"
          >
            Websites, mobile apps, games, branding, SEO, ads and content — Alvador
            Eagle brings every IT and digital service your business needs under one
            roof, from first idea to thousands of happy customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
            >
              Start a project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/work"
              className="group flex items-center gap-1.5 rounded-full px-4 py-3 font-semibold text-night"
            >
              See our work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
