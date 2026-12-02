import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { ProcessSection } from "@/components/marketing/process/process-section";
import { PartnershipsSection } from "@/components/marketing/partnerships/partnerships-section";
import { ContactSection } from "@/components/marketing/contact/contact-section";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = (await getDictionary(locale)).meta.pages.about;
  return pageMetadata({ locale, path: "/about", title: m.title, description: m.description });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <PageHeader eyebrow={dict.about.eyebrow} title={dict.about.title} intro={dict.pages.about.intro} />
      <Section tone="paper" className="!pt-4" labelledBy="values-title">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-6 text-xl leading-relaxed text-ink/75 lg:col-span-6">
            {dict.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="values-title" className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/50">
              {dict.pages.about.valuesTitle}
            </h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {dict.about.values.map((v) => (
                <div key={v.title} className="py-6">
                  <dt className="font-display text-2xl font-light">{v.title}</dt>
                  <dd className="mt-2 leading-relaxed text-ink/65">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
      <ProcessSection dict={dict.process} />
      <PartnershipsSection locale={locale} dict={dict.partnerships} index="" />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
