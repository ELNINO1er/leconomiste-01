import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { CATEGORIES, COUNTRIES } from "@/lib/reference";

const BASE = "https://leconomiste.example";
const LOCALES = ["fr", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const paths = [
    "",
    ...CATEGORIES.map((c) => `/section/${c.slug}`),
    ...["cotedivoire", "afrique", "monde", "podcasts", "videos"].map((s) => `/section/${s}`),
    ...COUNTRIES.map((c) => `/section/${c.code}`),
    ...ARTICLES.map((a) => `/article/${a.slug}`),
  ];

  for (const locale of LOCALES) {
    const prefix = locale === "fr" ? "" : `/${locale}`;
    for (const p of paths) {
      entries.push({
        url: `${BASE}${prefix}${p || "/"}`,
        lastModified: new Date(),
        changeFrequency: p.startsWith("/article") ? "weekly" : "daily",
        priority: p === "" ? 1 : p.startsWith("/article") ? 0.7 : 0.6,
      });
    }
  }

  return entries;
}
