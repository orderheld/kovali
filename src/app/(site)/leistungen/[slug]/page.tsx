import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/cta-band";
import { FactPanel } from "@/components/sections/fact-list";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceIndex } from "@/components/sections/service-index";
import { Steps } from "@/components/sections/steps";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Faq } from "@/components/ui/faq";
import { Section, SectionHeader } from "@/components/ui/section";
import { focusLabel, getService, serviceHref, services } from "@/content/services";
import { toolGroupsFor } from "@/content/tools";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

/**
 * Every service page is prerendered from generateStaticParams. A navigation may wait for the
 * page instead of showing an empty fallback while `params` resolves (as on insights/[slug]).
 */
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: serviceHref(service.slug),
  });
}

/** List with small blue dots and hairlines between the items. */
function RuledList({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-t border-hairline">
      {items.map((item) => (
        <li key={item} className="flex gap-3 border-b border-hairline py-3.5 text-graphite">
          <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * One service (structure v4): page header with the facts panel (role, project phase, methods,
 * engagement) instead of an example picture, overview with tasks and results, the four steps
 * of our approach, the tools of the discipline, FAQ, the other services, closing band with the
 * service's own call to action.
 */
export default async function ServicePage({ params }: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = serviceHref(service.slug);
  const others = services.filter((s) => s.slug !== service.slug);
  const contactHref = `/kontakt?leistung=${service.slug}`;

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: service.name, path },
        ]}
        kicker={service.name}
        title={service.h1}
        lead={service.summary}
        size="title"
        aside={
          <FactPanel
            title="Auf einen Blick"
            titleId="auf-einen-blick"
            items={[
              { label: "Rolle im Projekt", value: service.role },
              { label: "Schwerpunkt im Projekt", value: focusLabel(service) },
              { label: "Methoden und Standards", value: service.methods },
              { label: "Beauftragung", value: "Direktmandat, Subunternehmen oder Teilmandat" },
            ]}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href={contactHref}>{service.cta}</ButtonLink>
          <ButtonLink href="/zusammenarbeit" variant="link">
            Formen der Zusammenarbeit
          </ButtonLink>
        </div>
      </PageBanner>

      <Section labelledBy="ueberblick-title" space="loose">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="ueberblick-title" kicker="Überblick" title={service.tasksTitle} titleClassName="text-h2s" />
          </div>
          <p className="text-lead text-muted lg:col-span-7 lg:pt-9">{service.intro}</p>
        </div>
        <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h3 className="text-h3 text-graphite">Aufgaben</h3>
            <div className="mt-6">
              <RuledList items={service.tasks} />
            </div>
          </div>
          <div>
            <h3 className="text-h3 text-graphite">Was Sie von uns erhalten</h3>
            <div className="mt-6">
              <RuledList items={service.deliverables} />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="vorgehen-title" space="loose">
        <SectionHeader id="vorgehen-title" kicker="Vorgehen" title="So gehen wir vor" split />
        <Steps steps={service.approach} className="mt-14" />
      </Section>

      <Section labelledBy="werkzeuge-title" space="loose">
        <SectionHeader
          id="werkzeuge-title"
          kicker="Werkzeuge"
          title="Womit wir arbeiten"
          text="Wir arbeiten in den Werkzeugen, die in Ihrem Projekt im Einsatz sind, zum Beispiel:"
          split
        />
        <ToolsGrid className="mt-14" groups={toolGroupsFor(service.slug)} showMethods={service.slug === "business-analysis"} />
      </Section>

      <Section tone="canvas" labelledBy="faq-title" space="loose">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq-title" kicker="FAQ" title={service.faqTitle} titleClassName="text-h2s" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={service.faq} />
          </div>
        </div>
      </Section>

      <Section labelledBy="weitere-title" space="loose">
        <SectionHeader
          id="weitere-title"
          kicker="Leistungen"
          title="Weitere Leistungen"
          action={
            <ButtonLink href="/leistungen" variant="link">
              Alle Leistungen
            </ButtonLink>
          }
          split
        />
        <ServiceIndex services={others} className="mt-12" />
      </Section>

      <CtaBand title={service.ctaTitle} primary={{ label: service.cta, href: contactHref }} />

      <JsonLd data={[serviceJsonLd(service, path), faqJsonLd(service.faq)]} />
    </>
  );
}
