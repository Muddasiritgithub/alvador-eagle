import { ArrowRight, Check, ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/sections/contact";
import { Process } from "@/components/sections/process";
import { ServiceIllustration } from "@/components/sections/services";
import { ProjectCard } from "@/components/sections/work";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getProjects } from "@/lib/api";
import { siteConfig } from "@/lib/seo";
import { serviceDetails } from "@/lib/service-details";
import { services } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

const findService = (slug: string) => services.find((s) => s.slug === slug);

// Pre-render one static page per service at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false; // unknown slugs → 404

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  const detail = serviceDetails[service.key];
  const url = `/services/${service.slug}`;
  return {
    title: detail.metaTitle,
    description: detail.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: detail.metaTitle, description: detail.metaDescription, url },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const detail = serviceDetails[service.key];
  const related = (await getProjects()).filter((p) => detail.related.includes(p.category)).slice(0, 2);
  const others = services.filter((s) => s.key !== service.key);
  const url = `${siteConfig.url}/services/${service.slug}`;

  // Structured data: the service itself, its FAQs and the breadcrumb trail.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: detail.metaDescription,
        url,
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/#services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Services"
        title={service.title}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/#services" }, { label: service.title }]}
      >
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
          <div>
            <p className="font-display text-2xl font-semibold leading-snug text-night">{detail.headline}</p>
            <p className="mt-4 text-lg leading-relaxed text-night/80">{detail.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
              >
                Get a free quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#faq" className="rounded-full px-4 py-3 font-semibold text-night">
                Read the FAQ
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white/90 p-8 shadow-float ring-1 ring-black/5 backdrop-blur">
            <ServiceIllustration service={service.key} />
          </div>
        </div>
      </PageHero>

      {/* What's included */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="font-semibold text-brand-red">What&apos;s included</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-night sm:text-4xl">
              Everything you need, handled by one team.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {detail.deliverables.map((d, i) => (
              <li key={d.title}>
                <Reveal delay={i * 0.05} className="h-full rounded-2xl border border-paper-line p-6">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-green/10">
                    <Check className="h-4 w-4 text-brand-green" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-night">{d.title}</h3>
                  <p className="mt-1.5 text-night-muted">{d.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-night">Tools we use:</span>
            {detail.tools.map((t) => (
              <span key={t} className="rounded-full bg-paper-soft px-3 py-1 font-mono text-xs text-night-muted">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Process />

      {related.length > 0 && (
        <section className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-semibold text-brand-red">Related work</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-night sm:text-4xl">
                  Projects like yours.
                </h2>
              </div>
              <Link href="/#work" className="flex items-center gap-1 font-semibold text-night hover:underline">
                See all work <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} featured={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ — native <details> so it works without JavaScript */}
      <section id="faq" className="bg-paper-soft py-24">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="font-semibold text-brand-red">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-night sm:text-4xl">
              Questions about {service.title.toLowerCase()}
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-paper-line rounded-2xl border border-paper-line bg-white">
            {detail.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-night [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-night-muted transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 leading-relaxed text-night-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact defaultService={service.key} />

      {/* Internal links to every other service (good for visitors and for SEO) */}
      <section className="border-t border-paper-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl font-bold text-night">Explore our other services</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {others.map((s) => (
              <li key={s.key}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-paper-line px-5 py-4 transition-colors hover:border-night/20 hover:bg-paper-soft"
                >
                  <span>
                    <span className="block font-semibold text-night">{s.title}</span>
                    <span className="block text-sm text-night-muted">{s.short}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-night-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
