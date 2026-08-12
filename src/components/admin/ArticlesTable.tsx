"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search, Pencil, Trash2, Eye } from "lucide-react";
import { Badge, TableShell } from "./ui";
import { cx } from "@/lib/utils";

export interface AdminArticleRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  country: string;
  status: "published" | "draft" | "review";
  views: string;
  date: string;
}

const STATUS_TABS = ["all", "published", "review", "draft"] as const;

export default function ArticlesTable({ rows }: { rows: AdminArticleRow[] }) {
  const t = useTranslations("admin");
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<(typeof STATUS_TABS)[number]>("all");

  const filtered = useMemo(
    () =>
      rows.filter(
        (r) =>
          (tab === "all" || r.status === tab) &&
          (q === "" ||
            r.title.toLowerCase().includes(q.toLowerCase()) ||
            r.author.toLowerCase().includes(q.toLowerCase())),
      ),
    [rows, q, tab],
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 md:max-w-xs">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search")}
            className="w-full rounded-md border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
        <div className="flex items-center gap-1 rounded-md border border-line bg-white p-1">
          {STATUS_TABS.map((s) => (
            <button
              key={s}
              onClick={() => setTab(s)}
              className={cx(
                "rounded px-3 py-1.5 text-xs font-semibold transition-colors",
                tab === s ? "bg-ink text-white" : "text-muted hover:text-ink",
              )}
            >
              {s === "all" ? t("allLabel") : t(`table.${s}`)}
            </button>
          ))}
        </div>
      </div>

      <TableShell
        head={
          <tr>
            <th className="px-4 py-3">{t("table.title")}</th>
            <th className="px-4 py-3">{t("table.category")}</th>
            <th className="px-4 py-3">{t("table.author")}</th>
            <th className="px-4 py-3">{t("table.status")}</th>
            <th className="px-4 py-3 text-right">{t("table.views")}</th>
            <th className="px-4 py-3">{t("table.date")}</th>
            <th className="px-4 py-3 text-right">{t("table.actions")}</th>
          </tr>
        }
      >
        {filtered.map((r) => (
          <tr key={r.id} className="hover:bg-mist/50">
            <td className="max-w-[300px] px-4 py-3">
              <span className="block truncate font-medium text-ink" title={r.title}>
                {r.title}
              </span>
              <span className="text-xs text-muted">{r.country}</span>
            </td>
            <td className="px-4 py-3 text-muted">{r.category}</td>
            <td className="px-4 py-3 text-muted">{r.author}</td>
            <td className="px-4 py-3">
              <Badge status={r.status} label={t(`table.${r.status}`)} />
            </td>
            <td className="px-4 py-3 text-right font-semibold text-ink">{r.views}</td>
            <td className="px-4 py-3 text-muted">{r.date}</td>
            <td className="px-4 py-3">
              <div className="flex items-center justify-end gap-1.5">
                <button className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-mist hover:text-ink" title={t("table.view")}>
                  <Eye size={15} />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-mist hover:text-brand" title={t("table.edit")}>
                  <Pencil size={15} />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600" title={t("table.delete")}>
                  <Trash2 size={15} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </TableShell>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted">—</p>
      )}
    </div>
  );
}
