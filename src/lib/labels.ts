import type { ArticleFormat, CategorySlug, Locale } from "./types";

export const CATEGORY_LABELS: Record<CategorySlug, Record<Locale, string>> = {
  economie: { fr: "Économie", en: "Economy" },
  business: { fr: "Business", en: "Business" },
  finance: { fr: "Finance", en: "Finance" },
  politique: { fr: "Politique", en: "Politics" },
  agriculture: { fr: "Agriculture", en: "Agriculture" },
  technologie: { fr: "Technologie", en: "Technology" },
  sante: { fr: "Santé", en: "Health" },
  culture: { fr: "Culture", en: "Culture" },
  sport: { fr: "Sport", en: "Sport" },
  opinion: { fr: "Opinion", en: "Opinion" },
};

export const FORMAT_LABELS: Record<ArticleFormat, Record<Locale, string>> = {
  article: { fr: "Article", en: "Article" },
  opinion: { fr: "Opinion", en: "Opinion" },
  interview: { fr: "Interview", en: "Interview" },
  enquete: { fr: "Enquête", en: "Investigation" },
  podcast: { fr: "Podcast", en: "Podcast" },
  video: { fr: "Vidéo", en: "Video" },
};

export function categoryLabel(slug: CategorySlug, locale: Locale) {
  return CATEGORY_LABELS[slug][locale];
}

export function formatLabel(format: ArticleFormat, locale: Locale) {
  return FORMAT_LABELS[format][locale];
}

export function readTimeLabel(minutes: number, locale: Locale) {
  return locale === "fr" ? `${minutes} min de lecture` : `${minutes} min read`;
}
