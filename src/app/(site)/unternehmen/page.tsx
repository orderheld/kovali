import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Portrait } from "@/components/sections/portrait";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeader } from "@/components/ui/section";
import { span, Tile, TileGrid } from "@/components/ui/tile";
import { site } from "@/config/site";
import { about } from "@/content/about";
import { certifications, founder } from "@/content/company";
import { pageMetadata, personJsonLd } from "@/lib/seo";
import { cn, keepTogether } from "@/lib/utils";

export const metadata = pageMetadata({
  title: about.meta.title,
  description: about.meta.description,
  path: "/unternehmen",
});

/** "IREB CPRE und ISTQB CTFL" */
const certificateNames = certifications.map((c) => c.short).join(" und ");

const crumbs = [
  { name: "Start", path: "/" },
  { name: about.banner.title, path: "/unternehmen" },
];

/** Spans of the name tiles: a smaller and a larger one, then one across. */
const nameSpans = [span[5], span[7], span[12]];

/**
 * Company page "Über uns" (v5): who we are, what the name stands for (while the name has a
 * meaning, `site.nameMeaning`), how we work in four steps, the contact person (anchor
 * #ferhat-demir) and the closing call to action.
 */
export default function UnternehmenPage() {
  const { intro, approach, contact } = about;

  return (
    <>
      <PageBanner title={about.banner.title} lead={about.banner.lead} />

      <Section labelledBy="wer-wir-sind-title" space="tight" className="pt-0 md:pt-0">
        <Tile className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2 id="wer-wir-sind-title" className="text-h2 text-graphite lg:col-span-5">
            {intro.title}
          </h2>
          <div className="space-y-5 lg:col-span-7 lg:pt-2">
            {intro.paragraphs.map((p) => (
              <p key={p} className="text-muted first:text-lead first:text-graphite">
                {p}
              </p>
            ))}
          </div>
        </Tile>
      </Section>

      {site.nameMeaning ? (
        <Section labelledBy="name-title" space="loose">
          <SectionHeader id="name-title" title={intro.nameMeaningLabel} />
          <TileGrid as="ul" className="mt-12 md:mt-16">
            {site.nameMeaning.map((m, i) => (
              <Tile
                key={m.letters}
                as="li"
                delay={(i % 2) * 0.08}
                className={cn("flex flex-col justify-between gap-10", nameSpans[i], i === 2 && "lg:flex-row lg:items-end lg:justify-start lg:gap-24")}
              >
                <p aria-hidden className="text-[4.5rem] font-semibold leading-none tracking-[-0.05em] text-blue md:text-[6rem]">
                  {m.letters}
                </p>
                <div className={cn(i === 2 && "lg:max-w-[28rem] lg:pb-2")}>
                  <h3 className="text-h3 text-graphite">
                    <span className="sr-only">{m.letters}: </span>
                    {m.word}
                  </h3>
                  <p className="mt-2 text-muted">{m.text}</p>
                </div>
              </Tile>
            ))}
          </TileGrid>
        </Section>
      ) : null}

      <Section tone="canvas" labelledBy="arbeitsweise-title" space="loose">
        <SectionHeader id="arbeitsweise-title" title={approach.title} />
        <Steps steps={approach.steps} className="mt-14 md:mt-20" />
      </Section>

      <Section labelledBy={contact.headingId} space="loose">
        <Tile padded={false} className="grid md:grid-cols-12">
          <Portrait
            size="lg"
            bleed
            caption={false}
            className="aspect-square sm:aspect-[16/10] md:col-span-5 md:aspect-auto md:min-h-[28rem]"
            sizes="(min-width: 1280px) 32rem, (min-width: 768px) 40vw, 100vw"
          />
          <div className="px-7 pb-10 pt-8 sm:px-10 sm:pb-12 md:col-span-7 md:py-12 lg:px-16 lg:py-16">
            <p className="kicker">{contact.kicker}</p>
            <h2 id={contact.headingId} className="mt-3 scroll-mt-24 text-h2 text-graphite">
              {site.contact.person}
            </h2>
            <p className="mt-2 text-lead text-muted">{site.contact.title}</p>
            <p className="mt-6 max-w-[34rem] text-muted">
              {keepTogether(founder.name)} arbeitet {founder.experienceLine}. Er ist nach {certificateNames} zertifiziert. {contact.text}
            </p>
            <dl className="mt-8 max-w-[34rem] border-b border-graphite/10">
              {certifications.map((c) => (
                <div key={c.id} className="grid gap-1 border-t border-graphite/10 py-4 sm:grid-cols-[8rem_1fr] sm:gap-x-6">
                  <dt className="font-semibold text-graphite">{c.short}</dt>
                  <dd className="text-[0.9375rem] text-muted">{c.credential}</dd>
                </div>
              ))}
              <div className="grid gap-1 border-t border-graphite/10 py-4 sm:grid-cols-[8rem_1fr] sm:gap-x-6">
                <dt className="font-semibold text-graphite">Branchen</dt>
                <dd className="text-[0.9375rem] text-muted">
                  <ul className="space-y-1.5">
                    {contact.sectors.map((sector) => (
                      <li key={sector}>{sector}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </Tile>
      </Section>

      <CtaBand />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={personJsonLd()} />
    </>
  );
}
