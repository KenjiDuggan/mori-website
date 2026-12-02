import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type Variant = "primary" | "secondary" | "light" | "ghost-light";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-ivory hover:bg-forest-2",
  secondary: "border border-ink/20 text-ink hover:border-ink/60 hover:bg-ink/[0.03]",
  light: "bg-ivory text-ink hover:bg-white",
  "ghost-light": "border border-ivory/25 text-ivory hover:border-ivory/70 hover:bg-ivory/[0.04]",
};

export function buttonClass(variant: Variant = "primary", className = "") {
  return `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium transition-colors duration-200 ${variants[variant]} ${className}`;
}

export function ButtonLink({
  variant = "primary",
  children,
  className = "",
  arrow = false,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode; arrow?: boolean }) {
  return (
    <Link
      {...props}
      className={buttonClass(variant, className)}
    >
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
