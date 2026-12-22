import Link from "next/link";
import { EmailLink } from "@/components/contact/email";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/ui/container";
import { site } from "@/config/site";
import { publicEmail } from "@/content/contact";
import { footerNav, legalNav } from "@/content/navigation";

/** Year of the build, injected in next.config.ts, so pages stay static. */
const year = process.env.NEXT_PUBLIC_BUILD_YEAR;

const linkClass = "inline-flex min-h-10 items-center text-[0.9375rem] text-muted transition-colors hover:text-blue";

/**
 * White footer, as lean as montevia-solutions.ch (17.12.2026): wordmark with one line, the page
 * links and the e-mail address, then the legal line with the registered name. No town here
 * (imprint and privacy policy only).
 */
export function SiteFooter() {
  const email = publicEmail();
  return (
    <footer className="border-t border-hairline bg-white">
      <Container className="pb-10 pt-14 md:pt-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" className="-my-1 inline-block rounded py-1">
              <Wordmark />
              <span className="sr-only">, zur Startseite</span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              Business Analysis, Requirements Engineering und Test für IT-Projekte.
            </p>
          </div>
          <nav aria-label="Fusszeile">
            <ul className="flex flex-col gap-x-8 md:flex-row md:flex-wrap md:justify-end">
              {footerNav.map((item) => (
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

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-[0.8125rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.brand}. Ein Angebot von{" "}
            <span className="whitespace-nowrap">{site.legal.entityName.value}.</span>
          </p>
          <ul className="-my-2 flex flex-wrap gap-x-6">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center transition-colors hover:text-graphite">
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
