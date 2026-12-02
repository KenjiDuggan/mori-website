import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { siteConfig } from "@/config/site";
import { Section, Eyebrow } from "@/components/ui/section";
import { ContactForm } from "./contact-form";

export function ContactSection({
  locale,
  dict,
  index,
  headingLevel = "h2",
}: {
  locale: Locale;
  dict: Dictionary;
  index?: string;
  headingLevel?: "h1" | "h2";
}) {
  const H = headingLevel;
  const c = dict.contact;
  return (
    <Section id="contact" tone="dark" labelledBy="contact-title">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow index={index}>{c.eyebrow}</Eyebrow>
          <H id="contact-title" className="mt-5 font-display text-headline font-light text-balance">
            {c.title}
          </H>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/70">{c.intro}</p>
          <dl className="mt-12 space-y-6 border-t border-ivory/12 pt-8 text-sm">
            <div>
              <dt className="text-ivory/45">{c.emailLabel}</dt>
              <dd className="mt-1">
                <a href={`mailto:${siteConfig.email}`} className="font-display text-xl underline decoration-ivory/25 underline-offset-[6px] hover:decoration-ivory">
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ivory/45">{c.locationLabel}</dt>
              <dd className="mt-1 text-ivory/80">{c.location}</dd>
            </div>
          </dl>
        </div>
        <div className="relative lg:col-span-7">
          <ContactForm labels={c.form} services={dict.services.items.map(({ id, title }) => ({ id, title }))} locale={locale} />
        </div>
      </div>
    </Section>
  );
}
