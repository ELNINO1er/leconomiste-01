import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/types";
import {
  getFeatured,
  getLatest,
  getByCategory,
  getByFormat,
  getByRegion,
  getPopular,
  getSponsored,
  getAllArticles,
} from "@/lib/articles";
import { formatDate } from "@/lib/utils";

import HeroSlider from "@/components/home/HeroSlider";
import SectionHeader from "@/components/home/SectionHeader";
import CategorySection from "@/components/home/CategorySection";
import GridSection from "@/components/home/GridSection";
import MostRead from "@/components/home/MostRead";
import MediaBlock from "@/components/home/MediaBlock";
import CardCarousel from "@/components/home/CardCarousel";
import NewsletterBand from "@/components/home/NewsletterBand";
import ArticleCard from "@/components/ui/ArticleCard";
import AdSlot from "@/components/ui/AdSlot";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations();
  const seeAll = t("actions.seeAll");

  const featured = getFeatured(5);
  const latest = getLatest(7).filter((a) => !featured.slice(0, 1).includes(a));
  const popular = getPopular(6);
  const recommended = getAllArticles().slice(3, 11);
  const sponsored = getSponsored(3);

  const economie = getByCategory("economie", 4);
  const business = getByCategory("business", 4);
  const finance = getByCategory("finance", 4);
  const afrique = getByRegion("afrique", 4);
  const international = getByRegion("monde", 4);
  const tech = getByCategory("technologie", 4);
  const agri = getByCategory("agriculture", 4);
  const opinions = getByCategory("opinion", 3);
  const culture = getByCategory("culture", 4).concat(getByCategory("sport", 4)).slice(0, 4);
  const podcasts = getByFormat("podcast", 3);
  const videos = getByFormat("video", 3);

  return (
    <>
      <HeroSlider articles={featured} locale={l} />

      <div className="container-page space-y-16 py-12 md:space-y-20 md:py-16">
        {/* À la Une + Most read */}
        <section className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="reveal">
            <SectionHeader
              title={t("sections.latest")}
              href="/section/economie"
              seeAllLabel={seeAll}
            />
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {latest.slice(0, 2).map((a, i) => (
                <ArticleCard key={a.id} article={a} locale={l} variant="feature" priority={i === 0} />
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-5">
              {latest.slice(2, 6).map((a) => (
                <ArticleCard key={a.id} article={a} locale={l} variant="horizontal" />
              ))}
            </div>
          </div>
          <aside className="space-y-6">
            <MostRead
              title={t("sections.mostRead")}
              articles={popular}
              locale={l}
              viewsLabel={t("misc.views")}
            />
            <AdSlot format="rectangle" />
          </aside>
        </section>

        <AdSlot format="billboard" className="reveal" />

        <CategorySection
          title={t("sections.economie")}
          href="/section/economie"
          seeAllLabel={seeAll}
          articles={economie}
          locale={l}
        />

        <GridSection
          title={t("sections.business")}
          href="/section/business"
          seeAllLabel={seeAll}
          articles={business}
          locale={l}
        />

        {/* Recommended carousel */}
        <section className="reveal">
          <SectionHeader title={t("sections.recommended")} accent />
          <CardCarousel articles={recommended} locale={l} />
        </section>

        <CategorySection
          title={t("sections.finance")}
          href="/section/finance"
          seeAllLabel={seeAll}
          articles={finance}
          locale={l}
        />

        <MediaBlock
          podcastTitle={t("sections.podcasts")}
          videoTitle={t("sections.videos")}
          podcasts={podcasts}
          videos={videos}
          locale={l}
          seeAllLabel={seeAll}
        />

        {/* Africa + International two columns */}
        <div className="grid gap-12 lg:grid-cols-2">
          <GridSection
            title={t("sections.afrique")}
            href="/section/afrique"
            seeAllLabel={seeAll}
            articles={afrique}
            locale={l}
            columns={4}
          />
          <GridSection
            title={t("sections.international")}
            href="/section/monde"
            seeAllLabel={seeAll}
            articles={international}
            locale={l}
            columns={4}
          />
        </div>

        <GridSection
          title={t("sections.technologie")}
          href="/section/technologie"
          seeAllLabel={seeAll}
          articles={tech}
          locale={l}
        />

        {/* Opinions band */}
        <section className="reveal">
          <SectionHeader
            title={t("sections.opinions")}
            href="/section/opinion"
            seeAllLabel={seeAll}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {opinions.map((a) => (
              <Link
                key={a.id}
                href={`/article/${a.slug}`}
                className="group flex flex-col border-l-2 border-brand bg-mist/50 p-6"
              >
                <span className="kicker mb-2">{t("nav.opinion")}</span>
                <h3 className="clamp-3 font-headline text-xl font-semibold italic leading-snug text-ink transition-colors group-hover:text-brand">
                  {a.title[l]}
                </h3>
                <span className="mt-4 text-sm text-muted">{formatDate(a.publishedAt, l)}</span>
              </Link>
            ))}
          </div>
        </section>

        <GridSection
          title={t("sections.agriculture")}
          href="/section/agriculture"
          seeAllLabel={seeAll}
          articles={agri}
          locale={l}
        />

        {/* Culture & Sport */}
        <GridSection
          title={`${t("sections.culture")} & ${t("sections.sport")}`}
          href="/section/culture"
          seeAllLabel={seeAll}
          articles={culture}
          locale={l}
        />

        {/* Sponsored */}
        {sponsored.length > 0 && (
          <section className="reveal">
            <SectionHeader title={t("sections.sponsored")} accent />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sponsored.map((a) => (
                <ArticleCard key={a.id} article={a} locale={l} variant="default" />
              ))}
              {sponsored.length < 3 && <AdSlot format="rectangle" />}
            </div>
          </section>
        )}

        <NewsletterBand />
      </div>
    </>
  );
}
