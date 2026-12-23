import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { Section } from "@/components/ui/section";
import { span, TileGrid } from "@/components/ui/tile";
import { articles } from "@/content/insights";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Fachartikel: Business Analyse, Anforderungen, Test",
  description:
    "Fachartikel für IT-Projekte: Business Analyse, Fachkonzept, Akzeptanzkriterien, Testkonzept und wann sich externe Business Analysts oder Testmanager lohnen.",
  path: "/insights",
});

const crumbs = [
  { name: "Start", path: "/" },
  { name: "Fachartikel", path: "/insights", jsonLdName: "Insights" },
];

/** Spans after the newest article: pairs of a larger and a smaller tile, alternating sides. */
const pairSpans = [
  [span[7], span[5]],
  [span[5], span[7]],
];

/**
 * Article overview (v5): the page header, the newest article as a wide tile, then the others in
 * pairs of a wider and a narrower tile, so no row shows equal cards. All of them share one title
 * size, so the size says nothing about an article's weight.
 */
export default function InsightsPage() {
  const [featured, ...rest] = articles;

  return (
    <>
      <PageBanner title="Fachartikel" lead="Grundlagen und Praxis zu Business Analyse, Requirements Engineering und Test in IT-Projekten." />

      <Section space="tight" className="pt-0 md:pt-0">
        <TileGrid as="ul">
          {featured ? (
            <li className="lg:col-span-12">
              <ArticleTile article={featured} wide tone="canvas" headingLevel="h2" className="lg:min-h-[20rem] lg:p-14" />
            </li>
          ) : null}
          {rest.map((a, i) => {
            const row = Math.floor(i / 2) % 2;
            const isLast = i === rest.length - 1 && i % 2 === 0;
            return (
              <li key={a.slug} className={cn(isLast ? span[12] : pairSpans[row][i % 2])}>
                <ArticleTile article={a} tone="canvas" headingLevel="h2" large delay={(i % 2) * 0.08} />
              </li>
            );
          })}
        </TileGrid>
      </Section>

      <CtaBand />
      <Breadcrumbs crumbs={crumbs} />
    </>
  );
}
