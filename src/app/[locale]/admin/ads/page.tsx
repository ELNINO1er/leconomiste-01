import { getTranslations, setRequestLocale } from "next-intl/server";
import { Megaphone, MousePointerClick, Eye, DollarSign, Plus } from "lucide-react";
import type { Locale } from "@/lib/types";
import { formatNumber, formatViews } from "@/lib/utils";
import { AD_CAMPAIGNS } from "@/lib/admin-data";
import { PageHeader, StatCard, TableShell, Badge, ProgressBar } from "@/components/admin/ui";

export default async function AdminAds({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  const impressions = AD_CAMPAIGNS.reduce((s, c) => s + c.impressions, 0);
  const clicks = AD_CAMPAIGNS.reduce((s, c) => s + c.clicks, 0);
  const spent = AD_CAMPAIGNS.reduce((s, c) => s + c.spent, 0);
  const ctr = ((clicks / impressions) * 100).toFixed(2);

  return (
    <>
      <PageHeader
        title={t("nav.ads")}
        description="Google Ads · Bannières · Vidéos · Articles sponsorisés"
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Plus size={16} /> Campagne
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Impressions" value={formatViews(impressions, l)} icon={Eye} />
        <StatCard label="Clics" value={formatViews(clicks, l)} icon={MousePointerClick} />
        <StatCard label="CTR moyen" value={`${ctr}%`} icon={Megaphone} />
        <StatCard label="Dépensé" value={`${formatNumber(spent, l)} €`} icon={DollarSign} />
      </div>

      <div className="mt-6">
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">Campagne</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3 text-right">Impr.</th>
              <th className="px-4 py-3 text-right">Clics</th>
              <th className="px-4 py-3 w-40">Budget</th>
              <th className="px-4 py-3">{t("table.status")}</th>
            </tr>
          }
        >
          {AD_CAMPAIGNS.map((c) => (
            <tr key={c.id} className="hover:bg-mist/50">
              <td className="px-4 py-3">
                <span className="font-medium text-ink">{c.name}</span>
                <span className="block text-xs text-muted">{c.format}</span>
              </td>
              <td className="px-4 py-3 text-muted">{c.type}</td>
              <td className="px-4 py-3 text-right text-muted">{formatViews(c.impressions, l)}</td>
              <td className="px-4 py-3 text-right font-semibold text-ink">{formatViews(c.clicks, l)}</td>
              <td className="px-4 py-3">
                {c.budget > 0 ? (
                  <ProgressBar
                    label=""
                    value={(c.spent / c.budget) * 100}
                    valueLabel={`${formatNumber(c.spent, l)}/${formatNumber(c.budget, l)} €`}
                  />
                ) : (
                  <span className="text-xs text-muted">Programmatique</span>
                )}
              </td>
              <td className="px-4 py-3">
                <Badge status={c.status} label={c.status === "active" ? t("table.published") : t("table.review")} />
              </td>
            </tr>
          ))}
        </TableShell>
      </div>
    </>
  );
}
