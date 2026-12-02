import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/motifs";
import { LocaleSwitcher } from "./locale-switcher";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const p = (path: string) => localePath(locale, path);
  const { nav, footer, services } = dict;
  const year = 2026;

  const company = [
    { href: p("/work"), label: nav.work },
    { href: p("/work#products"), label: nav.products },
    { href: p("/about"), label: nav.about },
    { href: p("/contact"), label: nav.contact },
    ...(siteConfig.features.experience ? [{ href: p("/experience"), label: nav.experience }] : []),
  ];

  return (
    <footer className="grain bg-ink text-ivory">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={p("/")} aria-label={nav.home}>
              <Logo />
            </Link>
            <p className="mt-6 font-display text-xl font-light leading-snug text-ivory/90">{footer.tagline}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/55">{footer.description}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-block font-display text-xl text-ivory underline decoration-ivory/25 underline-offset-[6px] transition-colors hover:decoration-ivory"
            >
              {siteConfig.email}
            </a>
          </div>

          <FooterList title={footer.servicesHeading} className="md:col-span-3">
            {services.items.map((s) => (
              <li key={s.id}>
                <Link href={p(`/services#${s.id}`)} className="text-ivory/70 transition-colors hover:text-ivory">
                  {s.title}
                </Link>
              </li>
            ))}
          </FooterList>

          <FooterList title={footer.company} className="md:col-span-2">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ivory/70 transition-colors hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterList>

          <FooterList title={footer.connect} className="md:col-span-2">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="text-ivory/70 transition-colors hover:text-ivory">
                {nav.contact}
              </a>
            </li>
            <li className="text-ivory/50">{dict.contact.location}</li>
            <li className="pt-3">
              <LocaleSwitcher locale={locale} label={nav.language} />
            </li>
          </FooterList>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName} {footer.rights}
          </p>
          <p>{footer.madeIn}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterList({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ivory/40">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}
