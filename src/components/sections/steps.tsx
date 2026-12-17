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
 * Numbered steps or principles as columns: a hairline on top with a short blue segment, the
 * number, a title and a short text. An ordered list for sequences, unordered for principles.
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
    <List className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2", columns[cols], className)}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative border-t border-hairline pt-6 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-10 before:bg-blue"
        >
          <span aria-hidden className="index-number">
            {indexLabel(i)}
          </span>
          <h3 className="mt-3 text-[1.1875rem] font-semibold leading-snug tracking-[-0.015em] text-graphite">{step.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
        </li>
      ))}
    </List>
  );
}
