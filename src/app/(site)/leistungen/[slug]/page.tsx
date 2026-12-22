import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { EmailLink } from "@/components/contact/email";
import { ArticleCard } from "@/components/sections/article-card";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { ServiceIcon } from "@/components/sections/service-icon";
import { Steps } from "@/components/sections/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonClasses, ButtonLink } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { getArticle } from "@/content/insights";
import { getService, serviceHref, services } from "@/content/services";
import { isContactFormActive } from "@/lib/env";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cardFocus, cn } from "@/lib/utils";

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
 * Service page (since 22.12.2026): one strong page per service for search. Light page header
 * with the inquiry button (contact form with the service preselected, or an e-mail template
 * that names the service while the form is switched off), then four sections that answer the
 * client's questions in order (problem, what we do, what you receive, how it runs), matching
 * articles, the other services and the closing band. White and light grey
 * alternate; the band before the footer is grey, so the section above it is white.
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
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Leistungen", path: "/leistungen" },
          { name: service.name, path },
        ]}
        kicker={service.name}
        title={page.title}
        lead={page.lead}
      >
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          {formActive ? (
            <ButtonLink href={contactFormHref(service.slug)}>Anfrage stellen</ButtonLink>
          ) : (
            <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
              Anfrage per E-Mail
            </EmailLink>
          )}
          <ButtonLink href="#ablauf" variant="link">
            So läuft ein Mandat ab
          </ButtonLink>
        </div>
      </PageBanner>

      <Section labelledBy="ausgangslage-title" space="loose">
        <SectionHeader id="ausgangslage-title" kicker="Ausgangslage" title={page.problem.title} text={page.problem.text} split />
        <ul className="mt-14 grid gap-x-10 border-t border-hairline md:grid-cols-2">
          {page.problem.points.map((point) => (
            <li key={point} className="flex gap-3 border-b border-hairline py-4 text-graphite">
              <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue" />
              {point}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="canvas" labelledBy="leistung-title" space="loose">
        <SectionHeader id="leistung-title" kicker="Was wir übernehmen" title={page.work.title} text={page.work.text} split />
        <Steps steps={page.work.items} ordered={false} cols={3} className="mt-14" />
      </Section>

      <Section labelledBy="ergebnis-title" space="loose">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-5">
            <SectionHeader id="ergebnis-title" kicker="Was Sie erhalten" title={page.results.title} text={page.results.text} />
          </div>
          <dl className="border-b border-hairline lg:col-span-7">
            {page.results.items.map((item) => (
              <div key={item.title} className="grid gap-1 border-t border-hairline py-5 sm:grid-cols-[13rem_1fr] sm:gap-x-8">
                <dt className="font-semibold leading-snug text-graphite">{item.title}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="ablauf" tone="canvas" labelledBy="ablauf-title" space="loose" className="scroll-mt-16">
        <SectionHeader id="ablauf-title" kicker="Ablauf" title={page.process.title} text={page.process.text} split />
        <Steps steps={page.process.steps} cols={page.process.steps.length === 5 ? 5 : 4} className="mt-14" />
      </Section>

      <Section labelledBy="mehr-title" space="loose">
        <SectionHeader id="mehr-title" kicker="Vertiefen" title={`Mehr zu ${service.name}`} />
        {articles.length ? (
          <ul className={cn("mt-12 grid gap-4 md:grid-cols-2", articles.length > 2 && "lg:grid-cols-3")}>
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} />
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-14">
          <h3 className="text-[1.0625rem] font-semibold text-graphite">Weitere Leistungen</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {others.map((s) => (
              <li
                key={s.slug}
                className={cn(
                  "group relative flex items-center gap-4 rounded-2xl border border-hairline bg-white p-5 transition-colors duration-200 hover:border-blue/50",
                  cardFocus,
                )}
              >
                <ServiceIcon slug={s.slug} className="size-8 shrink-0" />
                <Link
                  href={serviceHref(s.slug)}
                  className="min-w-0 flex-1 text-balance font-semibold leading-snug text-graphite after:absolute after:inset-0 after:rounded-2xl"
                >
                  {s.name}
                </Link>
                <ChevronRight aria-hidden strokeWidth={2} className="size-5 shrink-0 text-blue" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand title={page.cta.title} text={page.cta.text} subject={subject} service={service.slug} />
      <JsonLd data={serviceJsonLd(service, path)} />
    </>
  );
}
