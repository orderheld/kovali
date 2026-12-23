import { cn } from "@/lib/utils";
import { Container } from "./container";

/**
 * Section backgrounds of the public site: white and a very light grey (canvas). Sections
 * alternate between the two; tiles take the other tone (white tiles on canvas, canvas tiles on
 * white). There are no dark sections.
 */
export type SectionTone = "white" | "canvas";
export type SectionSpace = "tight" | "default" | "loose";

const tones: Record<SectionTone, string> = {
  white: "bg-white",
  canvas: "bg-canvas",
};

/** Generous vertical rhythm, as on apple.com: up to 144 px between sections on large screens. */
const spaces: Record<SectionSpace, string> = {
  tight: "py-16 md:py-20",
  default: "py-20 md:py-28 lg:py-32",
  loose: "py-24 md:py-32 lg:py-36",
};

export function Section({
  id,
  tone = "white",
  space = "default",
  rule = false,
  narrow = false,
  className,
  containerClassName,
  labelledBy,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  space?: SectionSpace;
  /** Hairline at the top, for two consecutive sections with the same tone. */
  rule?: boolean;
  /** Text-only sections: 980 px instead of the full page width. */
  narrow?: boolean;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  // A section without a heading of its own (e.g. the list right below a page header) is a
  // plain block: an unnamed <section> adds nothing for screen readers.
  const Tag = labelledBy ? "section" : "div";
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn(spaces[space], tones[tone], rule && "border-t border-hairline/70", className)}
    >
      <Container narrow={narrow} className={containerClassName}>
        {children}
      </Container>
    </Tag>
  );
}

/**
 * Heading block of a section: optional short label, H2 and one or two sentences, left-aligned.
 * It fades in once when it scrolls into view.
 *
 * - `action`: a text link beside the heading from lg (e.g. "Alle Artikel ›"), below it on
 *   smaller screens.
 * - `align="center"` for the few calm, centred statements (closing call to action).
 */
export function SectionHeader({
  id,
  kicker,
  title,
  text,
  action,
  className,
  titleClassName,
  as: Heading = "h2",
  align = "start",
}: {
  id?: string;
  /** Short label above the heading, sentence case, e.g. "Leistungen". */
  kicker?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  action?: React.ReactNode;
  /** @deprecated v4 layout; ignored. */
  split?: boolean;
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
  align?: "start" | "center";
}) {
  const center = align === "center";
  return (
    <div
      data-reveal
      className={cn(
        action && !center ? "flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16" : undefined,
        center && "mx-auto text-center",
        className,
      )}
    >
      <div className={cn("max-w-[52rem]", center && "mx-auto")}>
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <Heading
          id={id}
          className={cn("text-graphite", Heading === "h1" ? "text-h1" : "text-h2", kicker ? "mt-3" : null, titleClassName)}
        >
          {title}
        </Heading>
        {text ? <div className={cn("mt-5 max-w-[40rem] text-lead text-muted", center && "mx-auto")}>{text}</div> : null}
      </div>
      {action ? <div className={cn("shrink-0", center ? "mt-6" : "lg:pb-1")}>{action}</div> : null}
    </div>
  );
}
