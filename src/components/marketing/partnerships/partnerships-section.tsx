import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, Eyebrow } from "@/components/ui/section";
import { buttonClass, Arrow } from "@/components/ui/button";
import { InquiryLink } from "@/components/marketing/contact/inquiry-link";

export function PartnershipsSection({
  locale,
  dict,
  index,
}: {
  locale: Locale;
  dict: Dictionary["partnerships"];
  index: string;
}) {
  return (
    <Section id="partnerships" tone="ivory" labelledBy="partnerships-title">
      <div className="grid gap-12 rounded-[2rem] border border-ink/10 bg-paper p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-7">
          <Eyebrow index={index}>{dict.eyebrow}</Eyebrow>
          <h2 id="partnerships-title" className="mt-5 font-display text-[clamp(1.85rem,1.3rem+1.8vw,2.75rem)] leading-tight font-light text-balance">
            {dict.title}
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-ink/70">{dict.body}</p>
          <InquiryLink href={localePath(locale, "/contact")} location="partnerships" className={buttonClass("primary", "mt-10")}>
            {dict.cta}
            <Arrow />
          </InquiryLink>
        </div>
        <ul className="self-center lg:col-span-5">
          {dict.points.map((pt) => (
            <li key={pt} className="flex items-baseline gap-4 border-b border-ink/10 py-4 first:border-t">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rotate-45 bg-seal" />
              <span className="text-[0.98rem]">{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
