/**
 * Content types. All copy lives in src/content and is rendered by components;
 * inline links use the form [Label](/pfad) inside text strings.
 */

export type ServiceSlug =
  /** Requirements Engineering & Business Analysis (one service; /leistungen/requirements-engineering redirects here). */
  | "business-analysis"
  | "application-management"
  | "test-management"
  | "test-engineering";

export interface FaqItem {
  question: string;
  answer: string;
}

/** One step of a numbered sequence (way of working, process). */
export interface Step {
  title: string;
  text: string;
}

/** The phases of an IT project as shown in the service map, in project order. */
export type ProjectPhase = "analyse" | "umsetzung" | "test" | "betrieb";

export interface Service {
  slug: ServiceSlug;
  /** Visible name of the discipline, e.g. "Testmanagement" (one word in visible copy). */
  name: string;
  /** Short line for lists and navigation: when the discipline helps and what we do. */
  summary: string;
  /** A few words for the services menu in the header, e.g. "Tests planen und steuern". */
  teaser: string;
  /** First and last project phase in which the discipline has its focus (service map). */
  focus: readonly [ProjectPhase, ProjectPhase];
  /** "Auf einen Blick" panel of the discipline page: the role in the project and the methods. */
  role: string;
  methods: string;
  /** How we proceed in this discipline: four numbered steps. */
  approach: readonly Step[];
  /** H1 of the discipline page, in the page header (SEO phrasing, keep stable). */
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Main keyword this page is optimised for (see concept, keyword mapping). */
  keyword: string;
  /** Intro paragraph of the discipline page. */
  intro: string;
  /** H2 of the task list, hand-written per discipline (no template strings). */
  tasksTitle: string;
  /** At most ten, most important first: /leistungen lists the first six. */
  tasks: string[];
  /** Listed under "Ergebnisse" on the discipline page. */
  deliverables: string[];
  /** H2 of the FAQ section, hand-written per discipline. */
  faqTitle: string;
  /** Discipline-specific questions (visible FAQ and FAQPage JSON-LD). */
  faq: FaqItem[];
  /** H2 of the closing call to action, hand-written per discipline. */
  ctaTitle: string;
  /** Label of the contextual call to action. */
  cta: string;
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
