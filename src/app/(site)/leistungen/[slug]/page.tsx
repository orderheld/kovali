import Link from "next/link";
import { notFound } from "next/navigation";
import { EmailLink } from "@/components/contact/email";
import { ServiceGraphicPair } from "@/components/graphics/service-pair";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { indexLabel } from "@/components/sections/steps";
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
import { cardFocus, cn } from "@/lib/utils";

/** One sentence in the closing band of every service page: who can engage us, and how. */
const engagement = "Wir arbeiten direkt für Ihr Unternehmen oder als Subunternehmen für Beratungen und IT\u2011Dienstleister.";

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
 * Service page (v5, short since 24.12.2026): the header with the inquiry button, two example
 * graphics of the work, then the client's questions in order (the situation, what we do, what
 * you receive), matching articles, the other services and the closing call to action, which
 * says that we work directly or as a subcontractor.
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
        <div>
          {formActive ? (
            <ButtonLink href={contactFormHref(service.slug)}>Anfrage senden</ButtonLink>
          ) : (
            <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
              Anfrage senden
            </EmailLink>
          )}
        </div>
      </PageBanner>

      <Container className="pb-6">
        <Tile reveal={false} className="kv-rise px-5 pb-8 pt-6 sm:px-10 sm:pb-12 sm:pt-9 lg:px-14 lg:pb-14 lg:pt-12 [--kv-delay:0.18s]">
          <ServiceGraphicPair slug={service.slug} />
        </Tile>
      </Container>

      <Section labelledBy="ausgangslage-title" space="loose">
        <SectionHeader id="ausgangslage-title" kicker="Ausgangslage" title={page.problem.title} />
        <ul data-reveal className="mt-12 grid gap-x-12 md:mt-16 md:grid-cols-2">
          {page.problem.points.map((point) => (
            <li key={point} className="flex gap-4 border-b border-hairline py-5 first:border-t md:nth-2:border-t text-[1.0625rem] leading-snug text-graphite">
              <span aria-hidden className="mt-[0.5em] size-1.5 shrink-0 rounded-full bg-blue" />
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="leistung-title" space="loose">
        <SectionHeader id="leistung-title" kicker="Was wir übernehmen" title={page.work.title} />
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
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <SectionHeader id="ergebnis-title" kicker="Was Sie erhalten" title={page.results.title} titleClassName="text-h2s" className="lg:col-span-5" />
          <ul data-reveal className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:self-end">
            {page.results.items.map((item) => (
              <li key={item} className="border-b border-hairline py-4 first:border-t sm:nth-2:border-t text-[1.0625rem] font-semibold leading-snug text-graphite">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="mehr-title" space="loose">
        <SectionHeader id="mehr-title" kicker="Vertiefen" title={`Mehr zu ${service.name}`} />
        {leadArticle ? (
          <TileGrid className="mt-12 md:mt-16">
            <div className={moreArticles.length ? "lg:col-span-7" : "lg:col-span-12"}>
              <ArticleTile article={leadArticle} large tone="white" />
            </div>
            {moreArticles.length ? (
              <div className="grid gap-3 md:gap-4 lg:col-span-5">
                {moreArticles.map((a, i) => (
                  <ArticleTile key={a.slug} article={a} tone="white" delay={0.08 * (i + 1)} />
                ))}
              </div>
            ) : null}
          </TileGrid>
        ) : null}
        <div data-reveal className="mt-16">
          <h3 className="text-h4 font-semibold text-graphite">Weitere Leistungen</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-4">
            {others.map((s) => (
              <li key={s.slug} className={cn("group relative flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-5 sm:gap-6 sm:px-6 transition-colors hover:bg-white/70", cardFocus)}>
                <Link href={serviceHref(s.slug)} className="min-w-0 break-words text-balance text-[1.0625rem] font-semibold leading-snug text-graphite after:absolute after:inset-0 after:rounded-2xl">
                  {s.name}
                </Link>
                <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-canvas text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                  <ButtonChevron className="ml-0 size-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand title={page.cta.title} text={engagement} subject={subject} service={service.slug} />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={serviceJsonLd(service, path)} />
    </>
  );
}
