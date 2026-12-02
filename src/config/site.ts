/**
 * Site-wide configuration.
 *
 * `features.experience` gates everything related to the immersive
 * "Mori Experience" (/experience): the homepage promo section, the secondary
 * nav link and the footer link. Keep it `false` until Phase 3 ships.
 */
export const siteConfig = {
  name: "Mori Technologies",
  legalName: "Mori Technologies Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://moritechnologies.ca",
  email: "hello@moritechnologies.ca",
  city: "Montréal",
  region: "QC",
  country: "CA",
  features: {
    experience: process.env.NEXT_PUBLIC_FEATURE_EXPERIENCE === "true",
  },
} as const;
