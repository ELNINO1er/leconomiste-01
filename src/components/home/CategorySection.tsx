import type { Article, Locale } from "@/lib/types";
import ArticleCard from "@/components/ui/ArticleCard";
import SectionHeader from "./SectionHeader";

/**
 * A category block: one lead feature + a stacked list of smaller stories.
 */
export default function CategorySection({
  title,
  href,
  seeAllLabel,
  articles,
  locale,
}: {
  title: string;
  href: string;
  seeAllLabel: string;
  articles: Article[];
  locale: Locale;
}) {
  if (!articles.length) return null;
  const [lead, ...rest] = articles;

  return (
    <section className="reveal">
      <SectionHeader title={title} href={href} seeAllLabel={seeAllLabel} />
      <div className="grid gap-8 lg:grid-cols-2">
        <ArticleCard article={lead} locale={locale} variant="feature" />
        <div className="flex flex-col gap-5">
          {rest.slice(0, 3).map((a) => (
            <ArticleCard key={a.id} article={a} locale={locale} variant="horizontal" />
          ))}
        </div>
      </div>
    </section>
  );
}
