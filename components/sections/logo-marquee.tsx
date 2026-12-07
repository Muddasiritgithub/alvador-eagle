import { techStack } from "@/lib/site-data";
import { cn } from "@/lib/utils";

// Alternate typographic treatments so the scrolling row has rhythm.
const STYLES = [
  "font-display font-bold tracking-tight",
  "font-mono uppercase tracking-[0.15em] text-base",
  "font-display font-semibold",
  "font-body font-black uppercase tracking-tight",
];

/** Infinite scrolling strip of the technologies we build with. */
export function LogoMarquee() {
  // The list is rendered twice so the -50% keyframe loops seamlessly.
  const row = [...techStack, ...techStack];
  return (
    <section aria-label="Technologies we use" className="border-y border-paper-line bg-white py-10">
      <p className="mb-8 text-center text-sm font-medium text-night-muted">
        The modern, proven stack behind every product we ship
      </p>
      <div className="mask-fade-x overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-16 hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= techStack.length}
              className={cn(
                "whitespace-nowrap text-xl text-night/40 transition-colors hover:text-night",
                STYLES[i % STYLES.length]
              )}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
