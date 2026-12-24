import { site } from "@/config/site";

/**
 * Copy of the home page. Since 24.12.2026 its structure and scope follow the brief Ferhat Demir
 * gave ("reduziere inhalte", "nicht zu sehr auf rollen eingehen"), in our own words and look:
 * what KOVALI does with the main button, a short intro, three principles, the three services,
 * two articles, the closing band. No prices, no tools, no figures, no clients. The example
 * graphics carry the «Beispiel» badge (src/components/graphics).
 */
export const home = {
  meta: {
    title: `Business Analyse, Requirements Engineering, Test | ${site.brand}`,
    description: "Business Analyse, Requirements Engineering und Testmanagement für IT-Projekte in der Schweiz. Für Unternehmen, öffentliche Organisationen und IT-Dienstleister.",
  },
  hero: {
    /** H1: in one sentence, what KOVALI does for companies. */
    title: "Wir klären, was Ihre Software leisten muss, und prüfen, ob sie es tut.",
    lead: "Business Analyse, Requirements Engineering und Test für IT\u2011Projekte in der Schweiz.",
    primary: { label: "Anfrage senden" },
    secondary: { label: "Leistungen ansehen", href: "/leistungen" },
  },
  intro: {
    title: "Analyse und Test in einem Team",
    text: "Wer die Anforderungen mit Ihnen erarbeitet hat, weiss auch, wie sie zu prüfen sind. Unternehmen und öffentliche Organisationen können uns direkt beauftragen. Für Beratungen und IT\u2011Dienstleister arbeiten wir als Subunternehmen.",
  },
  principles: {
    title: "Unsere Grundsätze",
    items: [
      { title: "Erst klären, dann bauen", text: "Ziele, Abläufe und Anforderungen sind geklärt, bevor entwickelt wird." },
      { title: "Prüfbar formuliert", text: "Jede Anforderung hat Kriterien, an denen der Test sie messen kann." },
      { title: "Ergebnisse, die bleiben", text: "Unterlagen und Teststand gehören Ihnen. Ihr Team arbeitet damit weiter." },
    ],
    link: { label: "Mehr über uns", href: "/unternehmen" },
  },
  services: {
    title: "Unsere Leistungen",
    link: { label: "Alle Leistungen", href: "/leistungen" },
  },
  insights: {
    title: "Fachartikel",
    text: "Grundlagen und Praxis zu Analyse, Anforderungen und Test.",
    link: { label: "Alle Fachartikel", href: "/insights" },
    /** The two articles on the home page: one on analysis, one on requirements and test. */
    featured: ["fachkonzept-it-projekt", "akzeptanzkriterien"],
  },
} as const;

/**
 * Default heading of the closing band (`CtaBand`) on every page without its own. It leads to the
 * contact form, or straight to an e-mail while the form is switched off.
 */
export const contactCta = {
  title: "Erzählen Sie uns von Ihrem Vorhaben",
} as const;
