import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, SectionHeading } from "@/components/ui/section";

export function Expertise({ dict }: { dict: Dictionary["expertise"] }) {
  return (
    <Section id="expertise" tone="ivory" labelledBy="expertise-title">
      <SectionHeading id="expertise-title" index="01" eyebrow={dict.eyebrow} title={dict.title} intro={dict.intro} />

      <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {dict.pillars.map((p, i) => (
          <li key={p.title} className="flex flex-col bg-ivory p-7 lg:p-8">
            <PillarIcon index={i} />
            <h3 className="mt-8 font-display text-2xl font-light">{p.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{p.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/50">{dict.stackLabel}</p>
        <ul className="flex flex-wrap gap-2">
          {dict.stack.map((t) => (
            <li key={t} className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[0.82rem] text-ink/75">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Four small geometric glyphs, one per pillar. */
function PillarIcon({ index }: { index: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4 } as const;
  const glyphs = [
    <g key="0" {...common}><rect x="6" y="20" width="28" height="8" rx="1" /><rect x="10" y="12" width="20" height="8" rx="1" /><rect x="14" y="4" width="12" height="8" rx="1" /></g>,
    <g key="1" {...common}><path d="M4 30 L16 14 L24 22 L36 6" strokeLinecap="round" strokeLinejoin="round" /><path d="M28 6h8v8" strokeLinecap="round" /></g>,
    <g key="2" {...common}><circle cx="13" cy="20" r="9" /><circle cx="27" cy="20" r="9" /></g>,
    <g key="3" {...common}><path d="M20 4 L35 12.5 V27.5 L20 36 L5 27.5 V12.5 Z" /><path d="M20 4 V20 M5 12.5 L20 20 L35 12.5" /></g>,
  ];
  return (
    <svg aria-hidden viewBox="0 0 40 40" className="h-9 w-9 text-forest">
      {glyphs[index % glyphs.length]}
    </svg>
  );
}
