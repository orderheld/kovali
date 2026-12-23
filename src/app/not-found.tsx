import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/layout/site-chrome";
import { PageBanner } from "@/components/sections/page-banner";
import { ButtonChevron, ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { mainNav } from "@/content/navigation";
import { cardFocus, cn } from "@/lib/utils";

/** Tab title of the 404 page; the root layout's default title would show the logo tagline. */
export const metadata: Metadata = { title: "Seite nicht gefunden", robots: { index: false, follow: true } };

/**
 * Unknown addresses render outside the site layout, so the page brings its own chrome: the page
 * header with the error label and one button to the start page, then the main pages as tiles.
 */
export default function NotFound() {
  return (
    <SiteChrome>
      <PageBanner kicker="Fehler 404" title="Diese Seite gibt es nicht" lead="Die Adresse ist vielleicht veraltet oder falsch geschrieben.">
        <ButtonLink href="/">Zur Startseite</ButtonLink>
      </PageBanner>
      <Section labelledBy="weiter-titel" space="tight" className="pt-0 md:pt-0 lg:pb-32">
        <h2 id="weiter-titel" className="text-h4 font-semibold text-graphite">
          Hier geht es weiter
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:gap-4">
          {mainNav.map((item) => (
            <li key={item.href} className={cn("group relative flex items-center justify-between gap-6 rounded-2xl bg-canvas px-6 py-5 transition-colors hover:bg-canvas-hover", cardFocus)}>
              <Link href={item.href} className="text-[1.0625rem] font-semibold text-graphite after:absolute after:inset-0 after:rounded-2xl">
                {item.label}
              </Link>
              <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                <ButtonChevron className="ml-0 size-4" />
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </SiteChrome>
  );
}
