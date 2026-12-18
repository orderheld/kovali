/**
 * Content types. All copy lives in src/content and is rendered by components;
 * inline links use the form [Label](/pfad) inside text strings.
 */

export type ServiceSlug =
  /** Each slug is the anchor of its section on /leistungen (/leistungen#business-analysis). */
  | "business-analysis"
  | "requirements-engineering"
  /** Testmanagement und Test Engineering (one service since 2026-12). */
  | "test-management";

/** One step of a numbered sequence (way of working). */
export interface Step {
  title: string;
  text: string;
}

/**
 * One service as shown on /leistungen (name on the left, intro and tasks on the right) and as a
 * tile on the home page. Since 17.12.2026 the services have no pages of their own (structure
 * like Montevia: one services page, no FAQ, no methods panel).
 */
export interface Service {
  slug: ServiceSlug;
  /** Visible name of the service, e.g. "Business Analysis". */
  name: string;
  /** One sentence for the tile on the home page and the Service JSON-LD. */
  summary: string;
  /** Intro on /leistungen: what the discipline does and what we do, two or three sentences. */
  intro: string;
  /** The tasks we take on, listed on /leistungen. Six at most. */
  tasks: string[];
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export interface Article {
  slug: string;
  title: string;
  /** <title> without the " | <site.brand>" suffix, max. ~55 characters. */
  metaTitle: string;
  /** Meta description, 140–160 characters. */
  description: string;
  keyword: string;
  category: string;
  /** ISO date, e.g. "2026-10-13". */
  publishedAt: string;
  updatedAt?: string;
  excerpt: string;
  relatedServices: ServiceSlug[];
  blocks: ArticleBlock[];
}

/** Article as listed and rendered: the reading time is computed from `blocks` (insights/index.ts). */
export interface PublishedArticle extends Article {
  readingMinutes: number;
}
