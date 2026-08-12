import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PRIMARY_NAV } from "./nav-config";
import { COUNTRIES } from "@/lib/reference";
import type { Locale } from "@/lib/types";
import NewsletterForm from "@/components/ui/NewsletterForm";
import {
  FacebookIcon,
  XIcon,
  LinkedInIcon,
  YouTubeIcon,
  InstagramIcon,
} from "@/components/ui/BrandIcons";

const SOCIALS = [
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: XIcon, label: "X", href: "#" },
  { icon: LinkedInIcon, label: "LinkedIn", href: "#" },
  { icon: YouTubeIcon, label: "YouTube", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
];

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = 2026;

  const editorial = PRIMARY_NAV.slice(4, 14);

  return (
    <footer className="mt-20 border-t-4 border-brand bg-ink text-white/80">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand + about */}
          <div>
            <span className="font-headline text-2xl font-bold text-white">
              L<span className="text-brand-light">&rsquo;</span>Économiste
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {t("footer.aboutText")}
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-white"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.categories")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {editorial.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-white/60 transition-colors hover:text-white"
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.countries")}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COUNTRIES.map((c) => (
                <li key={c.code}>
                  <Link
                    href={`/section/${c.code}`}
                    className="flex items-center gap-2 text-white/60 transition-colors hover:text-white"
                  >
                    <span>{c.flag}</span>
                    {c.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {t("footer.newsletterCta")}
            </h3>
            <p className="mb-4 text-sm text-white/60">{t("newsletter.subtitle")}</p>
            <NewsletterForm variant="dark" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/50 md:flex-row">
          <p>
            © {year} L&rsquo;Économiste. {t("footer.rights")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#" className="hover:text-white">{t("footer.legal")}</a>
            <a href="#" className="hover:text-white">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-white">{t("footer.terms")}</a>
            <a href="#" className="hover:text-white">{t("footer.advertising")}</a>
            <a href="#" className="hover:text-white">{t("footer.contact")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
