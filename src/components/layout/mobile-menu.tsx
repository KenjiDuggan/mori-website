"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

export function MobileMenu({
  items,
  cta,
  labels,
  footer,
}: {
  items: Item[];
  cta: Item;
  labels: { menu: string; close: string };
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  // Close when the route changes (e.g. via the locale switcher in the panel).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-medium"
      >
        {open ? labels.close : labels.menu}
        <span aria-hidden className="flex w-4 flex-col gap-[5px]">
          <span className={`h-px bg-current transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-px bg-current transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </span>
      </button>
      {/* The sticky header uses backdrop-blur, which makes it the containing
          block for fixed children, so `inset-0` would only be as tall as the
          header. Anchor the panel just below the header and size it to the
          dynamic viewport so it fills the screen and scrolls inside. */}
      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 top-full z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain bg-paper px-5 pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-8"
      >
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-5 font-display text-3xl font-light"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={cta.href}
          onClick={() => setOpen(false)}
          className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-forest text-base font-medium text-ivory"
        >
          {cta.label}
        </Link>
        {footer ? <div className="mt-8">{footer}</div> : null}
      </div>
    </div>
  );
}
