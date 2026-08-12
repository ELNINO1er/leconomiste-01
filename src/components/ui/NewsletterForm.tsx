"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Send } from "lucide-react";
import { cx } from "@/lib/utils";

export default function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const dark = variant === "dark";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setDone(true);
  }

  if (done) {
    return (
      <div
        className={cx(
          "flex items-center gap-2 rounded-md px-4 py-3 text-sm font-medium",
          dark ? "bg-white/10 text-white" : "bg-brand/5 text-brand",
        )}
      >
        <Check size={18} /> {t("success")}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholder")}
          className={cx(
            "w-full rounded-full border px-4 py-2.5 text-sm outline-none transition-colors",
            dark
              ? "border-white/25 bg-white/10 text-white placeholder:text-white/60 focus:border-white"
              : "border-line bg-white text-ink placeholder:text-muted focus:border-brand",
          )}
        />
        <button
          type="submit"
          className={cx(
            "flex shrink-0 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
            dark
              ? "bg-brand text-white hover:bg-brand-light"
              : "bg-brand text-white hover:bg-brand-dark",
          )}
        >
          <Send size={15} /> {t("cta")}
        </button>
      </div>
      <p className={cx("mt-2 text-xs", dark ? "text-white/55" : "text-muted")}>{t("consent")}</p>
    </form>
  );
}
