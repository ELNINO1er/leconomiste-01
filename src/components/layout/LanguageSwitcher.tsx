"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cx } from "@/lib/utils";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function switchTo(next: string) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next as (typeof routing.locales)[number] });
    });
  }

  return (
    <div
      className={cx(
        "inline-flex items-center rounded-full border border-line bg-white p-0.5",
        pending && "opacity-60",
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          aria-pressed={l === locale}
          className={cx(
            "rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors",
            l === locale ? "bg-ink text-white" : "text-muted hover:text-ink",
            compact && "px-2 py-0.5",
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
