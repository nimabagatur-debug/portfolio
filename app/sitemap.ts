import type { MetadataRoute } from "next";
import { simulators, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/simulators/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...simulators
      .filter((s) => s.status === "Live")
      .map((s) => ({ url: `${site.url}/simulators/${s.slug}/`, lastModified: now, priority: 0.7 })),
  ];
}
