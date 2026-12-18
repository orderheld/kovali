import { ArticleCard } from "@/components/sections/article-card";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceCard } from "@/components/sections/service-card";
import { Steps } from "@/components/sections/steps";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { home } from "@/content/home";
import { articles } from "@/content/insights";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: home.meta.title,
  absoluteTitle: true,
  description: home.meta.description,
  path: "/",
});

/**
 * Home, scope like montevia-solutions.ch (17.12.2026): a text hero, who we are with three
 * principles, the three services as tiles, the latest articles and the closing band. Light grey
 * and white sections alternate; the band before the footer is grey, so the section above it is
 * white.
 */
export default function HomePage() {
  const { hero, intro, insights } = home;

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-hairline/70 bg-canvas">
        <Container className="pb-20 pt-16 md:pb-28 md:pt-24">
          <p className="kicker kv-rise">{hero.kicker}</p>
          <h1 id="hero-title" className="kv-rise mt-5 max-w-4xl text-hero text-graphite [--kv-delay:0.04s]">
            {hero.title}
          </h1>
          <p className="kv-rise mt-7 max-w-2xl text-lead text-muted [--kv-delay:0.08s]">{hero.lead}</p>
          <div className="kv-rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 [--kv-delay:0.12s]">
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="link">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Section labelledBy="wer-wir-sind-title" space="loose">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <SectionHeader id="wer-wir-sind-title" kicker={intro.kicker} title={intro.title} />
          </div>
          <div className="lg:col-span-7 lg:pt-9">
            <p className="text-lead text-muted">{intro.text}</p>
            <ButtonLink href={intro.link.href} variant="link" className="mt-4">
              {intro.link.label}
            </ButtonLink>
          </div>
        </div>
        <Steps steps={intro.items} ordered={false} cols={3} className="mt-16" />
      </Section>

      <Section tone="canvas" labelledBy="leistungen-title" space="loose">
        <SectionHeader
          id="leistungen-title"
          kicker={home.services.kicker}
          title={home.services.title}
          action={
            <ButtonLink href={home.services.link.href} variant="link">
              {home.services.link.label}
            </ButtonLink>
          }
          split
        />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="insights-title" space="loose">
        <SectionHeader
          id="insights-title"
          kicker={insights.kicker}
          title={insights.title}
          action={
            <ButtonLink href={insights.link.href} variant="link">
              {insights.link.label}
            </ButtonLink>
          }
          split
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
