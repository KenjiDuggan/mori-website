import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Section, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { DanceMock, DashboardMock, PhoneMock, SkillTreeMock } from "./product-mockups";
import { ProductLink } from "./product-link";

const MOCKS: Record<string, () => ReactNode> = {
  jinsei: SkillTreeMock,
  kommon: PhoneMock,
  odoru: DanceMock,
};

export function ProductsGrid({ dict }: { dict: Dictionary["work"] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {dict.products.map((p, i) => {
        const Mock = MOCKS[p.id] ?? DashboardMock;
        // An unpaired last card fills the row, with its text and preview side by side.
        const wide = i > 0 && i % 2 === 0 && i === dict.products.length - 1;
        return (
          <article
            key={p.id}
            className={`group flex flex-col overflow-hidden rounded-3xl border ${
              i === 0 ? "border-forest bg-forest text-ivory" : "border-ink/10 bg-ivory text-ink"
            } ${wide ? "lg:col-span-2 lg:flex-row" : ""}`}
          >
            <div className={`p-7 sm:p-9 ${wide ? "lg:w-1/2" : ""}`}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] opacity-60">{dict.productsLabel}</p>
                <span className={`rounded-full border px-3 py-1 text-xs ${i === 0 ? "border-ivory/25" : "border-ink/15"}`}>
                  {p.status}
                </span>
              </div>
              <h3 className="mt-6 font-display text-4xl font-light">
                {p.name}
                {p.nameJa ? (
                  <span lang="ja" className="ml-3 align-middle text-xl opacity-50">
                    {p.nameJa}
                  </span>
                ) : null}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed opacity-75">{p.tagline}</p>
              <ul className="mt-5 flex gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="text-xs opacity-55">
                    #{t}
                  </li>
                ))}
              </ul>
              {p.url ? (
                <ProductLink
                  href={p.url}
                  product={p.id}
                  className={`mt-7 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
                    i === 0 ? "bg-ivory text-ink hover:bg-white" : "bg-forest text-ivory hover:bg-forest-2"
                  }`}
                >
                  {p.cta}
                  <span aria-hidden>↗</span>
                </ProductLink>
              ) : null}
            </div>
            <div className={`mt-auto px-7 pb-0 sm:px-9 ${wide ? "lg:w-1/2 lg:pt-9" : ""}`}>
              <div className="translate-y-6 transition-transform duration-500 group-hover:translate-y-3">
                <Mock />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CaseStudiesList({ dict }: { dict: Dictionary["work"] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {dict.caseStudies.map((c) => (
        <li key={c.id} className="flex flex-col rounded-3xl border border-ink/10 bg-paper p-7">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-moss">{c.service}</p>
          <h4 className="mt-5 font-display text-2xl font-light leading-snug">{c.title}</h4>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{c.summary}</p>
          <div className="mt-auto pt-8">
            <div className="h-px bg-ink/10" />
            <p className="mt-4 text-sm text-ink/80">
              <span aria-hidden className="mr-2 text-seal">—</span>
              {c.outcome}
            </p>
            <p className="mt-1 text-xs text-ink/45">{c.client}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WorkSection({ locale, dict }: { locale: Locale; dict: Dictionary["work"] }) {
  return (
    <Section id="work" tone="paper" labelledBy="work-title">
      <SectionHeading id="work-title" index="03" eyebrow={dict.eyebrow} title={dict.title} intro={dict.intro} />
      <div id="products" className="mt-16 lg:mt-20">
        <ProductsGrid dict={dict} />
      </div>
      <h3 className="mt-20 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/50">{dict.caseStudiesLabel}</h3>
      <div className="mt-6">
        <CaseStudiesList dict={dict} />
      </div>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ButtonLink href={localePath(locale, "/work")} variant="secondary" arrow>
          {dict.viewAll}
        </ButtonLink>
        <p className="text-xs text-ink/45">{dict.placeholderNote}</p>
      </div>
    </Section>
  );
}
