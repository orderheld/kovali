import Link from "next/link";
import { indexLabel } from "@/components/sections/steps";
import { focusLabel, projectPhases, serviceHref, services } from "@/content/services";
import { cn } from "@/lib/utils";

/*
 * Grid columns of the map: the service name, then one column per project phase. Static class
 * names, so Tailwind finds them: the bar of a service spans from its first to its last focus
 * phase (column 2 is the first phase).
 */
const colStart = ["md:col-start-2", "md:col-start-3", "md:col-start-4", "md:col-start-5"] as const;
const colEnd = ["md:col-end-3", "md:col-end-4", "md:col-end-5", "md:col-end-6"] as const;
const phaseCol = ["md:col-start-2", "md:col-start-3", "md:col-start-4", "md:col-start-5"] as const;
const grid = "md:grid md:grid-cols-[minmax(0,14rem)_repeat(4,minmax(0,1fr))]";

/**
 * Service map: which service has its focus in which phase of an IT project, as horizontal bars
 * across the four phases (from md). Below md, and for screen readers, each service names its
 * phases in text. No example screens, no pictures: an overview of the offer.
 */
export function ServiceMap({ className }: { className?: string }) {
  const phaseIndex = (id: string) => projectPhases.findIndex((p) => p.id === id);
  return (
    <figure className={cn("rounded-2xl border border-hairline bg-white px-6 py-2 sm:px-8 md:py-8", className)}>
      <div aria-hidden className={cn("hidden pb-5", grid)}>
        {projectPhases.map((p, i) => (
          <div key={p.id} className={cn("row-start-1 border-l border-hairline px-4", phaseCol[i])}>
            <span className="index-number">{indexLabel(i)}</span>
            <span className="mt-1 block text-[0.9375rem] font-semibold leading-snug text-graphite">{p.name}</span>
          </div>
        ))}
      </div>
      <ul className="divide-y divide-hairline md:divide-y-0 md:border-t md:border-hairline">
        {services.map((s) => {
          const from = phaseIndex(s.focus[0]);
          const to = phaseIndex(s.focus[1]);
          return (
            <li key={s.slug} className={cn("py-5 md:items-center md:py-0", grid)}>
              <Link
                href={serviceHref(s.slug)}
                className="row-start-1 block font-semibold leading-snug text-graphite transition-colors hover:text-blue md:col-start-1 md:py-6 md:pr-6"
              >
                {s.name}
              </Link>
              <p className="mt-1 text-[0.9375rem] text-muted md:sr-only">Schwerpunkt: {focusLabel(s)}</p>
              {projectPhases.map((p, i) => (
                <span
                  key={p.id}
                  aria-hidden
                  className={cn("hidden self-stretch border-l border-dashed border-hairline md:row-start-1 md:block", phaseCol[i])}
                />
              ))}
              <span aria-hidden className={cn("hidden px-4 md:row-start-1 md:block", colStart[from], colEnd[to])}>
                <span className="block h-2.5 rounded-full bg-blue" />
              </span>
            </li>
          );
        })}
      </ul>
      <figcaption className="pb-4 pt-3 text-[0.8125rem] text-muted md:pb-0 md:pt-5">
        Schwerpunkte unserer Leistungen im Projektverlauf. Wir übernehmen eine Leistung auch ausserhalb ihres Schwerpunkts.
      </figcaption>
    </figure>
  );
}
