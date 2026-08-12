import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { ARTICLES } from "@/lib/articles";
import { PageHeader, TableShell, Badge, ProgressBar, Card } from "@/components/admin/ui";

const LANGS = [
  { code: "fr", label: "Français", flag: "🇫🇷", coverage: 100 },
  { code: "en", label: "English", flag: "🇬🇧", coverage: 100 },
  { code: "pt", label: "Português", flag: "🇵🇹", coverage: 24 },
  { code: "ar", label: "العربية", flag: "🇸🇦", coverage: 12 },
];

export default async function AdminLanguages({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  return (
    <>
      <PageHeader title={t("nav.languages")} description="Internationalisation (i18n)" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">{t("nav.languages")}</th>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3 text-right">{t("table.articles")}</th>
              <th className="px-4 py-3">{t("table.status")}</th>
            </tr>
          }
        >
          {LANGS.map((lng) => (
            <tr key={lng.code} className="hover:bg-mist/50">
              <td className="px-4 py-3">
                <span className="flex items-center gap-2.5 font-medium text-ink">
                  <span className="text-lg">{lng.flag}</span>
                  {lng.label}
                  {(lng.code === "fr" || lng.code === "en") && (
                    <Check size={15} className="text-emerald-600" />
                  )}
                </span>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted">{lng.code}</td>
              <td className="px-4 py-3 text-right font-semibold text-ink">
                {lng.coverage === 100 ? ARTICLES.length : Math.round((ARTICLES.length * lng.coverage) / 100)}
              </td>
              <td className="px-4 py-3">
                <Badge
                  status={lng.coverage === 100 ? "active" : "draft"}
                  label={lng.coverage === 100 ? t("table.published") : t("table.draft")}
                />
              </td>
            </tr>
          ))}
        </TableShell>
        <Card title="Couverture de traduction">
          <div className="space-y-4">
            {LANGS.map((lng) => (
              <ProgressBar key={lng.code} label={`${lng.flag} ${lng.label}`} value={lng.coverage} />
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
