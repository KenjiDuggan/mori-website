"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

/** Maps the current URL to its counterpart in the other locale. */
function alternatePath(pathname: string, target: Locale): string {
  const bare = pathname === "/fr" ? "/" : pathname.startsWith("/fr/") ? pathname.slice(3) : pathname;
  if (target === "en") return bare;
  return bare === "/" ? "/fr" : `/fr${bare}`;
}

export function LocaleSwitcher({ locale, label, className = "" }: { locale: Locale; label: string; className?: string }) {
  const pathname = usePathname() ?? "/";
  return (
    <nav aria-label={label} className={`flex items-center text-[0.8rem] font-medium tracking-wide ${className}`}>
      {(["en", "fr"] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 ? <span aria-hidden className="mx-1.5 opacity-30">/</span> : null}
          {l === locale ? (
            <span aria-current="true" className="opacity-100">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={alternatePath(pathname, l)}
              hrefLang={l === "fr" ? "fr-CA" : "en-CA"}
              lang={l === "fr" ? "fr-CA" : "en-CA"}
              className="opacity-50 transition-opacity hover:opacity-100"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
