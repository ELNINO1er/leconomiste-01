"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MessageSquare, ThumbsUp } from "lucide-react";

interface Comment {
  id: number;
  author: string;
  initials: string;
  time: string;
  text: string;
  likes: number;
}

const SEED: Comment[] = [
  {
    id: 1,
    author: "Fatou B.",
    initials: "FB",
    time: "il y a 2 h",
    text: "Analyse très claire. La question de la transformation locale est effectivement centrale pour capter davantage de valeur ajoutée.",
    likes: 14,
  },
  {
    id: 2,
    author: "Jean-Marc K.",
    initials: "JK",
    time: "il y a 5 h",
    text: "Merci pour cet éclairage. Il faudrait aussi parler du financement des PME qui restent le maillon faible.",
    likes: 8,
  },
];

export default function Comments() {
  const t = useTranslations("article");
  const [comments, setComments] = useState<Comment[]>(SEED);
  const [text, setText] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setComments((c) => [
      { id: Date.now(), author: "Vous", initials: "VS", time: "à l'instant", text: value, likes: 0 },
      ...c,
    ]);
    setText("");
  }

  return (
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="flex items-center gap-2 font-headline text-2xl font-bold text-ink">
        <MessageSquare size={22} className="text-brand" />
        {t("commentsTitle")}
        <span className="text-base font-normal text-muted">({comments.length})</span>
      </h2>

      <form onSubmit={submit} className="mt-6">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("commentPlaceholder")}
          rows={3}
          className="w-full resize-none rounded-md border border-line bg-mist/50 p-4 text-sm outline-none transition-colors focus:border-brand focus:bg-white"
        />
        <div className="mt-3 flex justify-end">
          <button
            type="submit"
            className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
            disabled={!text.trim()}
          >
            {t("postComment")}
          </button>
        </div>
      </form>

      <ul className="mt-8 space-y-6">
        {comments.map((c) => (
          <li key={c.id} className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
              {c.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink">{c.author}</span>
                <span className="text-xs text-muted">{c.time}</span>
              </div>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{c.text}</p>
              <button className="mt-2 flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-brand">
                <ThumbsUp size={13} /> {c.likes}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
