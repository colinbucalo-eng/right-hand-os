import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";

import { PremiumCard } from "./premium-card";

type MetricTrend = {
  value: string;
  direction: "up" | "down" | "neutral";
  label: string;
};

type MetricCardProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: MetricTrend;
  className?: string;
  compact?: boolean;
};

export function MetricCard({
  label,
  value,
  icon: Icon,
  trend,
  className,
  compact = false,
}: MetricCardProps) {
  return (
    <PremiumCard
      variant="elevated"
      glow
      padding={compact ? "sm" : "md"}
      className={cn("group", className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "font-medium text-muted",
              compact ? "text-xs" : "text-sm",
            )}
          >
            {label}
          </p>
          <p
            className={cn(
              "mt-1.5 font-semibold tracking-tight text-brand-white",
              compact ? "text-xl" : "text-2xl sm:text-3xl",
            )}
          >
            {value}
          </p>
          {trend ? (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium",
                  trend.direction === "up" &&
                    "bg-emerald-500/10 text-emerald-400",
                  trend.direction === "down" && "bg-rose-500/10 text-rose-400",
                  trend.direction === "neutral" &&
                    "bg-brand-gold-muted text-brand-gold-light",
                )}
              >
                {trend.direction === "up" ? (
                  <TrendingUp className="h-3 w-3" aria-hidden="true" />
                ) : null}
                {trend.direction === "down" ? (
                  <TrendingDown className="h-3 w-3" aria-hidden="true" />
                ) : null}
                {trend.value}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {trend.label}
              </span>
            </div>
          ) : null}
        </div>
        <div
          className={cn(
            "flex shrink-0 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-gold-muted text-brand-gold",
            compact ? "h-9 w-9" : "h-10 w-10",
          )}
        >
          <Icon
            className={cn(compact ? "h-4 w-4" : "h-5 w-5")}
            aria-hidden="true"
          />
        </div>
      </div>
    </PremiumCard>
  );
}
