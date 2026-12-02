import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, SectionHeading } from "@/components/ui/section";
import { buttonClass, Arrow } from "@/components/ui/button";
import { InquiryLink } from "@/components/marketing/contact/inquiry-link";

export function EngagementSection({ locale, dict }: { locale: Locale; dict: Dictionary["engagement"] }) {
  return (
    <Section id="engagement" tone="forest" labelledBy="engagement-title">
      <SectionHeading id="engagement-title" index="05" eyebrow={dict.eyebrow} title={dict.title} />
      <ul className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-3">
        {dict.items.map((m) => (
          <li key={m.title} className="flex flex-col rounded-3xl border border-ivory/15 bg-ivory/[0.03] p-8">
            <h3 className="font-display text-[1.75rem] font-light">{m.title}</h3>
            <p className="mt-4 leading-relaxed text-ivory/70">{m.body}</p>
            <p className="mt-auto pt-8 text-sm text-sage">
              <span aria-hidden className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-sage" />
              {m.bestFor}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-12">
        <InquiryLink href={localePath(locale, "/contact")} location="engagement" className={buttonClass("light")}>
          {dict.cta}
          <Arrow />
        </InquiryLink>
      </div>
    </Section>
  );
}
