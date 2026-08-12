import type { Article, Locale } from "@/lib/types";
import ArticleCard from "@/components/ui/ArticleCard";
import SectionHeader from "./SectionHeader";

export default function GridSection({
  title,
  href,
  seeAllLabel,
  articles,
  locale,
  columns = 4,
}: {
  title: string;
  href: string;
  seeAllLabel: string;
  articles: Article[];
  locale: Locale;
  columns?: 3 | 4;
}) {
  if (!articles.length) return null;
  const cols = columns === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="reveal">
      <SectionHeader title={title} href={href} seeAllLabel={seeAllLabel} />
      <div className={`grid gap-x-6 gap-y-8 ${cols}`}>
        {articles.slice(0, columns).map((a) => (
          <ArticleCard key={a.id} article={a} locale={locale} variant="default" />
        ))}
      </div>
    </section>
  );
}
