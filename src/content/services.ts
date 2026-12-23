import { site } from "@/config/site";
import { keepTogether } from "@/lib/utils";
import type { Service, ServiceSlug, Step } from "./types";

/**
 * The three services, in the order shown everywhere (/leistungen, home tiles, e-mail subjects):
 * Business Analysis, Requirements Engineering, Testmanagement und Test Engineering
 * (Ferhat Demir, 17.12.2026: "business analyse, requirements engineering, test
 * management/engineering. das ist es"). Application Management is no longer offered.
 *
 * Since 22.12.2026 each service has its own page again (/leistungen/<slug>, Ferhat Demir: one
 * strong page per service for Google). Each page answers in order: which problem the service
 * solves, what we do, what the client receives, how a mandate runs. Titles follow service terms
 * with hiring intent (research 22.12.2026, /mnt/project-files/kovali-seo/: "Business Analyse
 * Beratung Schweiz", "Requirements Engineering Beratung Schweiz", "Testmanagement Beratung
 * Schweiz"). Role words alone ("Business Analyst", "externer Testmanager") mostly lead to job
 * boards, so they appear in the text, not as the core of a title. No tool names as claims (Ferhat Demir, 17.12.2026:
 * "keine Unwahrheiten wie Tools"), no prices, no references.
 */

/** The first three steps of every mandate; each service adds its own working and closing steps. */
const startSteps: Step[] = [
  {
    title: "Anfrage",
    text: "Sie beschreiben Aufgabe, Start, Dauer, Pensum und Ort. Stichworte genügen.",
  },
  {
    title: "Erstgespräch",
    text: `${keepTogether(site.contact.person)} klärt mit Ihnen Ausgangslage, Ziele und die erwarteten Ergebnisse.`,
  },
  {
    title: "Offerte",
    text: "Sie erhalten eine Offerte mit Leistung, Ergebnissen, Pensum und den Personen, die im Mandat arbeiten.",
  },
];

