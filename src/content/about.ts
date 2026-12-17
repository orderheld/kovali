import { site } from "@/config/site";
import { listJoin } from "@/lib/utils";

/**
 * Copy of the company page "Über uns" (/unternehmen). Since 17.12.2026 its scope follows
 * montevia-solutions.ch (Ferhat Demir: "wirklich beschränken auf das was montevia macht"): who
 * we are with the meaning of the name, how we work in four steps, the contact person, the
 * closing band. The former page /zusammenarbeit redirects here; its one essential point (direct
 * or as a subcontractor, no staff leasing) is in the intro. The team is named by roles only;
 * the only person named is Ferhat Demir as Geschäftsführer. No prices, no team size, no team
 * certificates. The brand comes only from `site.brand`.
 */
export const about = {
  meta: {
    title: "Über uns – Beratung für IT-Projekte",
    description: `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Wer wir sind, wie wir arbeiten und wer Ihr Ansprechpartner ist.`,
  },

  banner: {
    title: "Über uns",
    lead: "Ein Beratungsunternehmen für IT-Projekte in der Schweiz, mit Analyse und Test in einem Team.",
  },

  intro: {
    kicker: "Unternehmen",
    title: "Wer wir sind",
    paragraphs: [
      `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Zum Team gehören Business Analysts, Requirements Engineers, Test Manager und Test Engineers. Wir arbeiten vor Ort, remote oder hybrid.`,
      `Unternehmen und öffentliche Organisationen beauftragen uns direkt. Für Beratungen und IT-Dienstleister arbeiten wir als Subunternehmen in deren Kundenmandat. Personalverleih und Stellenvermittlung bieten wir nicht an. Unsere Arbeitssprachen sind ${listJoin(site.languages)}.`,
    ],
    /** Label of the name meaning below the paragraphs; shown only while `site.nameMeaning` is set. */
    nameMeaningLabel: "Wofür unser Name steht",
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

  contact: {
    kicker: "Ihr Ansprechpartner",
    /** Shown below his name: who works in a mandate is named in the offer, never on the site. */
    text: "Er begleitet Ihr Vorhaben vom ersten Gespräch bis zur Übergabe. Wer im Mandat arbeitet, steht mit Namen in der Offerte.",
    /**
     * Sectors from Ferhat Demir's own practice, at sector level only (no employers, projects or
     * periods), always attributed to him.
     */
    sectors: ["Öffentliche Verwaltung", "Logistik und Transport", "Detailhandel und Zahlungsverkehr"],
    /** Id of the H2, the anchor of the Person JSON-LD (/unternehmen#ferhat-demir). */
    headingId: "ferhat-demir",
  },
} as const;
