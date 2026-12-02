import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localePath, localeTags, locales } from "@/i18n/config";

const paths = ["/", "/services", "/work", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: new URL(localePath(locale, path), siteConfig.url).toString(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [localeTags[l], new URL(localePath(l, path), siteConfig.url).toString()]),
        ),
      },
    })),
  );
}
