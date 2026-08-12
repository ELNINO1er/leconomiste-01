"use client";

import { Link } from "@/i18n/navigation";

export interface TickerItem {
  title: string;
  href: string;
}

export default function BreakingTicker({
  label,
  items,
}: {
  label: string;
  items: TickerItem[];
}) {
  const doubled = [...items, ...items];
  return (
    <div className="flex items-stretch overflow-hidden border-y border-line bg-white">
      <div className="flex shrink-0 items-center gap-2 bg-brand px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
        <span className="live-dot inline-block h-2 w-2 rounded-full bg-white" />
        {label}
      </div>
      <div className="ticker-track relative flex-1 overflow-hidden">
        <div className="animate-ticker flex w-max items-center whitespace-nowrap py-2">
          {doubled.map((it, i) => (
            <Link
              key={i}
              href={it.href}
              className="mx-6 text-sm text-ink-soft transition-colors hover:text-brand"
            >
              <span className="mr-2 text-brand">▪</span>
              {it.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
