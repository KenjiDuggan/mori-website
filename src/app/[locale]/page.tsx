import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/marketing/hero/hero";
import { Expertise } from "@/components/marketing/expertise/expertise";
import { ServicesSection } from "@/components/marketing/services/services-section";
import { WorkSection } from "@/components/marketing/portfolio/work-section";
import { ProcessSection } from "@/components/marketing/process/process-section";
import { EngagementSection } from "@/components/marketing/engagement/engagement-section";
import { ExperiencePromo } from "@/components/marketing/experience-preview/experience-promo";
import { AboutSection } from "@/components/marketing/about/about-section";
import { PartnershipsSection } from "@/components/marketing/partnerships/partnerships-section";
import { ContactSection } from "@/components/marketing/contact/contact-section";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: "/", description: dict.meta.description });
}

/** Homepage. Section order follows the brief exactly (see docs/IMPLEMENTATION_PLAN.md §3). */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  const showExperience = siteConfig.features.experience;
  // Section numbers shift by one when the Experience promo is shown.
  const n = (base: number) => String(showExperience ? base + 1 : base).padStart(2, "0");

  return (
    <>
      <Hero locale={locale} hero={dict.hero} />
      <Expertise dict={dict.expertise} />
      <ServicesSection locale={locale} dict={dict.services} />
      <WorkSection locale={locale} dict={dict.work} />
      <ProcessSection dict={dict.process} />
      <EngagementSection locale={locale} dict={dict.engagement} />
      {showExperience ? <ExperiencePromo locale={locale} dict={dict.experiencePromo} /> : null}
      <AboutSection locale={locale} dict={dict.about} index={n(6)} />
      <PartnershipsSection locale={locale} dict={dict.partnerships} index={n(7)} />
      <ContactSection locale={locale} dict={dict} index={n(8)} />
    </>
  );
}
