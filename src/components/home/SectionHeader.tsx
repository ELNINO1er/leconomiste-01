import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function SectionHeader({
  title,
  href,
  seeAllLabel,
  accent = true,
}: {
  title: string;
  href?: string;
  seeAllLabel?: string;
  accent?: boolean;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink/90 pb-2">
      <h2
        className={`font-headline text-2xl font-bold tracking-tight text-ink md:text-[1.7rem] ${
          accent ? "rule-accent pt-3" : ""
        }`}
      >
        {title}
      </h2>
      {href && seeAllLabel && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-1 text-sm font-semibold text-brand"
        >
          {seeAllLabel}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
