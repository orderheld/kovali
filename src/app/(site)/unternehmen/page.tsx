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
import { certifications } from "@/content/company";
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
 * Company page "Über uns" (v5, short since 24.12.2026): who we are, what the name stands for
 * (while the name has a meaning, `site.nameMeaning`), how we work in four steps, the contact
 * person with the whole photo, name and title (anchor #ferhat-demir) and the closing call to
 * action.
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
          <div className="max-w-[38rem] space-y-5 lg:col-span-7 lg:pt-2">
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

      <Section labelledBy="ansprechpartner-title" space="loose">
        <SectionHeader id="ansprechpartner-title" title={contact.title} />
        <div id={contact.headingId} className="mt-12 grid scroll-mt-24 items-end gap-8 md:mt-16 md:grid-cols-12 md:gap-12 lg:gap-16">
          <Portrait
            caption={false}
            className="max-w-[22rem] md:col-span-5 md:max-w-none lg:col-span-4"
            sizes="(min-width: 1024px) 24rem, (min-width: 768px) 40vw, 22rem"
          />
          <div data-reveal className="md:col-span-7 md:pb-6 lg:col-span-8">
            <h3 className="text-h2s text-graphite">
              {keepTogether(site.contact.person)}
            </h3>
            <p className="mt-2 text-lead text-muted">{site.contact.title}</p>
            <p className="mt-6 text-muted">Zertifiziert nach {certificateNames}.</p>
          </div>
        </div>
      </Section>

      <CtaBand />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={personJsonLd()} />
    </>
  );
}
