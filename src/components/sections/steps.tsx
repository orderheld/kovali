import type { Step } from "@/content/types";
import { cn } from "@/lib/utils";

/** "01", "02", … */
export function indexLabel(i: number): string {
  return String(i + 1).padStart(2, "0");
}

const columns = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
} as const;

/**
 * Steps of a way of working as a calm track (v5): a thin line with one small dot per step that
 * draws itself when the track scrolls into view, the number in blue, a short title and one or
 * two sentences. Side by side from lg; on phones and tablets one below the other, with the line
 * down the left. An ordered list for sequences, unordered for principles.
 */
export function Steps({
  steps,
  ordered = true,
  cols = 4,
  className,
}: {
  steps: readonly Step[];
  ordered?: boolean;
  cols?: keyof typeof columns;
  className?: string;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <div data-reveal className={cn("relative", className)}>
      {/* The line through the dots: across from lg, down the left on phones and tablets. */}
      <span aria-hidden data-line className="absolute inset-x-0 top-[0.25rem] hidden h-px bg-graphite/15 lg:block" />
      <span aria-hidden data-line="y" className="absolute bottom-3 left-[0.25rem] top-2 w-px bg-graphite/15 lg:hidden" />
      <List className={cn("relative grid gap-x-10 gap-y-10 sm:gap-y-12", columns[cols])}>
        {steps.map((step, i) => (
          <li key={step.title} className="relative pl-9 sm:pl-12 lg:pl-0">
            <span
              aria-hidden
              data-pop
              style={{ "--pop": i } as React.CSSProperties}
              className="absolute left-0 top-0 block size-[0.5625rem] rounded-full bg-blue lg:static"
            />
            <span aria-hidden className="-mt-[0.3125rem] block text-[0.875rem] font-semibold text-blue lg:mt-6">
              {indexLabel(i)}
            </span>
            <h3 className="mt-2 text-h4 font-semibold text-graphite">{step.title}</h3>
            <p className="mt-2 max-w-[34rem] text-muted lg:max-w-[22rem]">{step.text}</p>
          </li>
        ))}
      </List>
    </div>
  );
}
