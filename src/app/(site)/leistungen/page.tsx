import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceIndex } from "@/components/sections/service-index";
import { ServiceMap } from "@/components/sections/service-map";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { Section, SectionHeader } from "@/components/ui/section";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Leistungen – Requirements Engineering und Test",
  description: `IT Consulting von ${site.brand}: Requirements Engineering, Business Analysis, Testmanagement, Test Engineering und Application Management in der ganzen Schweiz.`,
  path: "/leistungen",
});

/** How many tasks of each service the overview lists (the most important come first). */
const TASKS_SHOWN = 6;

/**
 * Overview of the four services (structure v4): page header, the services as an index with
 * their main tasks, the service map along the project phases (analysis and test in one team),
 * the tools, closing band.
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
        lead="Wir übernehmen in Ihrem IT-Projekt eine klar umrissene Aufgabe, auf Wunsch auch Analyse und Test im selben Mandat."
      />

      <Section space="loose">
        <ServiceIndex tasks={TASKS_SHOWN} headingLevel="h2" />
      </Section>

      <Section tone="canvas" labelledBy="modell-title" space="loose">
        <SectionHeader id="modell-title" kicker={home.map.kicker} title={home.map.title} text={home.map.text} split />
        <ServiceMap className="mt-14" />
      </Section>

      <Section labelledBy="werkzeuge-title" space="loose">
        <SectionHeader id="werkzeuge-title" kicker={home.tools.kicker} title={home.tools.title} text={home.tools.text} split />
        <ToolsGrid className="mt-14" />
      </Section>

      <CtaBand title="Welche Aufgabe ist in Ihrem Projekt offen?" />
    </>
  );
}
