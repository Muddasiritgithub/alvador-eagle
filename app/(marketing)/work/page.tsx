import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta";
import { Work } from "@/components/sections/work";
import { PageHero } from "@/components/site/page-hero";
import { getProjects } from "@/lib/api";

export const metadata: Metadata = {
  title: "Our Work — Portfolio",
  description:
    "Websites, mobile apps, games, AI tools and marketing campaigns designed and built by Alvador Eagle.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <main>
      <PageHero eyebrow="Portfolio" title="Our work" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}>
        <p className="mt-5 max-w-2xl text-lg text-night/80">
          Websites, apps, games, AI tools and growth campaigns. Open any project to see what we built,
          the features that matter and the technology behind it.
        </p>
      </PageHero>
      <Work projects={projects} />
      <CtaBand title="Have a project like these in mind?" />
    </main>
  );
}
