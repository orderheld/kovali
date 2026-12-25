import Link from "next/link";
import { EmailLink } from "@/components/contact/email";
import { WorkFlowExample } from "@/components/graphics/examples";
import { ServiceGraphic } from "@/components/graphics/service-graphic";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { indexLabel } from "@/components/sections/steps";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Tile, TileGrid } from "@/components/ui/tile";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { home } from "@/content/home";
import { getArticle } from "@/content/insights";
import { serviceHref, services } from "@/content/services";
import type { Service } from "@/content/types";
import { isContactFormActive } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";
import { cn, keepTerms } from "@/lib/utils";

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
 * Home: what KOVALI does in one sentence with the main button and the work as an example graphic,
 * a short intro, three principles, the three services as tiles of different sizes, two articles
 * and the closing call to action. Since 24.12.2026 kept short (Ferhat Demir: "reduziere
 * inhalte"); how we work and the contact person are on /unternehmen.
 */
export default function HomePage() {
  const { hero, intro, principles } = home;
  const formActive = isContactFormActive();
  const email = publicEmail();
  const [ba, re, test] = services;
  const [first, second] = home.insights.featured.map((slug) => getArticle(slug)).filter((a) => a !== undefined);

  return (
    <>
      {/* What KOVALI does, in one sentence. */}
      <section aria-labelledby="hero-title" className="bg-white">
        <Container className="pt-16 text-center md:pt-24 lg:pt-28">
          <h1 id="hero-title" className="kv-rise mx-auto max-w-[56rem] text-display text-graphite">
            {hero.title}
          </h1>
          <p className="kv-rise mx-auto mt-6 max-w-[38rem] text-lead text-muted [--kv-delay:0.06s]">{keepTerms(hero.lead)}</p>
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

      {/* Short intro. */}
      <Section labelledBy="intro-title" space="loose">
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:gap-16">
          <h2 id="intro-title" className="text-h2 text-graphite lg:col-span-5">
            {intro.title}
          </h2>
          <p className="max-w-[40rem] text-lead text-muted lg:col-span-7 lg:pt-2">{intro.text}</p>
        </div>
      </Section>

      {/* Three principles. */}
      <Section tone="canvas" labelledBy="grundsaetze-title" space="loose">
        <SectionHeader
          id="grundsaetze-title"
          title={principles.title}
          action={
            <ButtonLink href={principles.link.href} variant="link">
              {principles.link.label}
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-x-10 md:mt-16 lg:grid-cols-3">
          {principles.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 0.08}s` } as React.CSSProperties}
              className="border-t border-graphite/10 py-7 md:py-8"
            >
              <span aria-hidden className="text-[0.875rem] font-semibold text-blue">
                {indexLabel(i)}
              </span>
              <h3 className="mt-3 text-h4 font-semibold text-graphite">{item.title}</h3>
              <p className="mt-2 max-w-[24rem] text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The three services. */}
      <Section labelledBy="leistungen-title" space="loose">
        <SectionHeader
          id="leistungen-title"
          title={home.services.title}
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
          {first ? (
            <div className="lg:col-span-7">
              <ArticleTile article={first} large />
            </div>
          ) : null}
          {second ? (
            <div className="lg:col-span-5">
              <ArticleTile article={second} large delay={0.08} />
            </div>
          ) : null}
        </TileGrid>
      </Section>

      <CtaBand />
    </>
  );
}
