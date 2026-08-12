import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import type { Locale } from "@/lib/types";
import { COUNTRIES } from "@/lib/reference";
import { getByCountry } from "@/lib/articles";
import { TRAFFIC_BY_COUNTRY } from "@/lib/admin-data";
import { PageHeader, TableShell, Badge } from "@/components/admin/ui";

export default async function AdminCountries({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");
  const shareMap = Object.fromEntries(TRAFFIC_BY_COUNTRY.map((c) => [c.code, c.share]));

  return (
    <>
      <PageHeader
        title={t("nav.countries")}
        description={`${COUNTRIES.length} ${t("nav.countries").toLowerCase()}`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Plus size={16} /> {t("nav.countries")}
          </button>
        }
      />
      <TableShell
        head={
          <tr>
            <th className="px-4 py-3">{t("table.country")}</th>
            <th className="px-4 py-3">Code</th>
            <th className="px-4 py-3 text-right">{t("table.articles")}</th>
            <th className="px-4 py-3 text-right">Audience</th>
            <th className="px-4 py-3">{t("table.status")}</th>
          </tr>
        }
      >
        {COUNTRIES.map((c) => (
          <tr key={c.code} className="hover:bg-mist/50">
            <td className="px-4 py-3">
              <span className="flex items-center gap-2.5 font-medium text-ink">
                <span className="text-lg">{c.flag}</span>
                {c.name[l]}
              </span>
            </td>
            <td className="px-4 py-3 font-mono text-xs text-muted">{c.code}</td>
            <td className="px-4 py-3 text-right font-semibold text-ink">
              {getByCountry(c.code).length}
            </td>
            <td className="px-4 py-3 text-right text-muted">{shareMap[c.code] ?? 0}%</td>
            <td className="px-4 py-3">
              <Badge status="active" label={t("table.published")} />
            </td>
          </tr>
        ))}
      </TableShell>
    </>
  );
}
