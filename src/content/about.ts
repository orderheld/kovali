import { site } from "@/config/site";
import { listJoin } from "@/lib/utils";

/**
 * Copy of the company page "Über uns" (/unternehmen). Short since 24.12.2026 (Ferhat Demir:
 * "reduziere inhalte", "nicht zu sehr auf rollen eingehen"): who we are with the meaning of the
 * name, how we work in four short steps, the contact person with photo, name and title, the
 * closing band. The former page /zusammenarbeit redirects here; its one essential point (direct
 * or as a subcontractor, no staff leasing) is in the intro. The only person named is Ferhat
 * Demir as Geschäftsführer. No prices, no team size. The brand comes only from `site.brand`.
 */
export const about = {
  meta: {
    title: "Über uns: Beratung für IT-Projekte in der Schweiz",
    description: `${site.brand} ist ein Beratungsunternehmen für IT-Projekte in der Schweiz. Wer wir sind, wie wir arbeiten und wer Ihr Ansprechpartner ist.`,
  },

  banner: {
    title: "Über uns",
    lead: "Ein Beratungsunternehmen für IT\u2011Projekte in der Schweiz.",
  },

  intro: {
    title: "Wer wir sind",
    paragraphs: [
      `${site.brand} übernimmt in IT\u2011Projekten die Business Analyse, das Requirements Engineering und den Test. Bei uns arbeiten Business Analysts, Test\u00A0Manager und Test\u00A0Engineers.`,
      "Unternehmen und öffentliche Organisationen können uns direkt beauftragen. Für Beratungen und IT\u2011Dienstleister arbeiten wir als Subunternehmen. Personalverleih und Stellenvermittlung bieten wir nicht an.",
      `Wir arbeiten vor Ort, remote oder hybrid, auf ${listJoin(site.languages)}.`,
    ],
    /** Heading of the name meaning below the paragraphs; shown only while `site.nameMeaning` is set. */
    nameMeaningLabel: "Wofür unser Name steht",
  },

  approach: {
    title: "Wie wir arbeiten",
    steps: [
      { title: "Klären", text: "Wir klären Anforderungen und Akzeptanzkriterien mit Ihren Fachbereichen." },
      { title: "Priorisieren", text: "Wir legen mit Ihnen fest, was zuerst umgesetzt wird." },
      { title: "Prüfen", text: "Wir testen gegen die vereinbarten Kriterien, bis zur Abnahme." },
      { title: "Übergeben", text: "Unterlagen, Teststand und offene Punkte gehen an Ihr Team." },
    ],
  },

  contact: {
    title: "Ihr Ansprechpartner",
    /** Id of the person block (photo, name, title), the anchor of the Person JSON-LD (/unternehmen#ferhat-demir). */
    headingId: "ferhat-demir",
  },
} as const;
