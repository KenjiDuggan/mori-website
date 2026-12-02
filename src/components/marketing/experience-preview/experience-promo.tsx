import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/section";
import { buttonClass, Arrow } from "@/components/ui/button";

/**
 * Promo for the immersive /experience route. Static image only: this
 * component must never import three.js or anything from components/experience.
 * Rendered only when siteConfig.features.experience is true.
 */
export function ExperiencePromo({ locale, dict }: { locale: Locale; dict: Dictionary["experiencePromo"] }) {
  return (
    <section aria-labelledby="experience-title" className="grain relative overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0">
        <Image
          src="/images/experience-preview.svg"
          alt={dict.imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
      </div>
      <Container className="relative py-28 sm:py-36 lg:py-44">
        <div className="max-w-xl">
          <Eyebrow index="06">{dict.eyebrow}</Eyebrow>
          <h2 id="experience-title" className="mt-5 font-display text-headline font-light text-balance">
            {dict.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ivory/75">{dict.description}</p>
          <Link href={localePath(locale, "/experience")} className={buttonClass("light", "mt-10")}>
            {dict.cta}
            <Arrow />
          </Link>
          <p className="mt-5 text-xs tracking-wide text-ivory/50">{dict.secondary}</p>
        </div>
      </Container>
    </section>
  );
}
