import Link from "next/link";
import { services } from "@/lib/site-data";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our work", href: "/work" },
      { label: "All services", href: "/services" },
      { label: "How we work", href: "/about#process" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Start a project", href: "/contact" },
      { label: "muddasirbalouch89@gmail.com", href: "mailto:muddasirbalouch89@gmail.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-paper-line bg-paper-soft">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-night" />
          <p className="mt-4 max-w-xs text-sm text-night-muted">
            Websites, apps, games, design, SEO, ads and content — every IT service your business needs, from one team.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-semibold text-night">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-night-muted transition-colors hover:text-night">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-paper-line">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-6 text-sm text-night-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Alvador Eagle. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/privacy" className="hover:text-night">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-night">
              Terms of Use
            </Link>
            {/* Entry to the admin panel (login required; hidden from search engines) */}
            <Link href="/admin" rel="nofollow" className="hover:text-night">
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
