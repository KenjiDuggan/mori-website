import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localePath, localeTags, locales, type Locale } from "@/i18n/config";

/** Canonical + hreflang alternates + Open Graph for a page path like "/services". */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
}): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l], localePath(l, path)]));
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: { ...languages, "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: localeTags[locale].replace("-", "_"),
      url: localePath(locale, path),
      title: title ?? undefined,
      description,
    },
  };
}
