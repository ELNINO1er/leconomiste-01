import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail, MousePointerClick, UserMinus, Send } from "lucide-react";
import type { Locale } from "@/lib/types";
import { formatViews } from "@/lib/utils";
import { KPIS, SUBSCRIBER_GROWTH, SEGMENTS } from "@/lib/admin-data";
import { PageHeader, StatCard, Card, BarChart, ProgressBar, TableShell, Badge } from "@/components/admin/ui";

const CAMPAIGNS = [
  { id: 1, subject: "L'Éco du matin — Édition du 26 juillet", sent: 42_380, open: 63, click: 24, date: "26/07/2026", status: "active" },
  { id: 2, subject: "Spécial ZLECAf : le grand décryptage", sent: 41_120, open: 58, click: 21, date: "22/07/2026", status: "ended" },
  { id: 3, subject: "Finance : ce qui change avec la BCEAO", sent: 40_050, open: 66, click: 28, date: "19/07/2026", status: "ended" },
];

export default async function AdminNewsletter({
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
        title={t("nav.newsletter")}
        description={t("kpi.subscribers")}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Send size={16} /> Nouvelle campagne
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label={t("kpi.subscribers")} value={formatViews(KPIS.subscribers, l)} delta={KPIS.subscribersDelta} deltaSuffix={t("kpi.vsLastMonth")} icon={Mail} />
        <StatCard label={SEGMENTS[0].label} value={`${SEGMENTS[0].value}%`} icon={Mail} />
        <StatCard label={SEGMENTS[1].label} value={`${SEGMENTS[1].value}%`} icon={MousePointerClick} />
        <StatCard label={SEGMENTS[2].label} value={`${SEGMENTS[2].value}%`} icon={UserMinus} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card title="Croissance des abonnés (11 mois, en milliers)">
          <BarChart data={SUBSCRIBER_GROWTH} height={190} />
        </Card>
        <Card title="Engagement moyen">
          <div className="space-y-4">
            {SEGMENTS.map((s) => (
              <ProgressBar key={s.label} label={s.label} value={s.value} valueLabel={`${s.value}%`} />
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-soft">
          Dernières campagnes
        </h3>
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">Objet</th>
              <th className="px-4 py-3 text-right">Envois</th>
              <th className="px-4 py-3 text-right">Ouvertures</th>
              <th className="px-4 py-3 text-right">Clics</th>
              <th className="px-4 py-3">{t("table.date")}</th>
              <th className="px-4 py-3">{t("table.status")}</th>
            </tr>
          }
        >
          {CAMPAIGNS.map((c) => (
            <tr key={c.id} className="hover:bg-mist/50">
              <td className="max-w-[320px] px-4 py-3">
                <span className="block truncate font-medium text-ink">{c.subject}</span>
              </td>
              <td className="px-4 py-3 text-right text-muted">{formatViews(c.sent, l)}</td>
              <td className="px-4 py-3 text-right font-semibold text-ink">{c.open}%</td>
              <td className="px-4 py-3 text-right text-muted">{c.click}%</td>
              <td className="px-4 py-3 text-muted">{c.date}</td>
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
