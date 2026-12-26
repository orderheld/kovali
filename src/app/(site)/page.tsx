import Link from "next/link";
import { EmailLink } from "@/components/contact/email";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { indexLabel } from "@/components/sections/steps";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { TileGrid } from "@/components/ui/tile";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { home } from "@/content/home";
import { getArticle } from "@/content/insights";
import { serviceHref, services } from "@/content/services";
import type { Service } from "@/content/types";
import { isContactFormActive } from "@/lib/env";
import { keepHyphenated } from "@/lib/hyphens";
import { pageMetadata } from "@/lib/seo";
import { keepTerms } from "@/lib/utils";

export const metadata = pageMetadata({
  title: home.meta.title,
  absoluteTitle: true,
  description: home.meta.description,
  path: "/",
});

/** A service row: the name on the left, one sentence and the link to its page on the right. */
function ServiceRow({ service }: { service: Service }) {
  return (
    <li data-reveal className="grid grid-cols-[minmax(0,1fr)] gap-3 border-t border-hairline py-9 md:py-11 lg:grid-cols-12 lg:gap-16">
      <h3 className="text-h3 text-graphite lg:col-span-5">
        <Link href={serviceHref(service.slug)} className="hover:text-blue">
          {service.name}
        </Link>
      </h3>
      <div className="lg:col-span-7">
        <p className="max-w-[36rem] text-[1.1875rem] leading-[1.45] text-muted">{service.summary}</p>
        <ButtonLink href={serviceHref(service.slug)} variant="link" className="mt-3">
          Mehr erfahren<span className="sr-only"> über {service.name}</span>
        </ButtonLink>
      </div>
    </li>
  );
}

/**
 * Home: what KOVALI is, with the main button, a short intro, three principles, the three
 * services as rows, two articles and the closing call to action. Since 24.12.2026 kept short
 * (Ferhat Demir: "reduziere inhalte"), since 25.12.2026 without example graphics; how we work
 * and the contact person are on /unternehmen.
 */
export default function HomePage() {
  const { hero, intro, principles } = home;
  const formActive = isContactFormActive();
  const email = publicEmail();
  const [first, second] = home.insights.featured.map((slug) => getArticle(slug)).filter((a) => a !== undefined);

  return (
    <>
      {/* What KOVALI does, in one sentence. */}
      <section aria-labelledby="hero-title" className="bg-white">
        <Container className="pb-20 pt-20 text-center md:pb-28 md:pt-28 lg:pb-32 lg:pt-36">
          <h1 id="hero-title" className="kv-rise mx-auto max-w-[56rem] text-display text-graphite">
            {keepHyphenated(hero.title)}
          </h1>
          <p className="kv-rise mx-auto mt-6 max-w-[42rem] text-lead text-muted [--kv-delay:0.06s]">{keepTerms(hero.lead)}</p>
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
        <ul className="mt-10 border-b border-hairline md:mt-14">
          {services.map((service) => (
            <ServiceRow key={service.slug} service={service} />
          ))}
        </ul>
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
