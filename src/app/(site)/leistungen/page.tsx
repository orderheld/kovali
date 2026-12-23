import Link from "next/link";
import { ServiceGraphic } from "@/components/graphics/service-graphic";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Tile, TileGrid } from "@/components/ui/tile";
import { site } from "@/config/site";
import { serviceHref, services } from "@/content/services";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Leistungen: Business Analyse, Requirements, Test",
  description: `IT-Consulting von ${site.brand} in der Schweiz: Business Analyse, Requirements Engineering, Testmanagement und Test Engineering für Ihr IT-Projekt.`,
  path: "/leistungen",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Leistungen", path: "/leistungen" },
];

/** Layout of the three service tiles: two side by side, then one across with text and graphic. */
const layout = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-14"];

/**
 * Overview of the three services (v5): the page header, then a bento of three tiles, two side by
 * side and one across, each with the name, one sentence, the link to its page and its example
 * graphic. The tasks are listed on the service pages, so they are not repeated here. Each tile
 * keeps the slug as its anchor (/leistungen#business-analysis), so links from before 22.12.2026
 * still land on the right service.
 */
export default function LeistungenPage() {
  return (
    <>
      <PageBanner
        title="Leistungen"
        lead="Wir übernehmen in Ihrem IT-Projekt eine klar umrissene Aufgabe. Sie beauftragen eine Leistung oder mehrere im selben Mandat."
      />

      <Section space="tight" className="pt-0 md:pt-0">
        <TileGrid>
          {services.map((s, i) => {
            const across = i === 2;
            return (
              <Tile
                key={s.slug}
                as="section"
                id={s.slug}
                aria-labelledby={`${s.slug}-title`}
                delay={i === 1 ? 0.08 : undefined}
                className={cn("flex scroll-mt-24 flex-col", layout[i])}
              >
                <div className={cn(across && "lg:col-span-5")}>
                  <h2 id={`${s.slug}-title`} className="text-h2s text-graphite">
                    <Link href={serviceHref(s.slug)} className="hover:text-blue">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-[30rem] text-[1.1875rem] leading-[1.45] text-muted">{s.intro}</p>
                  <ButtonLink href={serviceHref(s.slug)} variant="link" className="mt-6">
                    Mehr erfahren<span className="sr-only"> über {s.name}</span>
                  </ButtonLink>
                </div>
                <div className={cn("mt-12 flex flex-1 flex-col justify-end", across && "lg:col-span-7 lg:mt-0")}>
                  <ServiceGraphic slug={s.slug} className={cn("mx-auto w-full max-w-[34rem]", across && "lg:mr-0")} />
                </div>
              </Tile>
            );
          })}
        </TileGrid>
      </Section>

      <CtaBand title="Welche Aufgabe ist in Ihrem Projekt offen?" />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={services.map((s) => serviceJsonLd(s, serviceHref(s.slug)))} />
    </>
  );
}
