import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Portrait } from "@/components/sections/portrait";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeader } from "@/components/ui/section";
import { site } from "@/config/site";
import { about } from "@/content/about";
import { certifications, founder } from "@/content/company";
import { pageMetadata, personJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: about.meta.title,
  description: about.meta.description,
  path: "/unternehmen",
});

/** "IREB CPRE und ISTQB CTFL" */
const certificateNames = certifications.map((c) => c.short).join(" und ");

/**
 * Company page "Über uns", scope like montevia-solutions.ch (17.12.2026): who we are with the
 * meaning of the name, how we work in four steps, the contact person (anchor #ferhat-demir) and
 * the closing band.
 */
export default function UnternehmenPage() {
  const { intro, approach, contact } = about;

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: about.banner.title, path: "/unternehmen" },
        ]}
        title={about.banner.title}
        lead={about.banner.lead}
      />

      <Section labelledBy="wer-wir-sind-title" space="loose">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader id="wer-wir-sind-title" kicker={intro.kicker} title={intro.title} />
          </div>
          <div className="lg:col-span-7 lg:pt-9">
            {intro.paragraphs.map((p) => (
              <p key={p} className="mt-6 text-lead text-muted first:mt-0">
                {p}
              </p>
            ))}
            {site.nameMeaning ? (
              <div className="mt-12">
                <p className="text-[0.9375rem] font-semibold text-graphite">{intro.nameMeaningLabel}</p>
                <dl className="mt-4 border-b border-hairline">
                  {site.nameMeaning.map((m) => (
                    <div key={m.letters} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-hairline py-4">
                      <dt className="font-semibold text-blue">{m.letters}</dt>
                      <dd>
                        <span className="block font-semibold text-graphite">{m.word}</span>
                        <span className="mt-1 block text-[0.9375rem] text-muted">{m.text}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="arbeitsweise-title" space="loose">
        <SectionHeader id="arbeitsweise-title" kicker={approach.kicker} title={approach.title} split />
        <Steps steps={approach.steps} className="mt-14" />
      </Section>

      <Section labelledBy={contact.headingId} space="loose">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Portrait size="lg" caption={false} sizes="(min-width: 640px) 24rem, 90vw" />
          </div>
          <div className="lg:col-span-7">
            <p className="kicker">{contact.kicker}</p>
            <h2 id={contact.headingId} className="mt-3 scroll-mt-24 text-h2 text-graphite">
              {site.contact.person}
            </h2>
            <p className="mt-2 text-lead text-muted">{site.contact.title}</p>
            <p className="mt-6 max-w-xl text-muted">
              {founder.name} arbeitet {founder.experienceLine}. Er ist nach {certificateNames} zertifiziert.{" "}
              {contact.text}
            </p>
            <dl className="mt-10 max-w-xl border-b border-hairline">
              {certifications.map((c) => (
                <div key={c.id} className="grid gap-1 border-t border-hairline py-4 sm:grid-cols-[9rem_1fr] sm:gap-x-6">
                  <dt className="font-semibold text-graphite">{c.short}</dt>
                  <dd className="text-[0.9375rem] text-muted">{c.credential}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-t border-hairline py-4 sm:grid-cols-[9rem_1fr] sm:gap-x-6">
                <dt className="font-semibold text-graphite">Branchen</dt>
                <dd className="text-[0.9375rem] text-muted">
                  <ul>
                    {contact.sectors.map((sector) => (
                      <li key={sector}>{sector}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <CtaBand />
      <JsonLd data={personJsonLd()} />
    </>
  );
}
