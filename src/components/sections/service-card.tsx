import Link from "next/link";
import { ServiceIcon } from "@/components/sections/service-icon";
import { ButtonChevron } from "@/components/ui/button";
import { serviceHref } from "@/content/services";
import type { Service } from "@/content/types";
import { cardFocus, cn } from "@/lib/utils";

/**
 * Service tile on an outlined white card: icon, name, one sentence. The whole card links to the
 * section of the service on /leistungen.
 */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-hairline bg-white p-7 transition-colors duration-200 hover:border-blue/50 sm:p-8",
        cardFocus,
      )}
    >
      <ServiceIcon slug={service.slug} />
      <h3 className="mt-6 text-h3 text-graphite">
        <Link
          href={serviceHref(service.slug)}
          className="transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-blue"
        >
          {service.name}
        </Link>
      </h3>
      <p className="mt-3 text-muted">{service.summary}</p>
      <p aria-hidden className="mt-auto pt-8 text-blue">
        <ButtonChevron />
      </p>
    </article>
  );
}
