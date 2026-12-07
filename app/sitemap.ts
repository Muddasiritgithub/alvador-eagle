import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/api";
import { siteConfig } from "@/lib/seo";
import { services } from "@/lib/site-data";

// Served at /sitemap.xml. Every public page should be listed here.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  const projects = await getProjects();

  return [
    page("", 1, "weekly"),
    page("/services", 0.9, "monthly"),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8, "monthly")),
    page("/work", 0.8, "weekly"),
    ...projects.map((p) => page(`/work/${p.slug}`, 0.6, "monthly")),
    page("/about", 0.6, "monthly"),
    page("/contact", 0.7, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
