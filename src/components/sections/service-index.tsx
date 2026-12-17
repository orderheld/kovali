import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { indexLabel } from "@/components/sections/steps";
import { serviceHref, services as allServices } from "@/content/services";
import type { Service } from "@/content/types";
import { cardFocus, cn } from "@/lib/utils";

/**
 * The services as an index: one row per service with its number, name, summary and, if
 * `tasks` is set, its first tasks. Hairlines between the rows; the whole row is the link.
 * The number is the service's position in the full list, so it stays the same on every page.
 */
export function ServiceIndex({
  services = allServices,
  tasks = 0,
  headingLevel = "h3",
  className,
}: {
  services?: readonly Service[];
  /** How many tasks to list per service (0: none). */
  tasks?: number;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  return (
    <ul className={cn("border-t border-hairline", className)}>
      {services.map((s) => (
        <li
          key={s.slug}
          className={cn(
            "group relative grid gap-x-8 gap-y-4 border-b border-hairline py-8 md:grid-cols-12 md:py-10",
            cardFocus,
          )}
        >
          <span aria-hidden className="index-number md:col-span-1 md:pt-1.5">
            {indexLabel(allServices.indexOf(s))}
          </span>
          <Heading className="text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] text-graphite md:col-span-4 md:text-[1.5rem]">
            <Link
              href={serviceHref(s.slug)}
              className="transition-colors after:absolute after:inset-0 group-hover:text-blue"
            >
              {s.name}
            </Link>
          </Heading>
          <div className="md:col-span-6">
            <p className="text-muted">{s.summary}</p>
            {tasks ? (
              <ul className="mt-5 grid gap-x-6 gap-y-2 text-[0.9375rem] text-graphite sm:grid-cols-2">
                {s.tasks.slice(0, tasks).map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-blue" />
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <span aria-hidden className="hidden md:col-span-1 md:flex md:justify-end md:pt-1">
            <span className="flex size-10 items-center justify-center rounded-full border border-hairline text-blue transition-colors duration-200 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
              <ArrowRight strokeWidth={2} className="size-4" />
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
