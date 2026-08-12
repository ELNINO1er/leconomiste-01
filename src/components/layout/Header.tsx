"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, Search, X, Mail, User, LayoutDashboard, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { PRIMARY_NAV } from "./nav-config";
import LanguageSwitcher from "./LanguageSwitcher";
import CountrySelector from "./CountrySelector";
import SearchOverlay from "./SearchOverlay";
import BreakingTicker, { type TickerItem } from "./BreakingTicker";
import { cx } from "@/lib/utils";

function Logo({ small = false }: { small?: boolean }) {
  return (
    <span
      className={cx(
        "font-headline font-bold leading-none tracking-tight text-ink",
        small ? "text-xl" : "text-3xl md:text-[2.6rem]",
      )}
    >
      L<span className="text-brand">&rsquo;</span>Économiste
    </span>
  );
}

export default function Header({
  tickerItems,
  todayLabel,
}: {
  tickerItems: TickerItem[];
  todayLabel: string;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 220);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden border-b border-line bg-mist md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-muted">
            <span className="font-medium capitalize">{todayLabel}</span>
            <span aria-hidden>·</span>
            <span className="italic">{t("brand.slogan")}</span>
          </div>
          <div className="flex items-center gap-4">
            <CountrySelector label={t("actions.country")} />
            <span className="h-4 w-px bg-line" aria-hidden />
            <LanguageSwitcher compact />
            <span className="h-4 w-px bg-line" aria-hidden />
            <Link
              href="/admin"
              className="flex items-center gap-1 font-medium text-muted transition-colors hover:text-brand"
            >
              <LayoutDashboard size={13} /> {t("actions.admin")}
            </Link>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <div className="border-b border-line bg-white">
        <div className="container-page grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-4 md:py-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-mist md:hidden"
              aria-label={t("actions.menu")}
            >
              <Menu size={22} />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-line bg-mist px-4 py-2 text-sm text-muted transition-colors hover:border-brand hover:text-brand md:flex"
            >
              <Search size={16} />
              {t("actions.search")}
            </button>
          </div>

          <Link href="/" className="justify-self-center text-center" aria-label="L'Économiste">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-mist md:hidden"
              aria-label={t("actions.search")}
            >
              <Search size={20} />
            </button>
            <Link
              href="/#newsletter"
              className="hidden items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark md:inline-flex"
            >
              <Mail size={15} /> {t("actions.newsletter")}
            </Link>
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-ink px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white md:inline-flex"
            >
              <User size={15} /> {t("actions.login")}
            </Link>
          </div>
        </div>
      </div>

      {/* Primary nav — sticky */}
      <nav
        className={cx(
          "sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur transition-shadow",
          scrolled && "shadow-soft",
        )}
      >
        <div className="container-page flex items-center gap-4">
          <Link
            href="/"
            className={cx(
              "shrink-0 overflow-hidden transition-all duration-300",
              scrolled ? "max-w-[160px] opacity-100" : "max-w-0 opacity-0",
            )}
          >
            <Logo small />
          </Link>
          <ul className="scrollbar-none flex flex-1 items-center gap-0.5 overflow-x-auto">
            {PRIMARY_NAV.map((item) => (
              <li key={item.key} className="shrink-0">
                <Link
                  href={item.href}
                  className={cx(
                    "relative block whitespace-nowrap px-3 py-3 text-[0.9rem] font-medium transition-colors",
                    isActive(item.href)
                      ? "text-brand"
                      : "text-ink-soft hover:text-brand",
                  )}
                >
                  {t(`nav.${item.key}`)}
                  {isActive(item.href) && (
                    <span className="absolute inset-x-3 bottom-0 h-0.5 bg-brand" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Breaking ticker */}
      <BreakingTicker label={t("actions.breaking")} items={tickerItems} />

      {/* Mobile drawer */}
      <div
        className={cx(
          "fixed inset-0 z-[90] md:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className={cx(
            "absolute inset-0 bg-ink/50 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={cx(
            "absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white shadow-xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo small />
            <button
              onClick={() => setMobileOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-mist"
              aria-label={t("actions.close")}
            >
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-2 py-3">
            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cx(
                  "flex items-center justify-between rounded-md px-3 py-3 text-[0.95rem] font-medium transition-colors",
                  isActive(item.href) ? "bg-mist text-brand" : "text-ink hover:bg-mist",
                )}
              >
                {t(`nav.${item.key}`)}
                <ChevronRight size={16} className="text-muted" />
              </Link>
            ))}
          </div>
          <div className="space-y-3 border-t border-line px-5 py-4">
            <div className="flex items-center justify-between">
              <CountrySelector label={t("actions.country")} />
              <LanguageSwitcher />
            </div>
            <Link
              href="/#newsletter"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Mail size={16} /> {t("actions.newsletter")}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-ink px-4 py-2.5 text-sm font-semibold text-ink"
            >
              <User size={16} /> {t("actions.login")}
            </Link>
          </div>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
