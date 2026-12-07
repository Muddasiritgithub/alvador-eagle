"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { services, type ServiceKey } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const loop = { repeat: Infinity, ease: "easeInOut" } as const;

function WebIllo() {
  return (
    <div className="overflow-hidden rounded-xl border border-paper-line bg-white shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-paper-line px-3 py-2">
        {["bg-brand-orange", "bg-brand-amber-soft", "bg-brand-green"].map((c) => (
          <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
        ))}
        <span className="ml-3 h-4 flex-1 rounded bg-paper-soft" />
      </div>
      <div className="grid grid-cols-[1fr_2fr] gap-3 p-4">
        <div className="space-y-2">
          {[70, 90, 55, 80].map((w, i) => (
            <motion.div
              key={i}
              className="h-2.5 rounded bg-paper-line"
              initial={{ width: 0 }}
              whileInView={{ width: `${w}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
            />
          ))}
        </div>
        <div>
          <motion.div
            className="h-20 rounded-lg bg-arc-gradient"
            whileInView={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ ...loop, duration: 8 }}
            style={{ backgroundSize: "200% 200%" }}
          />
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-10 rounded-md bg-paper-soft"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.12 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileIllo() {
  return (
    <div className="mx-auto w-36 rounded-[1.6rem] bg-night p-1.5 shadow-lg">
      <div className="h-48 overflow-hidden rounded-[1.3rem] bg-white p-3">
        <motion.div whileInView={{ y: [0, -96, 0] }} transition={{ ...loop, duration: 7 }} className="space-y-2">
          {["#E8352B", "#FF7A1A", "#1FA55B", "#F5A623", "#2F7FE8", "#E8352B", "#FF7A1A"].map((c, i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg bg-paper-soft p-2">
              <span className="h-6 w-6 shrink-0 rounded-md" style={{ background: c }} />
              <span className="h-2 flex-1 rounded bg-paper-line" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function AiIllo() {
  return (
    <div className="space-y-2.5 text-xs">
      <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-night px-3 py-2 text-white">
        Summarize last week&apos;s support tickets
      </div>
      <div className="flex items-start gap-2">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-red/15 text-brand-red">
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <div className="rounded-2xl rounded-tl-sm border border-paper-line bg-white px-3 py-2 text-night-muted">
          412 tickets · top issue: <b className="text-night">invoice export</b> (31%)
        </div>
      </div>
      <div className="flex items-center gap-1 pl-8">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-brand-red"
            whileInView={{ opacity: [0.2, 1, 0.2] }}
            transition={{ ...loop, duration: 1.2, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}

function CloudIllo() {
  const steps = ["Build", "Test", "Deploy"];
  return (
    <div className="relative flex items-center justify-between px-2">
      <div className="absolute inset-x-8 top-1/2 h-0.5 -translate-y-1/2 bg-paper-line" />
      <motion.div
        className="absolute left-8 top-1/2 h-0.5 -translate-y-1/2 bg-brand-green"
        whileInView={{ width: ["0%", "78%", "78%"] }}
        transition={{ ...loop, duration: 3.5, times: [0, 0.7, 1] }}
      />
      {steps.map((s, i) => (
        <div key={s} className="relative z-10 flex flex-col items-center gap-2">
          <motion.span
            className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white text-xs font-bold"
            whileInView={{
              borderColor: ["#E6EAF1", "#1FA55B", "#1FA55B"],
              color: ["#55607A", "#0F1424", "#0F1424"],
            }}
            transition={{ ...loop, duration: 3.5, times: [0, 0.1 + i * 0.3, 1] }}
          >
            {i + 1}
          </motion.span>
          <span className="text-xs font-medium text-night-muted">{s}</span>
        </div>
      ))}
    </div>
  );
}

function DesignIllo() {
  return (
    <div className="relative h-32">
      <div className="flex gap-2">
        {["#E8352B", "#2F7FE8", "#1FA55B", "#F5A623", "#FF7A1A"].map((c) => (
          <span key={c} className="h-8 w-8 rounded-lg shadow-sm" style={{ background: c }} />
        ))}
      </div>
      <svg viewBox="0 0 200 70" className="absolute bottom-0 left-0 w-full">
        <motion.path
          d="M 10 60 C 60 0, 120 70, 190 15"
          fill="none"
          stroke="#E8352B"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        />
        <circle cx="10" cy="60" r="4" fill="white" stroke="#E8352B" strokeWidth="2" />
        <circle cx="190" cy="15" r="4" fill="white" stroke="#E8352B" strokeWidth="2" />
      </svg>
      <motion.svg
        viewBox="0 0 24 24"
        className="absolute h-5 w-5 drop-shadow"
        whileInView={{ left: ["20%", "70%", "45%", "20%"], top: ["50%", "20%", "70%", "50%"] }}
        transition={{ ...loop, duration: 6 }}
      >
        <path d="M3 2l7 19 2.5-7.5L20 11z" fill="#0F1424" stroke="white" strokeWidth="1.5" />
      </motion.svg>
    </div>
  );
}

function GamesIllo() {
  return (
    <div className="relative h-36 overflow-hidden rounded-xl bg-gradient-to-b from-[#1B2A6B] to-[#2F7FE8]">
      {/* Parallax clouds */}
      {[0, 1].map((i) => (
        <motion.span
          key={i}
          className="absolute h-4 w-14 rounded-full bg-white/30"
          style={{ top: 18 + i * 52 }}
          whileInView={{ x: ["120%", "-60%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 6 + i * 3, delay: i * 1.5 }}
        />
      ))}
      {/* Coins */}
      {[30, 55, 80].map((left, i) => (
        <motion.span
          key={left}
          className="absolute top-1/2 h-3 w-3 rounded-full border-2 border-brand-amber-deep bg-brand-amber-soft"
          style={{ left: `${left}%` }}
          whileInView={{ y: [0, -6, 0] }}
          transition={{ ...loop, duration: 1.2, delay: i * 0.2 }}
        />
      ))}
      {/* Player */}
      <motion.svg
        viewBox="0 0 40 24"
        className="absolute left-[12%] top-[40%] h-7 w-12"
        whileInView={{ y: [0, -14, 4, 0] }}
        transition={{ ...loop, duration: 2.4 }}
      >
        <path d="M2 14 L20 4 L38 12 L24 14 L18 22 L14 15 Z" fill="#E8352B" />
        <circle cx="31" cy="10" r="1.6" fill="white" />
      </motion.svg>
      <div className="absolute left-2 top-2 rounded-md bg-black/30 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
        SCORE 12,480
      </div>
      <div className="absolute right-2 top-2 flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-brand-red" />
        ))}
      </div>
    </div>
  );
}

function SeoIllo() {
  const results = ["competitor-one.com", "your-business.com", "competitor-two.com"];
  return (
    <div className="space-y-2 rounded-xl border border-paper-line bg-white p-3 text-xs">
      <div className="flex items-center gap-2 rounded-full border border-paper-line px-3 py-1.5 text-night-muted">
        <span className="h-3 w-3 rounded-full border-2 border-night-muted" />
        best software company near me
      </div>
      <div className="relative h-[96px]">
        {results.map((r, i) => {
          const ours = i === 1;
          return (
            <motion.div
              key={r}
              className={cn(
                "absolute inset-x-0 flex items-center gap-2 rounded-lg px-2 py-1.5",
                ours ? "z-10 bg-brand-green/10 font-semibold text-night ring-1 ring-brand-green/40" : "text-night-muted"
              )}
              initial={{ top: i * 32 }}
              whileInView={{ top: ours ? 0 : i === 0 ? 32 : 64 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 120, damping: 16 }}
            >
              <span className="w-5 text-right font-mono">#{ours ? 1 : i === 0 ? 2 : 3}</span>
              {r}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function AdsIllo() {
  const bars = [35, 50, 42, 68, 80, 95];
  return (
    <div className="rounded-xl border border-paper-line bg-white p-4">
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-semibold text-night">Campaign ROAS</span>
        <span className="font-semibold text-emerald-600">4.2×</span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-brand-orange to-brand-amber"
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}
          />
        ))}
      </div>
      <div className="mt-3 flex gap-2 text-[10px] font-medium">
        {["Google", "Meta", "TikTok"].map((p) => (
          <span key={p} className="rounded-full bg-paper-soft px-2 py-0.5 text-night-muted">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}

function ContentIllo() {
  const lines = [100, 92, 96, 70, 88, 60];
  return (
    <div className="rounded-xl border border-paper-line bg-white p-4">
      <div className="h-3 w-2/3 rounded bg-night/80" />
      <div className="mt-3 space-y-2">
        {lines.map((w, i) => (
          <motion.div
            key={i}
            className="h-2 rounded bg-paper-line"
            initial={{ width: 0 }}
            whileInView={{ width: `${w}%` }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.25, duration: 0.5, ease: "linear" }}
          />
        ))}
      </div>
      <motion.span
        className="mt-2 inline-block h-3 w-0.5 bg-brand-red"
        whileInView={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 1 }}
      />
    </div>
  );
}

function EcommerceIllo() {
  return (
    <div className="relative flex items-end gap-3">
      {["#E8352B", "#2F7FE8"].map((c, i) => (
        <div key={c} className="flex-1 rounded-xl border border-paper-line bg-white p-2.5">
          <div
            className="h-14 rounded-lg"
            style={{ background: `radial-gradient(circle at 40% 35%, #ffffffaa, ${c})` }}
          />
          <div className="mt-2 h-2 w-3/4 rounded bg-paper-line" />
          <div className="mt-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-night">${i === 0 ? "49" : "79"}</span>
            <span className="rounded-md bg-night px-1.5 py-0.5 text-[9px] font-semibold text-white">Add</span>
          </div>
        </div>
      ))}
      <motion.span
        className="absolute -right-1 -top-3 grid h-7 w-7 place-items-center rounded-full bg-brand-green text-xs font-bold text-white shadow-lg"
        whileInView={{ scale: [1, 1.25, 1] }}
        transition={{ ...loop, duration: 1.6, repeatDelay: 1 }}
      >
        2
      </motion.span>
    </div>
  );
}

const ILLOS: Record<ServiceKey, ReactNode> = {
  web: <WebIllo />,
  mobile: <MobileIllo />,
  games: <GamesIllo />,
  ai: <AiIllo />,
  design: <DesignIllo />,
  seo: <SeoIllo />,
  ads: <AdsIllo />,
  content: <ContentIllo />,
  ecommerce: <EcommerceIllo />,
  cloud: <CloudIllo />,
};

// Bento layout on a 6-column grid: rows of 4+2, 2+2+2, 3+3, 2+2+2.
const SPANS: Record<ServiceKey, string> = {
  web: "lg:col-span-4",
  mobile: "lg:col-span-2",
  games: "lg:col-span-2",
  ai: "lg:col-span-2",
  design: "lg:col-span-2",
  seo: "lg:col-span-3",
  ads: "lg:col-span-3",
  content: "lg:col-span-2",
  ecommerce: "lg:col-span-2",
  cloud: "lg:col-span-2",
};

/** The animated illustration for one service (reused on /services/[slug]). */
export function ServiceIllustration({ service }: { service: ServiceKey }) {
  return <>{ILLOS[service]}</>;
}

function trackPointer(e: MouseEvent<HTMLAnchorElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

/** Services grid. `showAllLink` adds a "View all services" button (used on the homepage). */
export function Services({ showAllLink = false }: { showAllLink?: boolean }) {
  return (
    <section id="services" className="bg-paper-soft py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-semibold text-brand-red">Ten services, one team</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Everything your business needs to build, launch and grow online.
          </h2>
          <p className="mt-5 text-lg text-night-muted">
            Developers, designers, writers and marketers working as one squad — so your
            website, app, game, brand and campaigns all pull in the same direction.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-6 [&>*]:min-w-0">
          {services.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.06} className={SPANS[s.key]}>
              <Link
                href={`/services/${s.slug}`}
                onMouseMove={trackPointer}
                className={cn(
                  "spotlight group flex h-full flex-col justify-between gap-8 rounded-2xl border border-paper-line bg-white p-7",
                  "transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float"
                )}
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-night">{s.title}</h3>
                  <p className="mt-2 text-night-muted">{s.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div>{ILLOS[s.key]}</div>
              </Link>
            </Reveal>
          ))}
        </div>

        {showAllLink && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/services"
              className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
            >
              View all services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
