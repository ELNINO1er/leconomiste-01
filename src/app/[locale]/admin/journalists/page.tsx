import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus, FileText } from "lucide-react";
import type { Locale } from "@/lib/types";
import { AUTHORS } from "@/lib/reference";
import { getByAuthor } from "@/lib/articles";
import { img, formatViews } from "@/lib/utils";
import { XIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { PageHeader } from "@/components/admin/ui";

export default async function AdminJournalists({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;
  const t = await getTranslations("admin");

  return (
    <>
      <PageHeader
        title={t("nav.journalists")}
        description={`${AUTHORS.length} ${t("nav.journalists").toLowerCase()}`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Plus size={16} /> {t("nav.journalists")}
          </button>
        }
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AUTHORS.map((a) => {
          const articles = getByAuthor(a.id);
          const totalViews = articles.reduce((s, x) => s + x.views, 0);
          return (
            <div
              key={a.id}
              className="rounded-lg border border-line bg-white p-5 shadow-soft"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={img(a.avatarSeed, 120, 120)}
                  alt={a.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <h3 className="font-headline text-lg font-bold text-ink">{a.name}</h3>
                  <p className="truncate text-xs text-muted">{a.role[l]}</p>
                </div>
              </div>
              <p className="clamp-2 mt-3 text-sm text-muted">{a.bio[l]}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="flex items-center gap-1.5 text-ink-soft">
                  <FileText size={15} className="text-brand" />
                  {articles.length} {t("table.articles").toLowerCase()}
                </span>
                <span className="font-semibold text-ink">{formatViews(totalViews, l)}</span>
              </div>
              <div className="mt-3 flex gap-2">
                {a.twitter && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted">
                    <XIcon size={14} />
                  </span>
                )}
                {a.linkedin && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted">
                    <LinkedInIcon size={14} />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
