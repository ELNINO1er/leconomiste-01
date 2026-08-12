"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Trash2, ShieldAlert } from "lucide-react";
import { Badge } from "./ui";
import { cx } from "@/lib/utils";

export interface CommentRow {
  id: number;
  author: string;
  article: string;
  text: string;
  status: "approved" | "pending" | "spam";
  time: string;
}

const TABS = ["all", "pending", "approved", "spam"] as const;

export default function CommentsModeration({ initial }: { initial: CommentRow[] }) {
  const t = useTranslations("admin");
  const [rows, setRows] = useState(initial);
  const [tab, setTab] = useState<(typeof TABS)[number]>("all");

  const setStatus = (id: number, status: CommentRow["status"]) =>
    setRows((r) => r.map((c) => (c.id === id ? { ...c, status } : c)));
  const remove = (id: number) => setRows((r) => r.filter((c) => c.id !== id));

  const filtered = rows.filter((c) => tab === "all" || c.status === tab);
  const counts = {
    all: rows.length,
    pending: rows.filter((c) => c.status === "pending").length,
    approved: rows.filter((c) => c.status === "approved").length,
    spam: rows.filter((c) => c.status === "spam").length,
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1 rounded-md border border-line bg-white p-1">
        {TABS.map((s) => (
          <button
            key={s}
            onClick={() => setTab(s)}
            className={cx(
              "flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors",
              tab === s ? "bg-ink text-white" : "text-muted hover:text-ink",
            )}
          >
            {s === "all" ? t("allLabel") : t(`table.${s}`)}
            <span
              className={cx(
                "rounded-full px-1.5 text-[10px]",
                tab === s ? "bg-white/20" : "bg-mist",
              )}
            >
              {counts[s]}
            </span>
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {filtered.map((c) => (
          <li
            key={c.id}
            className="flex flex-col gap-3 rounded-lg border border-line bg-white p-4 shadow-soft sm:flex-row sm:items-center"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
              {c.author.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{c.author}</span>
                <Badge status={c.status} label={t(`table.${c.status}`)} />
                <span className="text-xs text-muted">{c.time}</span>
              </div>
              <p className="mt-1 text-sm text-ink-soft">{c.text}</p>
              <p className="mt-1 truncate text-xs text-muted">↳ {c.article}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {c.status !== "approved" && (
                <button
                  onClick={() => setStatus(c.id, "approved")}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-emerald-50 hover:text-emerald-600"
                  title={t("table.approved")}
                >
                  <Check size={16} />
                </button>
              )}
              {c.status !== "spam" && (
                <button
                  onClick={() => setStatus(c.id, "spam")}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-amber-50 hover:text-amber-600"
                  title={t("table.spam")}
                >
                  <ShieldAlert size={16} />
                </button>
              )}
              <button
                onClick={() => remove(c.id)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-red-50 hover:text-red-600"
                title={t("table.delete")}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-12 text-center text-sm text-muted">—</li>
        )}
      </ul>
    </div>
  );
}
