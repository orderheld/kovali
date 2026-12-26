import { Container } from "@/components/ui/container";
import { keepHyphenated } from "@/lib/hyphens";
import { cn } from "@/lib/utils";

export type { Crumb } from "@/components/layout/breadcrumbs";

/** Id of the page title (the H1 in the header); the header section is labelled by it. */
export const PAGE_TITLE_ID = "seitentitel";

/**
 * Page header of every subpage (v5, 23.12.2026): on white, left-aligned, with lots of air, as on
 * apple.com product pages. An optional short label (e.g. the service name), the page title in a
 * large size, one or two sentences and the actions below. No image, no band; the breadcrumb
 * trail sits at the end of the page (Breadcrumbs).
 */
export function PageBanner({
  kicker,
  title,
  lead,
  size = "h1",
  children,
  className,
}: {
  /** Short label above the title. */
  kicker?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Title size: h1, or the smaller title size for long titles (service pages, articles). */
  size?: "h1" | "title";
  /** Buttons or a meta line below the lead. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section aria-labelledby={PAGE_TITLE_ID} className={cn("bg-white", className)}>
      <Container className="pb-14 pt-14 md:pb-20 md:pt-24 lg:pt-28">
        <div className="max-w-[56rem]">
          {kicker ? <p className="kicker kv-rise">{kicker}</p> : null}
          <h1
            id={PAGE_TITLE_ID}
            className={cn("kv-rise text-graphite [--kv-delay:0.04s]", size === "title" ? "text-title" : "text-h1", kicker && "mt-4")}
          >
            {typeof title === "string" ? keepHyphenated(title) : title}
          </h1>
          {lead ? <div className="kv-rise mt-6 max-w-[44rem] text-pretty text-lead text-muted [--kv-delay:0.08s]">{lead}</div> : null}
          {children ? <div className="kv-rise mt-9 [--kv-delay:0.12s]">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
