import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** One step of the breadcrumb trail, from the home page to the current page. */
export interface Crumb {
  name: string;
  path: string;
}

/** Id of the page title (the H1 in the header); the header section is labelled by it. */
export const PAGE_TITLE_ID = "seitentitel";

/**
 * Page header of every subpage (v4): a light grey band with the visible breadcrumb trail, an
 * optional blue eyebrow, the page title and an optional lead, left-aligned. No image. An
 * optional `aside` (a fact panel) sits to the right from lg; `children` (buttons, meta lines)
 * go below the lead. The trail also goes to search engines as structured data (none on the
 * 404 page). The last crumb is the current page and is not a link.
 */
export function PageBanner({
  crumbs,
  kicker,
  title,
  lead,
  aside,
  size = "h1",
  children,
  className,
}: {
  crumbs?: Crumb[];
  /** Eyebrow above the title. */
  kicker?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Right column from lg, next to the text. */
  aside?: React.ReactNode;
  /** Title size: h1, or the smaller title size for long titles next to an aside. */
  size?: "h1" | "title";
  children?: React.ReactNode;
  className?: string;
}) {
  const text = (
    <div className={cn(aside ? "lg:col-span-7" : undefined)}>
      {kicker ? <p className="kicker kv-rise">{kicker}</p> : null}
      <h1
        id={PAGE_TITLE_ID}
        className={cn(
          "kv-rise max-w-4xl text-graphite [--kv-delay:0.04s]",
          size === "title" ? "text-title" : "text-h1",
          kicker && "mt-4",
        )}
      >
        {title}
      </h1>
      {lead ? <div className="kv-rise mt-6 max-w-2xl text-lead text-muted [--kv-delay:0.08s]">{lead}</div> : null}
      {children ? <div className="kv-rise mt-9 [--kv-delay:0.12s]">{children}</div> : null}
    </div>
  );
  return (
    <section aria-labelledby={PAGE_TITLE_ID} className={cn("border-b border-hairline/70 bg-canvas", className)}>
      <Container className="pb-14 pt-8 md:pb-20 md:pt-10">
        {crumbs && crumbs.length > 1 ? (
          <nav aria-label="Pfad" className="mb-10 md:mb-14">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.875rem] text-muted">
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={c.path} className="flex min-w-0 items-center gap-x-1.5">
                    {last ? (
                      <span aria-current="page" className="truncate text-graphite">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link href={c.path} className="inline-flex min-h-8 items-center transition-colors hover:text-blue">
                          {c.name}
                        </Link>
                        <ChevronRight aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        {aside ? (
          <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-12">
            {text}
            <div className="kv-rise lg:col-span-5 [--kv-delay:0.12s]">{aside}</div>
          </div>
        ) : (
          text
        )}
      </Container>
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
    </section>
  );
}
