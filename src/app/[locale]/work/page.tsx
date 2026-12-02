import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { CaseStudiesList, ProductsGrid } from "@/components/marketing/portfolio/work-section";
import { ContactSection } from "@/components/marketing/contact/contact-section";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = (await getDictionary(locale)).meta.pages.work;
  return pageMetadata({ locale, path: "/work", title: m.title, description: m.description });
}

export default async function WorkPage({ params }: PageProps<"/[locale]/work">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader eyebrow={dict.work.eyebrow} title={dict.pages.work.title} intro={dict.pages.work.intro} />
      <Section id="products" tone="paper" className="!pt-4" labelledBy="products-title">
        <h2 id="products-title" className="mb-8 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/50">
          {dict.work.productsLabel}
        </h2>
        <ProductsGrid dict={dict.work} />
      </Section>
      <Section id="case-studies" tone="ivory" labelledBy="cases-title">
        <h2 id="cases-title" className="mb-8 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/50">
          {dict.work.caseStudiesLabel}
        </h2>
        <CaseStudiesList dict={dict.work} />
        <p className="mt-10 text-xs text-ink/45">{dict.work.placeholderNote}</p>
      </Section>
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
