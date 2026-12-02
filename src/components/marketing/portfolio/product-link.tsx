"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

/** External product link that records `portfolio_engage`. */
export function ProductLink({ href, product, className, children }: { href: string; product: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className} onClick={() => track("portfolio_engage", { item: product })}>
      {children}
    </a>
  );
}
