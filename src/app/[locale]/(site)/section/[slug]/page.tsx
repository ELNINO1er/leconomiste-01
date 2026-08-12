import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Article, CategorySlug, Locale } from "@/lib/types";
import {
  getByCategory,
  getByRegion,
  getByFormat,
  getByCountry,
} from "@/lib/articles";
import { CATEGORIES, getCountry } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import SectionExplorer from "@/components/section/SectionExplorer";

const REGIONS = ["cotedivoire", "afrique", "monde"] as const;
const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as string[];

interface Resolved {
  title: string;
  subtitle: string;
  articles: Article[];
  showCategory: boolean;
}

async function resolve(slug: string, locale: Locale): Promise<Resolved | null> {
  const t = await getTranslations();

  if ((REGIONS as readonly string[]).includes(slug)) {
    return {
      title: t(`nav.${slug}`),
      subtitle: t("meta.defaultDescription"),
      articles: getByRegion(slug as (typeof REGIONS)[number]),
      showCategory: true,
    };
  }
  if (slug === "podcasts" || slug === "videos") {
    const fmt = slug === "podcasts" ? "podcast" : "video";
    return {
      title: t(`sections.${slug}`),
      subtitle: t("meta.defaultDescription"),
      articles: getByFormat(fmt),
      showCategory: true,
    };
  }
  const country = getCountry(slug.toUpperCase());
  if (country) {
    return {
      title: `${country.flag} ${country.name[locale]}`,
      subtitle: t("meta.defaultDescription"),
      articles: getByCountry(country.code),
      showCategory: true,
    };
  }
  if (CATEGORY_SLUGS.includes(slug)) {
    return {
      title: categoryLabel(slug as CategorySlug, locale),
      subtitle: t("meta.defaultDescription"),
      articles: getByCategory(slug as CategorySlug),
      showCategory: false,
    };
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolved = await resolve(slug, locale as Locale);
  if (!resolved) return {};
  return {
    title: resolved.title,
    description: resolved.subtitle,
    alternates: { canonical: `/section/${slug}` },
  };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const resolved = await resolve(slug, l);
  if (!resolved) notFound();

  return (
    <div className="container-page py-8 md:py-12">
      <header className="mb-8 border-b-2 border-brand pb-5">
        <span className="kicker">L&rsquo;Économiste</span>
        <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-ink md:text-5xl">
          {resolved.title}
        </h1>
        <p className="mt-3 max-w-2xl text-muted">{resolved.subtitle}</p>
      </header>

      <SectionExplorer
        articles={resolved.articles}
        locale={l}
        showCategory={resolved.showCategory}
      />
    </div>
  );
}
