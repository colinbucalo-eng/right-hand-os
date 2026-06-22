"use client";

import { Menu, Search } from "lucide-react";

import { LogoMark } from "@/components/brand/logo-mark";
import { NotificationBell } from "@/components/navigation/notification-bell";
import { UserMenu } from "@/components/navigation/user-menu";

type TopbarProps = {
  onMenuClick: () => void;
  title?: string;
};

export function Topbar({ onMenuClick, title = "Dashboard" }: TopbarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-[var(--topbar-height)] items-center gap-4 border-b border-border-premium bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-premium bg-surface text-muted transition-colors hover:border-border-premium-hover hover:bg-surface-hover hover:text-brand-white lg:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-4">
        <div className="lg:hidden">
          <LogoMark showWordmark={false} size="sm" />
        </div>
        <div className="hidden min-w-0 lg:block">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Right Hand Enterprises OS
          </p>
          <h2 className="truncate text-lg font-semibold tracking-tight text-brand-white">
            {title}
          </h2>
        </div>
      </div>

      <div className="hidden max-w-md flex-1 md:block">
        <label className="relative block">
          <span className="sr-only">Search</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search modules, records, actions..."
            className="h-10 w-full rounded-xl border border-border-premium bg-surface pl-10 pr-4 text-sm text-brand-white placeholder:text-muted-foreground transition-colors focus:border-brand-gold/40 focus:bg-surface-elevated focus:outline-none"
          />
        </label>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <NotificationBell />
        <UserMenu />
      </div>
    </header>
  );
}
