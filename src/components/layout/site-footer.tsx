import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/ui/container";
import { site } from "@/config/site";
import { footerNav, legalNav } from "@/content/navigation";
import { listJoin } from "@/lib/utils";

/** Year of the build, injected in next.config.ts, so pages stay static. */
const year = process.env.NEXT_PUBLIC_BUILD_YEAR;

/** Column headings are h2 for the outline. */
const headingClass = "text-[0.8125rem] font-semibold text-graphite";
const linkClass = "inline-block py-2 text-[0.9375rem] leading-5 text-muted transition-colors hover:text-blue";

/**
 * White footer (v4): wordmark with a short description, the link columns, contact and the
 * legal line with the registered name. No town here (imprint and privacy policy only).
 */
export function SiteFooter() {
  const { email } = site.contact;
  return (
    <footer className="border-t border-hairline bg-white">
      <Container className="pb-10 pt-14 md:pt-20">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <Link href="/" className="-my-1 inline-block rounded py-1">
              <Wordmark />
              <span className="sr-only">, zur Startseite</span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              IT Consulting für Requirements Engineering, Business Analysis, Test und Application Management in der ganzen
              Schweiz.
            </p>
          </div>

          {footerNav.map((group) => (
            <div key={group.title} className="md:col-span-4 lg:col-span-3">
              <h2 className={headingClass}>{group.title}</h2>
              <ul className="mt-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-4 lg:col-span-2">
            <h2 className={headingClass}>Kontakt</h2>
            <ul className="mt-3">
              <li>
                <a href={`mailto:${email.value}`} className={linkClass}>
                  {email.value}
                </a>
              </li>
              <li className="py-2 text-[0.9375rem] leading-5 text-muted">Ganze Schweiz</li>
              <li className="py-2 text-[0.9375rem] leading-5 text-muted">{listJoin(site.languages)}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-6 text-[0.8125rem] text-muted md:flex-row md:items-center md:justify-between">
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
