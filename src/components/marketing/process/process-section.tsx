import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, SectionHeading } from "@/components/ui/section";

export function ProcessSection({ dict }: { dict: Dictionary["process"] }) {
  return (
    <Section id="process" tone="ivory" labelledBy="process-title">
      <SectionHeading id="process-title" index="04" eyebrow={dict.eyebrow} title={dict.title} intro={dict.intro} />
      <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
        <span aria-hidden className="absolute top-[1.15rem] right-0 left-0 hidden h-px bg-ink/15 lg:block" />
        {dict.steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 bg-ivory font-display text-sm text-forest">
              {i + 1}
            </span>
            <h3 className="mt-6 font-display text-2xl font-light">{s.title}</h3>
            <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-ink/65">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
