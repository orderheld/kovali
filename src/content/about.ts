import { site } from "@/config/site";
import { listJoin } from "@/lib/utils";

/**
 * Copy of the company page "Über uns" (/unternehmen). It replaces the former pages
 * "Für Unternehmen", "Warum KOVALI" and "Branchen" (redesign 2026-11, Ferhat Demir: clean,
 * reduced, targeted). The forms of engagement moved to /zusammenarbeit in December 2026
 * (src/content/collaboration.ts). The team is named by roles only; the only person named is Ferhat Demir
 * as Geschäftsführer. No prices, no team size, no team certificates. The brand comes only
 * from `site.brand`.
 */
export const about = {
  meta: {
    title: "Über uns – Team, Arbeitsweise und Zusammenarbeit",
    description: `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Lernen Sie unser Team, unsere Arbeitsweise und die Formen der Zusammenarbeit kennen.`,
  },

  banner: {
    title: "Über uns",
    lead: "Ein Beratungsunternehmen für IT-Projekte in der Schweiz, mit Analyse und Test in einem Team.",
  },

  intro: {
    kicker: "Unternehmen",
    title: "Wer wir sind",
    paragraphs: [
      `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Wir übernehmen Requirements Engineering, Business Analysis, Testmanagement, Test Engineering und fachliches Application Management. Wir arbeiten vor Ort, remote oder hybrid in der ganzen Schweiz.`,
      `Wir arbeiten direkt für Unternehmen und öffentliche Organisationen. Für Beratungen und IT-Dienstleister arbeiten wir als Subunternehmen in deren Kundenmandat. Unsere Arbeitssprachen sind ${listJoin(site.languages)}.`,
    ],
    /** Label of the name meaning below the paragraphs; shown only while `site.nameMeaning` is set. */
    nameMeaningLabel: "Wofür unser Name steht",
  },

  /** Roles only, never names, no numbers. Ferhat Demir has his own block below. Icons are chosen in the page. */
  team: {
    kicker: "Team",
    title: "Unser Team",
    text: "Analyse und Test liegen bei uns in einem Team. Wer im Mandat arbeitet, steht mit Namen in der Offerte.",
    roles: [
      {
        id: "business-analysts",
        title: "Business Analysts und Requirements Engineers",
        text: "Business Analysts und Requirements Engineers klären mit Ihren Fachbereichen, was die Software leisten muss. Daraus entstehen die Anforderungen, mit denen Entwicklung und Test arbeiten.",
      },
      {
        id: "test-manager",
        title: "Test Manager",
        text: "Test Manager legen fest, was wann getestet wird, und führen den Fehlerprozess bis zur Abnahme.",
      },
      {
        id: "test-engineers",
        title: "Test Engineers",
        text: "Test Engineers leiten Testfälle aus den Anforderungen ab und führen sie durch. Jeder gefundene Fehler lässt sich anhand ihres Berichts nachstellen.",
      },
    ],
  },

  approach: {
    kicker: "Arbeitsweise",
    title: "Wie wir arbeiten",
    steps: [
      {
        title: "Klären",
        text: "Wir klären die Anforderungen mit Ihren Fachbereichen und legen die Akzeptanzkriterien fest, bevor programmiert wird.",
      },
      {
        title: "Priorisieren",
        text: "Wir wägen Nutzen und Aufwand ab und legen mit Ihnen die Reihenfolge im Backlog fest.",
      },
      {
        title: "Prüfen",
        text: "Wir testen gegen die Akzeptanzkriterien und begleiten die Tests bis zur Abnahme.",
      },
      {
        title: "Übergeben",
        text: "Wir übergeben Unterlagen, Anforderungs- und Teststand und offene Punkte so, dass Ihr Team ohne uns weiterarbeiten kann.",
      },
    ],
  },

  /** Short pointer to /zusammenarbeit. */
  collaboration: {
    kicker: "Zusammenarbeit",
    title: "Direkt oder als Subunternehmen",
    text: "Unternehmen und öffentliche Organisationen beauftragen uns direkt. Beratungen und IT-Dienstleister holen uns als Subunternehmen in ihr Kundenmandat.",
    link: { label: "Mandatsformen und Ablauf", href: "/zusammenarbeit" },
  },

  contact: {
    kicker: "Geschäftsführung",
    /**
     * Sectors from Ferhat Demir's own practice, at sector level only (no employers, projects or
     * periods), always attributed to him. Shown on the site until PR #20 (2026-11) as
     * "Branchen aus der Praxis von Ferhat Demir".
     */
    sectors: ["Öffentliche Verwaltung", "Logistik und Transport", "Detailhandel und Zahlungsverkehr"],
    /** Id of the H2, the anchor of the Person JSON-LD (/unternehmen#ferhat-demir). */
    headingId: "ferhat-demir",
  },
} as const;
