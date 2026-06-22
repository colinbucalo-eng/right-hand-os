import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Briefcase,
  Calendar,
  FileText,
  Megaphone,
  Receipt,
  Settings,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

export type ModuleSampleRow = {
  id: string;
  primary: string;
  secondary: string;
  status: "active" | "pending" | "completed" | "warning" | "scheduled";
  meta: string;
};

export type ModulePageConfig = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  headline: string;
  summary: string;
  statusLabel: string;
  statusVariant: "active" | "pending" | "completed" | "warning" | "gold" | "scheduled";
  highlights: { label: string; value: string }[];
  capabilities: string[];
  sampleRows: ModuleSampleRow[];
};

export const modulePages: Record<string, ModulePageConfig> = {
  leads: {
    slug: "leads",
    title: "Leads",
    description:
      "Capture, qualify, and convert prospects across Fairfield County and Westchester County.",
    icon: UserPlus,
    headline: "Lead pipeline command center",
    summary:
      "Track every inbound opportunity from first contact through quote — moving, junk removal, pressure washing, and handyman services.",
    statusLabel: "24 active leads",
    statusVariant: "active",
    highlights: [
      { label: "New today", value: "4" },
      { label: "Qualified", value: "11" },
      { label: "Quoted", value: "6" },
      { label: "Avg. response", value: "42 min" },
    ],
    capabilities: [
      "Kanban pipeline by stage",
      "Source and campaign attribution",
      "Service area validation",
      "Follow-up scheduling",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Harborview Development",
        secondary: "Pressure Washing · Stamford, CT",
        status: "pending",
        meta: "Follow-up today",
      },
      {
        id: "2",
        primary: "Summit Properties",
        secondary: "Moving · Darien, CT",
        status: "active",
        meta: "Quote sent",
      },
      {
        id: "3",
        primary: "Westfield Custom Homes",
        secondary: "Handyman · Greenwich, CT",
        status: "scheduled",
        meta: "Site visit Thu",
      },
    ],
  },
  customers: {
    slug: "customers",
    title: "Customers",
    description:
      "Unified client profiles with service history across all four service lines.",
    icon: Users,
    headline: "Customer relationship hub",
    summary:
      "Manage homeowners, property managers, and commercial accounts with complete visibility into jobs, quotes, and lifetime value.",
    statusLabel: "142 active accounts",
    statusVariant: "gold",
    highlights: [
      { label: "Repeat clients", value: "61%" },
      { label: "VIP accounts", value: "18" },
      { label: "LTV average", value: "$12,400" },
      { label: "At-risk", value: "3" },
    ],
    capabilities: [
      "Multi-property service addresses",
      "Job and invoice history",
      "Tags and account health signals",
      "Internal notes and timeline",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Riverside Property Group",
        secondary: "Property Manager · 6 jobs",
        status: "active",
        meta: "LTV $48,200",
      },
      {
        id: "2",
        primary: "Michael & Sarah Chen",
        secondary: "Residential · Stamford, CT",
        status: "completed",
        meta: "Last job May 12",
      },
      {
        id: "3",
        primary: "Bedford Estate Services",
        secondary: "Commercial · Bedford, NY",
        status: "active",
        meta: "VIP · Recurring",
      },
    ],
  },
  jobs: {
    slug: "jobs",
    title: "Jobs",
    description:
      "Track work orders from dispatch through completion with crew and status visibility.",
    icon: Briefcase,
    headline: "Job operations workspace",
    summary:
      "Monitor every engagement — local moves, junk hauls, pressure washing, and handyman tasks — with real-time status and crew assignment.",
    statusLabel: "18 in progress",
    statusVariant: "active",
    highlights: [
      { label: "Scheduled today", value: "6" },
      { label: "On schedule", value: "94%" },
      { label: "Unassigned", value: "2" },
      { label: "Avg. margin", value: "28.4%" },
    ],
    capabilities: [
      "Status workflow tracking",
      "Crew and resource assignment",
      "Service-line-specific details",
      "Photo documentation",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "RH-2026-0042 · 3BR Local Move",
        secondary: "Summit Properties · Moving",
        status: "active",
        meta: "Crew A · 10:00 AM",
      },
      {
        id: "2",
        primary: "RH-2026-0038 · Full Truck Junk",
        secondary: "Chen Residence · Junk Removal",
        status: "scheduled",
        meta: "Crew B · 1:30 PM",
      },
      {
        id: "3",
        primary: "RH-2026-0035 · Driveway Soft-Wash",
        secondary: "Harborview · Pressure Washing",
        status: "completed",
        meta: "Closed yesterday",
      },
    ],
  },
  calendar: {
    slug: "calendar",
    title: "Calendar",
    description:
      "Coordinate crews, estimates, and client appointments across the service area.",
    icon: Calendar,
    headline: "Scheduling and dispatch",
    summary:
      "Day, week, and agenda views with conflict detection, travel buffers, and service-line color coding.",
    statusLabel: "47 events this week",
    statusVariant: "scheduled",
    highlights: [
      { label: "Today", value: "12" },
      { label: "Site visits", value: "4" },
      { label: "Crew blocks", value: "26" },
      { label: "Conflicts", value: "0" },
    ],
    capabilities: [
      "Multi-view calendar",
      "Crew lane assignment",
      "Conflict detection",
      "Google Calendar sync",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Client walkthrough",
        secondary: "Summit Properties · Estimate",
        status: "scheduled",
        meta: "Mon 10:00 AM",
      },
      {
        id: "2",
        primary: "Crew dispatch review",
        secondary: "Operations · Internal",
        status: "scheduled",
        meta: "Mon 1:30 PM",
      },
      {
        id: "3",
        primary: "Full move — Darien to Stamford",
        secondary: "Crew A · Moving",
        status: "active",
        meta: "Tue 8:00 AM",
      },
    ],
  },
  quotes: {
    slug: "quotes",
    title: "Quotes",
    description:
      "Build and send polished estimates with line-item transparency and margin visibility.",
    icon: FileText,
    headline: "Quote builder workspace",
    summary:
      "Create branded proposals for all service lines with templates, PDF preview, and approval tracking.",
    statusLabel: "$126,800 pipeline",
    statusVariant: "pending",
    highlights: [
      { label: "Open quotes", value: "7" },
      { label: "Win rate", value: "41%" },
      { label: "Avg. turnaround", value: "1.8 days" },
      { label: "Expiring soon", value: "2" },
    ],
    capabilities: [
      "Line-item editor with templates",
      "Margin indicator (internal)",
      "Branded PDF generation",
      "Email delivery via Resend",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Q-2026-0089 · Estate Cleanout",
        secondary: "Bedford Estate · Junk Removal",
        status: "pending",
        meta: "$2,400 · Sent",
      },
      {
        id: "2",
        primary: "Q-2026-0084 · Deck Restoration",
        secondary: "Chen Residence · Handyman",
        status: "active",
        meta: "$3,850 · Approved",
      },
      {
        id: "3",
        primary: "Q-2026-0079 · House Soft-Wash",
        secondary: "Harborview · Pressure Washing",
        status: "warning",
        meta: "Expires in 3 days",
      },
    ],
  },
  invoices: {
    slug: "invoices",
    title: "Invoices",
    description:
      "Manage billing, payment tracking, and receivables with full audit trail.",
    icon: Receipt,
    headline: "Billing and receivables",
    summary:
      "Issue invoices tied to completed jobs, record payments, and monitor aging across all service lines.",
    statusLabel: "$38,420 outstanding",
    statusVariant: "warning",
    highlights: [
      { label: "Paid MTD", value: "$214,600" },
      { label: "Overdue", value: "2" },
      { label: "Avg. days to pay", value: "18" },
      { label: "Collection rate", value: "96%" },
    ],
    capabilities: [
      "Progress and milestone billing",
      "Stripe payment links",
      "Aging dashboard",
      "PDF invoice generation",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "INV-2026-0156 · Riverside Remodel",
        secondary: "Progress billing #3",
        status: "pending",
        meta: "$12,750 · Due Jun 28",
      },
      {
        id: "2",
        primary: "INV-2026-0148 · Summit Move",
        secondary: "Final invoice",
        status: "completed",
        meta: "$4,850 · Paid",
      },
      {
        id: "3",
        primary: "INV-2026-0142 · Junk Removal",
        secondary: "Full truck load",
        status: "warning",
        meta: "$680 · 12 days overdue",
      },
    ],
  },
  expenses: {
    slug: "expenses",
    title: "Expenses",
    description:
      "Capture and allocate job costs, vendor spend, and operational expenses.",
    icon: Wallet,
    headline: "Cost management workspace",
    summary:
      "Track materials, fuel, disposal, and subcontractor costs with job-level allocation and approval workflows.",
    statusLabel: "14 pending approval",
    statusVariant: "pending",
    highlights: [
      { label: "MTD spend", value: "$67,240" },
      { label: "Job-coded", value: "89%" },
      { label: "Top category", value: "Materials" },
      { label: "Over budget", value: "1 job" },
    ],
    capabilities: [
      "Receipt photo capture",
      "Job and category allocation",
      "Approval workflow",
      "Vendor spend analytics",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Home Depot · Lumber & fixtures",
        secondary: "RH-2026-0042 · Materials",
        status: "pending",
        meta: "$342.18",
      },
      {
        id: "2",
        primary: "Shell · Crew A fuel",
        secondary: "Moving · Fuel",
        status: "completed",
        meta: "$128.40",
      },
      {
        id: "3",
        primary: "Stamford Transfer · Dump fees",
        secondary: "RH-2026-0038 · Disposal",
        status: "completed",
        meta: "$95.00",
      },
    ],
  },
  marketing: {
    slug: "marketing",
    title: "Marketing",
    description:
      "Measure campaign performance, lead sources, and return on marketing investment.",
    icon: Megaphone,
    headline: "Growth and campaigns",
    summary:
      "Track referrals, Google Ads, and local campaigns with cost-per-lead and revenue attribution.",
    statusLabel: "4 active campaigns",
    statusVariant: "gold",
    highlights: [
      { label: "Leads MTD", value: "36" },
      { label: "Cost per lead", value: "$118" },
      { label: "Top channel", value: "Referrals" },
      { label: "ROI", value: "312%" },
    ],
    capabilities: [
      "Campaign budget tracking",
      "Lead source attribution",
      "Funnel analytics",
      "Referral program monitoring",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Spring Pressure Washing Push",
        secondary: "Google Ads · Fairfield CT",
        status: "active",
        meta: "$2,400 spend · 18 leads",
      },
      {
        id: "2",
        primary: "Referral Rewards Q2",
        secondary: "Referral · Both counties",
        status: "active",
        meta: "8 conversions",
      },
      {
        id: "3",
        primary: "Moving Season Launch",
        secondary: "Facebook · Westchester NY",
        status: "scheduled",
        meta: "Starts Jul 1",
      },
    ],
  },
  reports: {
    slug: "reports",
    title: "Reports",
    description:
      "Executive analytics across operations, finance, sales, and marketing.",
    icon: BarChart3,
    headline: "Business intelligence",
    summary:
      "Pre-built reports with date range filters, service-line breakdowns, and CSV/PDF export.",
    statusLabel: "24 standard reports",
    statusVariant: "gold",
    highlights: [
      { label: "Custom dashboards", value: "6" },
      { label: "Scheduled exports", value: "3" },
      { label: "Last refresh", value: "2 min ago" },
      { label: "Most viewed", value: "P&L Summary" },
    ],
    capabilities: [
      "Revenue and P&L reports",
      "Job profitability ranking",
      "Lead conversion funnel",
      "Scheduled email delivery",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Revenue Summary",
        secondary: "Financial · By service line",
        status: "active",
        meta: "Updated 2 min ago",
      },
      {
        id: "2",
        primary: "Job Profitability Report",
        secondary: "Operations · Completed jobs",
        status: "active",
        meta: "Weekly export",
      },
      {
        id: "3",
        primary: "Lead Conversion Funnel",
        secondary: "Sales · 30-day rolling",
        status: "scheduled",
        meta: "Mon 7:00 AM",
      },
    ],
  },
  automations: {
    slug: "automations",
    title: "Automations",
    description:
      "Configure workflows that reduce manual work across sales, ops, and billing.",
    icon: Zap,
    headline: "Workflow automation engine",
    summary:
      "Event-driven triggers and scheduled jobs for lead alerts, follow-ups, invoice reminders, and daily digests.",
    statusLabel: "11 active workflows",
    statusVariant: "active",
    highlights: [
      { label: "Runs this week", value: "284" },
      { label: "Success rate", value: "99.2%" },
      { label: "Time saved", value: "~18 hrs" },
      { label: "Failed runs", value: "2" },
    ],
    capabilities: [
      "Trigger → condition → action builder",
      "Vercel Cron scheduled jobs",
      "Email and SMS actions",
      "Execution log with replay",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "New Lead Alert",
        secondary: "LEAD_CREATED → Notify dispatch",
        status: "active",
        meta: "47 runs this week",
      },
      {
        id: "2",
        primary: "Stale Lead Escalation",
        secondary: "LEAD_STALE (1hr) → Escalate",
        status: "active",
        meta: "12 runs this week",
      },
      {
        id: "3",
        primary: "Daily Schedule Digest",
        secondary: "SCHEDULED 6 AM → Email",
        status: "scheduled",
        meta: "Next: Mon 6:00 AM",
      },
    ],
  },
  "ai-assistant": {
    slug: "ai-assistant",
    title: "AI Assistant",
    description:
      "Intelligent support for queries, summaries, and client communication drafting.",
    icon: Sparkles,
    headline: "Right Hand AI workspace",
    summary:
      "Context-aware assistant grounded in your operational data — jobs, leads, revenue, and schedule.",
    statusLabel: "47 sessions this week",
    statusVariant: "gold",
    highlights: [
      { label: "Avg. response", value: "1.2s" },
      { label: "Tasks assisted", value: "156" },
      { label: "Satisfaction", value: "4.8/5" },
      { label: "Queries today", value: "8" },
    ],
    capabilities: [
      "Natural language business queries",
      "Draft client communications",
      "Job and financial summaries",
      "Role-scoped data access",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Weekly revenue by service line",
        secondary: "Business Q&A · Today",
        status: "completed",
        meta: "Answered 10:14 AM",
      },
      {
        id: "2",
        primary: "Draft follow-up for Harborview quote",
        secondary: "Communication · Yesterday",
        status: "completed",
        meta: "Draft saved",
      },
      {
        id: "3",
        primary: "Jobs scheduled for tomorrow",
        secondary: "Schedule query · Yesterday",
        status: "completed",
        meta: "6 jobs found",
      },
    ],
  },
  settings: {
    slug: "settings",
    title: "Settings",
    description:
      "Company profile, team access, integrations, and system preferences.",
    icon: Settings,
    headline: "System configuration",
    summary:
      "Manage branding, user roles, Clerk authentication, Supabase connections, Stripe, and notification policies.",
    statusLabel: "12 team members",
    statusVariant: "active",
    highlights: [
      { label: "Integrations", value: "5 active" },
      { label: "Roles defined", value: "6" },
      { label: "Last audit", value: "Jun 12" },
      { label: "API health", value: "All green" },
    ],
    capabilities: [
      "Company profile and branding",
      "User roles and permissions",
      "Integration management",
      "Notification preferences",
    ],
    sampleRows: [
      {
        id: "1",
        primary: "Clerk Authentication",
        secondary: "Identity provider",
        status: "active",
        meta: "Connected",
      },
      {
        id: "2",
        primary: "Supabase",
        secondary: "Database & storage",
        status: "active",
        meta: "Connected",
      },
      {
        id: "3",
        primary: "Stripe",
        secondary: "Payment processing",
        status: "pending",
        meta: "Test mode",
      },
    ],
  },
};
