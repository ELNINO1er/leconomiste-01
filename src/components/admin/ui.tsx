import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cx } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-headline text-2xl font-bold text-ink md:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({
  children,
  className,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div className={cx("rounded-lg border border-line bg-white p-5 shadow-soft", className)}>
      {title && (
        <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-ink-soft">{title}</h3>
      )}
      {children}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  deltaSuffix,
}: {
  label: string;
  value: string;
  delta?: number;
  icon: LucideIcon;
  deltaSuffix?: string;
}) {
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <Icon size={18} />
        </span>
      </div>
      <div className="mt-3 font-headline text-3xl font-bold text-ink">{value}</div>
      {delta !== undefined && (
        <div className="mt-2 flex items-center gap-1 text-xs">
          <span
            className={cx(
              "flex items-center gap-0.5 font-semibold",
              positive ? "text-emerald-600" : "text-brand",
            )}
          >
            {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {Math.abs(delta)}%
          </span>
          <span className="text-muted">{deltaSuffix}</span>
        </div>
      )}
    </div>
  );
}

const STATUS_STYLES: Record<string, string> = {
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-amber-50 text-amber-700 border-amber-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  review: "bg-sky-50 text-sky-700 border-sky-200",
  spam: "bg-red-50 text-red-700 border-red-200",
  ended: "bg-gray-100 text-gray-500 border-gray-200",
};

export function Badge({ status, label }: { status: string; label: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        STATUS_STYLES[status] ?? "bg-mist text-muted border-line",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export function BarChart({
  data,
  height = 160,
}: {
  data: number[];
  height?: number;
}) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {data.map((v, i) => (
        <div key={i} className="group relative flex h-full flex-1 items-end">
          <div
            className="w-full rounded-t bg-gradient-to-t from-brand/70 to-brand transition-all hover:from-brand hover:to-brand-light"
            style={{ height: `${(v / max) * 100}%` }}
          />
        </div>
      ))}
    </div>
  );
}

export function ProgressBar({
  value,
  label,
  valueLabel,
}: {
  value: number; // 0-100
  label: string;
  valueLabel?: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-ink-soft">{label}</span>
        <span className="font-semibold text-ink">{valueLabel ?? `${value}%`}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-mist">
        <div
          className="h-full rounded-full bg-brand"
          style={{ width: `${Math.min(100, value)}%` }}
        />
      </div>
    </div>
  );
}

export function TableShell({
  head,
  children,
}: {
  head: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-white shadow-soft">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-line bg-mist/60 text-xs uppercase tracking-wide text-muted">
          {head}
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}
