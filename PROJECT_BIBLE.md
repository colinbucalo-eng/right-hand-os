# Right Hand OS — Project Bible

**Document Version:** 1.1  
**Last Updated:** June 21, 2026  
**Stack Revision:** Clerk · Supabase · Vercel · GitHub (see Section 4)  
**Status:** Master Specification — Authoritative Source of Truth  
**Classification:** Internal — Right Hand Enterprises

---

## Document Purpose

This document is the canonical specification for **Right Hand OS** — the internal business operating system powering Right Hand Enterprises. Every architectural decision, feature implementation, database model, API contract, and UI surface must conform to this document unless explicitly superseded by a signed change record.

Right Hand OS is a **production-grade internal SaaS platform**, not a demo, not a starter kit, and not a marketing site. It is the operational backbone for sales, scheduling, field execution, billing, profitability analysis, marketing attribution, automation, and executive reporting for a multi-service home services company operating at premium quality standards.

---

## 1. Product Vision

### Mission

Build a unified operating system that allows Right Hand Enterprises to run every customer-facing and back-office workflow from a single platform — with the precision, polish, and reliability expected of a luxury service brand.

### Problem Statement

Right Hand Enterprises delivers four distinct service lines (Moving, Junk Removal, Pressure Washing, Handyman Services) across two counties with different operational rhythms, pricing models, crew requirements, and customer expectations. Without a purpose-built OS, the business relies on fragmented tools: spreadsheets for estimates, text threads for scheduling, disconnected invoicing, manual marketing attribution, and ad-hoc reporting. This creates revenue leakage, scheduling conflicts, inconsistent client experience, and blind spots in profitability.

### Product Definition

Right Hand OS is an **internal, multi-module business platform** that provides:

- A single source of truth for leads, customers, jobs, quotes, invoices, and expenses
- Real-time operational visibility for owners and dispatch
- Field-ready scheduling and job execution tracking
- Financial clarity from quote through collection, including job-level and service-line profitability
- Marketing performance tied directly to revenue outcomes
- Configurable automations that eliminate repetitive manual work
- An AI assistant grounded in company data and operational context
- Executive reporting without exporting to external BI tools for day-to-day decisions

### Success Criteria

The platform is successful when:

1. **100% of booked work** originates from or is recorded in Right Hand OS within 90 days of module rollout
2. **Quote-to-invoice cycle time** decreases by 40% compared to pre-OS baseline
3. **Scheduling conflicts** are detected before dispatch, not discovered in the field
4. **Job-level gross margin** is visible within 24 hours of job completion
5. **Lead source ROI** is calculable without manual spreadsheet reconciliation
6. **Owners can answer** "How are we doing this week?" from the dashboard in under 30 seconds
7. The UI quality matches the brand promise: luxury, trustworthy, minimal, modern, premium

### Non-Goals (Phase 1)

- Public customer portal (future phase)
- Franchise/multi-tenant SaaS for external companies (future phase)
- Full accounting replacement (QuickBooks remains system of record for GL; OS owns operational finance)
- Native mobile apps (responsive web first; PWA acceptable in Phase 2)

---

## 2. Company Profile

