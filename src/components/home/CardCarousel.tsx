"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y, Mousewheel } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { Article, Locale } from "@/lib/types";
import ArticleCard from "@/components/ui/ArticleCard";

import "swiper/css";

export default function CardCarousel({
  articles,
  locale,
}: {
  articles: Article[];
  locale: Locale;
}) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -top-14 right-0 z-10 hidden gap-2 md:flex">
        <button
          ref={prevRef}
          aria-label="Précédent"
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          ref={nextRef}
          aria-label="Suivant"
          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <Swiper
        modules={[Navigation, A11y, Mousewheel]}
        spaceBetween={24}
        slidesPerView={1.15}
        mousewheel={{ forceToAxis: true }}
        onBeforeInit={(swiper) => {
          // @ts-expect-error swiper navigation refs
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-expect-error swiper navigation refs
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {articles.map((a) => (
          <SwiperSlide key={a.id} className="h-auto">
            <ArticleCard article={a} locale={locale} variant="default" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
