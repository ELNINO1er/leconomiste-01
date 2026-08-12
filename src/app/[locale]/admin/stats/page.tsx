import { getTranslations, setRequestLocale } from "next-intl/server";
import { Eye, Clock, Users, TrendingUp } from "lucide-react";
import type { Locale } from "@/lib/types";
import { categoryLabel } from "@/lib/labels";
import { getCountry } from "@/lib/reference";
import { formatViews } from "@/lib/utils";
import { KPIS, TRAFFIC_14D, TRAFFIC_BY_COUNTRY, TOP_CATEGORIES } from "@/lib/admin-data";
import { PageHeader, StatCard, Card, BarChart, ProgressBar } from "@/components/admin/ui";

export default async function AdminStats({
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
      <PageHeader title={t("nav.stats")} description={t("charts.trafficTitle")} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label={t("kpi.views")} value={formatViews(KPIS.views, l)} delta={KPIS.viewsDelta} deltaSuffix={t("kpi.vsLastMonth")} icon={Eye} />
        <StatCard label="Visiteurs uniques" value={formatViews(486_200, l)} delta={6.2} deltaSuffix={t("kpi.vsLastMonth")} icon={Users} />
        <StatCard label={t("kpi.avgRead")} value={`${KPIS.avgRead} min`} icon={Clock} />
        <StatCard label="Taux de rebond" value="38%" delta={-3.1} deltaSuffix={t("kpi.vsLastMonth")} icon={TrendingUp} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card title={t("charts.trafficTitle")}>
          <BarChart data={TRAFFIC_14D} height={220} />
        </Card>
        <Card title={t("charts.topCategories")}>
          <div className="space-y-3.5">
            {TOP_CATEGORIES.map((c) => (
              <ProgressBar key={c.slug} label={categoryLabel(c.slug, l)} value={c.share} valueLabel={`${c.share}%`} />
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card title={t("charts.trafficByCountry")}>
          <div className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TRAFFIC_BY_COUNTRY.map((c) => {
              const country = getCountry(c.code);
              return (
                <ProgressBar
                  key={c.code}
                  label={`${country?.flag ?? ""} ${country?.name[l] ?? c.code}`}
                  value={c.share}
                  valueLabel={`${c.share}%`}
                />
              );
            })}
          </div>
        </Card>
      </div>
    </>
  );
}
