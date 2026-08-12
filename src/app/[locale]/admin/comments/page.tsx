import { getTranslations, setRequestLocale } from "next-intl/server";
import { RECENT_COMMENTS } from "@/lib/admin-data";
import { PageHeader } from "@/components/admin/ui";
import CommentsModeration, { type CommentRow } from "@/components/admin/CommentsModeration";

// Extra rows to make moderation feel real
const EXTRA: CommentRow[] = [
  { id: 6, author: "Mariam T.", article: "Coton : la filière face au défi de la valeur ajoutée", text: "Il faut soutenir les coopératives locales.", status: "approved", time: "il y a 4 h" },
  { id: 7, author: "buy_cheap_now", article: "Énergie : un méga-projet solaire pour le Sahel", text: "Promo -80% cliquez ici >>>", status: "spam", time: "il y a 5 h" },
  { id: 8, author: "Ousmane D.", article: "Diaspora : transformer les transferts en investissements", text: "Analyse pertinente, merci.", status: "pending", time: "il y a 6 h" },
];

export default async function AdminComments({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  const rows = [...RECENT_COMMENTS, ...EXTRA] as CommentRow[];

  return (
    <>
      <PageHeader title={t("nav.comments")} description={`${rows.length} ${t("nav.comments").toLowerCase()}`} />
      <CommentsModeration initial={rows} />
    </>
  );
}
