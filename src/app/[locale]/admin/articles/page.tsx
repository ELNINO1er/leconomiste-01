import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getAllArticles } from "@/lib/articles";
import { getAuthor, getCountry } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import { formatDateShort, formatViews } from "@/lib/utils";
import { statusFor } from "@/lib/admin-data";
import { PageHeader } from "@/components/admin/ui";
import ArticlesTable, { type AdminArticleRow } from "@/components/admin/ArticlesTable";

export default async function AdminArticles({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  const rows: AdminArticleRow[] = getAllArticles().map((a) => ({
    id: a.id,
    slug: a.slug,
    title: a.title[l],
    category: categoryLabel(a.category, l),
    author: getAuthor(a.authorId)?.name ?? "—",
    country: a.countries
      .map((c) => getCountry(c)?.flag)
      .filter(Boolean)
      .slice(0, 4)
      .join(" "),
    status: statusFor(a.id),
    views: formatViews(a.views, l),
    date: formatDateShort(a.publishedAt, l),
  }));

  return (
    <>
      <PageHeader
        title={t("nav.articles")}
        description={`${rows.length} ${t("kpi.articles").toLowerCase()}`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
            <Plus size={16} /> {t("table.new")}
          </button>
        }
      />
      <ArticlesTable rows={rows} />
    </>
  );
}
