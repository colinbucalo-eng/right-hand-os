import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { PremiumCard } from "./premium-card";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <PremiumCard
      variant="elevated"
      className={cn("flex flex-col items-center py-12 text-center", className)}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-gold/20 bg-brand-gold-muted">
        <Icon className="h-6 w-6 text-brand-gold" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-brand-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </PremiumCard>
  );
}
