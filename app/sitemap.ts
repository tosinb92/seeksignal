import type { MetadataRoute } from "next";
import guides from "../lib/buyer-guides.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://seek-signal.com";
  const now = new Date();

  return [
    { url: base + "/insights", changeFrequency: "weekly", priority: 0.7 },
    ...guides.map(g => ({ url: base + "/insights/" + g.slug, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: base + "/chatgpt-business-profile", lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: base + "/experiment", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: base + "/login", lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: base + "/signup", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: base + "/privacy", lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: base + "/terms", lastModified: now, changeFrequency: "yearly", priority: 0.2 }
  ];
}
