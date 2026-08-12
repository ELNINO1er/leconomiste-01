import { Link } from "@/i18n/navigation";
import type { Article, Locale } from "@/lib/types";
import { categoryLabel } from "@/lib/labels";
import { formatViews } from "@/lib/utils";

export default function MostRead({
  title,
  articles,
  locale,
  viewsLabel,
}: {
  title: string;
  articles: Article[];
  locale: Locale;
  viewsLabel: string;
}) {
  return (
    <div className="rounded-[4px] border border-line bg-mist/60 p-5">
      <h2 className="rule-accent pt-3 font-headline text-xl font-bold text-ink">{title}</h2>
      <ol className="mt-4">
        {articles.map((a, i) => (
          <li key={a.id} className="border-b border-line/70 last:border-0">
            <Link href={`/article/${a.slug}`} className="group flex gap-3 py-3.5">
              <span className="font-headline text-3xl font-bold leading-none text-brand/25 transition-colors group-hover:text-brand">
                {i + 1}
              </span>
              <div className="min-w-0">
                <span className="kicker">{categoryLabel(a.category, locale)}</span>
                <h3 className="clamp-2 font-headline text-[0.95rem] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
                  {a.title[locale]}
                </h3>
                <span className="mt-1 block text-xs text-muted">
                  {formatViews(a.views, locale)} {viewsLabel}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
