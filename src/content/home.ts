import { site } from "@/config/site";
import { keepTogether } from "@/lib/utils";

/**
 * Copy of the home page. Since 24.12.2026 its structure and scope follow the brief Ferhat Demir
 * gave ("reduziere inhalte", "nicht zu sehr auf rollen eingehen"), in our own words and look:
 * what KOVALI does with the main button, a short intro, three principles, the three services,
 * two articles, the closing band. Since 25.12.2026 plain and on the client's level (Ferhat
 * Demir: no "Schwachsinn wie Anforderungen und User Stories" on the home page, no "billiger
 * Spruch" as the headline): no example graphics, no method jargon, no slogans. No prices, no
 * tools, no figures, no clients.
 */
export const home = {
  meta: {
    title: `Business Analyse, Requirements Engineering, Test | ${site.brand}`,
    description: "Business Analyse, Requirements Engineering und Testmanagement für IT-Projekte in der Schweiz. Für Unternehmen, öffentliche Organisationen und IT-Dienstleister.",
  },
  hero: {
    /** H1: what KOVALI is, plainly; the lead names the three services and who they are for. */
    title: "Beratung für IT\u2011Projekte",
    lead: "Business Analyse, Requirements Engineering und Testmanagement für Unternehmen und öffentliche Organisationen in der Schweiz.",
    primary: { label: "Anfrage senden" },
    secondary: { label: "Leistungen ansehen", href: "/leistungen" },
  },
  intro: {
    title: `Über ${site.brand}`,
    text: `${site.brand} unterstützt IT\u2011Projekte in der ganzen Schweiz, vor Ort, remote oder hybrid. Unternehmen und öffentliche Organisationen können uns direkt beauftragen. Für Beratungen und IT\u2011Dienstleister arbeiten wir als Subunternehmen.`,
  },
  principles: {
    title: "Unsere Grundsätze",
    items: [
      { title: "Ein Ansprechpartner", text: `${keepTogether(site.contact.person)} begleitet Ihr Vorhaben vom ersten Gespräch bis zur Übergabe.` },
      { title: "Sie entscheiden", text: "Wir legen Varianten mit einer begründeten Empfehlung vor. Die Entscheidung treffen Sie." },
      { title: "Ihre Unterlagen", text: "Konzepte und Testergebnisse gehören Ihnen. Ihr Team arbeitet damit weiter." },
    ],
    link: { label: "Mehr über uns", href: "/unternehmen" },
  },
  services: {
    title: "Unsere Leistungen",
    link: { label: "Alle Leistungen", href: "/leistungen" },
  },
  insights: {
    title: "Fachartikel",
    text: "Grundlagen und Praxis aus IT\u2011Projekten.",
    link: { label: "Alle Fachartikel", href: "/insights" },
    /** The two articles on the home page: the business concept and the test concept. */
    featured: ["fachkonzept-it-projekt", "testkonzept-erstellen"],
  },
} as const;

/**
 * Default heading of the closing band (`CtaBand`) on every page without its own. It leads to the
 * contact form, or straight to an e-mail while the form is switched off.
 */
export const contactCta = {
  title: "Erzählen Sie uns von Ihrem Vorhaben",
} as const;
