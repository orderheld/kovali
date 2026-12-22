import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceIcon } from "@/components/sections/service-icon";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/config/site";
import { serviceHref, services } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Leistungen: Business Analyse, Requirements, Test",
  description: `IT-Consulting von ${site.brand} in der Schweiz: Business Analyse, Requirements Engineering, Testmanagement und Test Engineering für Ihr IT-Projekt. Anfrage per E-Mail.`,
  path: "/leistungen",
});

/**
 * Overview of the three services: page header, then one row per service with the name on the
 * left and the intro, the tasks and the link to the service page on the right, separated by
 * hairlines, closing band. Each row keeps the slug as its anchor (/leistungen#business-analysis),
 * so links from before 22.12.2026 still land on the right service.
 */
export default function LeistungenPage() {
  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
        ]}
        title="Leistungen"
        lead="Wir übernehmen in Ihrem IT-Projekt eine klar umrissene Aufgabe. Sie beauftragen eine Leistung oder mehrere im selben Mandat."
      />

      <Section space="tight">
        <div>
          {services.map((s) => (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className="grid gap-x-12 gap-y-8 border-t border-hairline py-12 first:border-t-0 md:py-16 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <ServiceIcon slug={s.slug} />
                <h2 id={`${s.slug}-title`} className="mt-6 max-w-md text-h2s text-graphite">
                  <Link href={serviceHref(s.slug)} className="transition-colors hover:text-blue">
                    {s.name}
                  </Link>
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-2xl text-lead text-muted">{s.intro}</p>
                <ul className="mt-8 grid gap-x-8 border-t border-hairline sm:grid-cols-2">
                  {s.tasks.map((task) => (
                    <li key={task} className="flex gap-3 border-b border-hairline py-3.5 text-graphite max-sm:last:border-b-0">
                      <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue" />
                      {task}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={serviceHref(s.slug)} variant="link" className="mt-6">
                  Mehr zu {s.name}
                </ButtonLink>
              </div>
            </section>
          ))}
        </div>
      </Section>

      <CtaBand title="Welche Aufgabe ist in Ihrem Projekt offen?" />
      <JsonLd data={services.map((s) => serviceJsonLd(s, serviceHref(s.slug)))} />
    </>
  );
}
