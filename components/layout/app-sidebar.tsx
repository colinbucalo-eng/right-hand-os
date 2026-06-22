"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoMark } from "@/components/brand/logo-mark";
import { isNavItemActive, navigationSections } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  onNavigate?: () => void;
  className?: string;
};

export function AppSidebar({ onNavigate, className }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-[var(--sidebar-width)] flex-col border-r border-border-premium bg-surface",
        className,
      )}
    >
      <div className="flex h-[var(--topbar-height)] items-center border-b border-border-premium px-5">
        <LogoMark size="sm" />
      </div>

      <nav
        className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"
        aria-label="Main navigation"
      >
        {navigationSections.map((section) => (
          <div
            key={section.title ?? section.items[0]?.href}
            className="mb-6 last:mb-0"
          >
            {section.title ? (
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {section.title}
              </p>
            ) : null}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = isNavItemActive(pathname, item.href);
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-brand-gold-muted text-brand-gold-light shadow-[inset_0_0_0_1px_rgba(185,150,75,0.25)]"
                          : "text-muted hover:bg-surface-hover hover:text-brand-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] shrink-0 transition-colors",
                          isActive
                            ? "text-brand-gold"
                            : "text-muted group-hover:text-brand-white",
                        )}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border-premium p-4">
        <div className="rounded-xl border border-brand-gold/20 bg-brand-gold-muted px-3 py-3">
          <p className="text-xs font-semibold text-brand-gold-light">
            Your Home. In The Right Hands.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted">
            Stamford, CT · Fairfield & Westchester
          </p>
        </div>
      </div>
    </aside>
  );
}
