export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** BCP 47 tags used for <html lang> and hreflang. */
export const localeTags: Record<Locale, string> = {
  en: "en-CA",
  fr: "fr-CA",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Build a public URL path for a locale. English is served without a prefix,
 * French under /fr. `path` must start with "/" and may include a hash.
 */
export function localePath(locale: Locale, path: string = "/"): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}
