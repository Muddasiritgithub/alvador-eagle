import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectMockup } from "@/components/portfolio/mockups";
import { CtaBand } from "@/components/sections/cta";
import { ProjectCard } from "@/components/sections/work";
import { PageHero } from "@/components/site/page-hero";
import { Fit } from "@/components/ui/fit";
import { GenerativeCover } from "@/components/ui/generative-cover";
import { Reveal } from "@/components/ui/reveal";
import { getProject, getProjects } from "@/lib/api";
import { siteConfig } from "@/lib/seo";
import { isConceptProject, services, type MockupKind, type ProjectCategory, type ServiceKey } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

// Services usually involved in each kind of project (links to the service pages).
const SERVICES_BY_CATEGORY: Record<ProjectCategory, ServiceKey[]> = {
  Web: ["web", "design", "cloud"],
  Mobile: ["mobile", "design", "cloud"],
  AI: ["ai", "web", "design"],
  Games: ["games", "design", "ads"],
  Marketing: ["seo", "ads", "content"],
};

const PHONE_MOCKUPS: MockupKind[] = ["health", "menu", "game"];

// Pre-build the known projects; projects added later in the admin panel render on first visit.
export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.title}`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.name} — ${project.title}`, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const all = await getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  const project = all[index];
  if (!project) notFound();

  const platform = PHONE_MOCKUPS.includes(project.mockup) ? "iOS & Android" : "Web (desktop & mobile)";
  const involved = SERVICES_BY_CATEGORY[project.category]
    .map((key) => services.find((s) => s.key === key))
    .filter((s) => s !== undefined);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  // Suggest projects from the same category first, then anything else.
  const others = all.filter((p) => p.slug !== slug);
  const more = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.title}`,
    description: project.description,
    url: `${siteConfig.url}/work/${project.slug}`,
    dateCreated: project.year,
    keywords: [...project.features, ...project.stack].join(", "),
    creator: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow={`${project.category} · ${project.year}${isConceptProject(project.slug) ? " · Concept project" : ""}`}
        title={project.name}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: project.name }]}
      >
        <p className="mt-4 max-w-2xl font-display text-2xl font-semibold text-night/90">{project.title}</p>
      </PageHero>

      {/* Big showcase */}
      <section className="px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl shadow-float sm:aspect-[16/9]">
            <GenerativeCover {...project.cover} title={project.name} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/25" />
            <Fit max={1.3} padding={0.8}>
              <ProjectMockup kind={project.mockup} />
            </Fit>
          </div>
        </Reveal>
      </section>

      {/* Overview + facts */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.6fr_1fr] [&>*]:min-w-0">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-night">About the project</h2>
            <p className="mt-5 text-lg leading-relaxed text-night-muted">{project.description}</p>

            <h3 className="mt-12 font-display text-xl font-semibold text-night">Key features</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.features.map((f, i) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-paper-line p-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-green/10 font-mono text-xs font-bold text-brand-green">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1 font-semibold text-night">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="space-y-6 rounded-3xl bg-paper-soft p-8">
              {[
                ["Category", project.category],
                ["Year", project.year],
                ["Platform", platform],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-night-muted">{k}</dt>
                  <dd className="mt-1 font-semibold text-night">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-sm text-night-muted">Technology</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span key={t} className="rounded-full bg-white px-3 py-1 font-mono text-xs text-night">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Services involved */}
      <section className="bg-paper-soft py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-night">Services behind this project</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {involved.map((s) => (
              <li key={s.key}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-paper-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-float"
                >
                  <Check className="h-5 w-5 text-brand-green" />
                  <span className="mt-4 font-display text-lg font-semibold text-night">{s.title}</span>
                  <span className="mt-1 flex-1 text-sm text-night-muted">{s.short}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-red">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Previous / next */}
      {all.length > 1 && prev && next && (
        <nav aria-label="More projects" className="border-y border-paper-line bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 px-6">
            <Link href={`/work/${prev.slug}`} className="group py-8 pr-4">
              <span className="flex items-center gap-1 text-sm text-night-muted">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Previous
              </span>
              <span className="mt-1 block font-display text-xl font-semibold text-night">{prev.name}</span>
            </Link>
            <Link href={`/work/${next.slug}`} className="group border-l border-paper-line py-8 pl-6 text-right">
              <span className="flex items-center justify-end gap-1 text-sm text-night-muted">
                Next <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block font-display text-xl font-semibold text-night">{next.name}</span>
            </Link>
          </div>
        </nav>
      )}

      {more.length > 0 && (
        <section className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-night">More projects</h2>
              <Link href="/work" className="flex items-center gap-1 font-semibold text-night hover:underline">
                All work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {more.map((p) => (
                <ProjectCard key={p.slug} project={p} featured={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={`Want something like ${project.name}?`} />
    </main>
  );
}
