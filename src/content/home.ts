import { responseClause, site } from "@/config/site";
import { listJoin } from "@/lib/utils";
import { certifications } from "./company";

/**
 * Copy for the home page (structure v4, Ferhat Demir 17.12.2026: structure of an established
 * consultancy, no use-case title images; design v3 26.11.2026: calm, plain, to the point, with
 * the focus on Requirements Engineering, Business Analysis and Testmanagement and the tools of
 * the trade). No prices on the site (Ferhat Demir, 14.10.2026). The team is named by roles
 * only, never by person.
 */
export const home = {
  meta: {
    title: `${site.brand} | Requirements Engineering und Test in der Schweiz`,
    description: `IT Consulting in der Schweiz: ${site.brand} übernimmt Requirements Engineering, Business Analysis, Testmanagement und Test Engineering in IT-Projekten.`,
  },
  hero: {
    kicker: "IT Consulting in der Schweiz",
    /** H1 of the hero. */
    title: "Requirements Engineering und Test für Ihre IT\u2011Projekte",
    lead: "Wir klären mit Ihren Fachbereichen, was eine Software leisten muss, schreiben prüfbare Anforderungen und testen vor dem Go-live, ob sie erfüllt sind.",
    primary: { label: "Projekt besprechen", href: "/kontakt" },
    secondary: { label: "Leistungen ansehen", href: "/leistungen" },
  },
  /**
   * "Auf einen Blick" panel next to the hero: plain facts instead of a picture (Ferhat Demir,
   * 17.12.2026: no use-case title images). The certificates are his own and labelled as such.
   */
  facts: {
    title: "Auf einen Blick",
    items: [
      { label: "Schwerpunkte", value: "Requirements Engineering, Business Analysis, Testmanagement" },
      { label: "Einsatz", value: "Vor Ort, remote oder hybrid in der ganzen Schweiz" },
      { label: "Sprachen", value: listJoin(site.languages) },
      { label: "Beauftragung", value: "Direktmandat oder als Subunternehmen im Kundenmandat" },
      { label: "Zertifikate des Geschäftsführers", value: certifications.map((c) => c.short).join(", ") },
    ],
  },
  services: {
    kicker: "Leistungen",
    title: "Was wir in Ihrem Projekt übernehmen",
    text: "Sie beauftragen eine einzelne Leistung oder mehrere im selben Mandat.",
    link: { label: "Alle Leistungen", href: "/leistungen" },
  },
  /** The service map: which service has its focus in which project phase. */
  map: {
    kicker: "Leistungsmodell",
    title: "Von der Anforderung bis in den Betrieb",
    text: "Wir übernehmen eine einzelne Phase oder begleiten Ihr Vorhaben durchgehend. Analyse und Test liegen bei uns im selben Team.",
  },
  /** Three strengths. */
  strengths: {
    kicker: "Grundsätze",
    title: "Worauf Sie sich verlassen können",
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
  collaboration: {
    kicker: "Zusammenarbeit",
    title: "Direkt oder über Ihren Dienstleister",
    text: "Unternehmen und öffentliche Organisationen beauftragen uns direkt. Beratungen und IT-Dienstleister holen uns als Subunternehmen in ihr Kundenmandat.",
    link: { label: "Ablauf und Rahmenbedingungen", href: "/zusammenarbeit" },
  },
  tools: {
    kicker: "Werkzeuge",
    title: "Wir arbeiten in den Werkzeugen Ihres Projekts",
    text: "Anforderungen, Modelle und Tests führen wir dort, wo Ihr Team bereits arbeitet. Eine Auswahl:",
  },
  team: {
    link: { label: "Mehr über uns", href: "/unternehmen" },
  },
  insights: {
    kicker: "Insights",
    title: "Fachartikel",
    text: "Was Business Analysis und Requirements Engineering leisten und wann sich externe Unterstützung lohnt.",
    link: { label: "Alle Artikel", href: "/insights" },
  },
} as const;

/**
 * Default closing call to action of `CtaBand` (home and every page without its own copy).
 * The response time appears only once `site.offer.responseWorkingDays` is confirmed.
 */
export const contactCta = {
  title: "Sprechen wir über Ihr Vorhaben",
  text: `Beschreiben Sie kurz Aufgabe, Zeitraum und Pensum. Sie erhalten eine erste Einschätzung${responseClause()}.`,
  primary: { label: "Kontakt aufnehmen", href: "/kontakt" },
} as const;
