import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-primary text-white hover:bg-[#2859b8] shadow-[0_4px_14px_rgba(49,111,212,0.35)] hover:shadow-[0_6px_20px_rgba(49,111,212,0.45)]",
  secondary:
    "bg-brand-accent-light text-brand-secondary hover:bg-[#d6e4ff] border border-brand-accent/20",
  ghost: "text-brand-muted hover:text-brand-text hover:bg-brand-accent-light/60",
  outline:
    "border border-brand-primary/30 text-brand-primary hover:bg-brand-accent-light/50 bg-white/80",
  white:
    "bg-white text-brand-secondary hover:bg-brand-accent-light shadow-lg shadow-black/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-7 text-base gap-2",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
