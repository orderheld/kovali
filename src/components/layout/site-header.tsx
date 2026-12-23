import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { contactFormHref, publicEmail } from "@/content/contact";
import { primaryCta } from "@/content/navigation";
import { isContactFormActive } from "@/lib/env";
import { DesktopNav } from "./nav-links";
import { MobileNav } from "./mobile-nav";

/**
 * Slim sticky header (v5): 52 px, translucent white with a strong blur and a faint hairline, as
 * on apple.com. Wordmark on the left; the links and the one pill "Anfrage senden" on the right.
 * The translucency and blur sit on a pseudo-element: a backdrop-filter on the header itself
 * would make it the containing block of the fixed mobile menu panel and collapse that panel.
 */
export function SiteHeader() {
  const ctaHref = isContactFormActive() ? contactFormHref() : primaryCta.href;
  return (
    <header className="sticky top-0 z-50 border-b border-graphite/[0.07] before:absolute before:inset-0 before:-z-10 before:bg-white/95 supports-[backdrop-filter]:before:bg-white/72 supports-[backdrop-filter]:before:backdrop-blur-[20px] supports-[backdrop-filter]:before:backdrop-saturate-[1.8]">
      <Container className="flex h-[3.25rem] items-center justify-between gap-6">
        <Link href="/" className="-m-1.5 flex shrink-0 items-center rounded-md p-1.5">
          <Wordmark />
          <span className="sr-only">, zur Startseite</span>
        </Link>
        <div className="flex items-center gap-2 lg:gap-7">
          <DesktopNav />
          <ButtonLink href={ctaHref} size="sm" className="hidden min-h-8 px-3.5 py-1 text-[0.8125rem] sm:inline-flex">
            {primaryCta.label}
          </ButtonLink>
          <MobileNav email={publicEmail()} ctaHref={ctaHref} />
        </div>
      </Container>
    </header>
  );
}
