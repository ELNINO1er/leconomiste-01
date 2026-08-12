import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, ChevronRight } from "lucide-react";
import { XIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/types";
import { ARTICLES, getArticleBySlug, getRelated } from "@/lib/articles";
import { getAuthor, getCountry } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import { formatDate, img } from "@/lib/utils";

import ReadingProgress from "@/components/article/ReadingProgress";
import ShareButtons from "@/components/article/ShareButtons";
import Comments from "@/components/article/Comments";
import ArticleCard from "@/components/ui/ArticleCard";
import AdSlot from "@/components/ui/AdSlot";
import NewsletterBand from "@/components/home/NewsletterBand";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const l = locale as Locale;
  const author = getAuthor(article.authorId);
  const image = img(article.imageSeed, 1200, 630);

  return {
    title: article.title[l],
    description: article.excerpt[l],
    alternates: { canonical: `/article/${slug}` },
    authors: author ? [{ name: author.name }] : undefined,
    openGraph: {
      type: "article",
      title: article.title[l],
      description: article.excerpt[l],
      publishedTime: article.publishedAt,
      authors: author ? [author.name] : undefined,
      images: [{ url: image, width: 1200, height: 630 }],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title[l],
      description: article.excerpt[l],
      images: [image],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const t = await getTranslations();
  const author = getAuthor(article.authorId);
  const related = getRelated(article, 4);
  const countries = article.countries.map(getCountry).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title[l],
    description: article.excerpt[l],
    image: [img(article.imageSeed, 1200, 630)],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: categoryLabel(article.category, l),
    author: author
      ? { "@type": "Person", name: author.name }
      : { "@type": "Organization", name: "L'Économiste" },
    publisher: {
      "@type": "Organization",
      name: "L'Économiste",
      logo: { "@type": "ImageObject", url: "https://leconomiste.example/favicon.ico" },
    },
    keywords: article.tags.join(", "),
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="container-page py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1.5 text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">
            {t("nav.home")}
          </Link>
          <ChevronRight size={13} />
          <Link href={`/section/${article.category}`} className="hover:text-brand">
            {categoryLabel(article.category, l)}
          </Link>
          <ChevronRight size={13} />
          <span className="truncate text-ink-soft">{article.title[l]}</span>
        </nav>

        <div className="mx-auto max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <Link
              href={`/section/${article.category}`}
              className="bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
            >
              {categoryLabel(article.category, l)}
            </Link>
            {article.breaking && (
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand">
                <span className="live-dot h-2 w-2 rounded-full bg-brand" /> {t("actions.live")}
              </span>
            )}
          </div>

          <h1 className="font-headline text-3xl font-bold leading-[1.12] text-ink md:text-[2.9rem]">
            {article.title[l]}
          </h1>
          <p className="mt-4 font-headline text-lg leading-relaxed text-ink-soft md:text-xl">
            {article.excerpt[l]}
          </p>

          {/* Meta row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
            <div className="flex items-center gap-3">
              {author && (
                <>
                  <Image
                    src={img(author.avatarSeed, 96, 96)}
                    alt={author.name}
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div className="text-sm">
                    <div className="font-semibold text-ink">{author.name}</div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span>{formatDate(article.publishedAt, l)}</span>
                      <span aria-hidden>·</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {article.readingMinutes} {t("actions.minRead")}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
            <ShareButtons title={article.title[l]} slug={article.slug} label={t("article.shareOn")} />
          </div>
        </div>

        {/* Hero image */}
        <figure className="relative mx-auto mt-8 aspect-[16/9] max-w-5xl overflow-hidden rounded-[4px] bg-mist">
          <Image
            src={img(article.imageSeed, 1600, 900)}
            alt={article.title[l]}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 1024px"
            className="object-cover"
          />
        </figure>

        {/* Body + rail */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            <div
              className="prose-article max-w-none"
              dangerouslySetInnerHTML={{ __html: article.body[l] }}
            />

            {/* Tags */}
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                {t("article.tags")}
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-mist px-3 py-1 text-xs text-ink-soft"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Countries */}
            {countries.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="text-xs font-semibold uppercase tracking-wide">
                  {t("article.inThisCountry")} :
                </span>
                {countries.map((c) => (
                  <Link
                    key={c!.code}
                    href={`/section/${c!.code}`}
                    className="flex items-center gap-1 rounded-full bg-mist px-2.5 py-1 text-ink-soft hover:text-brand"
                  >
                    <span>{c!.flag}</span> {c!.name[l]}
                  </Link>
                ))}
              </div>
            )}

            {/* Share again */}
            <div className="mt-8 border-t border-line pt-6">
              <ShareButtons
                title={article.title[l]}
                slug={article.slug}
                label={t("article.shareOn")}
              />
            </div>

            {/* Author box */}
            {author && (
              <div className="mt-10 flex flex-col gap-4 rounded-[4px] border border-line bg-mist/50 p-6 sm:flex-row">
                <Image
                  src={img(author.avatarSeed, 128, 128)}
                  alt={author.name}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-full object-cover"
                />
                <div>
                  <span className="kicker">{t("article.aboutAuthor")}</span>
                  <h3 className="font-headline text-lg font-bold text-ink">{author.name}</h3>
                  <p className="mt-1 text-sm text-muted">{author.role[l]}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{author.bio[l]}</p>
                  <div className="mt-3 flex gap-2">
                    {author.twitter && (
                      <a
                        href={`https://twitter.com/${author.twitter}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft hover:border-brand hover:text-brand"
                        aria-label="Twitter"
                      >
                        <XIcon size={15} />
                      </a>
                    )}
                    {author.linkedin && (
                      <a
                        href={`https://linkedin.com/in/${author.linkedin}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-soft hover:border-brand hover:text-brand"
                        aria-label="LinkedIn"
                      >
                        <LinkedInIcon size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <Comments />
          </div>

          {/* Sticky rail */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <AdSlot format="rectangle" />
              <div>
                <h3 className="rule-accent pt-3 font-headline text-lg font-bold text-ink">
                  {t("sections.mostRead")}
                </h3>
                <div className="mt-3">
                  {related.slice(0, 4).map((a) => (
                    <ArticleCard key={a.id} article={a} locale={l} variant="compact" />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="rule-accent mb-6 border-b border-ink/90 pb-2 pt-3 font-headline text-2xl font-bold text-ink">
            {t("article.relatedTitle")}
          </h2>
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} locale={l} variant="default" />
            ))}
          </div>
        </div>
      </article>

      <div className="container-page pb-8">
        <NewsletterBand />
      </div>
    </>
  );
}
