import { NextResponse, type NextRequest } from "next/server";

const DEFAULT_LOCALE = "en";
const PREFIXED_LOCALES = ["fr"];

/**
 * Locale routing.
 * - /fr/...        served as-is (Canadian French)
 * - /en/...        redirected to the unprefixed URL (canonical English)
 * - everything else rewritten internally to /en/...
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PREFIXED_LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }

  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and files with an extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
