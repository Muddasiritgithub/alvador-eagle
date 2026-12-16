import { Contact } from "@/components/sections/contact";
import { Engineering } from "@/components/sections/engineering";
import { Faq } from "@/components/sections/faq";
import { GlobalReach } from "@/components/sections/global-reach";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { Process } from "@/components/sections/process";
import { Solutions } from "@/components/sections/solutions";
import { WhyUs } from "@/components/sections/why-us";
import { Work } from "@/components/sections/work";
import { getProjects } from "@/lib/api";
import { siteConfig } from "@/lib/seo";
import { homeFaqs, services } from "@/lib/site-data";

// Structured data so Google understands who we are and what we offer.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
      logo: `${siteConfig.url}/brand/logo.png`,
      areaServed: ["US", "GB", "EU"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    ...services.map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.description,
      provider: { "@id": `${siteConfig.url}/#organization` },
    })),
    {
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <LogoMarquee />
      <Solutions />
      <Industries />
      <Work projects={projects} limit={4} showFilters={false} />
      <WhyUs />
      <Engineering />
      <GlobalReach />
      <Process />
      <Faq />
      <Contact />
    </main>
  );
}
