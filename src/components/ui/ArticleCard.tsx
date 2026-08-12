import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Clock, Mic, PlayCircle } from "lucide-react";
import type { Article, Locale } from "@/lib/types";
import { getAuthor } from "@/lib/reference";
import { categoryLabel } from "@/lib/labels";
import { cx, formatDate, img, timeAgo } from "@/lib/utils";

type Variant = "hero" | "feature" | "default" | "horizontal" | "compact";

interface Props {
  article: Article;
  locale: Locale;
  variant?: Variant;
  className?: string;
  priority?: boolean;
}

function MediaBadge({ format }: { format: Article["format"] }) {
  if (format === "video")
    return (
      <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
        <PlayCircle size={13} /> Vidéo
      </span>
    );
  if (format === "podcast")
    return (
      <span className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
        <Mic size={13} /> Podcast
      </span>
    );
  return null;
}

export default function ArticleCard({
  article,
  locale,
  variant = "default",
  className,
  priority,
}: Props) {
  const author = getAuthor(article.authorId);
  const href = `/article/${article.slug}`;
  const cat = categoryLabel(article.category, locale);

  if (variant === "compact") {
    return (
      <Link
        href={href}
        className="group flex items-start gap-3 border-b border-line py-3 last:border-0"
      >
        <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[3px] bg-mist">
          <Image
            src={img(article.imageSeed, 160, 128)}
            alt=""
            fill
            sizes="80px"
            className="img-zoom object-cover"
          />
        </div>
        <div className="min-w-0">
          <span className="kicker">{cat}</span>
          <h4 className="clamp-2 font-headline text-[0.95rem] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
            {article.title[locale]}
          </h4>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link
        href={href}
        className={cx(
          "group grid grid-cols-[1.1fr_1fr] gap-5 border-b border-line pb-6",
          className,
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-mist">
          <MediaBadge format={article.format} />
          <Image
            src={img(article.imageSeed, 640, 400)}
            alt=""
            fill
            sizes="(max-width:768px) 45vw, 320px"
            className="img-zoom object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <span className="kicker mb-1.5">{cat}</span>
          <h3 className="clamp-3 font-headline text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
            {article.title[locale]}
          </h3>
          <p className="clamp-2 mt-2 hidden text-sm text-muted sm:block">
            {article.excerpt[locale]}
          </p>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-muted">
            <span>{timeAgo(article.publishedAt, locale)}</span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {article.readingMinutes} min
            </span>
          </div>
        </div>
      </Link>
    );
  }

  const isHero = variant === "hero";
  const isFeature = variant === "feature";

  return (
    <Link href={href} className={cx("group flex flex-col", className)}>
      <div
        className={cx(
          "relative overflow-hidden rounded-[3px] bg-mist",
          isHero ? "aspect-[16/10]" : isFeature ? "aspect-[16/10]" : "aspect-[16/10]",
        )}
      >
        <MediaBadge format={article.format} />
        {article.sponsored && (
          <span className="absolute right-3 top-3 z-10 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">
            Sponsorisé
          </span>
        )}
        <Image
          src={img(article.imageSeed, isHero ? 1200 : 720, isHero ? 750 : 450)}
          alt=""
          fill
          priority={priority}
          sizes={isHero ? "(max-width:1024px) 100vw, 66vw" : "(max-width:768px) 100vw, 33vw"}
          className="img-zoom object-cover"
        />
      </div>
      <div className={cx("flex flex-col", isHero ? "mt-4" : "mt-3")}>
        <span className="kicker mb-1.5">{cat}</span>
        <h3
          className={cx(
            "font-headline font-semibold leading-tight text-ink transition-colors group-hover:text-brand",
            isHero
              ? "clamp-3 text-2xl md:text-[2rem]"
              : isFeature
                ? "clamp-3 text-xl"
                : "clamp-3 text-lg",
          )}
        >
          {article.title[locale]}
        </h3>
        {(isHero || isFeature) && (
          <p className="clamp-2 mt-2 text-sm text-muted md:text-[0.95rem]">
            {article.excerpt[locale]}
          </p>
        )}
        <div className="mt-3 flex items-center gap-2 text-xs text-muted">
          {author && <span className="font-medium text-ink-soft">{author.name}</span>}
          <span aria-hidden>·</span>
          <span>{formatDate(article.publishedAt, locale)}</span>
          <span aria-hidden>·</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {article.readingMinutes} min
          </span>
        </div>
      </div>
    </Link>
  );
}
