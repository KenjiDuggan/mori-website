import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import Link from "next/link";

export function ServicesSection({ locale, dict }: { locale: Locale; dict: Dictionary["services"] }) {
  return (
    <Section id="services" tone="dark" labelledBy="services-title">
      <SectionHeading id="services-title" index="02" eyebrow={dict.eyebrow} title={dict.title} intro={dict.intro} />

      <ol className="mt-16 border-t border-ivory/12 lg:mt-20">
        {dict.items.map((s, i) => (
          <li key={s.id} className="border-b border-ivory/12">
            <Link
              href={localePath(locale, `/services#${s.id}`)}
              className="group grid gap-4 py-8 transition-colors sm:grid-cols-12 sm:gap-8 lg:py-10"
            >
              <span className="font-display text-sm text-sage sm:col-span-1 sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-3xl font-light transition-transform duration-300 group-hover:translate-x-1 sm:col-span-5 lg:text-[2.6rem] lg:leading-tight">
                {s.title}
              </h3>
              <div className="sm:col-span-6 sm:pt-2">
                <p className="text-[0.98rem] leading-relaxed text-ivory/75">{s.summary}</p>
                <p className="mt-3 text-sm italic text-ivory/45">“{s.problem}”</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-12">
        <ButtonLink href={localePath(locale, "/services")} variant="ghost-light" arrow>
          {dict.learnMore}
        </ButtonLink>
      </div>
    </Section>
  );
}
