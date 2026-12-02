import type { ReactNode } from "react";
import { Container } from "./container";

type Tone = "paper" | "ivory" | "dark" | "forest";

const tones: Record<Tone, string> = {
  paper: "bg-paper text-ink",
  ivory: "bg-ivory text-ink",
  dark: "grain bg-charcoal text-ivory",
  forest: "grain bg-forest text-ivory",
};

export function Section({
  id,
  tone = "paper",
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-20 sm:py-28 lg:py-32 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, index, className = "" }: { children: ReactNode; index?: string; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] ${className}`}>
      {index ? <span className="font-display text-sm tracking-normal text-seal not-italic">{index}</span> : null}
      {index ? <span aria-hidden className="h-px w-8 bg-current opacity-30" /> : null}
      <span className="opacity-75">{children}</span>
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  index,
  title,
  intro,
  className = "",
}: {
  id: string;
  eyebrow: string;
  index?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:gap-12 ${className}`}>
      <div className="lg:col-span-7">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 id={id} className="mt-5 font-display text-headline font-light text-balance">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="max-w-md self-end text-base leading-relaxed opacity-75 lg:col-span-5 lg:justify-self-end lg:text-lg">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
