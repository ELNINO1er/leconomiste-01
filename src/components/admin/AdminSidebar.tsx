"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { ADMIN_NAV } from "./nav";
import { cx } from "@/lib/utils";

export default function AdminSidebar() {
  const t = useTranslations("admin");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Link href="/admin" className="font-headline text-xl font-bold text-white">
          L<span className="text-brand-light">&rsquo;</span>Éco
          <span className="ml-1 rounded bg-brand px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
            Admin
          </span>
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="text-white/60 hover:text-white lg:hidden"
          aria-label="Fermer"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {ADMIN_NAV.map((group, gi) => (
          <div key={gi} className="mb-5">
            {group.titleKey && (
              <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
                {t(`groups.${group.titleKey}`)}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cx(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-brand text-white"
                          : "text-white/65 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <Icon size={17} className={active ? "text-white" : "text-white/50"} />
                      {t(`nav.${item.key}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white/65 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ExternalLink size={16} /> {t("backToSite")}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-md bg-ink text-white shadow-lg lg:hidden"
        aria-label="Menu"
      >
        <Menu size={20} />
      </button>

      {/* Desktop */}
      <aside className="hidden w-64 shrink-0 bg-ink lg:block">
        <div className="sticky top-0 h-screen">{content}</div>
      </aside>

      {/* Mobile drawer */}
      <div
        className={cx(
          "fixed inset-0 z-40 lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className={cx(
            "absolute inset-0 bg-black/50 transition-opacity",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cx(
            "absolute inset-y-0 left-0 w-64 bg-ink transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {content}
        </div>
      </div>
    </>
  );
}
