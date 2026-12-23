import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailLink } from "@/components/contact/email";
import { ServiceGraphicPair } from "@/components/graphics/service-pair";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { indexLabel, Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonClasses, ButtonChevron, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tile, TileGrid } from "@/components/ui/tile";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { getArticle } from "@/content/insights";
import { getService, serviceHref, services } from "@/content/services";
import { isContactFormActive } from "@/lib/env";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cardFocus, cn, keepTerms } from "@/lib/utils";

/** Every service page is prerendered from generateStaticParams; unknown slugs get the 404 page. */
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.page.metaTitle,
    description: service.page.metaDescription,
    path: serviceHref(service.slug),
  });
}

/**
 * Service page (v5): the header with the inquiry button, two example graphics of the work, then
 * the client's questions in order (the situation, what we do, what you receive, how it runs),
 * matching articles, the other services and the closing call to action.
 */
export default async function ServicePage({ params }: PageProps<"/leistungen/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const { page } = service;
  const path = serviceHref(service.slug);
  const email = publicEmail();
  const subject = inquirySubject(service.name);
  const formActive = isContactFormActive();
  const articles = page.articles.flatMap((a) => getArticle(a) ?? []);
  const [leadArticle, ...moreArticles] = articles;
  const others = services.filter((s) => s.slug !== service.slug);
  const crumbs = [
    { name: "Start", path: "/" },
    { name: "Leistungen", path: "/leistungen" },
    { name: service.name, path },
  ];

  return (
    <>
      <PageBanner kicker="Leistungen" title={page.title} lead={page.lead} size="title">
        <div className="flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center">
          {formActive ? (
            <ButtonLink href={contactFormHref(service.slug)}>Anfrage senden</ButtonLink>
          ) : (
            <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
              Anfrage senden
            </EmailLink>
          )}
          <ButtonLink href="#ablauf" variant="link">
            So läuft ein Mandat ab
          </ButtonLink>
        </div>
      </PageBanner>

      <Container className="pb-6">
        <Tile reveal={false} className="kv-rise px-5 pb-8 pt-6 sm:px-10 sm:pb-12 sm:pt-9 lg:px-14 lg:pb-14 lg:pt-12 [--kv-delay:0.18s]">
          <ServiceGraphicPair slug={service.slug} />
        </Tile>
      </Container>

      <Section labelledBy="ausgangslage-title" space="loose">
        <SectionHeader id="ausgangslage-title" kicker="Ausgangslage" title={page.problem.title} text={page.problem.text} />
        <ul data-reveal className="mt-12 grid gap-x-12 border-t border-hairline md:mt-16 md:grid-cols-2">
          {page.problem.points.map((point) => (
            <li key={point} className="flex gap-4 border-b border-hairline py-5 text-[1.0625rem] leading-snug text-graphite">
              <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-blue" />
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="leistung-title" space="loose">
        <SectionHeader id="leistung-title" kicker="Was wir übernehmen" title={page.work.title} text={page.work.text} />
        <ol className="mt-12 grid gap-x-16 md:mt-16 md:grid-cols-2">
          {page.work.items.map((item, i) => (
            <li key={item.title} data-reveal style={{ "--reveal-delay": `${(i % 2) * 0.08}s` } as React.CSSProperties} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 border-t border-graphite/10 py-7 sm:grid-cols-[3rem_minmax(0,1fr)] md:py-8">
              <span aria-hidden className="pt-[0.2em] text-[0.875rem] font-semibold text-blue">
                {indexLabel(i)}
              </span>
              <div>
                <h3 className="text-h4 font-semibold text-graphite">{item.title}</h3>
                <p className="mt-2 max-w-[34rem] text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="ergebnis-title" space="loose">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeader id="ergebnis-title" kicker="Was Sie erhalten" title={page.results.title} text={page.results.text} titleClassName="text-h2s" />
            </div>
          </div>
          <dl data-reveal className="border-b border-hairline lg:col-span-7">
            {page.results.items.map((item) => (
              <div key={item.title} className="border-t border-hairline py-6">
                <dt className="text-h4 font-semibold text-graphite">{item.title}</dt>
                <dd className="mt-1.5 max-w-[36rem] text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="ablauf" tone="canvas" labelledBy="ablauf-title" space="loose" className="scroll-mt-12">
        <SectionHeader id="ablauf-title" kicker="Ablauf" title={page.process.title} text={page.process.text} />
        <Steps steps={page.process.steps} cols={page.process.steps.length === 5 ? 5 : 4} className="mt-14 md:mt-20" />
      </Section>

      <Section labelledBy="mehr-title" space="loose">
        <SectionHeader id="mehr-title" kicker="Vertiefen" title={`Mehr zu ${service.name}`} />
        {leadArticle ? (
          <TileGrid className="mt-12 md:mt-16">
            <div className={moreArticles.length ? "lg:col-span-7" : "lg:col-span-12"}>
              <ArticleTile article={leadArticle} large tone="canvas" />
            </div>
            {moreArticles.length ? (
              <div className="grid gap-3 md:gap-4 lg:col-span-5">
                {moreArticles.map((a, i) => (
                  <ArticleTile key={a.slug} article={a} tone="canvas" delay={0.08 * (i + 1)} />
                ))}
              </div>
            ) : null}
          </TileGrid>
        ) : null}
        <div data-reveal className="mt-16">
          <h3 className="text-h4 font-semibold text-graphite">Weitere Leistungen</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-4">
            {others.map((s) => (
              <li key={s.slug} className={cn("group relative flex items-center justify-between gap-6 rounded-2xl bg-canvas px-6 py-5 transition-colors hover:bg-canvas-hover", cardFocus)}>
                <Link href={serviceHref(s.slug)} className="min-w-0 text-balance text-[1.0625rem] font-semibold leading-snug text-graphite after:absolute after:inset-0 after:rounded-2xl">
                  {keepTerms(s.name)}
                </Link>
                <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                  <ButtonChevron className="ml-0 size-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} subject={subject} service={service.slug} />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={serviceJsonLd(service, path)} />
    </>
  );
}
