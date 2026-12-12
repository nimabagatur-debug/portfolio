import type { MetadataRoute } from "next";
import { site, webProjects } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/toolkit/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...webProjects
      .filter((p) => p.toolkit && !p.hidden)
      .map((p) => ({ url: `${site.url}/toolkit/${p.toolkit!.slug}/`, lastModified: now, priority: 0.7 })),
  ];
}
