import { FileCheck2, Handshake, type LucideIcon, Network } from "lucide-react";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { Faq } from "@/components/ui/faq";
import { Section, SectionHeader } from "@/components/ui/section";
import { collaboration } from "@/content/collaboration";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: collaboration.meta.title,
  description: collaboration.meta.description,
  path: "/zusammenarbeit",
});

/** One icon per form of engagement, in the order of `collaboration.models.items`. */
const modelIcons: LucideIcon[] = [Handshake, Network, FileCheck2];

/**
 * "Zusammenarbeit" (since December 2026): the three forms of engagement, the process from
 * request to handover, the terms (contract, billing, place, languages, what we do not offer),
 * FAQ and the closing band.
 */
export default function ZusammenarbeitPage() {
  const { banner, models, process, terms, faq, faqTitle } = collaboration;

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: banner.title, path: "/zusammenarbeit" },
        ]}
        title={banner.title}
        lead={banner.lead}
      />

      <Section labelledBy="mandatsformen-title" space="loose">
        <SectionHeader id="mandatsformen-title" kicker={models.kicker} title={models.title} split />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {models.items.map((m, i) => {
            const Icon = modelIcons[i];
            return (
              <li key={m.title} className="flex flex-col rounded-2xl border border-hairline bg-white p-7 sm:p-8">
                <Icon aria-hidden strokeWidth={1.25} className="size-8 text-blue" />
                <h3 className="mt-6 text-h3 text-graphite">{m.title}</h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-blue">{m.audience}</p>
                <p className="mt-4 text-muted">{m.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="ablauf-title" space="loose">
        <SectionHeader id="ablauf-title" kicker={process.kicker} title={process.title} split />
        <Steps steps={process.steps} cols={5} className="mt-14" />
      </Section>

      <Section labelledBy="rahmen-title" space="loose">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="rahmen-title" kicker={terms.kicker} title={terms.title} />
          </div>
          <dl className="border-b border-hairline lg:col-span-7">
            {terms.items.map((t) => (
              <div key={t.term} className="grid gap-1 border-t border-hairline py-5 sm:grid-cols-[11rem_1fr] sm:gap-x-8">
                <dt className="font-semibold text-graphite">{t.term}</dt>
                <dd className="text-muted">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="faq-title" space="loose">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader id="faq-title" kicker="FAQ" title={faqTitle} titleClassName="text-h2s" />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <CtaBand tone="white" />
      <JsonLd data={faqJsonLd([...faq])} />
    </>
  );
}
