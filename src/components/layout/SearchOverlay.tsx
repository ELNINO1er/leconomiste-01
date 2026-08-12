"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Search, X, TrendingUp } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { cx } from "@/lib/utils";

const TRENDING = ["BCEAO", "Cacao", "Fintech", "ZLECAf", "BRVM", "IA", "Diaspora"];

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("actions");
  const router = useRouter();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  function submit(term?: string) {
    const value = (term ?? q).trim();
    if (!value) return;
    onClose();
    router.push({ pathname: "/search", query: { q: value } });
  }

  return (
    <div
      className={cx(
        "fixed inset-0 z-[80] transition-opacity duration-300",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={cx(
          "absolute inset-x-0 top-0 bg-white shadow-xl transition-transform duration-300",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="container-page py-8 md:py-12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-2 flex items-center justify-between">
              <span className="kicker">{t("searchHint")}</span>
              <button
                onClick={onClose}
                className="flex items-center gap-1 text-sm text-muted hover:text-ink"
              >
                <X size={16} /> {t("close")}
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit();
              }}
              className="flex items-center gap-3 border-b-2 border-ink pb-3"
            >
              <Search size={26} className="shrink-0 text-brand" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full bg-transparent font-headline text-2xl outline-none placeholder:text-muted md:text-3xl"
              />
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                <TrendingUp size={14} /> {t("trending")}
              </span>
              {TRENDING.map((term) => (
                <button
                  key={term}
                  onClick={() => submit(term)}
                  className="rounded-full border border-line bg-mist px-3 py-1.5 text-sm text-ink-soft transition-colors hover:border-brand hover:text-brand"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
