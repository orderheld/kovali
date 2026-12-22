import { responseClause, site } from "@/config/site";

/**
 * Copy for the home page. Since 17.12.2026 its scope follows montevia-solutions.ch (Ferhat
 * Demir: "inhalte wie montevia aufbauen", "unnötige sachen raus"): hero, who we are with three
 * principles, the three services as tiles, the latest articles, the closing band. Structure
 * only, no copied text, KOVALI's own light design. No prices, no tools, no figures, no
 * use-case images. The team is named by roles only, never by person.
 */
export const home = {
  meta: {
    title: `Business Analyse, Requirements Engineering, Test | ${site.brand}`,
    description: "Business Analyse, Requirements Engineering und Testmanagement für IT-Projekte in der Schweiz. Für Unternehmen, öffentliche Organisationen und IT-Dienstleister.",
  },
  hero: {
    kicker: "IT-Consulting in der Schweiz",
    /** H1 of the hero. */
    title: "Analyse, Anforderungen und Test für Ihre IT\u2011Projekte",
    lead: "Wir klären mit Ihren Fachbereichen, was eine Software leisten muss, schreiben prüfbare Anforderungen und testen vor dem Go-live, ob sie erfüllt sind.",
    primary: { label: "Projekt besprechen", href: "/kontakt" },
    secondary: { label: "Leistungen ansehen", href: "/leistungen" },
  },
  /** Short introduction with three principles and the link to "Über uns". */
  intro: {
    kicker: "Über uns",
    title: "Wer wir sind",
    text: `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Wir arbeiten direkt für Unternehmen und öffentliche Organisationen oder als Subunternehmen von Beratungen und IT-Dienstleistern.`,
    link: { label: "Mehr über uns", href: "/unternehmen" },
    items: [
      {
        title: "Prüfbare Anforderungen",
        text: "Jede User Story bekommt Akzeptanzkriterien, bevor programmiert wird. Daran misst der Test später, ob sie erfüllt ist.",
      },
      {
        title: "Analyse und Test aus einer Hand",
        text: "Business Analysts und Testverantwortliche arbeiten im selben Team. Was im Fachkonzept steht, wird in der Abnahme geprüft.",
      },
      {
        title: "Eine feste Ansprechperson",
        text: "Vom ersten Gespräch bis zur Übergabe sprechen Sie mit derselben Person. Sie erklären Ihr Vorhaben nur einmal.",
      },
    ],
  },
  services: {
    kicker: "Leistungen",
    title: "Was wir in Ihrem Projekt übernehmen",
    link: { label: "Alle Leistungen", href: "/leistungen" },
  },
  insights: {
    kicker: "Insights",
    title: "Fachartikel",
    link: { label: "Alle Artikel", href: "/insights" },
  },
} as const;

/**
 * Default closing call to action of `CtaBand` (home and every page without its own copy). It
 * leads to the contact form, or straight to an e-mail while the form is switched off. The
 * response time appears only once `site.offer.responseWorkingDays` is confirmed.
 */
export const contactCta = {
  title: "Sprechen wir über Ihr Vorhaben",
  text: `Schreiben Sie uns, was ansteht: Aufgabe, Start, Dauer, Pensum und Ort. Sie erhalten eine erste Einschätzung${responseClause()}.`,
} as const;
