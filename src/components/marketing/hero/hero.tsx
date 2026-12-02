import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Container } from "@/components/ui/container";
import { ButtonLink, buttonClass, Arrow } from "@/components/ui/button";
import { Enso } from "@/components/ui/motifs";
import { InquiryLink } from "@/components/marketing/contact/inquiry-link";

export function Hero({ locale, hero }: { locale: Locale; hero: Dictionary["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-paper">
      <Enso className="pointer-events-none absolute -right-40 -top-24 h-[44rem] w-[44rem] text-forest/[0.06] sm:-right-24 lg:-right-10 lg:top-[-4rem]" />
      <span
        aria-hidden
        className="absolute right-6 top-10 hidden font-display text-sm tracking-[0.5em] text-seal/80 [writing-mode:vertical-rl] lg:block"
      >
        森 · MORI
      </span>

      <Container className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-32 lg:pb-36">
        <p className="animate-rise text-[0.7rem] font-medium uppercase tracking-[0.24em] text-ink/60 sm:text-[0.75rem]">
          {hero.eyebrow}
        </p>

        <h1
          id="hero-title"
          className="animate-rise mt-7 max-w-5xl font-display text-display font-light text-balance [animation-delay:60ms]"
        >
          {hero.headline}
        </h1>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <p className="animate-rise max-w-xl text-lg leading-relaxed text-ink/70 [animation-delay:120ms] lg:col-span-6 lg:text-xl">
            {hero.description}
          </p>
          <div className="animate-rise flex flex-col gap-3 [animation-delay:180ms] sm:flex-row lg:col-span-6 lg:justify-end">
            <InquiryLink href={localePath(locale, "/contact")} location="hero" className={buttonClass("primary", "px-7")}>
              {hero.primaryCta}
              <Arrow />
            </InquiryLink>
            <ButtonLink href={localePath(locale, "/work")} variant="secondary" className="px-7">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:mt-24">
          {hero.highlights.map((h, i) => (
            <li key={h} className="flex items-center gap-4 bg-paper px-6 py-5 text-sm text-ink/75">
              <span className="font-display text-base text-seal">{String(i + 1).padStart(2, "0")}</span>
              {h}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
