import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import NewsletterForm from "@/components/ui/NewsletterForm";

export default function NewsletterBand() {
  const t = useTranslations("newsletter");
  return (
    <section
      id="newsletter"
      className="reveal scroll-mt-24 overflow-hidden rounded-[6px] border border-line bg-mist"
    >
      <div className="grid items-center gap-8 p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
            <Mail size={14} /> Newsletter
          </span>
          <h2 className="mt-4 font-headline text-2xl font-bold leading-tight text-ink md:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-md text-muted">{t("subtitle")}</p>
        </div>
        <div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