/** How clients engage us; the same on every service page. */
const engagement =
  "Unternehmen und öffentliche Organisationen können uns direkt beauftragen. Für Beratungen und IT-Dienstleister arbeiten wir als Subunternehmen im Kundenmandat.";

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
      lead: "Wir klären mit Ihren Fachbereichen, welches Problem ein Vorhaben lösen soll, und beschreiben die Lösung im Fachkonzept. Unsere Business Analysts arbeiten vor Ort, remote oder hybrid.",
      problem: {
        title: "Wenn unklar ist, was die IT bauen soll",
        text: "Viele Vorhaben starten mit einem Ziel, aber ohne gemeinsames Bild der Abläufe. Das zeigt sich spät: in Änderungswünschen während der Entwicklung, in Diskussionen bei der Abnahme und in Lösungen, die den Alltag der Fachbereiche nicht abbilden.",
        points: [
          "Fachbereiche und IT beschreiben dasselbe Vorhaben unterschiedlich.",
          "Die heutigen Abläufe sind nicht dokumentiert oder nur einzelnen Personen bekannt.",
          "Für eine Ausschreibung, eine Evaluation oder einen Lösungsentscheid fehlt eine belastbare Grundlage.",
          "Intern hat niemand die Zeit, die Analyse neben dem Tagesgeschäft zu leisten.",
          "Ein laufendes Projekt stockt, weil Anforderungen offen oder umstritten sind.",
          "Mehrere Lösungen stehen im Raum, aber niemand hat sie vergleichbar bewertet.",
        ],
      },
      work: {
        title: "Wir analysieren, modellieren und beschreiben die Lösung",
        text: "Wir übernehmen die Business Analyse ganz oder in Teilen und koordinieren zwischen Fachbereichen und IT. Sie entscheiden, wir bereiten die Entscheide vor.",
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
        text: "Die Ergebnisse gehören Ihnen. Wir legen sie so ab, dass Ihr Team ohne uns weiterarbeiten kann.",
        items: [
          { title: "Stakeholder-Übersicht", text: "Wer betroffen ist, wer entscheidet und wer welches Wissen einbringt." },
          { title: "Prozessmodelle", text: "Ist- und Soll-Abläufe in BPMN, abgestimmt mit den Fachbereichen." },
          {
            title: "Fachkonzept",
            text: "Der Soll-Zustand aus fachlicher Sicht, als Grundlage für Lösungsentscheid, Ausschreibung oder Entwicklung.",
          },
          {
            title: "Fachliche Anforderungen",
            text: "Als Dokument oder als priorisiertes Backlog mit Epics und User Stories.",
          },
          { title: "Variantenvergleich", text: "Bewertete Lösungsvarianten mit einer begründeten Empfehlung." },
          { title: "Entscheidungsgrundlagen", text: "Offene Punkte, Annahmen und Entscheide, nachvollziehbar festgehalten." },
        ],
      },
      process: {
        title: "So läuft ein Mandat ab",
        text: engagement,
        steps: [
          ...startSteps,
          {
            title: "Analyse",
            text: "Wir arbeiten mit Ihren Fachbereichen, zeigen Zwischenstände früh und passen das Vorgehen bei Bedarf an.",
          },
          {
            title: "Übergabe",
            text: "Wir übergeben Modelle, Fachkonzept und offene Punkte an Ihr Team oder an die Umsetzung.",
          },
        ],
      },
      articles: ["fachkonzept-it-projekt", "externer-business-analyst", "was-macht-ein-business-analyst"],
      cta: {
        title: "Braucht Ihr Vorhaben eine Business Analyse?",
        text: "Schreiben Sie uns Aufgabe, Start, Dauer, Pensum und Ort. Sie erhalten eine erste Einschätzung, ob und wie wir unterstützen können.",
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
        text: "Missverständnisse in den Anforderungen fallen oft erst im Test oder in der Abnahme auf. Dann sind sie aufwendig zu beheben, und Termine geraten unter Druck.",
        points: [
          "User Stories ohne Akzeptanzkriterien, die jeder anders versteht.",
          "Ein Lastenheft oder Pflichtenheft, das für Offerten oder die Entwicklung zu vage ist.",
          "Es fehlen nichtfunktionale Anforderungen wie Antwortzeiten, Sicherheit oder Verfügbarkeit.",
          "Änderungen werden mündlich vereinbart und nirgends nachgeführt.",
          "Niemand weiss, welche Anforderung mit welchem Testfall geprüft wird.",
          "Für eine Ausschreibung müssen die Anforderungen vollständig und neutral formuliert sein.",
        ],
      },
      work: {
        title: "Wir erheben, formulieren und pflegen Ihre Anforderungen",
        text: "Wir passen das Vorgehen an Ihr Projekt an, agil oder phasenorientiert. Wir übernehmen das Requirements Engineering ganz oder prüfen, was schon vorliegt.",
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
        text: "Sie erhalten Anforderungen, die Entwicklung, Test und Fachbereich gleich verstehen.",
        items: [
          {
            title: "Spezifikation oder Backlog",
            text: "Je nach Vorgehen ein Anforderungsdokument wie ein Lastenheft oder ein priorisiertes Backlog mit Epics und User Stories.",
          },
          { title: "Akzeptanzkriterien", text: "Für jede User Story, abgestimmt mit Fachbereich und Test." },
          { title: "Nichtfunktionale Anforderungen", text: "Messbar formuliert, damit sie geprüft werden können." },
          {
            title: "Review-Bericht",
            text: "Bei einem Review die gefundenen Lücken und Widersprüche, mit Vorschlägen zur Korrektur.",
          },
          { title: "Nachverfolgbarkeit", text: "Eine Übersicht, welche Anforderung mit welchem Testfall geprüft wird." },
          { title: "Änderungsnachweis", text: "Änderungen und Entscheide, nachvollziehbar dokumentiert." },
        ],
      },
      process: {
        title: "So läuft ein Mandat ab",
        text: engagement,
        steps: [
          ...startSteps,
          {
            title: "Erheben und abstimmen",
            text: "Wir erheben die Anforderungen, stimmen sie in kurzen Runden ab und zeigen Zwischenstände früh.",
          },
          {
            title: "Übergabe",
            text: "Wir übergeben Anforderungen, Nachverfolgbarkeit und offene Punkte an Ihr Team oder an den Test.",
          },
        ],
      },
      articles: ["akzeptanzkriterien", "business-analysis-vs-requirements-engineering", "fachkonzept-it-projekt"],
      cta: {
        title: "Brauchen Ihre Anforderungen eine klare Basis?",
        text: "Schreiben Sie uns Aufgabe, Start, Dauer, Pensum und Ort. Auch ein Review eines bestehenden Lastenhefts oder Backlogs ist möglich.",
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
        title: "Wenn der Test zu spät oder ohne Plan beginnt",
        text: "Oft beginnt der Test erst, wenn die Entwicklung fertig ist, und es bleibt wenig Zeit. Ohne Testkonzept und klare Abnahmekriterien fehlt dann die Grundlage für den Entscheid über den Go-live.",
        points: [
          "Es gibt kein Testkonzept, und niemand hat die Teststufen festgelegt.",
          "Die Fachbereiche sollen abnehmen, wissen aber nicht, was und wie sie testen.",
          "Fehler werden über verschiedene Kanäle gemeldet und nicht priorisiert.",
          "Testfälle fehlen oder lassen sich keiner Anforderung zuordnen.",
          "Nach einem Release treten Fehler in Funktionen auf, die vorher liefen.",
          "Der Projektleitung fehlt ein verlässlicher Teststatus für den Entscheid über den Go-live.",
        ],
      },
      work: {
        title: "Wir planen, steuern und führen die Tests durch",
        text: "Testmanagement legt fest, was vor einem Release getestet wird. Test Engineering leitet die Testfälle ab und führt sie durch. Wir übernehmen beides oder einen Teil davon.",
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
        text: "Sie sehen jederzeit, was getestet ist, was noch fehlt und welche Fehler offen sind.",
        items: [
          {
            title: "Testkonzept",
            text: "Teststufen, Testarten, Umgebungen und Rollen sowie die Kriterien für Start und Ende der Tests.",
          },
          { title: "Testplan", text: "Testphasen, Termine und Verantwortlichkeiten." },
          { title: "Testfälle", text: "Aus den Anforderungen abgeleitet und ihnen zugeordnet." },
          { title: "Fehlerliste", text: "Priorisierte Fehler mit Schweregrad, Status und Verantwortlichen." },
          { title: "Testberichte", text: "Der Stand der Tests in festen Abständen, mit Fortschritt, offenen Fehlern und Risiken." },
          { title: "Abnahmebericht", text: "Die Grundlage für Ihren Entscheid über den Go-live." },
        ],
      },
      process: {
        title: "So läuft ein Mandat ab",
        text: engagement,
        steps: [
          ...startSteps,
          {
            title: "Testen und steuern",
            text: "Wir setzen das Testkonzept um, testen in den vereinbarten Stufen und berichten laufend über den Stand.",
          },
          {
            title: "Abnahme und Übergabe",
            text: "Wir begleiten die Abnahme und übergeben Testfälle, Ergebnisse und offene Fehler an Ihr Team.",
          },
        ],
      },
      articles: ["externer-testmanager", "testkonzept-erstellen", "akzeptanzkriterien"],
      cta: {
        title: "Steht ein Release oder eine Abnahme an?",
        text: "Schreiben Sie uns Aufgabe, Start, Dauer, Pensum und Ort. Wir übernehmen das Testmanagement, das Test\u00A0Engineering oder beides.",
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
