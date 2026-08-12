import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import type { Locale } from "@/lib/types";
import { CATEGORIES } from "@/lib/reference";
import { getByCategory } from "@/lib/articles";
import { categoryLabel } from "@/lib/labels";
import { formatViews } from "@/lib/utils";
import { PageHeader, TableShell, Badge } from "@/components/admin/ui";

export default async function AdminCategories({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  return (
    <>
      <PageHeader
        title={t("nav.categories")}
        description={`${CATEGORIES.length} ${t("nav.categories").toLowerCase()}`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Plus size={16} /> {t("nav.categories")}
          </button>
        }
      />
      <TableShell
        head={
          <tr>
            <th className="px-4 py-3">{t("table.category")}</th>
            <th className="px-4 py-3">Slug</th>
            <th className="px-4 py-3 text-right">{t("table.articles")}</th>
            <th className="px-4 py-3 text-right">{t("table.views")}</th>
            <th className="px-4 py-3">{t("table.status")}</th>
          </tr>
        }
      >
        {CATEGORIES.map((c) => {
          const articles = getByCategory(c.slug);
          const views = articles.reduce((s, x) => s + x.views, 0);
          return (
            <tr key={c.slug} className="hover:bg-mist/50">
              <td className="px-4 py-3">
                <span className="flex items-center gap-2 font-medium text-ink">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  {categoryLabel(c.slug, l)}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted">/{c.slug}</td>
              <td className="px-4 py-3 text-right font-semibold text-ink">{articles.length}</td>
              <td className="px-4 py-3 text-right text-muted">{formatViews(views, l)}</td>
              <td className="px-4 py-3">
                <Badge status="published" label={t("table.published")} />
              </td>
            </tr>
          );
        })}
      </TableShell>
    </>
  );
}
