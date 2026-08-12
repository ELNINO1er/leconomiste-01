import Image from "next/image";
import { Mic, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Article, Locale } from "@/lib/types";
import { img, formatViews } from "@/lib/utils";

function MediaItem({
  article,
  locale,
  kind,
}: {
  article: Article;
  locale: Locale;
  kind: "podcast" | "video";
}) {
  return (
    <Link href={`/article/${article.slug}`} className="group flex gap-4">
      <div className="relative aspect-square h-24 w-24 shrink-0 overflow-hidden rounded-[3px] bg-mist">
        <Image
          src={img(article.imageSeed, 240, 240)}
          alt=""
          fill
          sizes="96px"
          className="img-zoom object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand shadow">
            {kind === "podcast" ? <Mic size={16} /> : <Play size={16} className="ml-0.5" />}
          </span>
        </span>
      </div>
      <div className="min-w-0 self-center">
        <h3 className="clamp-2 font-headline text-[0.98rem] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
          {article.title[locale]}
        </h3>
        <span className="mt-1 block text-xs text-muted">
          {article.readingMinutes} min · {formatViews(article.views, locale)}
        </span>
      </div>
    </Link>
  );
}

export default function MediaBlock({
  podcastTitle,
  videoTitle,
  podcasts,
  videos,
  locale,
  seeAllLabel,
}: {
  podcastTitle: string;
  videoTitle: string;
  podcasts: Article[];
  videos: Article[];
  locale: Locale;
  seeAllLabel: string;
}) {
  return (
    <section className="reveal grid gap-10 rounded-[6px] bg-ink px-6 py-10 text-white md:grid-cols-2 md:px-10">
      <div>
        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-3">
          <h2 className="flex items-center gap-2 font-headline text-xl font-bold">
            <Mic size={20} className="text-brand-light" /> {podcastTitle}
          </h2>
          <Link href="/section/podcasts" className="text-sm font-semibold text-brand-light">
            {seeAllLabel}
          </Link>
        </div>
        <div className="space-y-5 [&_h3]:text-white [&_span]:text-white/55">
          {podcasts.slice(0, 3).map((a) => (
            <MediaItem key={a.id} article={a} locale={locale} kind="podcast" />
          ))}
        </div>
      </div>
      <div className="md:border-l md:border-white/15 md:pl-10">
        <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-3">
          <h2 className="flex items-center gap-2 font-headline text-xl font-bold">
            <Play size={20} className="text-brand-light" /> {videoTitle}
          </h2>
          <Link href="/section/videos" className="text-sm font-semibold text-brand-light">
            {seeAllLabel}
          </Link>
        </div>
        <div className="space-y-5 [&_h3]:text-white [&_span]:text-white/55">
          {videos.slice(0, 3).map((a) => (
            <MediaItem key={a.id} article={a} locale={locale} kind="video" />
          ))}
        </div>
      </div>
    </section>
  );
}
