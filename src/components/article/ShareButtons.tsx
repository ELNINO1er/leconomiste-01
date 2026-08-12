"use client";

import { useState } from "react";
import { Send, Link2, Check } from "lucide-react";
import { cx } from "@/lib/utils";
import { FacebookIcon, XIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export default function ShareButtons({
  title,
  slug,
  label,
}: {
  title: string;
  slug: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window !== "undefined"
      ? window.location.href
      : `https://leconomiste.example/article/${slug}`;
  const enc = encodeURIComponent;

  const links = [
    { name: "Facebook", icon: <FacebookIcon size={16} />, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`, color: "hover:bg-[#1877F2]" },
    { name: "X", icon: <XIcon size={16} />, href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`, color: "hover:bg-black" },
    { name: "LinkedIn", icon: <LinkedInIcon size={16} />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, color: "hover:bg-[#0A66C2]" },
    { name: "WhatsApp", icon: <WhatsAppIcon size={16} />, href: `https://wa.me/?text=${enc(`${title} ${url}`)}`, color: "hover:bg-[#25D366]" },
    { name: "Telegram", icon: <Send size={16} />, href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`, color: "hover:bg-[#229ED9]" },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </span>
      {links.map((l) => (
        <a
          key={l.name}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={l.name}
          className={cx(
            "flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:text-white",
            l.color,
          )}
        >
          {l.icon}
        </a>
      ))}
      <button
        onClick={copy}
        aria-label="Copier le lien"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-brand hover:text-brand"
      >
        {copied ? <Check size={16} className="text-brand" /> : <Link2 size={16} />}
      </button>
    </div>
  );
}
