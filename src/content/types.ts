/**
 * Content types. All copy lives in src/content and is rendered by components;
 * inline links use the form [Label](/pfad) inside text strings.
 */

export type ServiceSlug =
  /** Each slug is the path of the service page (/leistungen/business-analysis) and the anchor of its row on /leistungen. */
  | "business-analysis"
  | "requirements-engineering"
  /** Testmanagement und Test Engineering (one service since 2026-12). */
  | "test-management";

/** One step of a numbered sequence (way of working). */
export interface Step {
  title: string;
  text: string;
}

/** A titled item with a short text: a task we take on or a result the client receives. */
export interface TitledText {
  title: string;
  text: string;
}

/**
 * The page of a service (/leistungen/<slug>, since 22.12.2026 again: Ferhat Demir wants one
 * strong page per service for Google). Short since 24.12.2026: typical situations, what we do,
 * what the client receives, related articles.
 */
export interface ServicePage {
  /** <title> without the " | <site.brand>" suffix; at most about 50 characters. */
  metaTitle: string;
  /** Meta description, 140 to 160 characters. */
  metaDescription: string;
  /** H1 of the page. */
  title: string;
  /** Lead below the H1: two sentences at most. */
  lead: string;
  /** Typical situations in which the service helps, one sentence each (four). */
  problem: { title: string; points: string[] };
  /** What we do (the tasks, with one sentence each). */
  work: { title: string; items: TitledText[] };
  /** What the client receives: the names of the documents. */
  results: { title: string; items: string[] };
  /** Slugs of the articles that go deeper, shown on the page. */
  articles: string[];
  /** Heading of the closing band; the e-mail subject names the service. */
  cta: { title: string };
}

/**
 * One service: a tile on the home page, a row on /leistungen and its own page. The three
 * services are Business Analysis, Requirements Engineering, Testmanagement und Test Engineering.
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
  /** Its own page at /leistungen/<slug>. */
  page: ServicePage;
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | {
      type: "table";
      caption: string;
      head: string[];
      rows: string[][];
      /** Column widths from 640 px (e.g. ["26%", "48%", "26%"]); the browser decides without them. */
      widths?: string[];
    };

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
