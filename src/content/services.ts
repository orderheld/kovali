import type { Service, ServiceSlug } from "./types";

/**
 * The three services, in the order shown everywhere (/leistungen, home tiles, e-mail subjects):
 * Business Analysis, Requirements Engineering, Testmanagement und Test Engineering
 * (Ferhat Demir, 17.12.2026: "business analyse, requirements engineering, test
 * management/engineering. das ist es"). Application Management is no longer offered.
 *
 * Since 22.12.2026 each service has its own page again (/leistungen/<slug>, Ferhat Demir: one
 * strong page per service for Google). Since 24.12.2026 the pages are short (Ferhat Demir:
 * "reduziere inhalte", "nicht zu sehr auf rollen eingehen"): typical situations, what we do,
 * what the client receives, related articles. How a mandate runs is told once, on /unternehmen. Titles follow service terms
 * with hiring intent (research 22.12.2026, /mnt/project-files/kovali-seo/: "Business Analyse
 * Beratung Schweiz", "Requirements Engineering Beratung Schweiz", "Testmanagement Beratung
 * Schweiz"). Role words alone ("Business Analyst", "externer Testmanager") mostly lead to job
 * boards, so they appear in the text, not as the core of a title. No tool names as claims (Ferhat Demir, 17.12.2026:
 * "keine Unwahrheiten wie Tools"), no prices, no references.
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
    page: {
      metaTitle: "Business Analyse Beratung Schweiz für IT-Projekte",
      metaDescription:
        "Externe Business Analysts für Ihr IT-Projekt: Ist- und Soll-Analyse, Prozesse in BPMN, Fachkonzept und Lösungsvarianten. Direkt oder als Subunternehmen.",
      title: "Business Analyse für IT-Projekte",
      lead: "Wir klären mit Ihren Fachbereichen, welches Problem ein Vorhaben lösen soll, und beschreiben die Lösung im Fachkonzept.",
      problem: {
        title: "Was die IT bauen soll, ist noch offen",
        points: [
          "Fachbereiche und IT beschreiben dasselbe Vorhaben unterschiedlich.",
          "Für eine Ausschreibung, eine Evaluation oder einen Lösungsentscheid fehlt eine belastbare Grundlage.",
          "Ein laufendes Projekt stockt, weil Anforderungen offen oder umstritten sind.",
          "Mehrere Lösungen stehen im Raum, aber niemand hat sie vergleichbar bewertet.",
        ],
      },
      work: {
        title: "Wir analysieren, modellieren und beschreiben die Lösung",
        items: [
          {
            title: "Stakeholder-Analyse",
            text: "Wir klären, wer vom Vorhaben betroffen ist, wer entscheidet und wessen Wissen wir brauchen.",
          },
          {
            title: "Workshops und Interviews",
            text: "Wir erheben Ziele, Abläufe und Probleme direkt bei den Fachpersonen und halten die Ergebnisse fest.",
          },
          {
            title: "Ist-Analyse",
            text: "Wir beschreiben die heutigen Abläufe, Systeme und Schwachstellen, damit alle vom selben Stand ausgehen.",
          },
          {
            title: "Soll-Prozesse in BPMN",
            text: "Wir modellieren die künftigen Abläufe in BPMN und stimmen sie mit den Fachbereichen ab.",
          },
          {
            title: "Fachkonzept",
            text: "Wir beschreiben den Soll-Zustand aus fachlicher Sicht: Abläufe, Regeln, Daten, Rollen und Anforderungen.",
          },
          {
            title: "Lösungsvarianten",
            text: "Wir bewerten Varianten nach Nutzen, Aufwand und Risiken und legen Ihnen eine begründete Empfehlung vor.",
          },
        ],
      },
      results: {
        title: "Unterlagen, die Ihrem Projekt bleiben",
        items: ["Stakeholder-Übersicht", "Prozessmodelle", "Fachkonzept", "Fachliche Anforderungen", "Variantenvergleich", "Entscheidungsgrundlagen"],
      },
      articles: ["fachkonzept-it-projekt", "externer-business-analyst", "was-macht-ein-business-analyst"],
      cta: {
        title: "Braucht Ihr Vorhaben eine Business Analyse?",
      },
    },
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
    page: {
      metaTitle: "Requirements Engineering Beratung in der Schweiz",
      metaDescription:
        "Requirements Engineering für IT-Projekte: Anforderungen erheben, Lastenheft erstellen oder prüfen und bis zum Testfall verfolgen. Ohne eigene Entwicklung.",
      title: "Requirements Engineering für IT-Projekte",
      lead: "Wir erheben Anforderungen, formulieren sie prüfbar und stimmen sie mit allen Beteiligten ab. So wissen Entwicklung und Test, was gebaut und geprüft wird.",
      problem: {
        title: "Unklare Anforderungen zeigen sich spät",
        points: [
          "User Stories ohne Akzeptanzkriterien, die jeder anders versteht.",
          "Ein Lastenheft oder Pflichtenheft, das für Offerten oder die Entwicklung zu vage ist.",
          "Es fehlen nichtfunktionale Anforderungen wie Antwortzeiten, Sicherheit oder Verfügbarkeit.",
          "Niemand weiss, welche Anforderung mit welchem Testfall geprüft wird.",
        ],
      },
      work: {
        title: "Wir erheben, formulieren und pflegen Ihre Anforderungen",
        items: [
          {
            title: "Anforderungen erheben",
            text: "In Interviews, Workshops und aus bestehenden Unterlagen. Wir fragen nach, bis Zweck und Nutzen klar sind.",
          },
          {
            title: "User Stories und Akzeptanzkriterien",
            text: "Wir schreiben Epics und User Stories mit Akzeptanzkriterien, die der Test später prüfen kann.",
          },
          {
            title: "Nichtfunktionale Anforderungen",
            text: "Wir halten fest, wie gut das System arbeiten muss, zum Beispiel bei Antwortzeit, Sicherheit und Verfügbarkeit, und machen es messbar.",
          },
          {
            title: "Use Cases und Schnittstellen",
            text: "Wir beschreiben Abläufe zwischen Nutzern und System sowie die Schnittstellen zu anderen Systemen.",
          },
          {
            title: "Review bestehender Anforderungen",
            text: "Wir prüfen ein vorhandenes Lastenheft, Pflichtenheft oder Backlog auf Lücken, Widersprüche und Prüfbarkeit.",
          },
          {
            title: "Requirements Management",
            text: "Wir führen Änderungen nach, halten den Stand aktuell und verfolgen jede Anforderung bis zum Testfall.",
          },
        ],
      },
      results: {
        title: "Eine Anforderungsbasis für Entwicklung, Test und Abnahme",
        items: ["Spezifikation oder Backlog", "Akzeptanzkriterien", "Nichtfunktionale Anforderungen", "Review-Bericht", "Nachverfolgbarkeit", "Änderungsnachweis"],
      },
      articles: ["akzeptanzkriterien", "business-analysis-vs-requirements-engineering", "fachkonzept-it-projekt"],
      cta: {
        title: "Brauchen Ihre Anforderungen eine klare Basis?",
      },
    },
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
    page: {
      metaTitle: "Testmanagement Beratung Schweiz & Test Engineering",
      metaDescription:
        "Testmanager und Test Engineers für Ihr IT-Projekt: Testkonzept, Testplanung, System- und Integrationstests, Abnahmetests (UAT) und Defect Management.",
      title: "Testmanagement und Test\u00A0Engineering für IT\u2011Projekte",
      lead: "Wir planen und steuern die Tests, leiten die Testfälle aus den Anforderungen ab und begleiten die Abnahme. Vor dem Go-live sehen Sie, welche Fehler und Risiken noch offen sind.",
      problem: {
        title: "Der Test beginnt zu spät oder ohne Plan",
        points: [
          "Es gibt kein Testkonzept, und niemand hat die Teststufen festgelegt.",
          "Die Fachbereiche sollen abnehmen, wissen aber nicht, was und wie sie testen.",
          "Nach einem Release treten Fehler in Funktionen auf, die vorher liefen.",
          "Der Projektleitung fehlt ein verlässlicher Teststatus für den Entscheid über den Go-live.",
        ],
      },
      work: {
        title: "Wir planen, steuern und führen die Tests durch",
        items: [
          {
            title: "Teststrategie und Testkonzept",
            text: "Wir legen Teststufen, Testarten, Testumgebungen, Rollen und Abnahmekriterien fest, nach Risiko priorisiert.",
          },
          {
            title: "Testplanung und Testkoordination",
            text: "Wir planen die Testphasen und koordinieren Fachbereiche, Entwicklung und Betrieb.",
          },
          {
            title: "Testfalldesign",
            text: "Wir leiten Testfälle aus Anforderungen und Akzeptanzkriterien ab, mit Verfahren wie Äquivalenzklassen und Grenzwertanalyse.",
          },
          {
            title: "System-, Integrations- und Regressionstests",
            text: "Wir führen die Tests durch, dokumentieren die Ergebnisse und prüfen Korrekturen nach.",
          },
          {
            title: "Abnahmetests (UAT)",
            text: "Wir bereiten die fachliche Abnahme vor, begleiten die Testpersonen aus den Fachbereichen und fassen die Ergebnisse zusammen.",
          },
          {
            title: "Defect Management und Reporting",
            text: "Wir erfassen und priorisieren Fehler mit dem Team und berichten der Projektleitung regelmässig über den Teststand.",
          },
        ],
      },
      results: {
        title: "Grundlagen für die Abnahme und den Go-live",
        items: ["Testkonzept", "Testplan", "Testfälle", "Fehlerliste", "Testberichte", "Abnahmebericht"],
      },
      articles: ["externer-testmanager", "testkonzept-erstellen", "akzeptanzkriterien"],
      cta: {
        title: "Steht ein Release oder eine Abnahme an?",
      },
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** The page of a service. Its row on /leistungen carries the slug as anchor too. */
export function serviceHref(slug: ServiceSlug): string {
  return `/leistungen/${slug}`;
}
