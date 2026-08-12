import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  Newspaper,
  Eye,
  Mail,
  DollarSign,
  MessagesSquare,
  Clock,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/types";
import { categoryLabel } from "@/lib/labels";
import { getCountry } from "@/lib/reference";
import { formatNumber, formatViews } from "@/lib/utils";
import {
  KPIS,
  TRAFFIC_14D,
  TRAFFIC_BY_COUNTRY,
  TOP_CATEGORIES,
  RECENT_COMMENTS,
  ARTICLES,
} from "@/lib/admin-data";
import {
  PageHeader,
  StatCard,
  Card,
  BarChart,
  ProgressBar,
  Badge,
  TableShell,
} from "@/components/admin/ui";

export default async function AdminDashboard({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  const topArticles = [...ARTICLES].sort((a, b) => b.views - a.views).slice(0, 6);
  const vs = t("kpi.vsLastMonth");

  return (
    <>
      <PageHeader title={t("nav.dashboard")} description={t("charts.trafficTitle")} />

      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard label={t("kpi.articles")} value={String(KPIS.articles)} delta={KPIS.articlesDelta} deltaSuffix={vs} icon={Newspaper} />
        <StatCard label={t("kpi.views")} value={formatViews(KPIS.views, l)} delta={KPIS.viewsDelta} deltaSuffix={vs} icon={Eye} />
        <StatCard label={t("kpi.subscribers")} value={formatViews(KPIS.subscribers, l)} delta={KPIS.subscribersDelta} deltaSuffix={vs} icon={Mail} />
        <StatCard label={t("kpi.revenue")} value={`${formatNumber(KPIS.revenue, l)} €`} delta={KPIS.revenueDelta} deltaSuffix={vs} icon={DollarSign} />
        <StatCard label={t("kpi.comments")} value={formatNumber(KPIS.comments, l)} delta={KPIS.commentsDelta} deltaSuffix={vs} icon={MessagesSquare} />
        <StatCard label={t("kpi.avgRead")} value={`${KPIS.avgRead} min`} icon={Clock} />
      </div>

      {/* Traffic + categories */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card title={t("charts.trafficTitle")}>
          <BarChart data={TRAFFIC_14D} height={200} />
          <div className="mt-3 flex justify-between text-xs text-muted">
            <span>J-14</span>
            <span>J-7</span>
            <span>{l === "fr" ? "Aujourd'hui" : "Today"}</span>
          </div>
        </Card>
        <Card title={t("charts.topCategories")}>
          <div className="space-y-3.5">
            {TOP_CATEGORIES.map((c) => (
              <ProgressBar
                key={c.slug}
                label={categoryLabel(c.slug, l)}
                value={c.share}
                valueLabel={`${c.share}%`}
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Top articles + comments + countries */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wide text-ink-soft">
              {t("charts.topArticles")}
            </h3>
            <Link href="/admin/articles" className="text-xs font-semibold text-brand">
              {t("nav.articles")}
            </Link>
          </div>
          <TableShell
            head={
              <tr>
                <th className="px-4 py-3">{t("table.title")}</th>
                <th className="px-4 py-3">{t("table.category")}</th>
                <th className="px-4 py-3 text-right">{t("table.views")}</th>
              </tr>
            }
          >
            {topArticles.map((a) => (
              <tr key={a.id} className="hover:bg-mist/50">
                <td className="max-w-[320px] px-4 py-3">
                  <span className="clamp-1 block truncate font-medium text-ink">
                    {a.title[l]}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{categoryLabel(a.category, l)}</td>
                <td className="px-4 py-3 text-right font-semibold text-ink">
                  {formatViews(a.views, l)}
                </td>
              </tr>
            ))}
          </TableShell>
        </div>

        <Card title={t("charts.recentComments")}>
          <ul className="space-y-4">
            {RECENT_COMMENTS.slice(0, 4).map((c) => (
              <li key={c.id} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                  {c.author.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{c.author}</span>
                    <Badge status={c.status} label={t(`table.${c.status}`)} />
                  </div>
                  <p className="clamp-2 mt-0.5 text-xs text-muted">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Traffic by country */}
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
