"use client";

import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
};

const notifications: Notification[] = [
  {
    id: "1",
    title: "Invoice #1042 paid",
    message: "Summit Properties completed payment of $4,850.",
    time: "12 min ago",
    unread: true,
  },
  {
    id: "2",
    title: "New lead assigned",
    message: "Harborview Development was routed to your queue.",
    time: "1 hr ago",
    unread: true,
  },
  {
    id: "3",
    title: "Job milestone reached",
    message: "Riverside remodel passed final inspection.",
    time: "3 hr ago",
    unread: false,
  },
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((n) => n.unread).length;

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
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:bg-surface-hover hover:text-brand-white"
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        {unreadCount > 0 ? (
          <span className="absolute right-2 top-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-gold" />
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Notifications"
          className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated shadow-[var(--shadow-soft)]"
        >
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-brand-white">
              Notifications
            </p>
            <p className="text-xs text-muted">
              {unreadCount} unread update{unreadCount === 1 ? "" : "s"}
            </p>
          </div>
          <ul className="max-h-80 overflow-y-auto scrollbar-thin">
            {notifications.map((notification) => (
              <li
                key={notification.id}
                className={cn(
                  "border-b border-border px-4 py-3 last:border-b-0",
                  notification.unread && "bg-brand-gold-muted/40",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-brand-white">
                      {notification.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {notification.message}
                    </p>
                  </div>
                  {notification.unread ? (
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-gold"
                      aria-label="Unread"
                    />
                  ) : null}
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  {notification.time}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
