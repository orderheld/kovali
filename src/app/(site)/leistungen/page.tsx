import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { site } from "@/config/site";
import { serviceHref, services } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { keepTerms } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Leistungen: Business Analyse, Requirements, Test",
  description: `IT-Consulting von ${site.brand} in der Schweiz: Business Analyse, Requirements Engineering, Testmanagement und Test Engineering für Ihr IT-Projekt.`,
  path: "/leistungen",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Leistungen", path: "/leistungen" },
];

/** Typical starting points: the first two situations of each service, each linked to it. */
const situations = services.flatMap((s) => s.page.problem.points.slice(0, 2).map((text) => ({ text, service: s })));

/**
 * Overview of the three services (v5, short since 24.12.2026): the page header, then one row per
 * service with its name, the intro, the tasks and the link to its page, then typical starting
 * points, each linked to its service, and the closing call to action. Each row keeps the slug as
 * its anchor (/leistungen#business-analysis), so links from before 22.12.2026 still land on the
 * right service.
 */
export default function LeistungenPage() {
  return (
    <>
      <PageBanner
        title="Leistungen"
        lead="Wir übernehmen in Ihrem IT-Projekt eine klar umrissene Aufgabe. Sie beauftragen eine Leistung oder mehrere im selben Mandat."
      />

      <Section space="tight" className="pt-0 md:pt-0">
        <div className="border-b border-hairline">
          {services.map((s) => (
            <section
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              data-reveal
              className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)] gap-6 border-t border-hairline py-12 md:py-16 lg:grid-cols-12 lg:gap-16"
            >
              <h2 id={`${s.slug}-title`} className="text-h2s text-graphite lg:col-span-5">
                <Link href={serviceHref(s.slug)} className="hover:text-blue">
                  {s.name}
                </Link>
              </h2>
              <div className="lg:col-span-7">
                <p className="max-w-[38rem] text-[1.1875rem] leading-[1.45] text-muted">{s.intro}</p>
                <ul className="mt-7 grid max-w-[40rem] gap-x-10 gap-y-3 sm:grid-cols-2">
                  {s.tasks.map((task) => (
                    <li key={task} className="flex gap-3 text-graphite">
                      <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-blue" />
                      {task}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={serviceHref(s.slug)} variant="link" className="mt-8">
                  Mehr erfahren<span className="sr-only"> über {s.name}</span>
                </ButtonLink>
              </div>
            </section>
          ))}
        </div>
      </Section>

      <Section tone="canvas" labelledBy="ausgangslagen-title" space="loose">
        <SectionHeader id="ausgangslagen-title" title="Typische Ausgangslagen" />
        <ul className="mt-12 grid gap-x-12 border-b border-graphite/10 md:mt-16 md:grid-cols-2">
          {situations.map(({ text, service }, i) => (
            <li
              key={text}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 0.08}s` } as React.CSSProperties}
              className="border-t border-graphite/10 py-6"
            >
              <p className="max-w-[34rem] text-[1.0625rem] leading-snug text-graphite">{text}</p>
              <Link href={serviceHref(service.slug)} className="mt-2 inline-block text-[0.9375rem] text-blue underline-offset-4 hover:underline">
                {keepTerms(service.name)}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title="Welche Aufgabe ist in Ihrem Projekt offen?" />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={services.map((s) => serviceJsonLd(s, serviceHref(s.slug)))} />
    </>
  );
}
