import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: { mark: "h-7 w-7", text: "text-sm", sub: "text-[10px]" },
  md: { mark: "h-9 w-9", text: "text-base", sub: "text-xs" },
  lg: { mark: "h-11 w-11", text: "text-lg", sub: "text-sm" },
};

export function LogoMark({
  className,
  showWordmark = true,
  size = "md",
}: LogoMarkProps) {
  const sizes = sizeMap[size];

  return (
    <Link
      href="/dashboard"
      className={cn("group flex items-center gap-3", className)}
      aria-label="Right Hand Enterprises — Dashboard"
    >
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-xl border border-brand-gold/30 bg-brand-gold-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors group-hover:border-brand-gold/50",
          sizes.mark,
        )}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[55%] w-[55%]"
          aria-hidden="true"
        >
          <path
            d="M10 8h12v4H14v4h6v4H14v4h8v4H10V8z"
            fill="currentColor"
            className="text-brand-gold"
          />
        </svg>
      </div>
      {showWordmark ? (
        <div className="min-w-0">
          <p
            className={cn(
              "truncate font-semibold tracking-tight text-brand-white",
              sizes.text,
            )}
          >
            Right Hand
          </p>
          <p
            className={cn(
              "truncate font-medium uppercase tracking-[0.18em] text-brand-gold",
              sizes.sub,
            )}
          >
            Enterprises OS
          </p>
        </div>
      ) : null}
    </Link>
  );
}