| Field | Value |
|---|---|
| **Legal / Trade Name** | Right Hand Enterprises |
| **Owners** | Alex Servidio, Colin Bucalo |
| **Headquarters** | Stamford, Connecticut |
| **Service Area** | Fairfield County, CT · Westchester County, NY |
| **Website** | [righthandmove.com](https://righthandmove.com) |
| **Phone** | (203) 309-8062 |
| **Slogan** | "Your Home. In The Right Hands." |

### Service Lines

#### Moving
- Local and regional residential/commercial moves
- Packing, loading, transport, unloading
- Variable crew size, truck allocation, mileage, and access complexity (stairs, elevators, long carries)
- High coordination requirement; time-sensitive; damage liability exposure

#### Junk Removal
- Single-visit haul-away jobs
- Volume-based pricing (truck load tiers)
- Same-day and next-day dispatch common
- Disposal fees and dump runs are cost drivers

#### Pressure Washing
- Residential and commercial exterior cleaning
- Surface type affects method, chemicals, and duration ( siding, deck, driveway, roof soft-wash )
- Weather-dependent scheduling
- Recurring maintenance contracts possible

#### Handyman Services
- Task-based and hourly engagements
- Wide scope variance (minor repairs, assembly, carpentry touch-ups, fixture installs)
- Often bundled with other service lines or upsold from move/junk jobs
- Requires skilled labor matching and materials tracking

### Operational Context

- **Peak seasons:** Moving (May–September), pressure washing (spring/fall)
- **Dispatch model:** Central dispatch with assigned crews/teams per service line
- **Customer profile:** Homeowners, property managers, real estate agents, small commercial accounts
- **Brand positioning:** Premium, white-glove, trustworthy — not discount or volume-chasing
- **Geographic constraint:** All scheduling, routing, and service area validation must respect Fairfield County CT and Westchester County NY boundaries

---

## 3. Brand System

### Brand Attributes

| Attribute | Expression in Product |
|---|---|
| **Luxury** | Generous whitespace, refined typography, subtle motion, no visual clutter |
| **Professional** | Consistent information hierarchy, precise language, no casual UI copy |
| **Trustworthy** | Clear status indicators, audit trails, confirmation patterns, transparent pricing |
| **Minimal** | Only show what the user needs for the current task; progressive disclosure |
| **Modern** | Contemporary layout patterns, responsive design, dark-first aesthetic |
| **Premium** | Gold accent used sparingly for emphasis; never garish or over-applied |

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| **Dark Navy (Primary Background)** | `#07111E` | App background, primary surfaces |
| **Gold (Accent)** | `#B9964B` | Active states, primary actions, brand highlights, KPI emphasis |
| **White** | `#FFFFFF` | Primary text, headings, high-contrast content |
| **Surface Elevated** | `#112236` | Cards, panels, dropdowns |
| **Surface Hover** | `#152A42` | Interactive hover states |
| **Muted Text** | `#8B9CB0` | Secondary labels, descriptions |
| **Border** | `rgba(255,255,255,0.08)` | Dividers, card borders |
| **Success** | `#34D399` | Positive trends, completed states |
| **Warning** | `#FBBF24` | Attention required, pending approvals |
| **Error** | `#F87171` | Failures, overdue, critical alerts |

### Typography

- **Primary Font:** Inter (via `next/font/google`)
- **Scale:** 11px labels → 14px body → 16–18px subheads → 24–32px page titles
- **Weight:** Regular (400) body, Medium (500) labels, Semibold (600) headings
- **Tracking:** Slightly expanded uppercase for section labels and metadata (`0.14em–0.18em`)

### Logo & Wordmark

- Mark: Stylized "R" monogram in gold on dark navy container
- Wordmark: "Right Hand" (white) + "Enterprises OS" (gold, uppercase tracking)
- Minimum clear space: 8px on all sides at standard sizes
- Never distort, recolor outside palette, or place on busy backgrounds

### UI Principles

1. **Dark-first:** The application is permanently dark-themed; light mode is not a Phase 1 requirement
2. **Apple-quality spacing:** 4px base grid; consistent padding inside cards (24px default)
3. **Rounded corners:** 12px (buttons/inputs), 16px (cards), 20px (modals/panels)
4. **Motion:** 200–300ms transitions; no gratuitous animation
5. **Icons:** Lucide React, 18px navigation, 20px inline actions
6. **Data density:** Operations users need information; avoid oversized empty states on list views
7. **Accessibility:** WCAG 2.1 AA contrast minimum; keyboard navigation, ARIA on all interactive components
8. **Component library:** shadcn-style Radix primitives in `components/ui/` — customized with brand tokens, not default shadcn theme

### Voice & Tone (In-App Copy)

- Direct, confident, professional
- Use "job" not "ticket", "customer" not "contact", "quote" not "estimate" (unless service-specific)
- Error messages explain what happened and what to do next
- Never use "Coming soon", "Placeholder", or "Lorem ipsum"

---

## 4. Tech Stack

This is the **mandatory production stack** for Right Hand OS. All implementation must use these services. Do not substitute alternative providers without an explicit owner-approved change record.

### Required Stack Summary

| Category | Technology |
|---|---|
| **Framework** | Next.js (App Router) |
| **UI** | React, TypeScript, Tailwind CSS, shadcn-style components |
| **Database** | Supabase Postgres |
| **File Storage** | Supabase Storage |
| **ORM** | Prisma |
| **Authentication** | Clerk |
| **Payments** | Stripe |
| **Email** | Resend |
| **SMS** | Twilio |
| **AI** | OpenAI API |
| **Maps** | Google Maps API |
| **Calendar Sync** | Google Calendar API |
| **Hosting** | Vercel |
| **Source Control & CI** | GitHub |

### Core Framework

| Layer | Technology | Version | Rationale |
|---|---|---|---|
| **Framework** | Next.js (App Router) | 16.x | Server Components, API routes, Route Handlers, Vercel-native deployment |
| **Language** | TypeScript | 5.x | Strict typing across full stack |
| **UI Library** | React | 19.x | Concurrent features, modern patterns |
| **Styling** | Tailwind CSS | 4.x | Utility-first, design token integration via `@theme` |
| **Component System** | shadcn-style components | — | Accessible Radix-based primitives in `components/ui/`, customized to Right Hand brand tokens |
| **Icons** | Lucide React | Latest | Consistent icon set, tree-shakeable |

### Data Layer

| Layer | Technology | Rationale |
|---|---|---|
| **Database** | Supabase Postgres | Managed PostgreSQL, backups, connection pooling, production reliability |
| **ORM** | Prisma | Type-safe queries, migrations, schema as code against Supabase Postgres |
| **Validation** | Zod | Runtime validation at API boundaries |
| **File Storage** | Supabase Storage | Unified platform with Postgres; buckets for photos, receipts, PDFs; signed URL access |

**Prisma + Supabase rule:** Prisma is the sole application data access layer. Connect via Supabase `DATABASE_URL` (transaction pooler for serverless) and `DIRECT_URL` (direct connection for migrations). Supabase Row Level Security (RLS) may be enabled for defense-in-depth on Storage buckets; application authorization is enforced in the service layer via Clerk session + RBAC.

### Authentication & Identity

| Layer | Technology | Rationale |
|---|---|---|
| **Authentication** | Clerk | Production auth UI, session management, MFA, org-ready identity, webhook user sync |
| **Authorization** | Custom RBAC in Prisma | Roles stored on `User` record; permissions enforced in middleware and service layer |

Clerk handles login, signup, password reset, session tokens, and optional social/OAuth providers. Right Hand OS stores business roles and permissions in Postgres, linked to Clerk via `clerk_id`.

### Integrations

| Layer | Technology | Usage |
|---|---|---|
| **Payments** | Stripe | Invoice payment links, checkout sessions, webhook-driven payment status |
| **Email** | Resend | Quotes, invoices, notifications, automation emails |
| **SMS** | Twilio | Dispatch alerts, appointment confirmations, automation SMS actions |
| **AI** | OpenAI API | AI Assistant with structured tool calling (GPT-4o) |
| **Maps** | Google Maps API | Address autocomplete, geocoding, service area validation, job map views |
| **Calendar** | Google Calendar API | Two-way sync for crew/dispatcher calendars, estimate appointments |
| **PDF Generation** | `@react-pdf/renderer` or Puppeteer | Branded quote and invoice PDF output |

### Automation & Scheduling

| Layer | Technology | Usage |
|---|---|---|
| **Primary automation runtime** | Next.js API Route Handlers | Event dispatch, action execution, webhook processing |
| **Automation service** | `lib/services/automations.service.ts` | Trigger evaluation, condition matching, action orchestration |
| **Scheduled automations** | Vercel Cron → `/api/cron/*` routes | Cron-ready endpoints for daily digests, stale-lead scans, overdue invoices |
| **Automation logs** | Supabase Postgres (`AutomationRun` via Prisma) | Durable execution history, errors, metadata, replay diagnostics |
| **Deferred option (later)** | Inngest | Consider only if automation volume exceeds reliable Vercel Cron + API route capacity |

**Automation architecture rule:** Do not introduce Inngest (or similar) as the primary automation system. Event-driven automations fire from domain service mutations; scheduled automations run via Vercel Cron hitting secured API routes; all runs persist to Supabase-backed `AutomationRun` records.

### DevOps & Tooling

| Layer | Technology |
|---|---|
| **Hosting** | Vercel (frontend, API routes, cron jobs, edge middleware) |
| **Database & Storage** | Supabase (Postgres + Storage) |
| **Source Control** | GitHub |
| **CI/CD** | GitHub Actions (lint, type-check, build, migrate on deploy) |
| **Monitoring** | Sentry (errors), Vercel Analytics (performance) |
| **Linting** | ESLint + eslint-config-next |
| **Formatting** | Prettier (to be added) |
| **Testing** | Vitest (unit), Playwright (E2E, Phase 2) |

### Architectural Patterns

- **Server Components by default** for data-fetching pages
- **Client Components** only for interactivity (forms, dropdowns, drawers, drag-and-drop)
- **Server Actions** for mutations where appropriate; API Route Handlers for webhooks, cron, and external integrations
- **Repository pattern** via Prisma service modules in `lib/services/`
- **No direct Prisma calls from Client Components**
- **Clerk session on server** via `@clerk/nextjs/server` — never trust client-provided user identity
- **Supabase Storage uploads** via signed URLs issued by server routes — never expose service role key to client
- **Optimistic UI** for high-frequency actions (status updates, assignment changes)
- **shadcn-style primitives** for all new interactive UI — extend brand tokens, do not install unrelated component libraries

---

## 5. Folder Architecture

```
right-hand-enterprises-os/
├── middleware.ts                     # Clerk auth middleware + route protection
├── app/
│   ├── layout.tsx                    # Root layout, fonts, ClerkProvider, metadata
│   ├── globals.css                   # Design tokens, base styles
│   ├── (auth)/                       # Clerk auth pages (sign-in, sign-up)
│   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   ├── sign-up/[[...sign-up]]/page.tsx
│   │   └── layout.tsx
│   ├── (app)/                        # Authenticated application shell
│   │   ├── layout.tsx                # DashboardLayout wrapper
│   │   ├── page.tsx                  # Executive dashboard
│   │   ├── leads/
│   │   ├── customers/
│   │   ├── jobs/
│   │   ├── calendar/
│   │   ├── quotes/
│   │   ├── invoices/
│   │   ├── expenses/
│   │   ├── marketing/
│   │   ├── reports/
│   │   ├── automations/
│   │   ├── ai-assistant/
│   │   └── settings/
│   └── api/
│       ├── cron/                     # Vercel Cron targets (secured by CRON_SECRET)
│       │   ├── automations/route.ts  # Scheduled automation runner
│       │   ├── stale-leads/route.ts
│       │   ├── overdue-invoices/route.ts
│       │   └── daily-digest/route.ts
│       ├── webhooks/
│       │   ├── clerk/route.ts        # Clerk user sync
│       │   ├── stripe/route.ts       # Stripe payment events
│       │   └── website-form/route.ts # Lead capture from righthandmove.com
│       ├── leads/
│       ├── customers/
│       ├── jobs/
│       ├── quotes/
│       ├── invoices/
│       ├── expenses/
│       ├── calendar/
│       ├── automations/
│       ├── ai/
│       ├── notifications/
│       ├── files/
│       ├── maps/                     # Google Maps proxy (geocode, validate)
│       ├── integrations/
│       │   └── google-calendar/      # Google Calendar OAuth + sync
│       ├── reports/
│       └── dashboard/
├── components/
│   ├── brand/                        # Logo, brand elements
│   ├── layout/                       # Shell, sidebar, top nav, drawer
│   ├── navigation/                   # Notification bell, user menu
│   ├── ui/                           # shadcn-style primitives (Button, Input, Dialog, etc.)
│   ├── leads/
│   ├── customers/
│   ├── jobs/
│   ├── calendar/
│   ├── quotes/
│   ├── invoices/
│   ├── expenses/
│   ├── marketing/
│   ├── reports/
│   ├── automations/
│   └── ai/
├── lib/
│   ├── auth/                         # Clerk helpers, RBAC, permission guards
│   ├── clerk/                        # Clerk appearance config, webhook validators
│   ├── supabase/                     # Supabase Storage client (server-only)
│   ├── db/                           # Prisma client singleton
│   ├── services/                     # Business logic layer
│   │   ├── leads.service.ts
│   │   ├── customers.service.ts
│   │   ├── jobs.service.ts
│   │   ├── quotes.service.ts
│   │   ├── invoices.service.ts
│   │   ├── expenses.service.ts
│   │   ├── calendar.service.ts
│   │   ├── marketing.service.ts
│   │   ├── automations.service.ts    # Primary automation engine
│   │   ├── notifications.service.ts
│   │   ├── files.service.ts          # Supabase Storage operations
│   │   ├── reports.service.ts
│   │   ├── ai.service.ts
│   │   ├── stripe.service.ts
│   │   ├── google-maps.service.ts
│   │   └── google-calendar.service.ts
│   ├── validators/                   # Zod schemas per domain
│   ├── utils.ts                      # cn(), formatters, helpers
│   ├── navigation.ts                 # Nav config
│   └── constants.ts                  # Service lines, statuses, enums
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── types/
├── hooks/
├── emails/                           # React Email templates (Resend)
├── public/
├── PROJECT_BIBLE.md
├── AGENTS.md
└── package.json
```

### Naming Conventions

- **Files:** kebab-case (`metric-card.tsx`, `leads.service.ts`)
- **Components:** PascalCase exports (`MetricCard`, `LeadPipeline`)
- **Routes:** kebab-case URLs (`/ai-assistant`, not `/aiAssistant`)
- **Database:** snake_case columns, PascalCase Prisma models
- **API routes:** RESTful plural nouns (`/api/leads`, `/api/jobs/[id]/status`)

---

## 6. Database Architecture

### Engine

**Supabase Postgres** (PostgreSQL 16+) with UUID primary keys, `timestamptz` for all datetime fields, and soft-delete via `deleted_at` where business records require audit retention.

### Supabase Configuration

| Setting | Value |
|---|---|
| **Provider** | Supabase managed Postgres |
| **Prisma connection** | `DATABASE_URL` → Supabase transaction pooler (port 6543, `?pgbouncer=true`) |
| **Prisma migrations** | `DIRECT_URL` → Supabase direct connection (port 5432) |
| **Backups** | Supabase automatic daily backups + point-in-time recovery (Pro plan) |
| **Storage** | Supabase Storage buckets (see Section 24) — separate from but co-located with Postgres |

### Design Principles

1. **Single-tenant:** One database per company deployment (Right Hand Enterprises). Schema supports future multi-tenancy via `organization_id` on all core tables, defaulting to a single org record.
2. **Referential integrity:** Foreign keys enforced at database level with appropriate `ON DELETE` behavior (RESTRICT for financial records, SET NULL for optional references).
3. **Audit trail:** All mutable business entities include `created_at`, `updated_at`, `created_by_id`, `updated_by_id`.
4. **Activity log:** Separate `ActivityLog` table for cross-entity timeline (polymorphic `entity_type` + `entity_id`).
5. **Financial precision:** All monetary values stored as `Decimal(12,2)` in USD. Never use floating point.
6. **Status enums:** Enforced via PostgreSQL enums or lookup tables — never free-text status fields.
7. **Indexing:** Composite indexes on frequently filtered columns (`status + service_line`, `customer_id + created_at`, `scheduled_date + crew_id`).

### Entity Relationship Overview

```
Organization
  ├── User (team members)
  ├── Lead → Customer (conversion)
  ├── Customer → Job (many)
  ├── Job → Quote (one active, many historical)
  ├── Job → Invoice (many)
  ├── Job → Expense (many)
  ├── Job → CalendarEvent (many)
  ├── Quote → QuoteLineItem (many)
  ├── Invoice → InvoiceLineItem (many)
  ├── Expense → ExpenseCategory
  ├── MarketingCampaign → Lead (attribution)
  ├── Automation → AutomationRun (execution log)
  ├── Notification (per user)
  └── File (polymorphic attachment)
```

### Key Domain Rules

- A **Lead** converts to exactly one **Customer**; the lead record is preserved with `converted_at` timestamp
- A **Job** must belong to a **Customer** and have a **ServiceLine** enum
- A **Quote** can exist before a Job (pre-booking) or be attached to an existing Job
- An **Invoice** must reference a Job; line items may mirror quote line items
- An **Expense** must be allocated to a Job and/or a ServiceLine; unallocated expenses flagged for review
- **CalendarEvents** link to Jobs, Leads (site visits), or internal blocks

---

## 7. Authentication Model

### Strategy

Authentication is managed by **Clerk**. Authorization (roles and permissions) is managed in **Supabase Postgres** via Prisma on the `User` model. Clerk proves identity; Right Hand OS enforces what that identity can do.

```
Clerk (identity)  →  Webhook sync  →  User record in Supabase (clerk_id + role)
                                   →  clerkMiddleware protects routes
                                   →  Service layer checks RBAC permissions
```

### Clerk Configuration

| Setting | Value |
|---|---|
| **Package** | `@clerk/nextjs` |
| **Sign-in / Sign-up** | Clerk-hosted components at `/sign-in` and `/sign-up`, styled to match brand |
| **Session** | Clerk-managed JWT sessions; validated server-side via `auth()` from `@clerk/nextjs/server` |
| **Middleware** | `clerkMiddleware()` in root `middleware.ts` protects `(app)` routes |
| **Webhooks** | `/api/webhooks/clerk` handles `user.created`, `user.updated`, `user.deleted` to sync Prisma `User` records |
| **Appearance** | Custom Clerk theme: dark navy background, gold accent, Inter font |

### Login Methods (Phase 1)

- **Email + Password** (Clerk-managed, minimum 12 characters, complexity enforced)
- **Email verification** required on signup

### Login Methods (Phase 1.5+)

- **Google OAuth** via Clerk (for team members with Google accounts)
- **Magic Link** via Clerk (optional)

### User Sync Flow

1. Owner invites team member via Settings → Users (or Clerk dashboard)
2. User completes Clerk signup
3. Clerk webhook fires `user.created`
4. `/api/webhooks/clerk` creates or updates `User` in Supabase with `clerk_id`, email, name, and assigned `role`
5. User lands on role-appropriate dashboard

**Rule:** Never store passwords in Supabase. The `User` model holds `clerk_id` — not `password_hash`.

### Session Rules

- Session duration and idle timeout configured in Clerk dashboard (default: 7-day session, 60-minute idle)
- Concurrent sessions allowed (multiple devices)
- Session revocation via Clerk dashboard or user sign-out
- All auth events logged in Clerk dashboard; critical events mirrored to `ActivityLog`

### Route Protection

- Root `middleware.ts` uses `clerkMiddleware()` with route matchers:
  - Public: `/sign-in`, `/sign-up`, `/api/webhooks/*`
  - Protected: all `(app)/*` routes
- Unauthenticated users redirected to `/sign-in`
- API Route Handlers validate session via `auth()`; return 401 for unauthenticated, 403 for unauthorized (RBAC)
- Cron routes validate `CRON_SECRET` header (Vercel Cron)
- Webhook routes validate provider signatures (Clerk, Stripe)

### Password Reset Flow

Handled entirely by Clerk:
1. User clicks "Forgot password" on Clerk sign-in component
2. Clerk sends reset email (branded via Clerk appearance settings)
3. User sets new password via Clerk UI
4. Clerk invalidates other sessions automatically

---

## 8. User Roles

### Role Hierarchy

| Role | Code | Description |
|---|---|---|
| **Owner** | `OWNER` | Full system access. Alex Servidio, Colin Bucalo. |
| **Admin** | `ADMIN` | Full operational access except billing settings and user role changes. |
| **Dispatcher** | `DISPATCHER` | Leads, customers, jobs, calendar, quotes. No financial settings. |
| **Field Lead** | `FIELD_LEAD` | Assigned jobs, calendar (own crew), job status updates, photo uploads. |
| **Accountant** | `ACCOUNTANT` | Invoices, expenses, reports, profit dashboard. Read-only on operations. |
| **Marketing** | `MARKETING` | Marketing dashboard, lead sources, campaign management, reports (marketing). |

### Permission Matrix

| Module | Owner | Admin | Dispatcher | Field Lead | Accountant | Marketing |
|---|---|---|---|---|---|---|
| Dashboard (Executive) | ✅ | ✅ | ✅ (ops view) | ❌ | ✅ (finance view) | ✅ (marketing view) |
| Leads | ✅ | ✅ | ✅ | ❌ | 👁️ | 👁️ |
| Customers | ✅ | ✅ | ✅ | 👁️ (assigned) | 👁️ | 👁️ |
| Jobs | ✅ | ✅ | ✅ | ✅ (assigned) | 👁️ | ❌ |
| Calendar | ✅ | ✅ | ✅ | ✅ (own crew) | ❌ | ❌ |
| Quotes | ✅ | ✅ | ✅ | ❌ | 👁️ | ❌ |
| Invoices | ✅ | ✅ | 👁️ | ❌ | ✅ | ❌ |
| Expenses | ✅ | ✅ | ❌ | ✅ (submit) | ✅ | ❌ |
| Marketing | ✅ | ✅ | 👁️ | ❌ | ❌ | ✅ |
| Reports | ✅ | ✅ | ✅ (ops) | ❌ | ✅ | ✅ (marketing) |
| Automations | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| AI Assistant | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Settings | ✅ | ✅ (partial) | ❌ | ❌ | ❌ | ❌ |

Legend: ✅ Full · 👁️ Read-only · ❌ No access

### Role-Based Dashboard Views

Each role lands on the same `/` route but sees a **role-filtered dashboard composition**. The dashboard layout engine selects widget sets based on `user.role`.

---

## 9. Core Modules

| # | Module | Route | Primary Purpose |
|---|---|---|---|
| 1 | **Dashboard** | `/` | Executive and role-based KPI overview |
| 2 | **Leads** | `/leads` | Pipeline management, qualification, conversion |
| 3 | **Customers** | `/customers` | Client profiles, history, lifetime value |
| 4 | **Jobs** | `/jobs` | Work order lifecycle, crew assignment, status |
| 5 | **Calendar** | `/calendar` | Scheduling, dispatch, resource allocation |
| 6 | **Quotes** | `/quotes` | Estimate builder, approval, conversion |
| 7 | **Invoices** | `/invoices` | Billing, payment tracking, receivables |
| 8 | **Expenses** | `/expenses` | Cost capture, job allocation, approvals |
| 9 | **Marketing** | `/marketing` | Campaigns, attribution, ROI |
| 10 | **Reports** | `/reports` | Analytics, exports, scheduled delivery |
| 11 | **Automations** | `/automations` | Workflow builder, triggers, execution logs |
| 12 | **AI Assistant** | `/ai-assistant` | Natural language queries, drafting, summaries |
| 13 | **Settings** | `/settings` | Company config, users, integrations, preferences |

### Cross-Module Data Flow

```
Lead (inbound) → Qualify → Quote → Approve → Job (booked)
                                              ↓
                                    Calendar (scheduled)
                                              ↓
                                    Field Execution (status updates, photos, expenses)
                                              ↓
                                    Invoice → Payment
                                              ↓
                                    Profit Analysis (revenue - expenses - labor)
```

Every module reads and writes through the service layer. No module owns duplicate copies of shared data.

---

## 10. Dashboard Requirements

### Executive Dashboard (Owner / Admin)

**KPI Row (real-time, current period vs. prior period):**

| Metric | Calculation | Period |
|---|---|---|
| Revenue (Collected) | Sum of `Invoice.amount_paid` where `paid_at` in period | MTD, with % change vs. prior MTD |
| Revenue (Invoiced) | Sum of `Invoice.total` where `issued_at` in period | MTD |
| Active Jobs | Count of jobs where `status IN (SCHEDULED, IN_PROGRESS, ON_HOLD)` | Current |
| Pipeline Value | Sum of open quote totals where `status = SENT` | Current |
| Lead Conversion Rate | `converted_leads / total_leads` in period | 30-day rolling |
| Average Job Margin | `(revenue - direct_costs) / revenue` across completed jobs | 30-day rolling |
| Outstanding Receivables | Sum of `Invoice.balance_due` where `status != PAID` | Current |
| Customer Satisfaction | Average of post-job survey scores | 90-day rolling |

**Panels:**

1. **Recent Activity Feed** — Last 20 cross-module events (lead created, quote sent, job completed, invoice paid, expense submitted) with actor, timestamp, and deep link
2. **Upcoming Schedule** — Next 48 hours of calendar events grouped by service line
3. **Jobs Needing Attention** — Jobs overdue, unassigned, or missing post-job documentation
4. **Receivables Aging** — Mini bar chart: Current / 1–30 / 31–60 / 60+ days
5. **Service Line Breakdown** — Revenue and job count by service line (Moving, Junk, Pressure Washing, Handyman) for current month

### Dispatcher Dashboard

- Today's schedule timeline by crew
- Unassigned jobs queue
- New leads requiring follow-up ( SLA: respond within 1 hour during business hours )
- Jobs awaiting quote approval

### Field Lead Dashboard

- My crew's jobs today with addresses and access notes
- Jobs requiring status update or photo upload
- Upcoming jobs (next 3 days)

### Accountant Dashboard

- Outstanding invoices with aging
- Recent payments received
- Expenses pending approval
- MTD revenue vs. expense trend line

### Marketing Dashboard Widget (on main dashboard for Marketing role)

- Leads by source (current month)
- Cost per lead by campaign
- Top converting sources

---

## 11. Lead CRM Requirements

### Lead Lifecycle Stages

```
NEW → CONTACTED → QUALIFIED → QUOTED → WON → (converts to Customer)
                                          → LOST
```

Additional flags: `DO_NOT_CONTACT`, `NURTURE` (not actively pursued but retained)

### Lead Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | Primary key |
| `first_name` | String | Yes | |
| `last_name` | String | Yes | |
| `email` | String | No | Validated format |
| `phone` | String | Yes | E.164 normalized |
| `address` | JSON | No | Street, city, state, zip — validated against service area |
| `service_line` | Enum | Yes | MOVING, JUNK_REMOVAL, PRESSURE_WASHING, HANDYMAN |
| `source` | Enum | Yes | WEBSITE, PHONE, REFERRAL, GOOGLE_ADS, FACEBOOK, YELP, THUMBTACK, OTHER |
| `source_detail` | String | No | Campaign name, referrer name, UTM params |
| `status` | Enum | Yes | Pipeline stage |
| `priority` | Enum | No | LOW, NORMAL, HIGH, URGENT |
| `estimated_value` | Decimal | No | Dispatcher/owner estimate |
| `notes` | Text | No | Free-form; rich text Phase 2 |
| `assigned_to_id` | FK → User | No | Responsible team member |
| `next_follow_up_at` | DateTime | No | Drives notification and pipeline sorting |
| `lost_reason` | Enum | No | PRICE, TIMING, COMPETITOR, NO_RESPONSE, OUT_OF_AREA, OTHER |
| `marketing_campaign_id` | FK | No | Attribution link |
| `created_at` | DateTime | Auto | |
| `converted_at` | DateTime | No | Set on WON conversion |
| `customer_id` | FK | No | Set on conversion |

### Lead Views

1. **Pipeline Board** — Kanban by status with drag-and-drop stage transitions
2. **Table View** — Sortable, filterable list with bulk actions (assign, change status, export)
3. **Lead Detail** — Full record with activity timeline, linked quotes, linked jobs, communication log

### Lead Actions

- Create lead (manual entry)
- Import leads (CSV, Phase 2)
- Assign to team member
- Schedule follow-up (creates calendar event)
- Create quote from lead (pre-fills customer info)
- Convert to customer (creates Customer record, links lead, preserves history)
- Mark as lost (requires reason)
- Merge duplicate leads

### Lead Automation Triggers (see Section 20)

- New website form submission → create lead + notify dispatcher
- Lead uncontacted for 1 hour → escalation notification
- Lead in QUOTED for 7 days → follow-up reminder

### Service Area Validation

On lead creation, validate address zip code against allowed Fairfield County CT and Westchester County NY zip codes. Out-of-area leads flagged with `OUT_OF_AREA` suggestion but not blocked (owner may override).

---

## 12. Customer CRM Requirements

### Customer Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `first_name` | String | Yes | |
| `last_name` | String | Yes | |
| `company_name` | String | No | For commercial/PM accounts |
| `email` | String | No | |
| `phone` | String | Yes | Primary contact |
| `secondary_phone` | String | No | |
| `billing_address` | JSON | No | |
| `service_addresses` | JSON[] | No | Multiple properties |
| `customer_type` | Enum | Yes | RESIDENTIAL, COMMERCIAL, PROPERTY_MANAGER, REAL_ESTATE |
| `tags` | String[] | No | VIP, Repeat, Referral Source, etc. |
| `notes` | Text | No | |
| `lifetime_value` | Decimal | Computed | Sum of all paid invoices |
| `total_jobs` | Int | Computed | Count of completed jobs |
| `lead_id` | FK | No | Originating lead |
| `created_at` | DateTime | Auto | |

### Customer Views

1. **Customer List** — Searchable directory with LTV, last job date, tags
2. **Customer Detail** — Profile header, contact info, service addresses, tabs:
   - **Jobs** — All jobs (active, completed, cancelled)
   - **Quotes** — All quotes
   - **Invoices** — Billing history with balances
   - **Activity** — Unified timeline
   - **Notes** — Internal notes with author and timestamp

### Customer Actions

- Edit profile
- Add service address
- Create job for customer
- Create quote for customer
- View/export invoice history
- Add internal note
- Tag customer

### Customer Health Signals

- **At Risk:** No job in 12+ months despite prior repeat business
- **VIP:** LTV > $10,000 or manually tagged
- **New:** First job not yet completed

---

## 13. Job Management Requirements

### Job Lifecycle

```
DRAFT → SCHEDULED → DISPATCHED → IN_PROGRESS → COMPLETED → CLOSED
                                                      → CANCELLED (any stage before COMPLETED)
```

Sub-statuses for `ON_HOLD` (weather, customer request, materials delay) can overlay `SCHEDULED` or `IN_PROGRESS`.

### Job Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | Human-readable `job_number` (e.g., RH-2026-0042) |
| `customer_id` | FK | Yes | |
| `service_line` | Enum | Yes | |
| `status` | Enum | Yes | |
| `title` | String | Yes | e.g., "3BR Local Move — Stamford to Darien" |
| `description` | Text | No | Scope of work |
| `service_address` | JSON | Yes | Job site |
| `scheduled_start` | DateTime | No | |
| `scheduled_end` | DateTime | No | |
| `actual_start` | DateTime | No | Set when status → IN_PROGRESS |
| `actual_end` | DateTime | No | Set when status → COMPLETED |
| `assigned_crew_id` | FK → Crew | No | |
| `assigned_users` | FK[] → User | No | Individual team members |
| `quote_id` | FK | No | Originating quote |
| `estimated_revenue` | Decimal | No | From quote or manual |
| `actual_revenue` | Decimal | Computed | From invoices |
| `estimated_cost` | Decimal | No | Labor + materials estimate |
| `actual_cost` | Decimal | Computed | Sum of allocated expenses + labor |
| `access_notes` | Text | No | Stairs, elevator, parking, gate codes |
| `priority` | Enum | No | |
| `created_at` | DateTime | Auto | |

### Job Views

1. **Job List** — Filterable by status, service line, crew, date range
2. **Job Board** — Kanban by status
3. **Job Detail** — Full record with tabs: Overview, Schedule, Crew, Financials, Photos, Activity

### Job Actions

- Create job (from quote, from customer, or standalone)
- Assign crew/team members
- Update status (with timestamp and actor logged)
- Upload photos (before/during/after)
- Add expenses
- Generate invoice from job
- Add internal notes
- Cancel job (requires reason)
- Reschedule (updates calendar, notifies customer Phase 2)

### Job Financials Tab

- Quote amount vs. invoiced vs. collected
- Expenses breakdown by category
- Gross margin calculation
- Labor hours (manual entry Phase 1; time tracking Phase 2)

### Service-Line-Specific Fields

Stored as JSON `service_details` on the Job model:

**Moving:** Origin address, destination address, floor/elevator info, inventory volume (cf), number of rooms, packing required, truck size  
**Junk Removal:** Estimated volume (quarter/half/full load), items description, disposal type  
**Pressure Washing:** Surface types[], square footage, chemical requirements, water source  
**Handyman:** Task list[], estimated hours, materials needed

---

## 14. Calendar Requirements

### Event Types

| Type | Code | Links To |
|---|---|---|
| Job | `JOB` | Job record |
| Site Visit / Estimate | `ESTIMATE` | Lead or Customer |
| Follow-Up Call | `FOLLOW_UP` | Lead |
| Internal Meeting | `INTERNAL` | None |
| Block / Time Off | `BLOCK` | User or Crew |
| Maintenance Contract | `RECURRING` | Customer + Service Line |

### Calendar Views

1. **Day View** — Hourly timeline, all crews/resources
2. **Week View** — 7-day grid with crew columns
3. **Month View** — Overview with event density indicators
4. **Agenda View** — Chronological list (mobile-optimized)

### Calendar Features

- Drag-and-drop rescheduling with conflict detection
- Color coding by service line
- Crew/resource lane assignment
- Travel time buffers between jobs (configurable, default 30 min)
- **Google Maps API** — address autocomplete on lead/job forms, geocoding, service area boundary validation, job site map on job detail (Phase 1 for autocomplete/validation; map views Phase 2)
- **Google Calendar API** — two-way sync for dispatcher and crew calendars; estimate appointments pushed to Google Calendar; OAuth connection managed in Settings → Integrations (Phase 1: export; Phase 2: two-way sync)

### Google Maps Integration

| Feature | API | Usage |
|---|---|---|
| Address autocomplete | Places API | Lead, customer, job address fields |
| Geocoding | Geocoding API | Lat/lng for map display and travel time estimation |
| Service area check | Geocoding + custom zip boundary | Validate Fairfield County CT / Westchester County NY |
| Job map view | Maps JavaScript API | Job detail map showing service address (Phase 2) |

Server-side proxy at `/api/maps/*` to protect `GOOGLE_MAPS_API_KEY`. Never expose API key to client except via restricted Maps JS loader with HTTP referrer restrictions.

### Google Calendar Integration

| Feature | Phase | Description |
|---|---|---|
| Export events | Phase 1 | Push Right Hand OS calendar events to user's Google Calendar |
| Import blocks | Phase 2 | Read Google Calendar busy times to prevent double-booking |
| Estimate sync | Phase 1 | Site visit / estimate events sync on create/update |
| OAuth flow | Phase 1 | `/api/integrations/google-calendar/connect` + callback; tokens stored encrypted in Supabase |

Calendar sync logic lives in `lib/services/google-calendar.service.ts`. Tokens stored per-user in `UserIntegration` table (see Prisma plan).

### Conflict Detection Rules

- Same crew double-booked at overlapping times → **hard block**
- Same crew with insufficient travel buffer → **warning**
- Job scheduled outside business hours (before 7 AM, after 7 PM) → **warning**
- Job scheduled on recognized holiday → **warning**

### Business Hours

- Default: Monday–Saturday 7:00 AM – 7:00 PM ET
- Sunday: Off (overridable per event)
- Configurable in Settings

---

## 15. Quote Builder Requirements

### Quote Lifecycle

```
DRAFT → SENT → VIEWED → APPROVED → CONVERTED (to Job)
                              → DECLINED
                              → EXPIRED (auto after validity period)
```

### Quote Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | Human-readable `quote_number` (e.g., Q-2026-0089) |
| `customer_id` | FK | No | May quote before customer exists (uses lead info) |
| `lead_id` | FK | No | |
| `job_id` | FK | No | Set on conversion |
| `service_line` | Enum | Yes | |
| `status` | Enum | Yes | |
| `title` | String | Yes | |
| `valid_until` | Date | Yes | Default: 30 days from creation |
| `subtotal` | Decimal | Computed | Sum of line items |
| `tax_rate` | Decimal | No | CT/NY sales tax as applicable |
| `tax_amount` | Decimal | Computed | |
| `discount_amount` | Decimal | No | |
| `total` | Decimal | Computed | subtotal + tax - discount |
| `margin_target` | Decimal | No | Internal-only target margin % |
| `notes` | Text | No | Customer-facing terms |
| `internal_notes` | Text | No | Not visible to customer |
| `sent_at` | DateTime | No | |
| `approved_at` | DateTime | No | |
| `created_by_id` | FK | Yes | |

### Quote Line Items

| Field | Type | Notes |
|---|---|---|
| `description` | String | e.g., "Full truck load — junk removal" |
| `quantity` | Decimal | |
| `unit` | Enum | HOUR, EACH, LOAD, SQFT, FLAT, ROOM |
| `unit_price` | Decimal | |
| `total` | Computed | quantity × unit_price |
| `cost` | Decimal | Internal cost for margin calc |
| `sort_order` | Int | |

### Quote Builder UI

1. **Line Item Editor** — Add, reorder, duplicate, delete line items
2. **Service Line Templates** — Pre-built line item sets per service line (editable)
3. **Margin Indicator** — Real-time margin % based on line item costs (internal view only)
4. **Preview** — Customer-facing PDF preview with Right Hand branding
5. **Send** — Email quote PDF to customer via Resend; status → SENT
6. **Approve/Decline** — Manual status update (customer portal approval in Phase 2)

### Quote PDF

- Right Hand logo and brand colors
- Quote number, date, valid until
- Customer name and service address
- Line items table
- Subtotal, tax, discount, total
- Terms and conditions (configurable in Settings)
- "Your Home. In The Right Hands." footer

---

## 16. Invoice System Requirements

### Invoice Lifecycle

```
DRAFT → SENT → VIEWED → PARTIALLY_PAID → PAID
                                    → OVERDUE (auto after due date)
                                    → VOID
                                    → WRITTEN_OFF
```

### Invoice Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | Human-readable `invoice_number` (e.g., INV-2026-0156) |
| `job_id` | FK | Yes | |
| `customer_id` | FK | Yes | Denormalized for query performance |
| `quote_id` | FK | No | If generated from quote |
| `status` | Enum | Yes | |
| `issued_at` | Date | Yes | |
| `due_at` | Date | Yes | Default: Net 15 |
| `subtotal` | Decimal | Computed | |
| `tax_amount` | Decimal | Computed | |
| `total` | Decimal | Computed | |
| `amount_paid` | Decimal | Default 0 | |
| `balance_due` | Computed | total - amount_paid |
| `payment_terms` | String | No | |
| `notes` | Text | No | |
| `sent_at` | DateTime | No | |
| `paid_at` | DateTime | No | Full payment timestamp |

### Invoice Line Items

Same structure as Quote Line Items. Invoices can be generated from approved quotes (copies line items) or built manually.

### Invoice Features

- Generate from completed job (pulls quote line items or allows manual entry)
- Partial payment recording with payment method (Cash, Check, Card, ACH, Zelle)
- **Stripe payment links** — generate Checkout Session or Payment Link per invoice; webhook updates `amount_paid` and status automatically
- Payment history log per invoice (manual entries + Stripe webhook events)
- PDF generation with brand template
- Email invoice to customer via Resend (includes Stripe payment link when enabled)
- Aging report (Current, 1–30, 31–60, 60+ days)
- Overdue auto-flagging and notification trigger via automation engine
- QuickBooks export format (CSV, Phase 2 API sync)

### Invoice Dashboard Metrics

- Total outstanding
- Collected MTD
- Overdue count and amount
- Average days to payment
- Collection rate (% paid within terms)

---

## 17. Expense Tracker Requirements

### Expense Categories

| Category | Code | Examples |
|---|---|---|
| Materials | `MATERIALS` | Lumber, fixtures, cleaning supplies |
| Fuel | `FUEL` | Truck fuel, equipment fuel |
| Disposal | `DISPOSAL` | Dump fees, recycling fees |
| Labor (Subcontractor) | `SUBCONTRACTOR` | Outside labor hires |
| Equipment Rental | `EQUIPMENT` | Pressure washer rental, dolly rental |
| Vehicle Maintenance | `VEHICLE` | Repairs, tires, oil changes |
| Insurance | `INSURANCE` | Job-specific insurance add-ons |
| Marketing | `MARKETING` | Ad spend, print materials |
| Office / Admin | `ADMIN` | Software, office supplies |
| Other | `OTHER` | Catch-all with required note |

### Expense Record Fields

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | UUID | Auto | |
| `category` | Enum | Yes | |
| `amount` | Decimal | Yes | |
| `description` | String | Yes | |
| `vendor` | String | No | |
| `date` | Date | Yes | |
| `job_id` | FK | No | Job allocation |
| `service_line` | Enum | No | If not job-specific |
| `receipt_file_id` | FK → File | No | Photo/PDF of receipt |
| `status` | Enum | Yes | PENDING, APPROVED, REJECTED |
| `submitted_by_id` | FK | Yes | |
| `approved_by_id` | FK | No | |
| `notes` | Text | No | |

### Expense Workflow

1. Field lead or admin submits expense with optional receipt photo
2. Expenses > $100 require owner/admin approval
3. Approved expenses flow into job cost calculation and profit dashboard
4. Rejected expenses include reason; submitter notified

### Expense Views

- **All Expenses** — Filterable table with status, category, date range, job
- **Pending Approval** — Queue for owner/accountant
- **By Job** — Expenses tab on job detail (embedded)
- **By Category** — Monthly breakdown chart

---

## 18. Profit Dashboard Logic

### Scope

Profit analysis is embedded in the Dashboard (executive view), Reports module, and Job Financials tab. It is not a separate route but a **cross-cutting analytical layer**.

### Definitions

```
Gross Revenue     = Sum of Invoice.total for PAID invoices in period
Direct Costs      = Sum of Expense.amount (APPROVED) allocated to jobs in period
                    + Labor Cost (manual entry Phase 1)
Gross Profit      = Gross Revenue - Direct Costs
Gross Margin %    = Gross Profit / Gross Revenue × 100
Net Profit        = Gross Profit - Overhead Expenses (ADMIN, INSURANCE, MARKETING categories not job-allocated)
```

### Profit Views

1. **Company P&L Summary** — MTD and YTD with comparison to prior period
2. **By Service Line** — Revenue, costs, margin per service line
3. **By Job** — Individual job profitability ranking (best and worst)
4. **Trend** — Monthly gross margin trend (12-month rolling)
5. **Cost Breakdown** — Pie/donut chart of expense categories

### Profit Calculation Rules

- Revenue recognized on **payment date** (cash basis) for operational dashboard
- Accrual basis available in Reports for accountant view (recognized on invoice date)
- Jobs in progress show **projected margin** based on quote revenue vs. expenses incurred to date
- Cancelled jobs excluded from margin calculations; costs retained and flagged
- Overhead allocation (Phase 2): distribute monthly fixed costs across service lines by revenue proportion

### Profit Alerts

- Job margin below 15% after completion → flag for review
- Service line margin below 20% MTD → dashboard warning widget
- Expense spike > 2× monthly average in any category → notification to owner

---

## 19. Marketing Dashboard Requirements

### Marketing Data Model

| Entity | Purpose |
|---|---|
| `MarketingCampaign` | Named campaign with budget, date range, channel |
| `MarketingSource` | Lead source configuration with cost tracking |
| `MarketingSpend` | Individual spend entries tied to campaign |

### Dashboard Metrics

| Metric | Calculation |
|---|---|
| Leads by Source | Count of leads grouped by `source` in period |
| Cost per Lead | Campaign spend / leads attributed to campaign |
| Lead-to-Quote Rate | Leads that reached QUOTED / total leads |
| Quote-to-Job Rate | Approved quotes / total quotes sent |
| Customer Acquisition Cost | Total marketing spend / new customers in period |
| Revenue by Source | Sum of paid invoices for jobs originating from each source |
| ROI by Campaign | (Revenue attributed - spend) / spend × 100 |
| Top Referrers | Customers who referred new leads, ranked by conversion |

### Marketing Views

1. **Overview** — KPI cards + source breakdown chart
2. **Campaigns** — Campaign list with performance metrics
3. **Sources** — Source configuration and cost input
4. **Attribution** — Lead → Quote → Job → Revenue funnel by source

### UTM Tracking

Website form submissions (Phase 2 integration with righthandmove.com) capture UTM parameters and store on lead `source_detail`. Phase 1: manual source selection on lead creation.

---

## 20. Automation Engine Requirements

### Architecture

The automation engine is a **first-party system** built on Next.js API routes and a dedicated automation service — not a third-party workflow platform.

```
Domain Service (mutation)
        │
        ▼
automations.service.ts ──→ evaluate matching workflows
        │                        │
        │                        ├── conditions pass → execute actions
        │                        └── log to AutomationRun (Supabase Postgres)
        │
        ▼
Action executors:
  ├── notifications.service (in-app)
  ├── Resend (email)
  ├── Twilio (SMS)
  ├── record updates via Prisma
  └── calendar event creation

Vercel Cron (scheduled)
        │
        ▼
/api/cron/* routes ──→ automations.service.ts (SCHEDULED triggers)
                     ──→ stale-leads, overdue-invoices, daily-digest
```

**Primary runtime:** `lib/services/automations.service.ts`  
**Scheduled execution:** Vercel Cron Jobs → secured `/api/cron/*` Route Handlers  
**Execution logs:** `AutomationRun` records in Supabase Postgres via Prisma  
**Deferred option:** Inngest may be evaluated in Phase 4+ only if cron + API route throughput is insufficient — it is not the primary system

### Automation Service API (Internal)

```typescript
// lib/services/automations.service.ts
dispatchEvent(trigger: AutomationTrigger, payload: AutomationPayload): Promise<void>
runScheduledAutomations(cronKey: string): Promise<AutomationRunSummary>
executeAutomation(automationId: string, payload: AutomationPayload): Promise<AutomationRun>
getRunHistory(automationId: string, filters): Promise<AutomationRun[]>
```

Domain services call `dispatchEvent()` after mutations:

```typescript
// Example: after lead creation in leads.service.ts
await automationsService.dispatchEvent("LEAD_CREATED", { leadId, organizationId });
```

### Cron Routes (Vercel)

| Route | Schedule | Purpose |
|---|---|---|
| `/api/cron/automations` | Every 15 min | Process queued scheduled automations |
| `/api/cron/stale-leads` | Every hour | Evaluate LEAD_STALE triggers |
| `/api/cron/overdue-invoices` | Daily 6 AM ET | Flag overdue invoices, fire INVOICE_OVERDUE |
| `/api/cron/daily-digest` | Daily 6 AM ET | Email dispatchers today's schedule |

All cron routes require `Authorization: Bearer ${CRON_SECRET}` header (auto-injected by Vercel Cron).

### Automation Model

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `name` | String | e.g., "New Lead Notification" |
| `description` | String | |
| `trigger_type` | Enum | See triggers below |
| `trigger_config` | JSON | Trigger-specific parameters |
| `conditions` | JSON[] | Optional filters (e.g., service_line = MOVING) |
| `actions` | JSON[] | Ordered action steps |
| `is_active` | Boolean | |
| `last_run_at` | DateTime | |
| `run_count` | Int | |

### Trigger Types

| Trigger | Event |
|---|---|
| `LEAD_CREATED` | New lead record |
| `LEAD_STATUS_CHANGED` | Lead status transition |
| `LEAD_STALE` | Lead uncontacted for N hours |
| `QUOTE_SENT` | Quote emailed to customer |
| `QUOTE_APPROVED` | Quote approved |
| `JOB_CREATED` | New job booked |
| `JOB_STATUS_CHANGED` | Job status transition |
| `JOB_COMPLETED` | Job marked complete |
| `INVOICE_SENT` | Invoice emailed |
| `INVOICE_OVERDUE` | Invoice past due date |
| `EXPENSE_SUBMITTED` | New expense pending approval |
| `SCHEDULED` | Cron-based (daily digest, weekly report) |

### Action Types

| Action | Description |
|---|---|
| `SEND_NOTIFICATION` | In-app notification to user(s) |
| `SEND_EMAIL` | Email via Resend using template |
| `SEND_SMS` | SMS via Twilio |
| `UPDATE_RECORD` | Change status or field on a record |
| `ASSIGN_TO_USER` | Assign lead/job to team member |
| `CREATE_CALENDAR_EVENT` | Schedule follow-up |
| `WEBHOOK` | POST to external URL |

### Built-In Automations (Ship with Platform)

1. **New Lead Alert** — LEAD_CREATED → notify all dispatchers
2. **Stale Lead Escalation** — LEAD_STALE (1 hour) → notify assigned user + admin
3. **Quote Follow-Up** — QUOTE_SENT + 3 days → remind assigned user
4. **Job Completion Prompt** — JOB_COMPLETED → prompt invoice creation
5. **Invoice Overdue Reminder** — INVOICE_OVERDUE → notify accountant + email customer
6. **Daily Schedule Digest** — SCHEDULED (6 AM daily) → email dispatchers today's schedule
7. **Weekly P&L Summary** — SCHEDULED (Monday 7 AM) → email owners

### Automation UI

- **Workflow List** — Active/inactive automations with run stats
- **Workflow Builder** — Visual trigger → conditions → actions editor
- **Execution Log** — Per-run status, duration, errors, affected records (sourced from `AutomationRun` in Supabase)

---

## 21. AI Assistant Requirements

### Purpose

An context-aware assistant that helps team members query business data, draft communications, and get operational recommendations — grounded in Right Hand OS data, not generic ChatGPT.

### Architecture

- **Frontend:** Chat interface at `/ai-assistant` with conversation history
- **Backend:** `/api/ai/chat` route with streaming response
- **Model:** OpenAI GPT-4o with structured tool calling
- **Context:** System prompt includes company profile, current user's role, and permission-scoped data access
- **Tools:** Function calls to query leads, jobs, invoices, calendar, and generate summaries

### AI Capabilities (Phase 1)

| Capability | Example Prompt |
|---|---|
| **Business Q&A** | "How many jobs do we have scheduled this week?" |
| **Lead Summary** | "Summarize the Harborview lead history" |
| **Job Status** | "What's the status of job RH-2026-0042?" |
| **Revenue Query** | "What was our revenue last month by service line?" |
| **Draft Communication** | "Draft a follow-up email for the Summit Properties quote" |
| **Schedule Query** | "What's on the calendar for tomorrow?" |
| **Profit Analysis** | "Which jobs this month had the lowest margin?" |

### AI Guardrails

- Role-based data access: AI tools respect RBAC permissions
- No PII in logs: customer data masked in AI request logs
- Rate limit: 50 queries per user per day (configurable)
- Conversation history stored per user, deletable
- AI responses include source references (linked records) when citing data
- AI cannot modify records without explicit user confirmation (read-only tools Phase 1; write tools Phase 2 with confirmation step)

### AI System Prompt Context

Every request includes:
- Company name, services, service area
- Current user name and role
- Current date/time (ET)
- Available tool definitions scoped to user role

---

## 22. Reports Requirements

### Report Categories

| Category | Reports |
|---|---|
| **Operations** | Jobs by status, crew utilization, schedule adherence, avg job duration by service line |
| **Sales** | Lead pipeline, conversion funnel, quote win rate, sales by rep |
| **Financial** | Revenue summary, receivables aging, expense summary, P&L, job profitability ranking |
| **Marketing** | Lead sources, campaign ROI, cost per acquisition, referral tracking |
| **Customer** | Customer list, LTV ranking, repeat rate, at-risk customers |

### Report Features

- **Date range selector** — Presets (Today, This Week, MTD, QTD, YTD, Custom)
- **Service line filter** — All or individual service lines
- **Export** — CSV and PDF
- **Scheduled delivery** — Email report on cron (daily, weekly, monthly) to configured recipients
- **Saved views** — User can save filter combinations for reuse

### Standard Reports (Phase 1)

1. Revenue Summary (by service line, by month)
2. Job Profitability Report (completed jobs with margin)
3. Lead Conversion Funnel
4. Receivables Aging
5. Expense by Category
6. Crew Utilization (jobs per crew per week)
7. Customer Lifetime Value Ranking

---

## 23. Notification System

### Notification Types

| Type | Code | Delivery |
|---|---|---|
| In-App | `IN_APP` | Bell icon dropdown + unread count badge |
| Email | `EMAIL` | Via Resend |
| SMS | `SMS` | Via Twilio |

### Notification Record

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `user_id` | FK | Recipient |
| `type` | Enum | IN_APP, EMAIL, SMS |
| `title` | String | |
| `message` | String | |
| `entity_type` | String | Polymorphic link (Lead, Job, Invoice, etc.) |
| `entity_id` | UUID | |
| `action_url` | String | Deep link into app |
| `is_read` | Boolean | Default false |
| `created_at` | DateTime | |

### Notification Rules

- In-app notifications persist until dismissed or read
- Unread count displayed on notification bell (real-time via polling Phase 1; WebSocket Phase 2)
- Email notifications respect user preferences (configurable in Settings)
- Critical notifications (overdue invoice, stale lead) cannot be fully disabled
- Batch similar notifications (e.g., "3 new leads" instead of 3 separate entries)

### User Notification Preferences (Settings)

- Per-channel toggle (in-app, email) for each notification category
- Quiet hours (no email between 9 PM – 7 AM ET)
- Digest mode (daily summary instead of individual emails)

---

## 24. File Storage Requirements

### Storage Provider

**Supabase Storage** — co-located with Supabase Postgres, accessed via `@supabase/supabase-js` server client with service role key (server-only).

### Storage Buckets

| Bucket | Access | Contents |
|---|---|---|
| `job-photos` | Private (signed URLs) | Before/during/after job photos |
| `receipts` | Private (signed URLs) | Expense receipt images and PDFs |
| `documents` | Private (signed URLs) | Contracts, permits, misc uploads |
| `generated-pdfs` | Private (signed URLs) | Generated quote and invoice PDFs |
| `avatars` | Public | User profile avatars (optional) |

### Supabase Storage Policies

- All buckets private by default except `avatars`
- RLS policies enforce: authenticated users (via Clerk JWT passed to Supabase) can upload; service role used for server-side operations
- File access in UI via time-limited signed URLs (1-hour expiry) generated server-side

### File Model

| Field | Type | Notes |
|---|---|---|
| `id` | UUID | |
| `filename` | String | Original filename |
| `mime_type` | String | |
| `size_bytes` | Int | |
| `storage_path` | String | Supabase Storage path (e.g., `job-photos/{job_id}/{file_id}.jpg`) |
| `bucket` | String | Supabase bucket name |
| `url` | String | Cached signed URL (regenerated on access) |
| `entity_type` | String | Polymorphic (Job, Expense, Quote, etc.) |
| `entity_id` | UUID | |
| `category` | Enum | PHOTO, RECEIPT, DOCUMENT, QUOTE_PDF, INVOICE_PDF |
| `uploaded_by_id` | FK | |
| `created_at` | DateTime | |

### Upload Rules

- Max file size: 25 MB per file (configurable in Supabase bucket settings)
- Allowed types: JPEG, PNG, HEIC, PDF, DOCX
- Photos auto-compressed server-side before storage (max 2048px longest edge, 85% quality)
- Private by default; signed URLs with 1-hour expiry for access
- Job photos organized by path: `job-photos/{job_id}/{file_id}.jpg`

### Upload Flow

1. Client requests signed upload URL via `/api/files/upload-url` (server generates Supabase signed upload URL)
2. Client uploads directly to Supabase Storage
3. Client confirms upload via `/api/files/confirm`
4. Server creates `File` record in Supabase Postgres via Prisma and links to entity

---

## 25. API Route Plan

### Conventions

- RESTful JSON API under `/api/`
- Authentication via **Clerk** session on all routes except `/api/webhooks/*`, `/api/cron/*` (CRON_SECRET), and health check
- Request validation via Zod schemas
- Consistent response envelope: `{ data, error, meta }`
- Pagination: cursor-based for lists, `{ cursor, limit, hasMore }`
- Error codes: 400 (validation), 401 (unauthenticated), 403 (forbidden), 404 (not found), 409 (conflict), 500 (server)

### Route Map

```
/api/webhooks/clerk              POST       Clerk user sync (user.created, user.updated, user.deleted)
/api/webhooks/stripe             POST       Stripe payment events
/api/webhooks/website-form       POST       Lead from righthandmove.com

/api/cron/automations            GET        Scheduled automation runner (Vercel Cron)
/api/cron/stale-leads            GET        Hourly stale lead scan (Vercel Cron)
/api/cron/overdue-invoices       GET        Daily overdue invoice check (Vercel Cron)
/api/cron/daily-digest           GET        Daily schedule digest email (Vercel Cron)

/api/leads                       GET, POST  List, create
/api/leads/[id]                  GET, PATCH, DELETE
/api/leads/[id]/convert          POST       Convert to customer
/api/leads/[id]/status           PATCH      Update status

/api/customers                   GET, POST
/api/customers/[id]              GET, PATCH
/api/customers/[id]/jobs         GET
/api/customers/[id]/invoices     GET

/api/jobs                        GET, POST
/api/jobs/[id]                   GET, PATCH
/api/jobs/[id]/status            PATCH
/api/jobs/[id]/photos            GET, POST
/api/jobs/[id]/expenses          GET
/api/jobs/[id]/financials        GET

/api/quotes                      GET, POST
/api/quotes/[id]                 GET, PATCH
/api/quotes/[id]/send            POST       Email quote PDF
/api/quotes/[id]/approve         POST
/api/quotes/[id]/convert         POST       Convert to job
/api/quotes/[id]/pdf             GET        Generate PDF

/api/invoices                    GET, POST
/api/invoices/[id]               GET, PATCH
/api/invoices/[id]/send          POST
/api/invoices/[id]/payment       POST       Record payment
/api/invoices/[id]/pdf           GET

/api/expenses                    GET, POST
/api/expenses/[id]               GET, PATCH
/api/expenses/[id]/approve       POST
/api/expenses/[id]/reject        POST

/api/calendar                    GET         List events (date range)
/api/calendar                    POST        Create event
/api/calendar/[id]               GET, PATCH, DELETE

/api/marketing/campaigns         GET, POST
/api/marketing/campaigns/[id]    GET, PATCH
/api/marketing/sources           GET
/api/marketing/spend             GET, POST

/api/automations                 GET, POST
/api/automations/[id]            GET, PATCH
/api/automations/[id]/toggle     POST
/api/automations/[id]/runs       GET
/api/automations/dispatch        POST       Internal event dispatch (server-side only)

/api/ai/chat                     POST        Streaming chat (OpenAI API)
/api/ai/conversations            GET
/api/ai/conversations/[id]       GET, DELETE

/api/notifications               GET
/api/notifications/[id]/read     PATCH
/api/notifications/read-all      POST

/api/files/upload-url            POST        Supabase Storage signed upload URL
/api/files/confirm               POST        Confirm upload, create File record
/api/files/[id]                  GET, DELETE

/api/maps/autocomplete           GET         Google Places autocomplete proxy
/api/maps/geocode                GET         Google Geocoding proxy
/api/maps/validate-service-area  POST        Service area zip validation

/api/integrations/google-calendar/connect     GET    OAuth initiation
/api/integrations/google-calendar/callback  GET    OAuth callback
/api/integrations/google-calendar/sync      POST   Manual sync trigger
/api/integrations/google-calendar/disconnect POST  Revoke integration

/api/reports/[slug]              GET         Generate report data
/api/reports/[slug]/export       GET         CSV/PDF export

/api/dashboard                   GET         Role-based dashboard data

/api/settings/company            GET, PATCH
/api/settings/users              GET, POST
/api/settings/users/[id]         PATCH, DELETE
/api/settings/integrations       GET, PATCH
```

---

## 26. Prisma Model Plan

```prisma
// ─── Enums ───────────────────────────────────────────────

enum UserRole {
  OWNER
  ADMIN
  DISPATCHER
  FIELD_LEAD
  ACCOUNTANT
  MARKETING
}

enum ServiceLine {
  MOVING
  JUNK_REMOVAL
  PRESSURE_WASHING
  HANDYMAN
}

enum LeadStatus {
  NEW
  CONTACTED
  QUALIFIED
  QUOTED
  WON
  LOST
  NURTURE
  DO_NOT_CONTACT
}

enum LeadSource {
  WEBSITE
  PHONE
  REFERRAL
  GOOGLE_ADS
  FACEBOOK
  YELP
  THUMBTACK
  OTHER
}

enum JobStatus {
  DRAFT
  SCHEDULED
  DISPATCHED
  IN_PROGRESS
  ON_HOLD
  COMPLETED
  CLOSED
  CANCELLED
}

enum QuoteStatus {
  DRAFT
  SENT
  VIEWED
  APPROVED
  DECLINED
  EXPIRED
  CONVERTED
}

enum InvoiceStatus {
  DRAFT
  SENT
  VIEWED
  PARTIALLY_PAID
  PAID
  OVERDUE
  VOID
  WRITTEN_OFF
}

enum ExpenseStatus {
  PENDING
  APPROVED
  REJECTED
}

enum ExpenseCategory {
  MATERIALS
  FUEL
  DISPOSAL
  SUBCONTRACTOR
  EQUIPMENT
  VEHICLE
  INSURANCE
  MARKETING
  ADMIN
  OTHER
}

enum CalendarEventType {
  JOB
  ESTIMATE
  FOLLOW_UP
  INTERNAL
  BLOCK
  RECURRING
}

enum CustomerType {
  RESIDENTIAL
  COMMERCIAL
  PROPERTY_MANAGER
  REAL_ESTATE
}

enum PaymentMethod {
  CASH
  CHECK
  CARD
  ACH
  ZELLE
  OTHER
}

enum FileCategory {
  PHOTO
  RECEIPT
  DOCUMENT
  QUOTE_PDF
  INVOICE_PDF
}

enum NotificationType {
  IN_APP
  EMAIL
  SMS
}

enum AutomationTrigger {
  LEAD_CREATED
  LEAD_STATUS_CHANGED
  LEAD_STALE
  QUOTE_SENT
  QUOTE_APPROVED
  JOB_CREATED
  JOB_STATUS_CHANGED
  JOB_COMPLETED
  INVOICE_SENT
  INVOICE_OVERDUE
  EXPENSE_SUBMITTED
  SCHEDULED
}

// ─── Models ──────────────────────────────────────────────

model Organization {
  id          String   @id @default(uuid())
  name        String
  phone       String
  email       String
  website     String
  address     Json
  slogan      String
  logoUrl     String?
  taxId       String?
  settings    Json     @default("{}")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  users       User[]
  leads       Lead[]
  customers   Customer[]
  jobs        Job[]
  quotes      Quote[]
  invoices    Invoice[]
  expenses    Expense[]
  campaigns   MarketingCampaign[]
  automations Automation[]
}

model User {
  id             String   @id @default(uuid())
  organizationId String   @map("organization_id")
  clerkId        String   @unique @map("clerk_id")
  email          String   @unique
  firstName      String   @map("first_name")
  lastName       String   @map("last_name")
  role           UserRole
  phone          String?
  avatarUrl      String?  @map("avatar_url")
  isActive       Boolean  @default(true) @map("is_active")
  lastLoginAt    DateTime? @map("last_login_at")
  createdAt      DateTime @default(now()) @map("created_at")
  updatedAt      DateTime @updatedAt @map("updated_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  notifications  Notification[]
  activityLogs   ActivityLog[]
  integrations   UserIntegration[]

  @@map("users")
}

model UserIntegration {
  id            String   @id @default(uuid())
  userId        String   @map("user_id")
  provider      String   // "google_calendar", "stripe", etc.
  accessToken   String   @map("access_token")  // encrypted at rest
  refreshToken  String?  @map("refresh_token") // encrypted at rest
  expiresAt     DateTime? @map("expires_at")
  metadata      Json?
  createdAt     DateTime @default(now()) @map("created_at")
  updatedAt     DateTime @updatedAt @map("updated_at")

  user          User @relation(fields: [userId], references: [id])

  @@unique([userId, provider])
  @@map("user_integrations")
}

model Lead {
  id                  String     @id @default(uuid())
  organizationId      String     @map("organization_id")
  firstName           String     @map("first_name")
  lastName            String     @map("last_name")
  email               String?
  phone               String
  address             Json?
  serviceLine         ServiceLine @map("service_line")
  source              LeadSource
  sourceDetail        String?    @map("source_detail")
  status              LeadStatus @default(NEW)
  priority            String?
  estimatedValue      Decimal?   @map("estimated_value") @db.Decimal(12, 2)
  notes               String?
  assignedToId        String?    @map("assigned_to_id")
  nextFollowUpAt      DateTime?  @map("next_follow_up_at")
  lostReason          String?    @map("lost_reason")
  marketingCampaignId String?    @map("marketing_campaign_id")
  convertedAt         DateTime?  @map("converted_at")
  customerId          String?    @map("customer_id")
  createdById         String     @map("created_by_id")
  createdAt           DateTime   @default(now()) @map("created_at")
  updatedAt           DateTime   @updatedAt @map("updated_at")

  organization        Organization @relation(fields: [organizationId], references: [id])
  customer            Customer?    @relation(fields: [customerId], references: [id])
  marketingCampaign   MarketingCampaign? @relation(fields: [marketingCampaignId], references: [id])
  quotes              Quote[]

  @@index([status, serviceLine])
  @@index([assignedToId])
  @@map("leads")
}

model Customer {
  id               String       @id @default(uuid())
  organizationId   String       @map("organization_id")
  firstName        String       @map("first_name")
  lastName         String       @map("last_name")
  companyName      String?      @map("company_name")
  email            String?
  phone            String
  secondaryPhone   String?      @map("secondary_phone")
  billingAddress   Json?        @map("billing_address")
  serviceAddresses Json[]       @map("service_addresses")
  customerType     CustomerType @map("customer_type")
  tags             String[]
  notes            String?
  leadId           String?      @map("lead_id")
  createdAt        DateTime     @default(now()) @map("created_at")
  updatedAt        DateTime     @updatedAt @map("updated_at")

  organization     Organization @relation(fields: [organizationId], references: [id])
  leads            Lead[]
  jobs             Job[]
  quotes           Quote[]
  invoices         Invoice[]

  @@map("customers")
}

model Crew {
  id             String   @id @default(uuid())
  organizationId String   @map("organization_id")
  name           String
  serviceLines   ServiceLine[] @map("service_lines")
  memberIds      String[] @map("member_ids")
  isActive       Boolean  @default(true) @map("is_active")
  createdAt      DateTime @default(now()) @map("created_at")

  jobs           Job[]

  @@map("crews")
}

model Job {
  id               String    @id @default(uuid())
  organizationId   String    @map("organization_id")
  jobNumber        String    @unique @map("job_number")
  customerId       String    @map("customer_id")
  serviceLine      ServiceLine @map("service_line")
  status           JobStatus @default(DRAFT)
  title            String
  description      String?
  serviceAddress   Json      @map("service_address")
  serviceDetails   Json?     @map("service_details")
  scheduledStart   DateTime? @map("scheduled_start")
  scheduledEnd     DateTime? @map("scheduled_end")
  actualStart      DateTime? @map("actual_start")
  actualEnd        DateTime? @map("actual_end")
  assignedCrewId   String?   @map("assigned_crew_id")
  assignedUserIds  String[]  @map("assigned_user_ids")
  quoteId          String?   @map("quote_id")
  estimatedRevenue Decimal?  @map("estimated_revenue") @db.Decimal(12, 2)
  estimatedCost    Decimal?  @map("estimated_cost") @db.Decimal(12, 2)
  accessNotes      String?   @map("access_notes")
  priority         String?
  createdById      String    @map("created_by_id")
  createdAt        DateTime  @default(now()) @map("created_at")
  updatedAt        DateTime  @updatedAt @map("updated_at")

  organization     Organization @relation(fields: [organizationId], references: [id])
  customer         Customer     @relation(fields: [customerId], references: [id])
  crew             Crew?        @relation(fields: [assignedCrewId], references: [id])
  quote            Quote?       @relation(fields: [quoteId], references: [id])
  invoices         Invoice[]
  expenses         Expense[]
  calendarEvents   CalendarEvent[]

  @@index([status, serviceLine])
  @@index([customerId])
  @@index([scheduledStart])
  @@map("jobs")
}

model Quote {
  id             String      @id @default(uuid())
  organizationId String      @map("organization_id")
  quoteNumber    String      @unique @map("quote_number")
  customerId     String?     @map("customer_id")
  leadId         String?     @map("lead_id")
  serviceLine    ServiceLine @map("service_line")
  status         QuoteStatus @default(DRAFT)
  title          String
  validUntil     DateTime    @map("valid_until")
  subtotal       Decimal     @db.Decimal(12, 2)
  taxRate        Decimal?    @map("tax_rate") @db.Decimal(5, 4)
  taxAmount      Decimal     @map("tax_amount") @db.Decimal(12, 2)
  discountAmount Decimal     @default(0) @map("discount_amount") @db.Decimal(12, 2)
  total          Decimal     @db.Decimal(12, 2)
  marginTarget   Decimal?    @map("margin_target") @db.Decimal(5, 2)
  notes          String?
  internalNotes  String?     @map("internal_notes")
  sentAt         DateTime?   @map("sent_at")
  approvedAt     DateTime?   @map("approved_at")
  createdById    String      @map("created_by_id")
  createdAt      DateTime    @default(now()) @map("created_at")
  updatedAt      DateTime    @updatedAt @map("updated_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  customer       Customer?    @relation(fields: [customerId], references: [id])
  lead           Lead?        @relation(fields: [leadId], references: [id])
  lineItems      QuoteLineItem[]
  jobs           Job[]

  @@index([status])
  @@map("quotes")
}

model QuoteLineItem {
  id          String  @id @default(uuid())
  quoteId     String  @map("quote_id")
  description String
  quantity    Decimal @db.Decimal(10, 2)
  unit        String
  unitPrice   Decimal @map("unit_price") @db.Decimal(12, 2)
  total       Decimal @db.Decimal(12, 2)
  cost        Decimal? @db.Decimal(12, 2)
  sortOrder   Int     @map("sort_order")

  quote       Quote   @relation(fields: [quoteId], references: [id], onDelete: Cascade)

  @@map("quote_line_items")
}

model Invoice {
  id             String        @id @default(uuid())
  organizationId String        @map("organization_id")
  invoiceNumber  String        @unique @map("invoice_number")
  jobId          String        @map("job_id")
  customerId     String        @map("customer_id")
  quoteId        String?       @map("quote_id")
  status         InvoiceStatus @default(DRAFT)
  issuedAt       DateTime      @map("issued_at")
  dueAt          DateTime      @map("due_at")
  subtotal       Decimal       @db.Decimal(12, 2)
  taxAmount      Decimal       @map("tax_amount") @db.Decimal(12, 2)
  total          Decimal       @db.Decimal(12, 2)
  amountPaid     Decimal       @default(0) @map("amount_paid") @db.Decimal(12, 2)
  paymentTerms   String?       @map("payment_terms")
  notes          String?
  sentAt         DateTime?     @map("sent_at")
  paidAt         DateTime?     @map("paid_at")
  createdById    String        @map("created_by_id")
  createdAt      DateTime      @default(now()) @map("created_at")
  updatedAt      DateTime      @updatedAt @map("updated_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  job            Job          @relation(fields: [jobId], references: [id])
  customer       Customer     @relation(fields: [customerId], references: [id])
  lineItems      InvoiceLineItem[]
  payments       Payment[]

  @@index([status])
  @@index([customerId])
  @@map("invoices")
}

model InvoiceLineItem {
  id          String  @id @default(uuid())
  invoiceId   String  @map("invoice_id")
  description String
  quantity    Decimal @db.Decimal(10, 2)
  unit        String
  unitPrice   Decimal @map("unit_price") @db.Decimal(12, 2)
  total       Decimal @db.Decimal(12, 2)
  sortOrder   Int     @map("sort_order")

  invoice     Invoice @relation(fields: [invoiceId], references: [id], onDelete: Cascade)

  @@map("invoice_line_items")
}

model Payment {
  id        String        @id @default(uuid())
  invoiceId String        @map("invoice_id")
  amount    Decimal       @db.Decimal(12, 2)
  method    PaymentMethod
  reference String?
  paidAt    DateTime      @map("paid_at")
  notes     String?
  createdById String      @map("created_by_id")
  createdAt DateTime      @default(now()) @map("created_at")

  invoice   Invoice @relation(fields: [invoiceId], references: [id])

  @@map("payments")
}

model Expense {
  id             String          @id @default(uuid())
  organizationId String          @map("organization_id")
  category       ExpenseCategory
  amount         Decimal         @db.Decimal(12, 2)
  description    String
  vendor         String?
  date           DateTime
  jobId          String?         @map("job_id")
  serviceLine    ServiceLine?    @map("service_line")
  receiptFileId  String?         @map("receipt_file_id")
  status         ExpenseStatus   @default(PENDING)
  submittedById  String          @map("submitted_by_id")
  approvedById   String?         @map("approved_by_id")
  notes          String?
  createdAt      DateTime        @default(now()) @map("created_at")
  updatedAt      DateTime        @updatedAt @map("updated_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  job            Job?         @relation(fields: [jobId], references: [id])

  @@index([status, category])
  @@index([jobId])
  @@map("expenses")
}

model CalendarEvent {
  id          String            @id @default(uuid())
  type        CalendarEventType
  title       String
  description String?
  startAt     DateTime          @map("start_at")
  endAt       DateTime          @map("end_at")
  allDay      Boolean           @default(false) @map("all_day")
  jobId       String?           @map("job_id")
  leadId      String?           @map("lead_id")
  crewId      String?           @map("crew_id")
  userIds     String[]          @map("user_ids")
  createdById String            @map("created_by_id")
  createdAt   DateTime          @default(now()) @map("created_at")
  updatedAt   DateTime          @updatedAt @map("updated_at")

  job         Job? @relation(fields: [jobId], references: [id])

  @@index([startAt, endAt])
  @@map("calendar_events")
}

model MarketingCampaign {
  id             String   @id @default(uuid())
  organizationId String   @map("organization_id")
  name           String
  channel        LeadSource
  budget         Decimal? @db.Decimal(12, 2)
  startDate      DateTime @map("start_date")
  endDate        DateTime? @map("end_date")
  isActive       Boolean  @default(true) @map("is_active")
  createdAt      DateTime @default(now()) @map("created_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  leads          Lead[]
  spendEntries   MarketingSpend[]

  @@map("marketing_campaigns")
}

model MarketingSpend {
  id         String  @id @default(uuid())
  campaignId String  @map("campaign_id")
  amount     Decimal @db.Decimal(12, 2)
  date       DateTime
  notes      String?

  campaign   MarketingCampaign @relation(fields: [campaignId], references: [id])

  @@map("marketing_spend")
}

model Automation {
  id             String            @id @default(uuid())
  organizationId String            @map("organization_id")
  name           String
  description    String?
  triggerType    AutomationTrigger @map("trigger_type")
  triggerConfig  Json              @map("trigger_config")
  conditions     Json              @default("[]")
  actions        Json
  isActive       Boolean           @default(true) @map("is_active")
  lastRunAt      DateTime?         @map("last_run_at")
  runCount       Int               @default(0) @map("run_count")
  createdAt      DateTime          @default(now()) @map("created_at")
  updatedAt      DateTime          @updatedAt @map("updated_at")

  organization   Organization @relation(fields: [organizationId], references: [id])
  runs           AutomationRun[]

  @@map("automations")
}

model AutomationRun {
  id           String   @id @default(uuid())
  automationId String   @map("automation_id")
  status       String
  startedAt    DateTime @map("started_at")
  completedAt  DateTime? @map("completed_at")
  error        String?
  metadata     Json?

  automation   Automation @relation(fields: [automationId], references: [id])

  @@map("automation_runs")
}

model Notification {
  id         String           @id @default(uuid())
  userId     String           @map("user_id")
  type       NotificationType
  title      String
  message    String
  entityType String?          @map("entity_type")
  entityId   String?          @map("entity_id")
  actionUrl  String?          @map("action_url")
  isRead     Boolean          @default(false) @map("is_read")
  createdAt  DateTime         @default(now()) @map("created_at")

  user       User @relation(fields: [userId], references: [id])

  @@index([userId, isRead])
  @@map("notifications")
}

model File {
  id          String       @id @default(uuid())
  filename    String
  mimeType    String       @map("mime_type")
  sizeBytes   Int          @map("size_bytes")
  storagePath String       @map("storage_path")
  bucket      String
  url         String
  entityType  String?      @map("entity_type")
  entityId    String?      @map("entity_id")
  category    FileCategory
  uploadedById String      @map("uploaded_by_id")
  createdAt   DateTime     @default(now()) @map("created_at")

  @@index([entityType, entityId])
  @@map("files")
}

model ActivityLog {
  id         String   @id @default(uuid())
  userId     String   @map("user_id")
  action     String
  entityType String   @map("entity_type")
  entityId   String   @map("entity_id")
  metadata   Json?
  createdAt  DateTime @default(now()) @map("created_at")

  user       User @relation(fields: [userId], references: [id])

  @@index([entityType, entityId])
  @@index([createdAt])
  @@map("activity_logs")
}

model AiConversation {
  id        String   @id @default(uuid())
  userId    String   @map("user_id")
  title     String?
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  messages  AiMessage[]

  @@map("ai_conversations")
}

model AiMessage {
  id             String   @id @default(uuid())
  conversationId String   @map("conversation_id")
  role           String
  content        String
  toolCalls      Json?    @map("tool_calls")
  createdAt      DateTime @default(now()) @map("created_at")

  conversation   AiConversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  @@map("ai_messages")
}
```

---

## 27. Deployment Plan

### Environments

| Environment | URL | Purpose |
|---|---|---|
| **Production** | `os.righthandmove.com` | Live system for Right Hand team |
| **Staging** | `staging-os.righthandmove.com` | Pre-release validation |
| **Development** | `localhost:3000` | Local development |

### Infrastructure

| Service | Provider | Configuration |
|---|---|---|
| **Frontend + API + Cron** | Vercel | Next.js deployment, `clerkMiddleware`, Vercel Cron Jobs |
| **Database** | Supabase Postgres | PostgreSQL 16, Prisma via pooler + direct URL |
| **File Storage** | Supabase Storage | Private buckets with signed URL access |
| **Authentication** | Clerk | Production instance, webhook endpoints configured |
| **Payments** | Stripe | Live mode (production), test mode (staging) |
| **Email** | Resend | Domain: `righthandmove.com`, from: `notifications@righthandmove.com` |
| **SMS** | Twilio | Production number for dispatch and customer SMS |
| **AI** | OpenAI API | GPT-4o, usage limits per environment |
| **Maps** | Google Maps Platform | API key restricted by HTTP referrer + server IP |
| **Calendar** | Google Calendar API | OAuth 2.0 via Google Cloud Console |
| **Source Control** | GitHub | `right-hand-enterprises-os` repository |
| **CI/CD** | GitHub Actions | Lint, type-check, build, deploy trigger |
| **DNS** | Cloudflare (or domain registrar) | `os.righthandmove.com` → Vercel |
| **Monitoring** | Sentry | Error tracking, performance monitoring |

### Environment Variables

```
# Supabase
DATABASE_URL                    # Supabase transaction pooler (port 6543)
DIRECT_URL                      # Supabase direct connection (port 5432, migrations only)
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY       # Server-only — never expose to client

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
CLERK_WEBHOOK_SECRET
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# Stripe
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

# Communications
RESEND_API_KEY
TWILIO_ACCOUNT_SID
TWILIO_AUTH_TOKEN
TWILIO_PHONE_NUMBER

# AI
OPENAI_API_KEY

# Google
GOOGLE_MAPS_API_KEY
GOOGLE_CALENDAR_CLIENT_ID
GOOGLE_CALENDAR_CLIENT_SECRET

# Automation
CRON_SECRET                     # Vercel Cron authentication

# Monitoring
SENTRY_DSN
```

### Deployment Workflow

1. Feature branches → PR to `main` on **GitHub**
2. PR triggers **GitHub Actions**: lint, `tsc --noEmit`, build
3. Merge to `main` → auto-deploy to staging on **Vercel**
4. Manual promotion from staging to production (owner approval)
5. Database migrations run via `prisma migrate deploy` in CI before Vercel deployment
6. Supabase Storage bucket policies applied via Supabase dashboard (documented in `docs/supabase-setup.md`)
7. Clerk webhook URLs updated per environment

### Vercel Cron Configuration

Defined in `vercel.json`:

```json
{
  "crons": [
    { "path": "/api/cron/automations", "schedule": "*/15 * * * *" },
    { "path": "/api/cron/stale-leads", "schedule": "0 * * * *" },
    { "path": "/api/cron/overdue-invoices", "schedule": "0 11 * * *" },
    { "path": "/api/cron/daily-digest", "schedule": "0 11 * * *" }
  ]
}
```

Schedules in UTC. `0 11 * * *` = 6 AM ET (EST).

### Backup & Recovery

- Supabase automatic daily backups with point-in-time recovery (Pro plan)
- Supabase Storage object versioning enabled on all buckets
- GitHub repository as source of truth for application code
- Runbook for disaster recovery documented in `docs/runbooks/`

### Security

- HTTPS enforced on all environments
- HSTS headers via Vercel configuration
- CSP headers restricting script sources
- Clerk handles auth rate limiting and bot protection
- API rate limiting via Vercel edge (100 req/min per user)
- Cron routes secured with `CRON_SECRET`
- Webhook routes validate provider signatures (Clerk Svix, Stripe)
- `SUPABASE_SERVICE_ROLE_KEY` and all secrets in Vercel environment variables — never committed
- Google Maps API key restricted by referrer (client) and IP (server)
- Dependency vulnerability scanning via GitHub Dependabot

---

## 28. Development Roadmap

### Phase 0 — Foundation (Current)

- [x] Application shell (sidebar, top nav, mobile drawer, dark theme)
- [x] Reusable UI components (Card, MetricCard, PageHeader, CompanyLogo)
- [x] All module route pages with professional layout
- [x] Navigation configuration
- [x] Brand design tokens
- [x] PROJECT_BIBLE.md specification

### Phase 1 — Core Platform (Weeks 1–6)

**Week 1–2: Data Layer & Auth**
- [ ] Supabase project provisioning (Postgres + Storage buckets)
- [ ] Prisma schema implementation and initial migration against Supabase
- [ ] Seed script (organization, owner users linked to Clerk, sample crews)
- [ ] Clerk integration (ClerkProvider, middleware, sign-in/sign-up pages, webhook sync)
- [ ] RBAC middleware and permission helpers
- [ ] User management in Settings (role assignment synced with Clerk)

**Week 3–4: CRM & Operations**
- [ ] Lead CRM (CRUD, pipeline board, conversion)
- [ ] Customer CRM (CRUD, detail views, activity timeline)
- [ ] Job management (CRUD, status workflow, crew assignment)
- [ ] Calendar (CRUD, day/week views, conflict detection)
- [ ] Google Maps address autocomplete and service area validation

**Week 5–6: Finance**
- [ ] Quote builder (line items, templates, PDF, send)
- [ ] Invoice system (generation, payments, aging)
- [ ] Expense tracker (submission, approval, job allocation)
- [ ] Dashboard wired to real data (role-based)

### Phase 2 — Intelligence & Automation (Weeks 7–10)

- [ ] Profit dashboard with real calculations
- [ ] Marketing dashboard with campaign tracking
- [ ] Automation engine (automations.service.ts, event dispatch, Vercel Cron routes, Supabase execution logs)
- [ ] Notification system (in-app + email via Resend + SMS via Twilio)
- [ ] Reports module (standard reports, export)
- [ ] AI Assistant (OpenAI API chat, tool calling, role-scoped queries)
- [ ] Google Calendar export sync

### Phase 3 — Integrations & Polish (Weeks 11–14)

- [ ] Supabase Storage (job photos, receipt capture, PDF storage)
- [ ] Website lead form webhook (righthandmove.com → OS)
- [ ] Email templates (quote, invoice, notification) via Resend
- [ ] QuickBooks CSV export
- [ ] Google Calendar two-way sync
- [ ] Stripe payment links on invoices
- [ ] shadcn-style component library completion (all primitives branded)
- [ ] PWA manifest for field use on mobile

### Phase 4 — Optimization & Scale (Weeks 15+)

- [ ] Performance optimization (query caching, pagination tuning)
- [ ] E2E test suite (Playwright)
- [ ] Customer-facing quote approval portal
- [ ] Recurring job / maintenance contract scheduling
- [ ] Advanced reporting (custom report builder)
- [ ] Multi-location support (if business expands)
- [ ] Evaluate Inngest only if automation volume exceeds Vercel Cron capacity

---

## 29. Cursor Build Rules

These rules govern all AI-assisted development in this repository. They are authoritative for Cursor, Claude, and any other coding agent working on Right Hand OS.

### Absolute Rules

1. **Read PROJECT_BIBLE.md before implementing any feature.** If a implementation decision conflicts with this document, the Bible wins unless the user explicitly overrides.

2. **Do not simplify the product.** Every module specified in this document must be built to full production specification. Do not stub, scaffold, or defer core functionality with "TODO" comments.

3. **Do not create placeholder code.** No "Lorem ipsum", no "Coming soon" components, no empty `<div>Placeholder</div>` patterns. If a page is not ready for real data, it displays structured module overview content with realistic business metrics (as the current shell does).

4. **Do not call this a template, starter, or demo.** This is Right Hand Enterprises' production operating system.

5. **Do not skip TypeScript.** Every file must compile with zero errors. Run `tsc --noEmit` before considering work complete.

6. **Do not call Prisma from Client Components.** All database access goes through Server Components, Server Actions, or API routes via the service layer.

7. **Do not hardcode business data in components.** Status enums, service lines, navigation, and configuration live in `lib/constants.ts` or the database. UI components receive data via props.

8. **Do not break the brand.** Use design tokens from `globals.css`. Colors must come from the brand palette. No rogue blues, greens, or grays outside the defined system.

9. **Use the approved stack only.** Clerk for auth (not Auth.js/NextAuth). Supabase for Postgres and Storage (not Neon, not AWS S3). Vercel Cron + API routes + `automations.service.ts` for automations (not Inngest as primary). See Section 4.

10. **Use shadcn-style components** for new UI primitives. Extend `components/ui/` with Radix-based, Tailwind-styled, brand-customized components. Do not introduce MUI, Chakra, or other component libraries.

11. **Never expose server secrets to the client.** `SUPABASE_SERVICE_ROLE_KEY`, `CLERK_SECRET_KEY`, `STRIPE_SECRET_KEY`, `OPENAI_API_KEY`, and `GOOGLE_MAPS_API_KEY` are server-only. Use proxy routes for Google Maps server calls.

### Code Standards

- **Server Components by default.** Add `"use client"` only when the component requires browser APIs, state, or event handlers.
- **Service layer pattern.** Business logic in `lib/services/*.service.ts`, not in page components or API routes directly.
- **Zod validation** at every API boundary.
- **Consistent error handling.** API routes return structured errors; UI shows user-friendly messages.
- **Accessibility.** All interactive elements keyboard-accessible with ARIA attributes.
- **Responsive design.** Every page must work on mobile (375px), tablet (768px), and desktop (1280px+).

### File & Naming Rules

- New components go in the module-specific folder under `components/` (e.g., `components/leads/lead-pipeline.tsx`)
- Shared primitives stay in `components/ui/`
- One component per file, named export matching filename
- Page files in `app/(app)/[module]/page.tsx` — thin wrappers that compose components

### Git & Deployment Rules

- Do not commit unless explicitly asked
- Do not push to remote unless explicitly asked
- Do not commit `.env` files or secrets
- Pre-commit: lint + type-check must pass

### When Building a New Module

1. Read the module's requirements section in this Bible
2. Implement Prisma models if not yet migrated (against Supabase Postgres)
3. Build service layer with full CRUD + business rules
4. Call `automationsService.dispatchEvent()` after domain mutations
5. Build API Route Handlers with Zod validation and Clerk session checks
6. Build UI with shadcn-style components following brand system
7. Wire page to real data (not mock arrays in page files)
8. Add activity logging for all mutations
9. Verify RBAC permissions for the module
10. Confirm zero TypeScript errors

### Next.js Specific

- Read relevant guides in `node_modules/next/dist/docs/` before writing Next.js code — this project uses Next.js 16 with breaking changes from prior versions
- Heed deprecation notices in AGENTS.md

---

## 30. Robinhood Trading Integration

### Purpose

An optional integration that connects a single Robinhood brokerage account to Right Hand OS via [Robinhood's agentic trading MCP server](https://robinhood.com/us/en/agentic-trading/) (`https://agent.robinhood.com/mcp/trading`), so an authorized Owner can discover that account's available trading tools and place orders. This is unrelated to the four service lines — it exists at `/dashboard/robinhood` as a standalone, tightly-scoped feature, not a core operational module.

### Why this is architecturally separate from every other integration

Every other third-party integration in this document (Stripe, Resend, Twilio, Google Maps/Calendar) is either read-only or moves the company's own operational data. This one can **move real money** on a real brokerage account. It is treated accordingly:

- **No hardcoded trading tools.** `lib/mcp/robinhood-client.ts` discovers tools at runtime via MCP `tools/list` rather than assuming Robinhood's tool names or schemas — the codebase cannot verify Robinhood's exact catalog ahead of time (network egress to `robinhood.com` is blocked in some build/CI environments).
- **Two-step propose → confirm flow, always.** `lib/services/robinhood-trading.service.ts` never calls an MCP tool synchronously from a single user action. `proposeRobinhoodToolCall` only records a `RobinhoodOrderProposal` (status `PENDING`, 5-minute expiry). A separate, explicit `confirmRobinhoodProposal` call is required to actually invoke the tool. A stale or already-actioned proposal can never be re-executed.
- **Encrypted tokens at rest.** OAuth access/refresh tokens and the OAuth client secret (if any) are encrypted with AES-256-GCM (`lib/crypto/token-cipher.ts`, key from `TOKEN_ENCRYPTION_KEY`) before being written to `RobinhoodConnection`.
- **Interim access gate.** Clerk + RBAC (§7–8) are not wired up yet, so there is no real Owner-role session to gate a money-moving feature against. Until Clerk lands, `/dashboard/robinhood` and its Server Actions are locked behind a single shared passphrase (`ROBINHOOD_ADMIN_TOKEN`), verified in `lib/auth/robinhood-session.ts`. **This is a placeholder, not the intended long-term access control** — replace `requireRobinhoodSession()` with a real OWNER-role check as soon as Clerk auth exists (tracked via the `TODO(auth)` comment in `app/dashboard/robinhood/actions.ts`).

### OAuth model

Robinhood's MCP server is expected to follow the standard [MCP authorization spec](https://modelcontextprotocol.io) (OAuth 2.1 + PKCE, RFC 9728 Protected Resource Metadata, RFC 8414 Authorization Server Metadata). `lib/services/robinhood-oauth.service.ts` performs discovery via the `@modelcontextprotocol/sdk`'s `client/auth` helpers rather than hardcoding Robinhood's authorization/token endpoints. Client credentials resolve in this order:

1. `ROBINHOOD_OAUTH_CLIENT_ID` / `ROBINHOOD_OAUTH_CLIENT_SECRET` — a pre-registered developer-portal app (the expected path; brokerage APIs generally require this for order-placement scopes).
2. RFC 7591 Dynamic Client Registration, only if no static client ID is set and the discovered authorization server advertises a `registration_endpoint`.

All discovery/token network calls use a 15-second timeout (`fetchWithTimeout` in `robinhood-oauth.service.ts`) so a slow or unreachable Robinhood endpoint fails fast with a clear error instead of hanging the request.

### Data model

See `RobinhoodConnection` and `RobinhoodOrderProposal` in `prisma/schema.prisma`. Single connection row for the whole company (no multi-account support); proposals cascade-delete with their connection on disconnect.

### Required environment variables

See `env.example`: `TOKEN_ENCRYPTION_KEY`, `ROBINHOOD_ADMIN_TOKEN`, `ROBINHOOD_MCP_URL`, `ROBINHOOD_OAUTH_REDIRECT_URI`, `ROBINHOOD_OAUTH_CLIENT_ID`, `ROBINHOOD_OAUTH_CLIENT_SECRET`, `ROBINHOOD_OAUTH_SCOPE`.

### Verification status

The connect → discover → PKCE authorization-URL flow, the passphrase gate, and the propose/confirm data flow were verified end-to-end against a real local Postgres instance during development. The live OAuth handshake and MCP tool calls against Robinhood's actual servers were **not** verified from within this codebase's build environment (egress to `robinhood.com` is blocked there) — verify the live connection in an environment with real network access before relying on this feature.

---

## Appendix A: Service Area Zip Codes

Fairfield County CT and Westchester County NY zip codes will be maintained in `lib/constants.ts` as a validated array. Lead and job address validation checks against this list. The list must be kept current as service area expands.

## Appendix B: Glossary

| Term | Definition |
|---|---|
| **Job** | A booked and scheduled unit of work for a customer |
| **Lead** | An unconverted sales opportunity |
| **Quote** | A formal price proposal sent to a customer |
| **Crew** | A team of field workers assigned to jobs |
| **Service Line** | One of the four business divisions (Moving, Junk, Pressure Washing, Handyman) |
| **Pipeline** | The lead progression through sales stages |
| **Margin** | Gross profit as a percentage of revenue |
| **OS** | This platform — Right Hand OS |

## Appendix C: Approved Stack Reference

Quick reference for all agents and developers. **Do not deviate without owner approval.**

| Concern | Use This | Do Not Use |
|---|---|---|
| Authentication | Clerk (`@clerk/nextjs`) | Auth.js, NextAuth, custom JWT auth |
| Database | Supabase Postgres + Prisma | Neon, PlanetScale, raw SQL, Drizzle |
| File storage | Supabase Storage | AWS S3, Cloudflare R2, Uploadthing |
| Automations (primary) | `automations.service.ts` + API routes + Vercel Cron | Inngest (primary), Trigger.dev, BullMQ |
| Automations (deferred) | Inngest — Phase 4+ evaluation only | — |
| Email | Resend | SendGrid, Nodemailer to SMTP |
| SMS | Twilio | — |
| Payments | Stripe | Square, PayPal |
| AI | OpenAI API | Anthropic, local models (unless explicitly approved) |
| Maps | Google Maps API | Mapbox (unless explicitly approved) |
| Calendar sync | Google Calendar API | — |
| Hosting | Vercel | AWS Lambda, Railway, self-hosted |
| CI/CD | GitHub Actions | — |
| UI components | shadcn-style (Radix + Tailwind) | MUI, Chakra, Ant Design |
| Source control | GitHub | — |

---

*This document is maintained by Colin Bucalo and Alex Servidio. All changes require owner review.*
