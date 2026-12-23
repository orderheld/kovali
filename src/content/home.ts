import { responseClause, site } from "@/config/site";
import { keepTogether } from "@/lib/utils";

/**
 * Copy of the home page (v5, 23.12.2026, Ferhat Demir: "komplett neu, auf dem Designniveau von
 * apple.com"). One statement per section: a short heading and one or two sentences. Order: what
 * KOVALI does, the three services, how we work, what the client receives, about KOVALI, articles,
 * contact. No prices, no tools, no figures, no clients; the team is named by roles only. The
 * example graphics carry the «Beispiel» badge (src/components/graphics).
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
  services: {
    title: "Was wir in Ihrem Projekt übernehmen",
    text: "Eine Leistung oder alle drei im selben Mandat. Direkt für Ihr Unternehmen oder als Subunternehmen für Beratungen und IT\u2011Dienstleister.",
    link: { label: "Alle Leistungen", href: "/leistungen" },
  },
  approach: {
    title: "So gehen wir vor",
    text: "Von der Klärung bis zur Übergabe in vier Schritten.",
  },
  deliverables: {
    title: "Was Sie konkret bekommen",
    text: "Unterlagen, mit denen Ihr Team auch ohne uns weiterarbeiten kann. Sie gehören Ihnen.",
    concept: {
      title: "Fachkonzept",
      text: "Abläufe, Regeln, Daten und Rollen aus fachlicher Sicht. Die Grundlage für Lösungsentscheid, Ausschreibung oder Entwicklung.",
    },
    requirements: {
      title: "Prüfbare Anforderungen",
      text: "User Stories mit Akzeptanzkriterien oder ein Lastenheft. Entwicklung, Test und Fachbereich verstehen sie auf dieselbe Weise.",
    },
    testing: {
      title: "Testkonzept und Abnahmebericht",
      text: "Was getestet wird, welche Fehler offen sind und ob die Software für den Go\u2011live bereit ist.",
    },
    trace: {
      title: "Nachverfolgbarkeit",
      text: "Zu jeder Anforderung sehen Sie den Testfall und sein Ergebnis.",
    },
  },
  about: {
    title: "Analyse und Test in einem Team",
    text: `${site.brand} ist ein Beratungsunternehmen für IT\u2011Projekte in der Schweiz. Bei uns arbeiten Business Analysts, Test\u00A0Manager und Test\u00A0Engineers zusammen.`,
    contact: `Ihr Ansprechpartner ist ${keepTogether(site.contact.person)}, ${site.contact.title}.`,
    link: { label: "Mehr über uns", href: "/unternehmen" },
  },
  insights: {
    title: "Fachartikel",
    text: "Grundlagen und Praxis zu Analyse, Anforderungen und Test.",
    link: { label: "Alle Artikel", href: "/insights" },
  },
} as const;

/**
 * Default closing call to action of `CtaBand` (home and every page without its own copy). It
 * leads to the contact form, or straight to an e-mail while the form is switched off. The
 * response time appears only once `site.offer.responseWorkingDays` is confirmed.
 */
export const contactCta = {
  title: "Erzählen Sie uns von Ihrem Vorhaben",
  text: `${keepTogether(site.contact.person)} liest jede Anfrage selbst und meldet sich mit einer ersten Einschätzung${responseClause()}.`,
} as const;
