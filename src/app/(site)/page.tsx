import { ArticleCard } from "@/components/sections/article-card";
import { ContactPerson } from "@/components/sections/contact-person";
import { CtaBand } from "@/components/sections/cta-band";
import { FactPanel } from "@/components/sections/fact-list";
import { Portrait } from "@/components/sections/portrait";
import { ServiceIndex } from "@/components/sections/service-index";
import { ServiceMap } from "@/components/sections/service-map";
import { Steps } from "@/components/sections/steps";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { about } from "@/content/about";
import { collaboration } from "@/content/collaboration";
import { certifications, founder } from "@/content/company";
import { home } from "@/content/home";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: home.meta.title,
  absoluteTitle: true,
  description: home.meta.description,
  path: "/",
});

/**
 * Home (structure v4, December 2026): a left-aligned hero with the facts panel instead of a
 * picture, the services as an index, the service map along the project phases, the principles,
 * the forms of engagement, the tools, team and management, the latest articles and the
 * closing band. Light grey and white sections alternate; the band before the footer is grey,
 * so the section above it is white.
 */
export default function HomePage() {
  const { hero, facts, services, map, strengths, tools, insights } = home;
  const { team } = about;

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-hairline/70 bg-canvas">
        <Container className="grid gap-x-12 gap-y-14 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="kicker kv-rise">{hero.kicker}</p>
            <h1 id="hero-title" className="kv-rise mt-5 max-w-3xl text-hero text-graphite [--kv-delay:0.04s]">
              {hero.title}
            </h1>
            <p className="kv-rise mt-7 max-w-xl text-lead text-muted [--kv-delay:0.08s]">{hero.lead}</p>
            <div className="kv-rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 [--kv-delay:0.12s]">
              <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
              <ButtonLink href={hero.secondary.href} variant="link">
                {hero.secondary.label}
              </ButtonLink>
            </div>
          </div>
          <div className="kv-rise lg:col-span-5 [--kv-delay:0.16s]">
            <FactPanel
              title={facts.title}
              titleId="auf-einen-blick"
              items={facts.items}
              footer={<ContactPerson showEmail />}
            />
          </div>
        </Container>
      </section>

      <Section labelledBy="leistungen-title" space="loose">
        <SectionHeader
          id="leistungen-title"
          kicker={services.kicker}
          title={services.title}
          text={services.text}
          action={
            <ButtonLink href={services.link.href} variant="link">
              {services.link.label}
            </ButtonLink>
          }
          split
        />
        <ServiceIndex className="mt-14" />
      </Section>

      <Section tone="canvas" labelledBy="modell-title" space="loose">
        <SectionHeader id="modell-title" kicker={map.kicker} title={map.title} text={map.text} split />
        <ServiceMap className="mt-14" />
      </Section>

      <Section labelledBy="grundsaetze-title" space="loose">
        <SectionHeader id="grundsaetze-title" kicker={strengths.kicker} title={strengths.title} split />
        <Steps steps={strengths.items} ordered={false} cols={3} className="mt-14" />
      </Section>

      <Section tone="canvas" labelledBy="zusammenarbeit-title" space="loose">
        <SectionHeader
          id="zusammenarbeit-title"
          kicker={home.collaboration.kicker}
          title={home.collaboration.title}
          text={home.collaboration.text}
          action={
            <ButtonLink href={home.collaboration.link.href} variant="link">
              {home.collaboration.link.label}
            </ButtonLink>
          }
          split
        />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {collaboration.models.items.map((m) => (
            <li key={m.title} className="flex flex-col rounded-2xl border border-hairline bg-white p-7 sm:p-8">
              <p className="text-[0.875rem] font-medium text-blue">{m.audience}</p>
              <h3 className="mt-3 text-h3 text-graphite">{m.title}</h3>
              <p className="mt-3 text-muted">{m.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="werkzeuge-title" space="loose">
        <SectionHeader id="werkzeuge-title" kicker={tools.kicker} title={tools.title} text={tools.text} split />
        <ToolsGrid className="mt-14" />
      </Section>

      <Section tone="canvas" labelledBy="team-title" space="loose">
        <SectionHeader id="team-title" kicker={team.kicker} title={team.title} text={team.text} split />
        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-8 rounded-2xl border border-hairline bg-white p-7 sm:flex-row sm:items-center sm:p-8 lg:col-span-12">
            <Portrait
              size="lg"
              caption={false}
              className="max-w-[11rem] shrink-0 sm:max-w-[12rem]"
              sizes="(min-width: 640px) 12rem, 11rem"
            />
            <div>
              <p className="kicker">Geschäftsführung</p>
              <p className="mt-2 text-h3 font-semibold text-graphite">{founder.name}</p>
              <p className="text-muted">{founder.role}</p>
              <p className="mt-5 max-w-2xl text-muted">
                {founder.name} arbeitet {founder.experienceLine}. Er ist nach{" "}
                {certifications.map((c) => c.short).join(" und ")} zertifiziert.
              </p>
              <ButtonLink href={home.team.link.href} variant="link" className="mt-4">
                {home.team.link.label}
              </ButtonLink>
            </div>
          </div>
          {team.roles.map((role) => (
            <div key={role.id} className="rounded-2xl border border-hairline bg-white p-7 lg:col-span-4">
              <h3 className="text-h3 text-graphite">{role.title}</h3>
              <p className="mt-3 text-muted">{role.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="insights-title" space="loose">
        <SectionHeader
          id="insights-title"
          kicker={insights.kicker}
          title={insights.title}
          text={insights.text}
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
