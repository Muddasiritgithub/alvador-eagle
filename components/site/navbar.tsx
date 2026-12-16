"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  CloudCog,
  Gamepad2,
  Globe2,
  Megaphone,
  Menu,
  Palette,
  PenLine,
  Search,
  ShoppingCart,
  Smartphone,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { projects, services, type ServiceKey } from "@/lib/site-data";
import { Logo } from "./logo";

type MenuKey = "services" | "work" | "company";

// Hover opens the mega-menu; clicking goes to the section's own page.
const NAV: { key: MenuKey; label: string; href: string }[] = [
  { key: "services", label: "Services", href: "/services" },
  { key: "work", label: "Work", href: "/work" },
  { key: "company", label: "Company", href: "/about" },
];

const MOBILE_LINKS = [
  { title: "Home", href: "/" },
  { title: "Services", href: "/services" },
  { title: "Our work", href: "/work" },
  { title: "About us", href: "/about" },
  { title: "Contact", href: "/contact" },
];

// Icon + colour for each service in the mega-menu (text comes from lib/site-data.ts).
const SERVICE_ICONS: Record<ServiceKey, { icon: LucideIcon; color: string }> = {
  web: { icon: Globe2, color: "text-brand-blue" },
  mobile: { icon: Smartphone, color: "text-brand-orange" },
  games: { icon: Gamepad2, color: "text-brand-red" },
  ai: { icon: BrainCircuit, color: "text-brand-green" },
  design: { icon: Palette, color: "text-brand-amber-deep" },
  seo: { icon: Search, color: "text-brand-blue" },
  ads: { icon: Megaphone, color: "text-brand-orange" },
  content: { icon: PenLine, color: "text-brand-red" },
  ecommerce: { icon: ShoppingCart, color: "text-brand-green" },
  cloud: { icon: CloudCog, color: "text-brand-amber-deep" },
};

const COMPANY_LINKS = [
  { title: "About us", href: "/about" },
  { title: "How we work", href: "/about#process" },
  { title: "Our work", href: "/work" },
  { title: "Contact", href: "/contact" },
];

function MenuPanel({ menu }: { menu: MenuKey }) {
  if (menu === "services") {
    return (
      <div className="grid w-[580px] grid-cols-2 gap-0.5 p-3">
        {services.map((s) => {
          const { icon: Icon, color } = SERVICE_ICONS[s.key];
          return (
            <Link key={s.key} href={`/services/${s.slug}`} className="group flex gap-3 rounded-lg p-2.5 transition-colors hover:bg-paper-soft">
              <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", color)} />
              <span>
                <span className="block text-sm font-semibold text-night">{s.title}</span>
                <span className="block text-[13px] text-night-muted">{s.short}</span>
              </span>
            </Link>
          );
        })}
        <Link
          href="/services"
          className="col-span-2 mt-1 flex items-center gap-1 border-t border-paper-line px-2.5 pt-3 text-sm font-semibold text-brand-red"
        >
          All services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }
  if (menu === "work") {
    return (
      <div className="w-[420px] p-4">
        {projects.slice(0, 3).map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className="block rounded-lg p-3 transition-colors hover:bg-paper-soft">
            <span className="block text-xs font-medium uppercase tracking-wider text-night-muted">
              {p.category} · {p.year}
            </span>
            <span className="block text-sm font-semibold text-night">{p.name} — {p.title}</span>
          </Link>
        ))}
        <Link href="/work" className="mt-2 flex items-center gap-1 border-t border-paper-line px-3 pt-4 text-sm font-semibold text-brand-red">
          All projects <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }
  return (
    <div className="w-[260px] p-4">
      {COMPANY_LINKS.map((l) => (
        <Link key={l.title} href={l.href} className="block rounded-lg p-3 text-sm font-semibold text-night transition-colors hover:bg-paper-soft">
          {l.title}
        </Link>
      ))}
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [panelX, setPanelX] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close any open menu as soon as the page changes.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = (key: MenuKey, el: HTMLElement) => {
    const navLeft = navRef.current?.getBoundingClientRect().left ?? 0;
    const rect = el.getBoundingClientRect();
    setPanelX(rect.left - navLeft + rect.width / 2);
    setOpen(key);
  };

  const light = scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        light ? "bg-white/85 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Alvador Eagle — home" className={cn("transition-colors", light ? "text-night" : "text-white")}>
          <Logo />
        </Link>

        <nav ref={navRef} className="relative hidden lg:block" onMouseLeave={() => setOpen(null)}>
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onMouseEnter={(e) => openMenu(item.key, e.currentTarget)}
                  onFocus={(e) => openMenu(item.key, e.currentTarget)}
                  aria-expanded={open === item.key}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
                    light ? "text-night hover:text-night-muted" : "text-white/95 hover:text-white/70"
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn("h-3.5 w-3.5 transition-transform", open === item.key && "rotate-180")}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <AnimatePresence>
            {open && (
              <motion.div
                className="absolute top-full pt-3"
                initial={{ opacity: 0, x: panelX, y: 8, rotateX: -12 }}
                animate={{ opacity: 1, x: panelX, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: 8, rotateX: -12 }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                style={{ transformPerspective: 1200 }}
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  className="-translate-x-1/2 overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-black/5"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={open}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <MenuPanel menu={open} />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/work"
            className={cn("text-[15px] font-semibold transition-colors", light ? "text-night" : "text-white")}
          >
            Our work
          </Link>
          <Link
            href="/contact"
            className={cn(
              "group flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors",
              light ? "bg-night text-white hover:bg-night/85" : "bg-white/20 text-white hover:bg-white/30"
            )}
          >
            Book a call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          className={cn("rounded-lg p-2 lg:hidden", light ? "text-night" : "text-white")}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-paper-line bg-white lg:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {MOBILE_LINKS.map((l) => (
                <Link
                  key={l.title}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-3 font-semibold hover:bg-paper-soft",
                    pathname === l.href ? "bg-paper-soft text-brand-red" : "text-night"
                  )}
                >
                  {l.title}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-1 rounded-full bg-night px-4 py-3 font-semibold text-white"
              >
                Book a discovery call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
