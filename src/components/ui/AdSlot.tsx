import { cx } from "@/lib/utils";

/** Visual placeholder for an advertising slot (Google Ads / banner). */
export default function AdSlot({
  format = "leaderboard",
  className,
}: {
  format?: "leaderboard" | "rectangle" | "billboard";
  className?: string;
}) {
  const size =
    format === "billboard"
      ? "h-[180px] md:h-[250px]"
      : format === "rectangle"
        ? "h-[250px]"
        : "h-[90px] md:h-[110px]";

  return (
    <div
      className={cx(
        "flex w-full items-center justify-center rounded-[4px] border border-dashed border-line bg-mist/70",
        size,
        className,
      )}
      aria-hidden
    >
      <div className="text-center">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          Publicité
        </span>
        <span className="mt-1 block font-headline text-sm text-muted/70">
          Emplacement {format}
        </span>
      </div>
    </div>
  );
}
