import Link from "next/link";
import { ButtonChevron } from "@/components/ui/button";
import { articleHref } from "@/content/insights";
import type { PublishedArticle } from "@/content/types";
import { cardFocus, cn, formatDate } from "@/lib/utils";

/**
 * Article teaser on an outlined white card, without an image: category, title, excerpt, then date
 * and reading time. The whole card is the link.
 */
export function ArticleCard({
  article,
  headingLevel = "h3",
}: {
  article: PublishedArticle;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-hairline bg-white p-7 transition-colors duration-200 hover:border-blue/50 sm:p-8",
        cardFocus,
      )}
    >
      <p className="text-[0.875rem] font-semibold text-blue">{article.category}</p>
      <Heading className="mt-3 text-h3 text-graphite">
        <Link href={articleHref(article.slug)} className="transition-colors after:absolute after:inset-0 after:rounded-2xl group-hover:text-blue">
          {article.title}
        </Link>
      </Heading>
      <p className="mt-3 text-muted">{article.excerpt}</p>
      <p className="mt-auto flex items-center justify-between gap-4 pt-8 text-[0.875rem] text-muted">
        <span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          <span aria-hidden> · </span>
          {article.readingMinutes} Min. Lesezeit
        </span>
        <span aria-hidden className="text-blue">
          <ButtonChevron />
        </span>
      </p>
    </article>
  );
}
