import type { ModulePageConfig } from "@/lib/module-pages";

import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardDescription,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import {
  rowStatusLabel,
  rowStatusToBadge,
  StatusBadge,
} from "@/components/ui/status-badge";

type ModulePageShellProps = {
  config: ModulePageConfig;
};

export function ModulePageShell({ config }: ModulePageShellProps) {
  const Icon = config.icon;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={config.title}
        description={config.description}
        badge={
          <StatusBadge label={config.statusLabel} variant={config.statusVariant} />
        }
      />

      <section aria-label={`${config.title} highlights`}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {config.highlights.map((item) => (
            <MetricCard
              key={item.label}
              label={item.label}
              value={item.value}
              icon={Icon}
              compact
            />
          ))}
        </div>
      </section>

      <section
        aria-label={`${config.title} overview`}
        className="grid gap-6 lg:grid-cols-5"
      >
        <PremiumCard variant="elevated" glow className="lg:col-span-2">
          <PremiumCardHeader>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-gold-muted text-brand-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <PremiumCardTitle>{config.headline}</PremiumCardTitle>
                <PremiumCardDescription className="mt-1.5 text-base leading-relaxed">
                  {config.summary}
                </PremiumCardDescription>
              </div>
            </div>
          </PremiumCardHeader>
          <PremiumCardContent>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Module capabilities
            </h4>
            <ul className="grid gap-2">
              {config.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2 rounded-xl border border-border-premium bg-surface/60 px-3 py-2.5 text-sm text-muted"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                    aria-hidden="true"
                  />
                  {capability}
                </li>
              ))}
            </ul>
          </PremiumCardContent>
        </PremiumCard>

        <PremiumCard variant="elevated" glow className="lg:col-span-3">
          <PremiumCardHeader>
            <PremiumCardTitle>Recent activity</PremiumCardTitle>
            <PremiumCardDescription>
              Sample records for the {config.title.toLowerCase()} workspace
            </PremiumCardDescription>
          </PremiumCardHeader>
          <PremiumCardContent>
            <ul className="divide-y divide-border-premium">
              {config.sampleRows.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-brand-white">
                      {row.primary}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{row.secondary}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                    <StatusBadge
                      label={rowStatusLabel(row.status)}
                      variant={rowStatusToBadge(row.status)}
                    />
                    <span className="text-xs text-muted-foreground">{row.meta}</span>
                  </div>
                </li>
              ))}
            </ul>
          </PremiumCardContent>
        </PremiumCard>
      </section>
    </div>
  );
}
