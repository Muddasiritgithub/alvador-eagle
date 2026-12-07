import type { ReactNode } from "react";
import { PageHero } from "./page-hero";

/** Shared layout for Privacy Policy, Terms, etc. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main>
      <PageHero title={title} breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}>
        <p className="mt-4 text-night/75">Last updated: {updated}</p>
      </PageHero>
      <article
        className={[
          "mx-auto max-w-3xl px-6 pb-28 text-night-muted",
          // Simple typography for long-form text
          "[&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-night",
          "[&_p]:mt-4 [&_p]:leading-relaxed",
          "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
          "[&_a]:font-medium [&_a]:text-brand-red [&_a]:underline-offset-2 hover:[&_a]:underline",
          "[&_strong]:text-night",
        ].join(" ")}
      >
        {children}
      </article>
    </main>
  );
}
