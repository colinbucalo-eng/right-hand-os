import {
  BarChart3,
  Briefcase,
  Calendar,
  FileText,
  LayoutDashboard,
  LineChart,
  Megaphone,
  Receipt,
  Settings,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import type { NavSection } from "@/types/navigation";

const DASHBOARD = "/dashboard";

export const navigationSections: NavSection[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: DASHBOARD,
        icon: LayoutDashboard,
        description: "Business performance at a glance",
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        label: "Leads",
        href: `${DASHBOARD}/leads`,
        icon: UserPlus,
        description: "Pipeline and prospect management",
      },
      {
        label: "Customers",
        href: `${DASHBOARD}/customers`,
        icon: Users,
        description: "Client relationships and accounts",
      },
      {
        label: "Jobs",
        href: `${DASHBOARD}/jobs`,
        icon: Briefcase,
        description: "Active projects and work orders",
      },
      {
        label: "Calendar",
        href: `${DASHBOARD}/calendar`,
        icon: Calendar,
        description: "Schedule and appointments",
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        label: "Quotes",
        href: `${DASHBOARD}/quotes`,
        icon: FileText,
        description: "Estimates and proposals",
      },
      {
        label: "Invoices",
        href: `${DASHBOARD}/invoices`,
        icon: Receipt,
        description: "Billing and receivables",
      },
      {
        label: "Expenses",
        href: `${DASHBOARD}/expenses`,
        icon: Wallet,
        description: "Costs and vendor spend",
      },
      {
        label: "Robinhood Trading",
        href: `${DASHBOARD}/robinhood`,
        icon: LineChart,
        description: "Agentic trading via Robinhood's MCP server",
      },
    ],
  },
  {
    title: "Growth",
    items: [
      {
        label: "Marketing",
        href: `${DASHBOARD}/marketing`,
        icon: Megaphone,
        description: "Campaigns and outreach",
      },
      {
        label: "Reports",
        href: `${DASHBOARD}/reports`,
        icon: BarChart3,
        description: "Analytics and insights",
      },
      {
        label: "Automations",
        href: `${DASHBOARD}/automations`,
        icon: Zap,
        description: "Workflows and triggers",
      },
      {
        label: "AI Assistant",
        href: `${DASHBOARD}/ai-assistant`,
        icon: Sparkles,
        description: "Intelligent business support",
      },
    ],
  },
  {
    title: "System",
    items: [
      {
        label: "Settings",
        href: `${DASHBOARD}/settings`,
        icon: Settings,
        description: "Company and account preferences",
      },
    ],
  },
];

export const allNavItems = navigationSections.flatMap(
  (section) => section.items,
);

export function getPageTitle(pathname: string): string {
  const match = allNavItems.find((item) =>
    item.href === DASHBOARD
      ? pathname === DASHBOARD
      : pathname.startsWith(item.href),
  );
  return match?.label ?? "Dashboard";
}

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === DASHBOARD) {
    return pathname === DASHBOARD;
  }
  return pathname.startsWith(href);
}
