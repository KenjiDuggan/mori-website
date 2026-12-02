import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Enso } from "@/components/ui/motifs";
import en from "@/i18n/dictionaries/en";

// not-found cannot read params; English copy with a link home.
export default function NotFound() {
  const t = en.pages.notFound;
  return (
    <section className="relative overflow-hidden bg-paper">
      <Enso className="pointer-events-none absolute -right-20 top-0 h-[30rem] w-[30rem] text-forest/[0.06]" />
      <Container className="relative py-32">
        <p className="font-display text-seal">404</p>
        <h1 className="mt-4 font-display text-headline font-light">{t.title}</h1>
        <p className="mt-4 text-lg text-ink/65">{t.body}</p>
        <Link href="/" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-ivory">
          {t.cta}
        </Link>
      </Container>
    </section>
  );
}
