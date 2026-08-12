import { setRequestLocale } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { TickerItem } from "@/components/layout/BreakingTicker";
import { getBreaking, getLatest } from "@/lib/articles";
import type { Locale } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;

  const breaking = getBreaking();
  const latest = getLatest(6);
  const pool = [...breaking, ...latest].slice(0, 8);
  const tickerItems: TickerItem[] = pool.map((a) => ({
    title: a.title[l],
    href: `/article/${a.slug}`,
  }));

  const todayLabel = formatDate(new Date().toISOString(), l);

  return (
    <>
      <Header tickerItems={tickerItems} todayLabel={todayLabel} />
      <ScrollReveal />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
