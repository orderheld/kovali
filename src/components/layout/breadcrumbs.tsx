import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** One step of the breadcrumb trail, from the home page to the current page. */
export interface Crumb {
  name: string;
  path: string;
  /** Name for the structured data when it differs from the visible one (kept stable for search). */
  jsonLdName?: string;
}

/**
 * The breadcrumb trail of a subpage, placed at the very end of the page right above the footer,
 * as on apple.com, so every page starts with its title. Small type on the footer's light grey:
 * the K symbol for the home page, then the path; the current page is not a link. The trail also
 * goes to search engines as structured data. On phones a deep trail ends at the parent page: the
 * current page is the page's own heading, and a wrapped trail would start with a lone chevron.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  if (crumbs.length < 2) return null;
  const [home, ...rest] = crumbs;
  return (
    <div className="bg-canvas pt-8">
      <Container>
        <nav aria-label="Pfad">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.8125rem] text-muted">
            <li className="flex items-center">
              <Link href={home.path} className="-m-1 inline-flex min-h-8 items-center rounded p-1 text-graphite/80 transition-colors hover:text-graphite">
                <Logo variant="symbol" tone="light" className="h-3.5 w-auto" />
                <span className="sr-only">{home.name}</span>
              </Link>
            </li>
            {rest.map((c, i) => {
              const last = i === rest.length - 1;
              return (
                <li key={c.path} className={cn("flex min-w-0 items-center gap-x-1.5", last && rest.length > 1 && "max-sm:hidden")}>
                  <ChevronRight aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0 text-muted/70" />
                  {last ? (
                    <span aria-current="page" className="text-graphite">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="inline-flex min-h-8 items-center text-graphite/80 transition-colors hover:text-graphite hover:underline hover:underline-offset-4">
                      {c.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </Container>
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.jsonLdName ?? c.name, path: c.path })))} />
    </div>
  );
}
