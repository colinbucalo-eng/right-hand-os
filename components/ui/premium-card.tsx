import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type PremiumCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
  variant?: "default" | "elevated" | "ghost";
  glow?: boolean;
};

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

const variantMap = {
  default: "border-border-premium bg-card",
  elevated:
    "border-border-premium bg-card-elevated shadow-[var(--shadow-premium)]",
  ghost: "border-transparent bg-transparent",
};

export function PremiumCard({
  children,
  className,
  padding = "md",
  variant = "default",
  glow = false,
  ...props
}: PremiumCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border transition-all duration-300",
        paddingMap[padding],
        variantMap[variant],
        glow && "hover:border-border-premium-hover hover:shadow-[var(--shadow-premium)]",
        className,
      )}
      {...props}
    >
      {variant !== "ghost" ? (
        <div
          className="pointer-events-none absolute inset-0 bg-[var(--gradient-gold)] opacity-60"
          aria-hidden="true"
        />
      ) : null}
      <div className="relative">{children}</div>
    </div>
  );
}

type PremiumCardHeaderProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function PremiumCardHeader({
  children,
  className,
  ...props
}: PremiumCardHeaderProps) {
  return (
    <div className={cn("mb-4 flex flex-col gap-1", className)} {...props}>
      {children}
    </div>
  );
}

type PremiumCardTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
};

export function PremiumCardTitle({
  children,
  className,
  as: Tag = "h3",
  ...props
}: PremiumCardTitleProps) {
  return (
    <Tag
      className={cn(
        "text-base font-semibold tracking-tight text-brand-white",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type PremiumCardDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  children: ReactNode;
};

export function PremiumCardDescription({
  children,
  className,
  ...props
}: PremiumCardDescriptionProps) {
  return (
    <p className={cn("text-sm text-muted", className)} {...props}>
      {children}
    </p>
  );
}

type PremiumCardContentProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function PremiumCardContent({
  children,
  className,
  ...props
}: PremiumCardContentProps) {
  return (
    <div className={cn("", className)} {...props}>
      {children}
    </div>
  );
}
