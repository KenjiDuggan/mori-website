import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, Eyebrow } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Contours } from "@/components/ui/motifs";

export function AboutSection({ locale, dict, index }: { locale: Locale; dict: Dictionary["about"]; index: string }) {
  return (
    <Section id="about" tone="paper" labelledBy="about-title" className="relative overflow-hidden">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Eyebrow index={index}>{dict.eyebrow}</Eyebrow>
          <h2 id="about-title" className="mt-5 font-display text-headline font-light text-balance">
            {dict.title}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/70">
            {dict.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ButtonLink href={localePath(locale, "/about")} variant="secondary" arrow className="mt-10">
            {dict.cta}
          </ButtonLink>
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8">
          <Contours className="pointer-events-none absolute -top-10 -right-24 h-[30rem] w-[30rem] text-forest/30" />
          <ul className="relative space-y-4">
            {dict.values.map((v) => (
              <li key={v.title} className="rounded-2xl border border-ink/10 bg-paper/80 p-6 backdrop-blur-sm">
                <h3 className="font-display text-xl">{v.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/65">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
