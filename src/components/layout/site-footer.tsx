import Link from "next/link";
import { EmailLink } from "@/components/contact/email";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/ui/container";
import { CopyrightYear } from "@/components/layout/copyright-year";
import { site } from "@/config/site";
import { publicEmail } from "@/content/contact";
import { footerNav, legalNav } from "@/content/navigation";
import { serviceHref, services } from "@/content/services";

/** Year of the build, injected in next.config.ts, so pages stay static; the browser shows the current year. */
const buildYear = Number(process.env.NEXT_PUBLIC_BUILD_YEAR);

const linkClass = "inline-flex min-h-8 items-center text-graphite/75 transition-colors hover:text-graphite hover:underline hover:underline-offset-4";

/**
 * Footer (v5): small type on light grey, as on apple.com. The wordmark with one line, the services,
 * the company pages and the e-mail address in short columns, then the legal line with the
 * registered name. No town here (imprint and privacy policy only). The breadcrumb trail of a
 * page sits right above it (src/components/layout/breadcrumbs.tsx).
 */
export function SiteFooter() {
  const email = publicEmail();
  return (
    <footer className="bg-canvas text-[0.8125rem] leading-relaxed text-muted">
      <Container className="pb-10 pt-10 md:pt-12">
        <div className="grid gap-10 border-t border-hairline pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" className="-m-1 inline-block rounded-md p-1">
              <Wordmark />
              <span className="sr-only">, zur Startseite</span>
            </Link>
            <p className="mt-4 max-w-xs">Business Analyse, Requirements Engineering und Test für IT-Projekte in der Schweiz.</p>
          </div>
          <nav aria-labelledby="footer-leistungen" className="lg:col-span-4">
            <h2 id="footer-leistungen" className="text-[0.8125rem] font-semibold text-graphite">
              Leistungen
            </h2>
            <ul className="mt-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className={linkClass}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-unternehmen" className="lg:col-span-3">
            <h2 id="footer-unternehmen" className="text-[0.8125rem] font-semibold text-graphite">
              {site.brand}
            </h2>
            <ul className="mt-2">
              {footerNav
                .filter((item) => item.href !== "/leistungen")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              <li>
                <EmailLink parts={email} className={linkClass} />
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-5 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear buildYear={buildYear} /> {site.brand}. Ein Angebot von <span className="whitespace-nowrap">{site.legal.entityName.value}.</span>
          </p>
          <ul className="-my-1 flex flex-wrap gap-x-5">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
