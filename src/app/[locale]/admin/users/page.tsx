import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Plus, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/types";
import { AUTHORS } from "@/lib/reference";
import { getByAuthor } from "@/lib/articles";
import { img } from "@/lib/utils";
import { PageHeader, TableShell, Badge } from "@/components/admin/ui";

const ROLES: Record<string, { fr: string; en: string; key: string }> = {
  "a-kone": { fr: "Administratrice", en: "Administrator", key: "admin" },
  "a-diallo": { fr: "Éditeur", en: "Editor", key: "editor" },
  "a-mensah": { fr: "Journaliste", en: "Journalist", key: "journalist" },
  "a-traore": { fr: "Journaliste", en: "Journalist", key: "journalist" },
  "a-lambert": { fr: "Éditrice", en: "Editor", key: "editor" },
  "a-okoro": { fr: "Éditorialiste", en: "Columnist", key: "journalist" },
};

const roleStyle: Record<string, string> = {
  admin: "bg-brand/10 text-brand border-brand/20",
  editor: "bg-sky-50 text-sky-700 border-sky-200",
  journalist: "bg-mist text-ink-soft border-line",
};

export default async function AdminUsers({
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
        title={t("nav.users")}
        description={`${AUTHORS.length} ${t("nav.users").toLowerCase()}`}
        action={
          <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            <Plus size={16} /> {t("nav.users")}
          </button>
        }
      />
      <TableShell
        head={
          <tr>
            <th className="px-4 py-3">{t("nav.users")}</th>
            <th className="px-4 py-3">{t("table.email")}</th>
            <th className="px-4 py-3">{t("table.role")}</th>
            <th className="px-4 py-3 text-right">{t("table.articles")}</th>
            <th className="px-4 py-3">{t("table.status")}</th>
          </tr>
        }
      >
        {AUTHORS.map((a) => {
          const role = ROLES[a.id] ?? { fr: "Journaliste", en: "Journalist", key: "journalist" };
          const email = `${a.name.toLowerCase().replace(/[^a-z]+/g, ".").replace(/^\.|\.$/g, "")}@leconomiste.com`;
          return (
            <tr key={a.id} className="hover:bg-mist/50">
              <td className="px-4 py-3">
                <span className="flex items-center gap-3">
                  <Image
                    src={img(a.avatarSeed, 80, 80)}
                    alt={a.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <span className="font-medium text-ink">{a.name}</span>
                </span>
              </td>
              <td className="px-4 py-3 text-muted">{email}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${roleStyle[role.key]}`}
                >
                  {role.key === "admin" && <ShieldCheck size={12} />}
                  {l === "fr" ? role.fr : role.en}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-semibold text-ink">
                {getByAuthor(a.id).length}
              </td>
              <td className="px-4 py-3">
                <Badge status="active" label={t("table.published")} />
              </td>
            </tr>
          );
        })}
      </TableShell>
    </>
  );
}
