import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/motifs";
import { InquiryLink } from "@/components/marketing/contact/inquiry-link";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const p = (path: string) => localePath(locale, path);
  const items = [
    { href: p("/services"), label: nav.services },
    { href: p("/work"), label: nav.work },
    { href: p("/work#products"), label: nav.products },
    { href: p("/about"), label: nav.about },
    { href: p("/contact"), label: nav.contact },
  ];
  const cta = { href: p("/contact"), label: nav.cta };

  return (
    <header className="sticky top-0 z-30 border-b border-ink/[0.07] bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <Link href={p("/")} aria-label={nav.home} className="relative z-50 shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.92rem]">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink/70 transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          {siteConfig.features.experience ? (
            <Link href={p("/experience")} className="text-[0.85rem] text-ink/60 transition-colors hover:text-ink">
              {nav.experience}
            </Link>
          ) : null}
          <LocaleSwitcher locale={locale} label={nav.language} />
          <InquiryLink
            href={cta.href}
            location="header"
            className="inline-flex min-h-11 items-center rounded-full bg-forest px-5 text-[0.9rem] font-medium text-ivory transition-colors hover:bg-forest-2"
          >
            {nav.cta}
          </InquiryLink>
        </div>

        <MobileMenu
          items={
            siteConfig.features.experience ? [...items, { href: p("/experience"), label: nav.experience }] : items
          }
          cta={cta}
          labels={{ menu: nav.menu, close: nav.close }}
          footer={<LocaleSwitcher locale={locale} label={nav.language} className="text-base" />}
        />
      </Container>
    </header>
  );
}
