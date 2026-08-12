"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { ChevronDown, Globe } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { COUNTRIES } from "@/lib/reference";
import type { Locale } from "@/lib/types";
import { cx } from "@/lib/utils";

export default function CountrySelector({ label }: { label: string }) {
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe size={14} />
        <span className="hidden sm:inline">{label}</span>
        <ChevronDown size={13} className={cx("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-52 rounded-md border border-line bg-white p-1.5 shadow-lg"
          role="listbox"
        >
          {COUNTRIES.map((c) => (
            <Link
              key={c.code}
              href={`/section/${c.code}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded px-2.5 py-1.5 text-sm text-ink-soft transition-colors hover:bg-mist"
            >
              <span className="text-base leading-none">{c.flag}</span>
              {c.name[locale]}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
