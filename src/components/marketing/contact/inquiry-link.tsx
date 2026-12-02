"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics";

/** A Link that records a `project_inquiry_click` with where it was clicked. */
export function InquiryLink({ location, onClick, ...props }: ComponentProps<typeof Link> & { location: string }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track("project_inquiry_click", { location });
        onClick?.(e);
      }}
    />
  );
}
