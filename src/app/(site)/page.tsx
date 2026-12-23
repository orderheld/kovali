import Link from "next/link";
import { EmailLink } from "@/components/contact/email";
import { ConceptOutline, TraceMatrix, WorkFlowExample } from "@/components/graphics/examples";
import { ServiceGraphic } from "@/components/graphics/service-graphic";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { Portrait } from "@/components/sections/portrait";
import { Steps } from "@/components/sections/steps";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tile, TileGrid } from "@/components/ui/tile";
import { about } from "@/content/about";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { home } from "@/content/home";
import { articles } from "@/content/insights";
import { serviceHref, services } from "@/content/services";
import type { Service } from "@/content/types";
import { isContactFormActive } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: home.meta.title,
  absoluteTitle: true,
  description: home.meta.description,
  path: "/",
});

/** A service tile: name, one sentence, the link to its page and its example graphic. */
function ServiceTile({ service, wide = false, delay }: { service: Service; wide?: boolean; delay?: number }) {
  return (
    <Tile
      as="article"
      delay={delay}
      className={cn("flex h-full flex-col", wide ? "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : undefined)}
    >
      <div className={cn(wide && "lg:col-span-5")}>
        <h3 className="text-h3 text-graphite">
          <Link href={serviceHref(service.slug)} className="hover:text-blue">
            {service.name}
          </Link>
        </h3>
        <p className="mt-3 max-w-[30rem] text-muted">{service.summary}</p>
        <ButtonLink href={serviceHref(service.slug)} variant="link" className="mt-3">
          Mehr erfahren<span className="sr-only"> über {service.name}</span>
        </ButtonLink>
      </div>
      <ServiceGraphic
        slug={service.slug}
        className={cn("mt-10 w-full", wide ? "lg:col-span-7 lg:mt-0 lg:max-w-[34rem] lg:justify-self-end" : "mx-auto max-w-[34rem] lg:mt-auto lg:pt-10")}
      />
    </Tile>
  );
}

/**
 * Home (v5, 23.12.2026): what KOVALI does in one sentence with the main button and the work as an
 * example graphic, then the three services as tiles of different sizes, how we work, what the
 * client receives, about KOVALI, the articles and the closing call to action.
 */
export default function HomePage() {
  const { hero } = home;
  const formActive = isContactFormActive();
  const email = publicEmail();
  const [ba, re, test] = services;
  const [featured, ...moreArticles] = articles;

  return (
    <>
      {/* What KOVALI does, in one sentence. */}
      <section aria-labelledby="hero-title" className="bg-white">
        <Container className="pt-16 text-center md:pt-24 lg:pt-28">
          <h1 id="hero-title" className="kv-rise mx-auto max-w-[56rem] text-display text-graphite">
            {hero.title}
          </h1>
          <p className="kv-rise mx-auto mt-6 max-w-[38rem] text-lead text-muted [--kv-delay:0.06s]">{hero.lead}</p>
          <div className="kv-rise mt-10 flex flex-col items-center justify-center gap-x-8 gap-y-3 sm:flex-row [--kv-delay:0.12s]">
            {formActive ? (
              <ButtonLink href={contactFormHref()}>{hero.primary.label}</ButtonLink>
            ) : (
              <EmailLink parts={email} subject={inquirySubject()} body={inquiryBody} className={buttonClasses()}>
                {hero.primary.label}
              </EmailLink>
            )}
            <ButtonLink href={hero.secondary.href} variant="link">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </Container>
        <Container className="pb-6 pt-14 md:pt-20">
          <Tile className="kv-rise px-5 pb-8 pt-6 sm:px-10 sm:pb-12 sm:pt-9 lg:px-14 lg:pb-14 lg:pt-12 [--kv-delay:0.18s]" reveal={false}>
            <WorkFlowExample />
          </Tile>
        </Container>
      </section>

      {/* The three services. */}
      <Section labelledBy="leistungen-title" space="loose">
        <SectionHeader
          id="leistungen-title"
          title={home.services.title}
          text={home.services.text}
          action={
            <ButtonLink href={home.services.link.href} variant="link">
              {home.services.link.label}
            </ButtonLink>
          }
        />
        <TileGrid className="mt-12 md:mt-16">
          <div className="lg:col-span-7">
            <ServiceTile service={ba} />
          </div>
          <div className="lg:col-span-5">
            <ServiceTile service={re} delay={0.08} />
          </div>
          <ServiceTile service={test} wide />
        </TileGrid>
      </Section>

      {/* How we work. */}
      <Section tone="canvas" labelledBy="vorgehen-title" space="loose">
        <SectionHeader id="vorgehen-title" title={home.approach.title} text={home.approach.text} />
        <Steps steps={about.approach.steps} className="mt-14 md:mt-20" />
      </Section>

      {/* What the client receives. */}
      <Section labelledBy="ergebnisse-title" space="loose">
        <SectionHeader id="ergebnisse-title" title={home.deliverables.title} text={home.deliverables.text} />
        <TileGrid className="mt-12 md:mt-16">
          <Tile className="flex flex-col lg:col-span-7">
            <h3 className="text-h3 text-graphite">{home.deliverables.concept.title}</h3>
            <p className="mt-3 max-w-[30rem] text-muted">{home.deliverables.concept.text}</p>
            <ConceptOutline className="mx-auto mt-10 w-full max-w-[30rem] lg:mt-auto lg:pt-10" />
          </Tile>
          <div className="grid gap-3 md:gap-4 lg:col-span-5">
            <Tile delay={0.08} className="flex flex-col justify-end">
              <h3 className="text-h3 text-graphite">{home.deliverables.requirements.title}</h3>
              <p className="mt-3 text-muted">{home.deliverables.requirements.text}</p>
            </Tile>
            <Tile delay={0.16} className="flex flex-col justify-end">
              <h3 className="text-h3 text-graphite">{home.deliverables.testing.title}</h3>
              <p className="mt-3 text-muted">{home.deliverables.testing.text}</p>
            </Tile>
          </div>
          <Tile className="lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <h3 className="text-h3 text-graphite">{home.deliverables.trace.title}</h3>
              <p className="mt-3 max-w-[28rem] text-muted">{home.deliverables.trace.text}</p>
            </div>
            <TraceMatrix className="mt-10 w-full lg:col-span-7 lg:mt-0 lg:max-w-[34rem] lg:justify-self-end" />
          </Tile>
        </TileGrid>
      </Section>

      {/* About KOVALI. */}
      <Section labelledBy="ueber-title" space="default" className="pt-0 md:pt-0 lg:pt-0">
        <Tile padded={false} className="grid md:grid-cols-12">
          <Portrait
            size="lg"
            bleed
            caption={false}
            className="aspect-square sm:aspect-[16/10] md:col-span-5 md:aspect-auto md:min-h-[28rem]"
            sizes="(min-width: 1280px) 32rem, (min-width: 768px) 40vw, 100vw"
          />
          <div className="flex flex-col justify-center px-7 pb-10 pt-8 sm:px-10 sm:pb-12 md:col-span-7 md:py-12 lg:px-16 lg:py-16">
            <h2 id="ueber-title" className="text-h2 text-graphite">
              {home.about.title}
            </h2>
            <p className="mt-5 max-w-[34rem] text-lead text-muted">{home.about.text}</p>
            <p className="mt-4 max-w-[34rem] text-lead text-muted">{home.about.contact}</p>
            <ButtonLink href={home.about.link.href} variant="link" className="mt-5 self-start">
              {home.about.link.label}
            </ButtonLink>
          </div>
        </Tile>
      </Section>

      {/* Articles. */}
      <Section tone="canvas" labelledBy="insights-title" space="loose">
        <SectionHeader
          id="insights-title"
          title={home.insights.title}
          text={home.insights.text}
          action={
            <ButtonLink href={home.insights.link.href} variant="link">
              {home.insights.link.label}
            </ButtonLink>
          }
        />
        <TileGrid className="mt-12 md:mt-16">
          {featured ? (
            <div className="lg:col-span-7">
              <ArticleTile article={featured} large />
            </div>
          ) : null}
          <div className="grid gap-3 md:gap-4 lg:col-span-5">
            {moreArticles.slice(0, 2).map((a, i) => (
              <ArticleTile key={a.slug} article={a} delay={0.08 * (i + 1)} />
            ))}
          </div>
        </TileGrid>
      </Section>

      <CtaBand />
    </>
  );
}
