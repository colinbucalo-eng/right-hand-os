import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type StatusBadgeVariant =
  | "active"
  | "pending"
  | "completed"
  | "warning"
  | "scheduled"
  | "gold"
  | "neutral";

type StatusBadgeProps = {
  label: string;
  variant?: StatusBadgeVariant;
  className?: string;
};

const variantStyles: Record<StatusBadgeVariant, string> = {
  active: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  pending: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  completed: "border-white/10 bg-white/5 text-muted",
  warning: "border-rose-500/25 bg-rose-500/10 text-rose-400",
  scheduled: "border-sky-500/25 bg-sky-500/10 text-sky-400",
  gold: "border-brand-gold/30 bg-brand-gold-muted text-brand-gold-light",
  neutral: "border-border-strong bg-surface text-muted",
};

export function StatusBadge({
  label,
  variant = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}

const rowStatusMap: Record<
  "active" | "pending" | "completed" | "warning" | "scheduled",
  StatusBadgeVariant
> = {
  active: "active",
  pending: "pending",
  completed: "completed",
  warning: "warning",
  scheduled: "scheduled",
};

export function rowStatusToBadge(
  status: "active" | "pending" | "completed" | "warning" | "scheduled",
): StatusBadgeVariant {
  return rowStatusMap[status];
}

export function rowStatusLabel(
  status: "active" | "pending" | "completed" | "warning" | "scheduled",
): string {
  const labels = {
    active: "Active",
    pending: "Pending",
    completed: "Completed",
    warning: "Attention",
    scheduled: "Scheduled",
  };
  return labels[status];
}

type StatusDotProps = {
  variant?: StatusBadgeVariant;
  className?: string;
};

export function StatusDot({ variant = "neutral", className }: StatusDotProps) {
  const dotColors: Record<StatusBadgeVariant, string> = {
    active: "bg-emerald-400",
    pending: "bg-amber-400",
    completed: "bg-muted-foreground",
    warning: "bg-rose-400",
    scheduled: "bg-sky-400",
    gold: "bg-brand-gold",
    neutral: "bg-muted-foreground",
  };

  return (
    <span
      className={cn("h-2 w-2 shrink-0 rounded-full", dotColors[variant], className)}
      aria-hidden="true"
    />
  );
}

export type { LucideIcon };
