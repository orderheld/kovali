import Link from "next/link";
import { ButtonChevron } from "@/components/ui/button";
import { Tile } from "@/components/ui/tile";
import { articleHref } from "@/content/insights";
import type { PublishedArticle } from "@/content/types";
import { cardFocus, cn, formatDate } from "@/lib/utils";

/** Date and reading time of an article: "22. Dezember 2026 · 8 Min. Lesezeit". */
export function ArticleMeta({ article, className }: { article: PublishedArticle; className?: string }) {
  return (
    <p className={cn("text-[0.875rem] text-muted", className)}>
      <time dateTime={article.publishedAt} className="whitespace-nowrap">
        {formatDate(article.publishedAt)}
      </time>
      <span aria-hidden> · </span>
      <span className="whitespace-nowrap">{article.readingMinutes} Min. Lesezeit</span>
    </p>
  );
}

/**
 * Article tile without an image (v5). `large`: category, a big title, the excerpt and the meta
 * line; otherwise category, a smaller title and meta (with `excerpt`, also the excerpt). The
 * whole tile is the link (through the title).
 */
export function ArticleTile({
  article,
  large = false,
  wide = false,
  excerpt = large,
  tone = "white",
  headingLevel = "h3",
  delay,
  className,
}: {
  article: PublishedArticle;
  large?: boolean;
  /** Large, across the full width: title on the left, excerpt and meta on the right (from lg). */
  wide?: boolean;
  /** Show the excerpt; on by default for large tiles. */
  excerpt?: boolean;
  tone?: "white" | "canvas";
  headingLevel?: "h2" | "h3";
  delay?: number;
  className?: string;
}) {
  const Heading = headingLevel;
  const heading = (
    <Heading className={cn("mt-3 text-graphite", large || wide ? "text-h3 lg:max-w-[30rem]" : "text-h4 font-semibold")}>
      <Link href={articleHref(article.slug)} className="after:absolute after:inset-0 after:rounded-[inherit] group-hover:text-blue">
        {article.title}
      </Link>
    </Heading>
  );
  const footer = (
    <div className="mt-auto flex items-end justify-between gap-4 pt-8">
      <ArticleMeta article={article} />
      <span
        aria-hidden
        className={cn(
          "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-blue transition-colors group-hover:bg-blue group-hover:text-white",
          tone === "white" ? "bg-canvas" : "bg-white",
        )}
      >
        <ButtonChevron className="ml-0 size-4" />
      </span>
    </div>
  );
  const category = <p className="text-[0.875rem] font-semibold text-muted">{article.category}</p>;

  return (
    <Tile
      as="article"
      tone={tone}
      delay={delay}
      className={cn(
        "group flex h-full flex-col transition-transform duration-500 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
        wide && "lg:grid lg:grid-cols-12 lg:gap-x-12",
        cardFocus,
        className,
      )}
    >
      {wide ? (
        <>
          <div className="lg:col-span-6">
            {category}
            {heading}
          </div>
          <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:pt-8">
            <p className="mt-4 text-muted lg:mt-0">{article.excerpt}</p>
            {footer}
          </div>
        </>
      ) : (
        <>
          {category}
          {heading}
          {excerpt ? <p className={cn("mt-4 max-w-[34rem] text-muted", !large && "text-[0.9375rem]")}>{article.excerpt}</p> : null}
          {footer}
        </>
      )}
    </Tile>
  );
}
