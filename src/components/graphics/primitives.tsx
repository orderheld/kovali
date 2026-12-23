import { cn } from "@/lib/utils";

/**
 * Building blocks of the example graphics (v5, 23.12.2026). The graphics show the work itself,
 * from the requirement through the decision to the test result, in the site's own drawn style:
 * white "paper" cards with a faint ring and a soft shadow, small type, Corporate Blue only for the
 * one mark that matters. Every graphic is an example and says so with the «Beispiel» badge; its
 * content is invented to illustrate the method and is never presented as a client project.
 */

/** A white card of an example graphic. */
export function Paper({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl bg-white p-5 text-left shadow-[0_1px_2px_rgb(20_22_26/0.04),0_14px_36px_-18px_rgb(20_22_26/0.22)] ring-1 ring-graphite/[0.06] sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Top line of a paper card: what it is on the left, its example id on the right. */
export function PaperHead({ label, id }: { label: string; id?: string }) {
  return (
    <p className="flex items-center justify-between gap-3 text-[0.75rem] font-medium leading-none tracking-[0.01em] text-muted">
      <span>{label}</span>
      {id ? <span>{id}</span> : null}
    </p>
  );
}

/** The «Beispiel» badge in the caption of every example graphic. */
export function ExampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[0.75rem] font-medium leading-none text-muted ring-1 ring-graphite/10",
        className,
      )}
    >
      Beispiel
    </span>
  );
}

/**
 * A round mark: a blue check (done, passed), an open ring (open) or a red dot (defect). It pops
 * in after the figure is revealed; `order` staggers several marks.
 */
export function Mark({ kind, order = 0, className }: { kind: "done" | "open" | "defect"; order?: number; className?: string }) {
  const style = { "--pop": order } as React.CSSProperties;
  if (kind === "done") {
    return (
      <svg data-pop style={style} viewBox="0 0 20 20" aria-hidden className={cn("size-[1.125rem] shrink-0", className)}>
        <circle cx="10" cy="10" r="10" className="fill-blue" />
        <path d="M5.8 10.3l2.7 2.6 5.7-5.8" fill="none" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "defect") {
    return (
      <svg data-pop style={style} viewBox="0 0 20 20" aria-hidden className={cn("size-[1.125rem] shrink-0", className)}>
        <circle cx="10" cy="10" r="10" className="fill-fail" />
        <path d="M7 7l6 6M13 7l-6 6" fill="none" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg data-pop style={style} viewBox="0 0 20 20" aria-hidden className={cn("size-[1.125rem] shrink-0", className)}>
      <circle cx="10" cy="10" r="8.75" fill="none" className="stroke-graphite/30" strokeWidth="1.5" />
    </svg>
  );
}

/** Five small dots as a rating (e.g. benefit 4 of 5). */
export function Dots({ value, accent = false }: { value: number; accent?: boolean }) {
  return (
    <span className="inline-flex gap-[2px] sm:gap-[3px]" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn(
            "size-[5px] rounded-full sm:size-[7px]",
            i < value ? (accent ? "bg-blue" : "bg-graphite/55") : "bg-graphite/12",
          )}
        />
      ))}
    </span>
  );
}

/**
 * The frame of an example graphic: the drawing and a visible caption with the «Beispiel» badge
 * and a short title, below the drawing or (`captionPosition="top"`, for tall graphics that
 * stack on phones) above it. Screen readers hear one full sentence of what the example shows
 * instead of every label of the drawing, which is hidden from them. The frame is a flex column,
 * so in a row of figures the cards can stretch to the same height (give them `flex-1`).
 */
export function ExampleFigure({
  label,
  caption,
  captionPosition = "bottom",
  className,
  children,
}: {
  /** Short visible title, after the «Beispiel» badge. */
  label: string;
  /** What the example shows, read by screen readers instead of the drawing. */
  caption: string;
  captionPosition?: "top" | "bottom";
  className?: string;
  children: React.ReactNode;
}) {
  const top = captionPosition === "top";
  return (
    <figure className={cn("relative flex flex-col", className)}>
      <div aria-hidden className={cn("flex flex-1 flex-col", top && "order-2")}>
        {children}
      </div>
      <figcaption className={cn("flex items-start gap-2.5 text-[0.8125rem] leading-[1.4] text-muted", top ? "order-1 mb-6 sm:mb-8" : "mt-4")}>
        <span aria-hidden className="contents">
          <ExampleBadge className="-mt-px shrink-0" />
          <span className="pt-[0.1875rem]">{label}</span>
        </span>
        <span className="sr-only">Beispiel: {caption}</span>
      </figcaption>
    </figure>
  );
}
