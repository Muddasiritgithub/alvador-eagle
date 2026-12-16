import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Solutions — AI Automation, Custom Software, Apps, Design & Marketing",
  description:
    "Ten IT and digital services under one roof: website and app development, games, AI, design, SEO, ads, content writing, e-commerce and hosting.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero eyebrow="Services" title="What we do" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}>
        <p className="mt-5 max-w-2xl text-lg text-night/80">
          From your first website to a full growth engine — pick one service or let one team handle
          everything. Click any service to see exactly what&apos;s included.
        </p>
      </PageHero>
      <Services />
      <Process />
      <CtaBand title="Not sure which service you need?" body="Tell us your goal and budget — we'll recommend the right mix, with no obligation." />
    </main>
  );
}
