import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hash } from "lucide-react";
import { ARTICLES } from "@/lib/articles";
import { PageHeader } from "@/components/admin/ui";

export default async function AdminTags({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  const counts = new Map<string, number>();
  ARTICLES.forEach((a) => a.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1)));
  const tags = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const max = Math.max(...tags.map((x) => x[1]));

  return (
    <>
      <PageHeader title={t("nav.tags")} description={`${tags.length} tags`} />
      <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
        <div className="flex flex-wrap gap-2.5">
          {tags.map(([tag, count]) => {
            const scale = 0.85 + (count / max) * 0.7;
            return (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-mist px-3 py-1.5 text-ink-soft transition-colors hover:border-brand hover:text-brand"
                style={{ fontSize: `${scale}rem` }}
              >
                <Hash size={13} className="text-brand" />
                {tag}
                <span className="rounded-full bg-white px-1.5 text-xs font-semibold text-muted">
                  {count}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
}
