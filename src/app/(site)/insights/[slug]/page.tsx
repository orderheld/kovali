import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article/article-body";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ArticleTile } from "@/components/sections/article-tiles";
import { CtaBand } from "@/components/sections/cta-band";
import { PageBanner } from "@/components/sections/page-banner";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonChevron, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { TileGrid } from "@/components/ui/tile";
import { articleHref, articles, getArticle } from "@/content/insights";
import { getService, serviceHref } from "@/content/services";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { cardFocus, cn, formatDate, keepTerms } from "@/lib/utils";

/**
 * Every article is prerendered from generateStaticParams. A navigation may wait for the page
 * instead of showing an empty fallback while `params` resolves.
 */
export const instant = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: articleHref(article.slug),
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

/**
 * Article page (v5): the header with category, title, excerpt and date; the text in a calm
 * reading column with a sticky table of contents beside it on large screens; the matching
 * services, further articles and the closing call to action.
 */
export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = articleHref(article.slug);
  const toc = article.blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
  const related = article.relatedServices.flatMap((s) => getService(s) ?? []);
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const crumbs = [
    { name: "Start", path: "/" },
    { name: "Fachartikel", path: "/insights", jsonLdName: "Insights" },
    { name: article.title, path },
  ];

  return (
    <>
      <article>
        <PageBanner
          kicker={article.category}
          title={article.title}
          size="title"
          lead={
            <>
              <p>{article.excerpt}</p>
              <p className="mt-8 flex flex-col gap-y-1 text-[0.9375rem] text-muted sm:flex-row sm:flex-wrap sm:gap-x-2">
                <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                {article.updatedAt ? (
                  <>
                    <span aria-hidden className="max-sm:hidden">·</span>
                    <span>
                      Aktualisiert am <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                    </span>
                  </>
                ) : null}
                <span aria-hidden className="max-sm:hidden">·</span>
                <span>{article.readingMinutes} Min. Lesezeit</span>
              </p>
            </>
          }
        />

        <Container>
          <div className="grid gap-12 border-t border-hairline pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-12 lg:gap-8">
            {toc.length > 1 ? (
              <nav aria-labelledby="toc-title" className="hidden self-start lg:sticky lg:top-24 lg:col-span-3 lg:block">
                <p id="toc-title" className="text-[0.875rem] font-semibold text-graphite">
                  Inhalt
                </p>
                <ol className="mt-3">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="block py-1.5 text-[0.875rem] leading-snug text-muted transition-colors hover:text-graphite">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="min-w-0 max-w-(--container-prose) lg:col-span-8 lg:col-start-5">
              <ArticleBody blocks={article.blocks} />

              {related.length ? (
                <aside aria-labelledby="passend-title" className="mt-16 border-t border-hairline pt-10">
                  <h2 id="passend-title" className="text-h4 font-semibold text-graphite">
                    Passende Leistungen
                  </h2>
                  <ul className="mt-5 grid gap-3">
                    {related.map((s) => (
                      <li
                        key={s.slug}
                        className={cn(
                          "group relative flex items-center justify-between gap-6 rounded-2xl bg-canvas px-6 py-5 transition-colors hover:bg-canvas-hover",
                          cardFocus,
                        )}
                      >
                        <Link
                          href={serviceHref(s.slug)}
                          className="min-w-0 text-balance text-[1.0625rem] font-semibold leading-snug text-graphite after:absolute after:inset-0 after:rounded-2xl"
                        >
                          {keepTerms(s.name)}
                        </Link>
                        <span
                          aria-hidden
                          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-blue transition-colors group-hover:bg-blue group-hover:text-white"
                        >
                          <ButtonChevron className="ml-0 size-4" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </aside>
              ) : null}
            </div>
          </div>
        </Container>
      </article>

      {more.length ? (
        <Section tone="canvas" labelledBy="weitere-title" space="loose">
          <SectionHeader
            id="weitere-title"
            title="Weitere Artikel"
            action={
              <ButtonLink href="/insights" variant="link">
                Alle Artikel
              </ButtonLink>
            }
          />
          <TileGrid className="mt-12 md:mt-16">
            <div className="lg:col-span-7">
              <ArticleTile article={more[0]} large />
            </div>
            {more.length > 1 ? (
              <div className="grid gap-3 md:gap-4 lg:col-span-5">
                {more.slice(1).map((a, i) => (
                  <ArticleTile key={a.slug} article={a} delay={0.08 * (i + 1)} />
                ))}
              </div>
            ) : null}
          </TileGrid>
        </Section>
      ) : null}

      <CtaBand />
      <Breadcrumbs crumbs={crumbs} />
      <JsonLd data={articleJsonLd(article, path)} />
    </>
  );
}
