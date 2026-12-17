import { cn } from "@/lib/utils";

export interface Fact {
  label: string;
  value: React.ReactNode;
}

/**
 * Plain facts as a description list ("Auf einen Blick"): a small grey label above each value,
 * hairlines between the rows. Used instead of pictures next to page titles.
 */
export function FactList({ items, className }: { items: readonly Fact[]; className?: string }) {
  return (
    <dl className={cn("divide-y divide-hairline", className)}>
      {items.map((item) => (
        <div key={item.label} className="py-4">
          <dt className="text-[0.8125rem] leading-snug text-muted">{item.label}</dt>
          <dd className="mt-1 text-[0.9375rem] font-medium leading-snug text-graphite">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * White panel with a title and a fact list, for the right column of a page header. `footer`
 * (e.g. the contact person) sits below the facts, after a hairline.
 */
export function FactPanel({
  title,
  titleId,
  items,
  footer,
  className,
}: {
  title: string;
  /** Id of the panel heading; the panel is labelled by it. */
  titleId: string;
  items: readonly Fact[];
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <aside
      aria-labelledby={titleId}
      className={cn(
        "rounded-2xl border border-hairline bg-white px-6 pb-2 pt-6 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_12px_32px_-12px_rgb(15_23_42/0.10)] sm:px-8 sm:pt-7",
        footer && "pb-6 sm:pb-7",
        className,
      )}
    >
      <h2 id={titleId} className="text-[1rem] font-semibold text-graphite">
        {title}
      </h2>
      <FactList items={items} className="mt-3 border-t border-hairline" />
      {footer ? <div className="border-t border-hairline pt-6">{footer}</div> : null}
    </aside>
  );
}
