import { Calendar } from "lucide-react";

import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import {
  PremiumCard,
  PremiumCardContent,
  PremiumCardDescription,
  PremiumCardHeader,
  PremiumCardTitle,
} from "@/components/ui/premium-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { dashboardMetrics } from "@/lib/dashboard-metrics";

const recentActivity = [
  {
    id: "1",
    title: "Invoice paid — Summit Properties",
    detail: "Moving job RH-2026-0042 · $4,850 collected",
    time: "Today, 2:14 PM",
  },
  {
    id: "2",
    title: "New lead — Harborview Development",
    detail: "Pressure washing · Stamford, CT · Google Ads",
    time: "Today, 11:40 AM",
  },
  {
    id: "3",
    title: "Job completed — Chen Residence",
    detail: "Junk removal · Full truck · Crew B",
    time: "Today, 9:22 AM",
  },
  {
    id: "4",
    title: "Quote approved — Bedford Estate",
    detail: "Handyman scope · $3,850 · Ready to schedule",
    time: "Yesterday, 4:45 PM",
  },
  {
    id: "5",
    title: "5-star review received",
    detail: "Riverside Property Group · Google",
    time: "Yesterday, 1:08 PM",
  },
];

const priorityItems = [
  {
    id: "1",
    label: "Follow up — Harborview lead",
    meta: "Due today · Assigned to Alex",
    variant: "warning" as const,
  },
  {
    id: "2",
    label: "Invoice overdue — INV-2026-0142",
    meta: "$680 · 12 days past due",
    variant: "warning" as const,
  },
  {
    id: "3",
    label: "Quote expiring — Q-2026-0079",
    meta: "Harborview soft-wash · 3 days left",
    variant: "pending" as const,
  },
  {
    id: "4",
    label: "Crew A dispatch — 6 jobs today",
    meta: "All on schedule",
    variant: "active" as const,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Dashboard"
        description="Executive command center for Right Hand Enterprises — revenue, operations, and owner performance across Fairfield County and Westchester County."
        badge={<StatusBadge label="Live · Jun 21, 2026" variant="gold" />}
      />

      <section aria-label="Key performance metrics">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Performance metrics
          </h2>
          <span className="text-xs text-muted">Static sample data</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dashboardMetrics.map((metric) => (
            <MetricCard
              key={metric.id}
              label={metric.label}
              value={metric.value}
              icon={metric.icon}
              trend={metric.trend}
              compact
            />
          ))}
        </div>
      </section>

      <section
        aria-label="Activity and priorities"
        className="grid gap-6 xl:grid-cols-5"
      >
        <PremiumCard variant="elevated" glow className="xl:col-span-3">
          <PremiumCardHeader>
            <PremiumCardTitle>Recent activity</PremiumCardTitle>
            <PremiumCardDescription>
              Latest movements across sales, jobs, billing, and reviews
            </PremiumCardDescription>
          </PremiumCardHeader>
          <PremiumCardContent>
            <ul className="divide-y divide-border-premium">
              {recentActivity.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-brand-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{item.detail}</p>
                  </div>
                  <time className="mt-1 shrink-0 text-xs text-muted-foreground sm:mt-0">
                    {item.time}
                  </time>
                </li>
              ))}
            </ul>
          </PremiumCardContent>
        </PremiumCard>

        <PremiumCard variant="elevated" glow className="xl:col-span-2">
          <PremiumCardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              <PremiumCardTitle>Priority queue</PremiumCardTitle>
            </div>
            <PremiumCardDescription>
              Items requiring attention today
            </PremiumCardDescription>
          </PremiumCardHeader>
          <PremiumCardContent>
            <ul className="space-y-3">
              {priorityItems.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-border-premium bg-surface/60 px-4 py-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-brand-white">
                      {item.label}
                    </p>
                    <StatusBadge label="Today" variant={item.variant} />
                  </div>
                  <p className="mt-1.5 text-xs text-muted">{item.meta}</p>
                </li>
              ))}
            </ul>
          </PremiumCardContent>
        </PremiumCard>
      </section>
    </div>
  );
}
