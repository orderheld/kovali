import type { Service, ServiceSlug } from "./types";

/**
 * The three services, in the order shown everywhere (/leistungen, home tiles, contact form):
 * Business Analysis, Requirements Engineering, Testmanagement und Test Engineering
 * (Ferhat Demir, 17.12.2026: "business analyse, requirements engineering, test
 * management/engineering. das ist es"). Application Management is no longer offered.
 *
 * Since 17.12.2026 the content follows the scope of montevia-solutions.ch ("wirklich
 * beschränken auf das was montevia macht"): one services page with a short intro and the
 * tasks per service, no service pages, no FAQ, no methods panel. The old service URLs
 * redirect to their section on /leistungen (next.config.ts).
 * No tool names as claims (Ferhat Demir, 17.12.2026: "keine Unwahrheiten wie Tools").
 */
export const services: Service[] = [
  {
    slug: "business-analysis",
    name: "Business Analysis",
    summary: "Wir analysieren Ziele und Abläufe mit Ihren Fachbereichen und erarbeiten das Fachkonzept.",
    intro:
      "Business Analysis klärt, welches Problem ein Vorhaben lösen soll und welche Lösung den grössten Nutzen bringt. Wir erheben mit Ihren Fachbereichen die heutigen Abläufe und beschreiben den Soll-Zustand.",
    tasks: [
      "Analyse geschäftlicher Anforderungen",
      "Stakeholder-Analyse und Workshops",
      "Geschäftsprozess\u00ADanalyse und Modellierung in BPMN",
      "Ist-/Soll-Analysen",
      "Fachkonzepte und Bewertung von Lösungsvarianten",
      "Koordination zwischen Fachbereichen und IT",
    ],
  },
  {
    slug: "requirements-engineering",
    name: "Requirements Engineering",
    summary: "Wir schreiben prüfbare Anforderungen, mit denen Entwicklung und Test arbeiten können.",
    intro:
      "Requirements Engineering beschreibt in prüfbaren Anforderungen, was eine Software leisten muss. Wir erheben die Anforderungen, stimmen sie mit allen Beteiligten ab und halten sie bis zum Projektende aktuell.",
    tasks: [
      "Anforderungserhebung in Interviews und Workshops",
      "User Stories, Epics und Akzeptanzkriterien",
      "Funktionale und nichtfunktionale Anforderungen",
      "Use Cases und Schnittstellen\u00ADanforderungen",
      "Requirements Management und Change Requests",
      "Nachverfolgbarkeit bis zum Testfall",
    ],
  },
  {
    slug: "test-management",
    name: "Testmanagement und Test Engineering",
    summary: "Wir planen und steuern die Tests, leiten Testfälle aus den Anforderungen ab und begleiten die Abnahme.",
    intro:
      "Testmanagement legt fest, was vor einem Release getestet wird. Test Engineering leitet die Testfälle aus den Anforderungen ab und führt sie durch. Wir übernehmen beides oder einen Teil davon.",
    tasks: [
      "Testkonzept und Teststrategie",
      "Testplanung und Testkoordination",
      "Testfallanalyse und Testfalldesign",
      "System-, Integrations- und Regressionstests",
      "Fachliche Abnahmetests",
      "Defect Management und Testreporting",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Each service is a section of /leistungen; its slug is the anchor. */
export function serviceHref(slug: ServiceSlug): string {
  return `/leistungen#${slug}`;
}
