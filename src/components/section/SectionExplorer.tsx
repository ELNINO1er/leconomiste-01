"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
import type { Article, Locale } from "@/lib/types";
import { CATEGORIES, COUNTRIES, AUTHORS } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import ArticleCard from "@/components/ui/ArticleCard";
import AdSlot from "@/components/ui/AdSlot";

const PAGE = 9;

export default function SectionExplorer({
  articles,
  locale,
  showCategory = true,
}: {
  articles: Article[];
  locale: Locale;
  showCategory?: boolean;
}) {
  const t = useTranslations();
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "popular">("newest");
  const [visible, setVisible] = useState(PAGE);

  const filtered = useMemo(() => {
    let list = [...articles];
    if (country) list = list.filter((a) => a.countries.includes(country));
    if (category) list = list.filter((a) => a.category === category);
    if (author) list = list.filter((a) => a.authorId === author);
    list.sort((a, b) => {
      if (sort === "popular") return b.views - a.views;
      const da = new Date(a.publishedAt).getTime();
      const db = new Date(b.publishedAt).getTime();
      return sort === "oldest" ? da - db : db - da;
    });
    return list;
  }, [articles, country, category, author, sort]);

  const shown = filtered.slice(0, visible);
  const hasFilters = country || category || author || sort !== "newest";

  function reset() {
    setCountry("");
    setCategory("");
    setAuthor("");
    setSort("newest");
    setVisible(PAGE);
  }

  const selectCls =
    "rounded-md border border-line bg-white px-3 py-2 text-sm text-ink-soft outline-none transition-colors focus:border-brand";

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-8 rounded-[4px] border border-line bg-mist/50 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
            <SlidersHorizontal size={16} className="text-brand" /> {t("filters.title")}
          </span>

          <select
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setVisible(PAGE);
            }}
            className={selectCls}
            aria-label={t("filters.country")}
          >
            <option value="">{t("filters.country")} — {t("filters.all")}</option>
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name[locale]}
              </option>
            ))}
          </select>

          {showCategory && (
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setVisible(PAGE);
              }}
              className={selectCls}
              aria-label={t("filters.category")}
            >
              <option value="">{t("filters.category")} — {t("filters.all")}</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {categoryLabel(c.slug, locale)}
                </option>
              ))}
            </select>
          )}

          <select
            value={author}
            onChange={(e) => {
              setAuthor(e.target.value);
              setVisible(PAGE);
            }}
            className={selectCls}
            aria-label={t("filters.author")}
          >
            <option value="">{t("filters.author")} — {t("filters.all")}</option>
            {AUTHORS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className={selectCls}
            aria-label={t("filters.popularity")}
          >
            <option value="newest">{t("filters.sortNewest")}</option>
            <option value="oldest">{t("filters.sortOldest")}</option>
            <option value="popular">{t("filters.sortPopular")}</option>
          </select>

          {hasFilters && (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
            >
              <RotateCcw size={14} /> {t("filters.reset")}
            </button>
          )}

          <span className="ml-auto text-sm text-muted">
            {filtered.length} {t("filters.results")}
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">{t("filters.noResults")}</p>
      ) : (
        <>
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((a, i) => (
              <div key={a.id} className="contents">
                <ArticleCard article={a} locale={locale} variant="default" />
                {i === 5 && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <AdSlot format="leaderboard" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {visible < filtered.length && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => setVisible((v) => v + PAGE)}
                className="rounded-full border border-ink px-8 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                {t("article.loadMore")}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
