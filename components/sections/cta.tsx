import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GradientCanvas } from "@/components/ui/gradient-canvas";

/** "Ready to start?" band shown at the end of inner pages. */
export function CtaBand({
  title = "Ready to build something great?",
  body = "Tell us about your idea. You'll get a reply from a senior team member within one business day.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-white px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl">
        <GradientCanvas className="absolute inset-0 h-full w-full" />
        <div className="relative px-8 py-16 sm:px-14 sm:py-20">
          <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-night sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-night/80">{body}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-1.5 rounded-full bg-night px-6 py-3 font-semibold text-white transition-colors hover:bg-night/85"
            >
              Book a discovery call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="rounded-full bg-white/30 px-6 py-3 font-semibold text-night backdrop-blur transition-colors hover:bg-white/50"
            >
              Explore our solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
