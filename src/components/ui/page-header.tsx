import { Container } from "./container";
import { Enso } from "./motifs";

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <Enso className="pointer-events-none absolute -top-32 -right-40 h-[34rem] w-[34rem] text-forest/[0.05]" />
      <Container className="relative pt-16 pb-14 sm:pt-24 sm:pb-20">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ink/55">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-display text-display font-light text-balance">{title}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70 lg:text-xl">{intro}</p>
      </Container>
    </section>
  );
}
