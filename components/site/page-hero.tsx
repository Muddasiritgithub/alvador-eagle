import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { GradientCanvas } from "@/components/ui/gradient-canvas";

/**
 * Header for inner pages (services, legal...). Same living gradient as the
 * homepage, but shorter, so the transparent navbar stays readable everywhere.
 */
export function PageHero({
  eyebrow,
  title,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  breadcrumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-gradient absolute inset-x-0 top-0 h-[460px] sm:h-[520px]">
        <GradientCanvas className="h-full w-full" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 lg:pt-36">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm font-medium text-white/90">
            {breadcrumbs.map((b, i) => (
              <li key={b.label} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-70" />}
                {b.href ? (
                  <Link href={b.href} className="hover:text-white hover:underline">
                    {b.label}
                  </Link>
                ) : (
                  <span aria-current="page">{b.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="mt-6 font-semibold text-night/80">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-night sm:text-6xl">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
