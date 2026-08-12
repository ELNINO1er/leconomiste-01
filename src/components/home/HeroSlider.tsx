"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade, Keyboard, A11y } from "swiper/modules";
import { useTranslations } from "next-intl";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Article, Locale } from "@/lib/types";
import { getAuthor } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import { img } from "@/lib/utils";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function HeroSlider({
  articles,
  locale,
}: {
  articles: Article[];
  locale: Locale;
}) {
  const t = useTranslations("actions");

  return (
    <section className="relative bg-ink">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade, Keyboard, A11y]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        keyboard={{ enabled: true }}
        loop
        className="hero-swiper h-[68vh] min-h-[480px] w-full md:h-[78vh]"
      >
        {articles.map((article, i) => {
          const author = getAuthor(article.authorId);
          return (
            <SwiperSlide key={article.id}>
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={img(article.imageSeed, 1920, 1200)}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />

                <div className="container-page relative flex h-full items-end pb-16 md:pb-24">
                  <div className="max-w-3xl">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="inline-flex items-center bg-brand px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
                        {categoryLabel(article.category, locale)}
                      </span>
                      {article.breaking && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white">
                          <span className="live-dot h-2 w-2 rounded-full bg-brand-light" />
                          {t("live")}
                        </span>
                      )}
                    </div>
                    <h1 className="font-headline text-3xl font-bold leading-[1.08] text-white drop-shadow-sm sm:text-4xl md:text-[3.4rem]">
                      <Link href={`/article/${article.slug}`} className="hover:text-white/90">
                        {article.title[locale]}
                      </Link>
                    </h1>
                    <p className="mt-4 max-w-2xl text-base text-white/80 md:text-lg">
                      {article.excerpt[locale]}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/70">
                      {author && (
                        <span className="font-medium text-white">
                          {t("by")} {author.name}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} /> {article.readingMinutes} {t("minRead")}
                      </span>
                    </div>
                    <Link
                      href={`/article/${article.slug}`}
                      className="group mt-7 inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
                    >
                      {t("readArticle")}
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
