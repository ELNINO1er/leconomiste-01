"use client";

import { useTranslations } from "next-intl";
import { Bell, Plus, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default function AdminTopbar() {
  const t = useTranslations("admin");
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-line bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
      <div className="ml-12 flex flex-1 items-center lg:ml-0">
        <div className="relative w-full max-w-sm">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            placeholder={t("search")}
            className="w-full rounded-full border border-line bg-mist/60 py-2 pl-9 pr-4 text-sm outline-none transition-colors focus:border-brand focus:bg-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <LanguageSwitcher compact />
        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft hover:border-brand hover:text-brand"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand" />
        </button>
        <Link
          href="/admin/articles"
          className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:inline-flex"
        >
          <Plus size={16} /> {t("table.new")}
        </Link>
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-white"
          title="Aïcha Koné"
        >
          AK
        </span>
      </div>
    </header>
  );
}
