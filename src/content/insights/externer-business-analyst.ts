import { site } from "@/config/site";
import type { Article } from "../types";

export const article: Article = {
  slug: "externer-business-analyst",
  title: "Externer Business Analyst: Vorteile für Unternehmen",
  metaTitle: "Externen Business Analyst beauftragen",
  description:
    "Wann lohnt sich ein externer Business Analyst? Vorteile, Grenzen, eine Checkliste für das Briefing und die Wege zur Beauftragung in der Schweiz im Überblick.",
  keyword: "Externer Business Analyst",
  category: "Praxis",
  publishedAt: "2026-10-13",
  updatedAt: "2026-12-19",
  excerpt:
    "Ein externer Business Analyst bringt freie Kapazität und einen neutralen Blick in ein Vorhaben. Der Beitrag zeigt, wann sich das lohnt und wie Sie das Mandat vorbereiten.",
  relatedServices: ["business-analysis", "requirements-engineering", "test-management"],
  blocks: [
    { type: "h2", id: "wann-sinnvoll", text: "Wann ein externer Business Analyst sinnvoll ist" },
    {
      type: "p",
      text: "Viele Unternehmen haben interne Mitarbeitende, die Prozesse und Systeme gut kennen. Für die Analysearbeit in einem Projekt fehlt ihnen aber oft die Zeit, weil das Tagesgeschäft weiterläuft. Ein externer Business Analyst kann diese Lücke für eine begrenzte Dauer schliessen. Der Beitrag «[Was macht ein Business Analyst?](/insights/was-macht-ein-business-analyst)» beschreibt, welche Aufgaben die Rolle umfasst.",
    },
    { type: "p", text: "Typische Situationen sind:" },
    {
      type: "ul",
      items: [
        "Ein Vorhaben startet, und intern ist niemand mit Analyseerfahrung kurzfristig verfügbar.",
        "Die Ausgangslage ist fachlich oder organisatorisch umstritten, und eine neutrale Moderation ist gefragt.",
        "Für eine Systemablösung, eine Ausschreibung oder die Evaluation einer Standardsoftware braucht es eine belastbare Anforderungsbasis.",
        "Es fehlt Methodenwissen, etwa in Prozessmodellierung, Anforderungsmanagement oder agiler Backlog-Arbeit.",
        "Ein laufendes Projekt stockt, weil Anforderungen unklar sind oder sich ständig ändern.",
      ],
    },
    { type: "h2", id: "vorteile", text: "Vorteile für das Unternehmen" },
    { type: "h3", text: "Verfügbarkeit und Fokus" },
    {
      type: "p",
      text: "Ein externer Business Analyst ist für das Vorhaben eingeplant und nicht in Linienaufgaben gebunden. Er kann sich auf Analyse, Workshops und Dokumentation konzentrieren. Interne Fachpersonen bringen ihr Wissen gezielt ein, statt die gesamte Analysearbeit neben dem Tagesgeschäft zu leisten.",
    },
    { type: "h3", text: "Aussensicht und Neutralität" },
    {
      type: "p",
      text: "Ein Externer kennt die internen Gewohnheiten nicht und fragt deshalb auch nach Dingen, die intern als geklärt gelten. Ein Externer ist keiner Abteilung verpflichtet und kann Optionen gleichwertig darstellen. Das erleichtert Entscheidungen, wenn Interessen auseinandergehen.",
    },
    { type: "h3", text: "Methodik aus anderen Vorhaben" },
    {
      type: "p",
      text: "Externe Business Analysts arbeiten in wechselnden Umgebungen und bringen erprobte Vorgehensweisen, Vorlagen und Modellierungsstandards mit. Das erleichtert den Einstieg, besonders wenn intern noch kein etabliertes Vorgehen besteht.",
    },
    { type: "h3", text: "Planbarer Einsatz" },
    {
      type: "p",
      text: "Die Unterstützung lässt sich auf eine Phase oder ein Ergebnis beschränken, etwa auf die Vorstudie oder die Anforderungsspezifikation. Das Pensum kann an den Projektverlauf angepasst werden, und nach Abschluss entstehen keine dauerhaften Fixkosten.",
    },
    { type: "h2", id: "grenzen", text: "Grenzen und worauf Sie achten sollten" },
    {
      type: "p",
      text: "Ein externer Business Analyst ersetzt weder das Fachwissen der Mitarbeitenden noch die Entscheidungen des Auftraggebers. Damit ein Mandat gelingt, sollten Sie folgende Punkte von Anfang an regeln:",
    },
    {
      type: "ul",
      items: [
        "Wissenstransfer planen: Ergebnisse, Modelle und Entscheidungsgrundlagen gehören dem Unternehmen und müssen nachvollziehbar abgelegt sein. Legen Sie früh fest, wer das Wissen nach Ende des Mandats übernimmt.",
        "Einbindung sicherstellen: Ohne Zugang zu Fachpersonen, Systemen und Dokumenten bleibt die Analyse oberflächlich. Reservieren Sie die Zeit der Schlüsselpersonen verbindlich.",
        "Rollen klar abgrenzen: Klären Sie, wer Anforderungen priorisiert und freigibt. Der externe Business Analyst bereitet vor, entscheidet aber nicht anstelle des Auftraggebers.",
        "Einarbeitung einrechnen: Auch ein erfahrener Business Analyst braucht Zeit, um Fachgebiet, Systemlandschaft und Organisation kennenzulernen.",
        "Kontinuität sichern: Ein Personenwechsel mitten im Vorhaben kostet Zeit. Vereinbaren Sie, wie Stellvertretung und Übergaben geregelt sind.",
      ],
    },
    {
      type: "p",
      text: "Legen Sie das Mandat zudem so an, dass Ihr Unternehmen am Ende selbstständig weiterarbeiten kann. Dazu gehört, dass interne Mitarbeitende an Workshops teilnehmen und Zwischenergebnisse mitprüfen, statt am Ende nur ein fertiges Dokument zu übernehmen.",
    },
    { type: "h2", id: "checkliste-briefing", text: "Checkliste für das Briefing" },
    {
      type: "p",
      text: "Ein gutes Briefing verkürzt die Einarbeitung und macht Angebote vergleichbar. Die folgenden Punkte sollten Sie vorab klären und schriftlich festhalten:",
    },
    {
      type: "ul",
      items: [
        "Ausgangslage und Anlass des Vorhabens in wenigen Sätzen",
        "Ziele und erwartete Ergebnisse, zum Beispiel Prozessmodell, Anforderungsspezifikation oder priorisiertes Backlog",
        "Umfang und Abgrenzung: betroffene Prozesse, Organisationseinheiten und Systeme",
        "Wichtige Stakeholder und ihre Verfügbarkeit",
        "Vorgehensmodell, etwa Scrum, SAFe oder ein Phasenmodell, und die eingesetzten Werkzeuge",
        "Zeitrahmen, Pensum und Arbeitsort, inklusive Anteil vor Ort und remote",
        "Ansprechperson auf Ihrer Seite und Entscheidungswege",
        "Erforderliche Branchenkenntnisse und Sprachen, etwa Deutsch und Französisch",
        "Rahmenbedingungen wie Datenschutz, Informationssicherheit und Zugriffsrechte",
      ],
    },
    {
      type: "callout",
      title: "Das erwartete Ergebnis beschreiben",
      text: "Halten Sie im Briefing fest, was am Ende vorliegen soll, nicht nur wie viele Tage jemand im Einsatz ist. Ein klar beschriebenes Ergebnis erleichtert die Steuerung des Mandats und die Abnahme.",
    },
    { type: "h2", id: "beauftragung-schweiz", text: "Beauftragung in der Schweiz" },
    {
      type: "p",
      text: "In der Schweiz gibt es im Wesentlichen zwei Wege, einen externen Business Analysten zu beauftragen. Welcher passt, hängt von Ihrer Organisation, Ihren Einkaufsprozessen und dem Vorhaben ab.",
    },
    { type: "h3", text: "Direktes Mandat" },
    {
      type: "p",
      text: "Sie beauftragen eine selbstständige Fachperson oder ein Beratungsunternehmen direkt. Der Vertrag regelt Leistung, Ergebnis oder Aufwand, Honorar, Laufzeit, Vertraulichkeit und die Rechte an den Arbeitsergebnissen. Dieser Weg eignet sich, wenn Sie die Person bereits kennen oder gezielt ein bestimmtes Profil suchen.",
    },
    { type: "h3", text: "Über eine Beratung oder einen IT-Dienstleister" },
    {
      type: "p",
      text: "Sie beauftragen eine Beratung oder einen IT-Dienstleister, mit dem Sie bereits zusammenarbeiten. Dieses Unternehmen übernimmt das Mandat in eigener Verantwortung, setzt dafür eigene Mitarbeitende oder ein Subunternehmen ein und regelt Vertrag und Administration. Für Unternehmen mit zentralem Einkauf oder bestehenden Rahmenverträgen ist das oft der einfachere Weg. Ihr Vertragspartner ist dann dieses Unternehmen.",
    },
    { type: "h3", text: "Auswahl der Fachperson" },
    {
      type: "p",
      text: "Bei der Auswahl helfen ein Gespräch mit der vorgeschlagenen Person, Nachweise zur Methodenkenntnis wie IIBA- oder IREB-Zertifizierungen und Erfahrung in einem vergleichbaren Fachgebiet. Ein erster Auftrag mit klar umrissenem Ergebnis, etwa eine Vorstudie, zeigt rasch, ob die Zusammenarbeit funktioniert.",
    },
    {
      type: "p",
      text: "Unabhängig vom Weg lohnt es sich, vertragliche Fragen früh mit Ihrer Rechts- oder Einkaufsabteilung zu klären. Das gilt besonders für Haftung, Vertraulichkeit und die Nutzung der Arbeitsergebnisse.",
    },
    { type: "h2", id: "unterstuetzung", text: `Unterstützung durch ${site.brand}` },
    {
      type: "p",
      text: "Wir übernehmen Mandate in [Business Analysis](/leistungen/business-analysis) und [Requirements Engineering](/leistungen/requirements-engineering) und begleiten Vorhaben auf Wunsch bis ins [Testmanagement](/leistungen/test-management), damit die fachlichen Anforderungen auch in der Abnahme geprüft werden. Wenn Sie ein Vorhaben planen, senden Sie uns Ihr Briefing über die [Kontaktseite](/kontakt).",
    },
  ],
};
