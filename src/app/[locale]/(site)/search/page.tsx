import { getTranslations, setRequestLocale } from "next-intl/server";
import { Search } from "lucide-react";
import type { Locale } from "@/lib/types";
import { filterArticles } from "@/lib/articles";
import SectionExplorer from "@/components/section/SectionExplorer";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q = "" } = await searchParams;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations();

  const results = filterArticles({ query: q }, l);

  return (
    <div className="container-page py-8 md:py-12">
      <header className="mb-8 border-b-2 border-brand pb-5">
        <span className="kicker flex items-center gap-1.5">
          <Search size={13} /> {t("actions.search")}
        </span>
        <h1 className="mt-1 font-headline text-3xl font-bold tracking-tight text-ink md:text-4xl">
          {q ? `« ${q} »` : t("actions.searchPlaceholder")}
        </h1>
        <p className="mt-3 text-muted">
          {results.length} {t("filters.results")}
        </p>
      </header>

      <SectionExplorer articles={results} locale={l} showCategory />
    </div>
  );
}
