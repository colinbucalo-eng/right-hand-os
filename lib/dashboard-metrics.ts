import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  Briefcase,
  CalendarClock,
  CircleDollarSign,
  FileText,
  HandCoins,
  PiggyBank,
  Star,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

export type DashboardMetric = {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    direction: "up" | "down" | "neutral";
    label: string;
  };
};

export const dashboardMetrics: DashboardMetric[] = [
  {
    id: "today-revenue",
    label: "Today's Revenue",
    value: "$4,850",
    icon: CircleDollarSign,
    trend: { value: "+18%", direction: "up", label: "vs yesterday" },
  },
  {
    id: "weekly-revenue",
    label: "Weekly Revenue",
    value: "$28,400",
    icon: TrendingUp,
    trend: { value: "+9.2%", direction: "up", label: "vs last week" },
  },
  {
    id: "monthly-revenue",
    label: "Monthly Revenue",
    value: "$284,500",
    icon: Banknote,
    trend: { value: "+12.4%", direction: "up", label: "vs last month" },
  },
  {
    id: "total-revenue",
    label: "Total Revenue",
    value: "$1.42M",
    icon: Wallet,
    trend: { value: "YTD", direction: "neutral", label: "Jan–Jun 2026" },
  },
  {
    id: "jobs-today",
    label: "Jobs Today",
    value: "6",
    icon: Briefcase,
    trend: { value: "2 moving", direction: "neutral", label: "4 service" },
  },
  {
    id: "jobs-week",
    label: "Jobs This Week",
    value: "23",
    icon: CalendarClock,
    trend: { value: "+4", direction: "up", label: "vs prior week" },
  },
  {
    id: "leads-today",
    label: "Leads Today",
    value: "4",
    icon: UserPlus,
    trend: { value: "2 qualified", direction: "neutral", label: "same-day" },
  },
  {
    id: "conversion-rate",
    label: "Conversion Rate",
    value: "34%",
    icon: Target,
    trend: { value: "+2.1%", direction: "up", label: "30-day rolling" },
  },
  {
    id: "avg-job-value",
    label: "Average Job Value",
    value: "$2,840",
    icon: HandCoins,
    trend: { value: "+$180", direction: "up", label: "vs last month" },
  },
  {
    id: "outstanding-quotes",
    label: "Outstanding Quotes",
    value: "$126,800",
    icon: FileText,
    trend: { value: "7 open", direction: "neutral", label: "awaiting response" },
  },
  {
    id: "follow-ups-due",
    label: "Follow-Ups Due",
    value: "7",
    icon: Users,
    trend: { value: "3 overdue", direction: "down", label: "needs action" },
  },
  {
    id: "reviews-received",
    label: "Reviews Received",
    value: "12",
    icon: Star,
    trend: { value: "4.9 avg", direction: "up", label: "this month" },
  },
  {
    id: "business-savings",
    label: "Business Savings",
    value: "$18,420",
    icon: PiggyBank,
    trend: { value: "+$2,100", direction: "up", label: "operating reserve" },
  },
  {
    id: "marketing-reserve",
    label: "Marketing Reserve",
    value: "$8,500",
    icon: TrendingUp,
    trend: { value: "Q2 budget", direction: "neutral", label: "62% remaining" },
  },
  {
    id: "alex-profit",
    label: "Alex Profit",
    value: "$42,800",
    icon: CircleDollarSign,
    trend: { value: "MTD", direction: "up", label: "owner allocation" },
  },
  {
    id: "colin-profit",
    label: "Colin Profit",
    value: "$41,200",
    icon: CircleDollarSign,
    trend: { value: "MTD", direction: "up", label: "owner allocation" },
  },
];
