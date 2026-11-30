import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/carta/`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/#ritual`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/#ubicacion`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
