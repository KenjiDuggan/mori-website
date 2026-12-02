import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { TrackView } from "@/components/ui/track-view";
import { ProcessSection } from "@/components/marketing/process/process-section";
import { EngagementSection } from "@/components/marketing/engagement/engagement-section";
import { ContactSection } from "@/components/marketing/contact/contact-section";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = (await getDictionary(locale)).meta.pages.services;
  return pageMetadata({ locale, path: "/services", title: m.title, description: m.description });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const page = dict.pages.services;

  return (
    <>
      <TrackView event="service_page_view" />
      <PageHeader eyebrow={dict.services.eyebrow} title={dict.services.title} intro={page.intro} />
      <section aria-label={page.title} className="bg-paper pb-24">
        <Container>
          <ol className="border-t border-ink/10">
            {dict.services.items.map((s, i) => (
              <li key={s.id} id={s.id} className="grid gap-8 border-b border-ink/10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
                <div className="lg:col-span-5">
                  <span className="font-display text-sm text-seal">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-3 font-display text-4xl font-light lg:text-5xl">{s.title}</h2>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-lg leading-relaxed text-ink/80">{s.summary}</p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/45">{page.problemLabel}</h3>
                      <p className="mt-3 leading-relaxed text-ink/70">{s.problem}</p>
                    </div>
                    <div>
                      <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink/45">{page.deliverablesLabel}</h3>
                      <ul className="mt-3 space-y-2 text-ink/75">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex gap-3">
                            <span aria-hidden className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-moss" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <ProcessSection dict={dict.process} />
      <EngagementSection locale={locale} dict={dict.engagement} />
      <ContactSection locale={locale} dict={dict} />
    </>
  );
}
