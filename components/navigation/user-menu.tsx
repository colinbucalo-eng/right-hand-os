"use client";

import { ChevronDown, LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const user = {
  name: "Colin Bucalo",
  role: "Operations Director",
  initials: "CB",
  email: "colin@righthandenterprises.com",
};

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-border-strong hover:bg-surface-hover"
        aria-label="User menu"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold-muted text-xs font-semibold text-brand-gold">
          {user.initials}
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-medium leading-none text-brand-white">
            {user.name}
          </span>
          <span className="mt-0.5 block text-[11px] text-muted">
            {user.role}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "hidden h-4 w-4 text-muted transition-transform sm:block",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="User menu"
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated shadow-[var(--shadow-soft)]"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-brand-white">{user.name}</p>
            <p className="text-xs text-muted">{user.email}</p>
          </div>
          <div className="p-1.5">
            <Link
              href="/dashboard/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-brand-white"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Profile
            </Link>
            <Link
              href="/dashboard/settings"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-brand-white"
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
              Settings
            </Link>
          </div>
          <div className="border-t border-border p-1.5">
            <button
              type="button"
              role="menuitem"
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-brand-white"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
