"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { ProjectMockup } from "@/components/portfolio/mockups";
import { Fit } from "@/components/ui/fit";
import { GenerativeCover } from "@/components/ui/generative-cover";
import { Reveal } from "@/components/ui/reveal";
import { isConceptProject, type Project, type ProjectCategory } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "Games",
  "Marketing",
];

/**
 * One portfolio card. The cover tilts in 3D toward the cursor and the product
 * mockup floats above it (translateZ), giving a parallax "lift" on hover.
 */
export function ProjectCard({
  project,
  featured,
}: {
  project: Project;
  featured: boolean;
}) {
  // Pointer position inside the card, from -0.5 to 0.5 on each axis.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn("group min-w-0", featured && "md:col-span-2")}
    >
      {/* The whole card opens the project's own page */}
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.name} — view project`}
        className={cn(
          "grid gap-8 rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/30",
          featured && "lg:grid-cols-[1.5fr_1fr] lg:items-center",
        )}
      >
        <div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className={cn(
              "relative grid place-items-center overflow-hidden rounded-3xl shadow-float",
              featured ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3]",
            )}
          >
            <GenerativeCover
              {...project.cover}
              title={project.name}
              className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {/* Light sheen that follows the tilt */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/20" />
            <div className="absolute inset-0" style={{ transform: "translateZ(60px)" }}>
              <Fit>
                <ProjectMockup kind={project.mockup} />
              </Fit>
            </div>
            <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {project.category} · {project.year}
            </span>
            {isConceptProject(project.slug) && (
              <span className="absolute right-5 top-5 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                Concept project
              </span>
            )}
          </motion.div>
        </div>

        <div className={cn(featured && "lg:pr-6")}>
          <div className="flex items-center gap-3">
            <h3 className="font-display text-2xl font-bold text-night">
              {project.name}
            </h3>
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-paper-soft text-night transition-all duration-300 group-hover:rotate-45 group-hover:bg-night group-hover:text-white"
              aria-hidden
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p
            className={cn(
              "mt-2 font-display font-semibold text-night",
              featured ? "text-2xl lg:text-3xl" : "text-lg",
            )}
          >
            {project.title}
          </p>
          <p className="mt-3 text-night-muted">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="rounded-full border border-paper-line px-3 py-1 text-sm text-night"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-night-muted">
            {project.stack.join(" · ")}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}

/**
 * Portfolio grid. On the homepage it shows a short preview (`limit`, no filters)
 * with a "View all" link; on /work it shows everything with category filters.
 */
export function Work({
  projects,
  limit,
  showFilters = true,
}: {
  projects: Project[];
  limit?: number;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="work" className="bg-white py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-semibold text-brand-red">Featured projects</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
              Products we design, build and ship.
            </h2>
            <p className="mt-5 text-lg text-night-muted">
              From live logistics maps to AI tutors — concept builds and product demos
              that show how we approach real business problems end to end.
            </p>
          </div>

          {/* Category filter — the pill slides between options via layoutId */}
          {showFilters ? (
            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-paper-soft p-1"
            >
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    filter === f
                      ? "text-white"
                      : "text-night-muted hover:text-night",
                  )}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-night"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          ) : (
            <Link
              href="/work"
              className="group flex w-fit items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
            >
              View all projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </Reveal>

        <motion.div
          layout
          className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} featured={i === 0} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
