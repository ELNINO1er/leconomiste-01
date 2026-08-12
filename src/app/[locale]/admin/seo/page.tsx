import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, X, Search, Globe, FileCode, Link2 } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getAllArticles } from "@/lib/articles";
import { PageHeader, StatCard, TableShell, Card } from "@/components/admin/ui";
import { cx } from "@/lib/utils";

function scoreFor(titleLen: number, hasImg: boolean, id: string): number {
  let s = 60;
  if (titleLen > 30 && titleLen < 70) s += 15;
  if (hasImg) s += 10;
  if (Number(id) % 3 !== 0) s += 10;
  if (Number(id) % 2 === 0) s += 5;
  return Math.min(100, s);
}

const CHECKLIST = [
  { icon: Globe, label: "URLs optimisées", ok: true },
  { icon: FileCode, label: "Schema.org (JSON-LD)", ok: true },
  { icon: Search, label: "Open Graph & Twitter Cards", ok: true },
  { icon: Link2, label: "Balises canoniques", ok: true },
  { icon: FileCode, label: "Sitemap XML", ok: true },
  { icon: FileCode, label: "Robots.txt", ok: true },
];

export default async function AdminSeo({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  const rows = getAllArticles().map((a) => ({
    id: a.id,
    title: a.title[l],
    score: scoreFor(a.title[l].length, true, a.id),
    slug: a.slug,
  }));
  const avg = Math.round(rows.reduce((s, r) => s + r.score, 0) / rows.length);
  const good = rows.filter((r) => r.score >= 90).length;
  const warn = rows.filter((r) => r.score < 75).length;

  return (
    <>
      <PageHeader title={t("nav.seo")} description="Optimisation pour les moteurs de recherche" />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <StatCard label="Score SEO moyen" value={`${avg}/100`} icon={Search} />
          <StatCard label="Articles optimisés" value={String(good)} icon={Check} />
          <StatCard label="À améliorer" value={String(warn)} icon={X} />
        </div>
        <Card title="Configuration technique">
          <ul className="grid gap-3 sm:grid-cols-2">
            {CHECKLIST.map((c) => (
              <li key={c.label} className="flex items-center gap-3 rounded-md border border-line px-3 py-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                  <c.icon size={16} />
                </span>
                <span className="flex-1 text-sm font-medium text-ink">{c.label}</span>
                <Check size={16} className="text-emerald-600" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6">
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-soft">
          Score par article
        </h3>
        <TableShell
          head={
            <tr>
              <th className="px-4 py-3">{t("table.title")}</th>
              <th className="px-4 py-3">URL</th>
              <th className="px-4 py-3 w-48">Score SEO</th>
            </tr>
          }
        >
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-mist/50">
              <td className="max-w-[340px] px-4 py-3">
                <span className="block truncate font-medium text-ink">{r.title}</span>
              </td>
              <td className="px-4 py-3 font-mono text-xs text-muted">/article/{r.slug}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
                    <div
                      className={cx(
                        "h-full rounded-full",
                        r.score >= 90 ? "bg-emerald-500" : r.score >= 75 ? "bg-amber-500" : "bg-brand",
                      )}
                      style={{ width: `${r.score}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm font-semibold text-ink">{r.score}</span>
                </div>
              </td>
            </tr>
          ))}
        </TableShell>
      </div>
    </>
  );
}
