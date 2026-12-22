import { site } from "@/config/site";
import type { Article } from "../types";

export const article: Article = {
  slug: "fachkonzept-it-projekt",
  title: "Fachkonzept im IT-Projekt: Inhalt, Aufbau und Vorgehen",
  metaTitle: "Fachkonzept im IT-Projekt: Inhalt und Aufbau",
  description:
    "Was gehört in ein Fachkonzept für ein IT-Projekt? Inhalt, typischer Aufbau, Abgrenzung zu Lastenheft und Pflichtenheft und das Vorgehen beim Erstellen.",
  keyword: "Fachkonzept IT-Projekt",
  category: "Grundlagen",
  publishedAt: "2026-12-22",
  excerpt:
    "Ein Fachkonzept beschreibt aus Sicht des Fachbereichs, was eine künftige Lösung leisten muss. Der Beitrag zeigt, was hineingehört, wie es sich von Lastenheft und Pflichtenheft unterscheidet und wie Sie es erstellen.",
  relatedServices: ["business-analysis", "requirements-engineering"],
  blocks: [
    { type: "h2", id: "was-ist-ein-fachkonzept", text: "Was ein Fachkonzept ist" },
    {
      type: "p",
      text: "Ein Fachkonzept beschreibt den angestrebten Zustand aus fachlicher Sicht. Es hält fest, welche Abläufe künftig gelten, welche Informationen benötigt werden und was eine Lösung fachlich leisten muss. Das Fachkonzept beantwortet die Frage nach dem «Was». Die technische Umsetzung, also das «Wie», bleibt bewusst offen.",
    },
    {
      type: "p",
      text: "Das Fachkonzept ist die Grundlage für die nächsten Entscheidungen im Projekt. Auf seiner Basis wählen Sie zum Beispiel zwischen einer Standardsoftware, der Anpassung eines bestehenden Systems und einer Eigenentwicklung. Es liefert die Anforderungen für eine Ausschreibung oder für ein Entwicklungsteam. Das gilt für eine neue Software ebenso wie für die Ablösung eines bestehenden Systems. Leserinnen und Leser sind Auftraggeber, Fachbereich, IT und später auch Lieferanten.",
    },
    {
      type: "p",
      text: "Das Erarbeiten eines Fachkonzepts ist eine typische Aufgabe der [Business Analysis](/leistungen/business-analysis). Welche weiteren Aufgaben zu dieser Rolle gehören, beschreibt der Beitrag «[Was macht ein Business Analyst?](/insights/was-macht-ein-business-analyst)».",
    },
    {
      type: "h2",
      id: "abgrenzung-lastenheft-pflichtenheft",
      text: "Fachkonzept, Lastenheft, Pflichtenheft und IT-Konzept",
    },
    {
      type: "p",
      text: "Die Begriffe werden je nach Organisation und Branche unterschiedlich verwendet. Legen Sie deshalb zu Beginn eines Vorhabens fest, welches Dokument welchen Zweck hat und wer es verantwortet.",
    },
    {
      type: "p",
      text: "Für die Begriffe Lastenheft und Pflichtenheft wird oft die deutsche Norm DIN 69901-5 herangezogen. Danach legt der Auftraggeber im Lastenheft seine Forderungen an die Lieferungen und Leistungen fest. Das Pflichtenheft erarbeitet der Auftragnehmer. Es beschreibt, wie er die Forderungen aus dem Lastenheft umsetzen will.",
    },
    {
      type: "p",
      text: "In der Schweiz ist der Sprachgebrauch nicht einheitlich. Besonders bei öffentlichen Ausschreibungen bezeichnet «Pflichtenheft» häufig das Dokument, in dem die ausschreibende Stelle ihre Anforderungen festhält. Inhaltlich entspricht das eher dem, was die DIN-Norm Lastenheft nennt. Klären Sie bei jedem Dokument, wer es verfasst und wofür es verwendet wird.",
    },
    {
      type: "p",
      text: "Das Fachkonzept steht vor diesen Dokumenten oder bildet ihren fachlichen Kern. Aus ihm lassen sich die Anforderungen für ein Lastenheft oder ein Pflichtenheft einer Ausschreibung ableiten. Das IT-Konzept baut darauf auf und beschreibt die technische Lösung, etwa Architektur, Komponenten, technische Schnittstellen, Betrieb und Sicherheit. Je nach Organisation heisst es auch technisches Konzept oder Systemkonzept.",
    },
    {
      type: "table",
      caption: "Typische Verwendung der Begriffe",
      head: ["Dokument", "Inhalt", "Verfasst von", "Zweck"],
      rows: [
        [
          "Fachkonzept",
          "Fachliche Sicht auf den Soll-Zustand",
          "Auftraggeber und Fachbereich, oft mit Business Analysis",
          "Grundlage für Lösungsentscheid, Ausschreibung oder Entwicklung",
        ],
        [
          "Lastenheft",
          "Anforderungen des Auftraggebers an Lieferungen und Leistungen",
          "Auftraggeber",
          "Grundlage für Angebote und Vertrag",
        ],
        [
          "Pflichtenheft",
          "Nach DIN 69901-5 die Umsetzung durch den Auftragnehmer, in Schweizer Ausschreibungen oft die Anforderungen der ausschreibenden Stelle",
          "Auftragnehmer oder ausschreibende Stelle",
          "Umsetzungsvorgaben oder Teil der Ausschreibungsunterlagen",
        ],
        [
          "IT-Konzept",
          "Technische Sicht auf die Lösung",
          "IT, Architektur oder Lieferant",
          "Grundlage für Realisierung und Betrieb",
        ],
      ],
    },
    {
      type: "p",
      text: "Wenn das Fachkonzept in eine öffentliche Ausschreibung einfliesst, gelten zusätzliche Vorgaben, zum Beispiel zur produktneutralen Formulierung technischer Spezifikationen. Klären Sie die Einzelheiten mit Ihrer Beschaffungs- oder Rechtsstelle.",
    },
    {
      type: "p",
      text: "Wer nach HERMES arbeitet, der Projektmanagementmethode des Bundes, findet dort eigene Bezeichnungen für die Ergebnisse. In der Phase Initialisierung entsteht unter anderem die Studie. Sie beschreibt Ziele und grobe Anforderungen und bewertet mögliche Lösungsvarianten. Im klassischen Vorgehen wird die gewählte Variante in der Phase Konzept weiter ausgearbeitet. Viele Inhalte eines Fachkonzepts finden sich in diesen Ergebnissen wieder.",
    },
    { type: "h2", id: "aufbau", text: "Typischer Aufbau eines Fachkonzepts" },
    {
      type: "p",
      text: "Eine allgemein verbindliche Gliederung gibt es nicht, und viele Organisationen haben eigene Vorlagen. Die folgenden Kapitel kommen in den meisten Fachkonzepten vor. Umfang und Tiefe richten sich nach dem Vorhaben.",
    },
    {
      type: "ol",
      items: [
        "Ausgangslage und Ziele: Anlass des Vorhabens, heutiges Problem und messbare Ziele. Beispiel: Ein Gesuch soll nur noch einmal erfasst werden, statt in zwei Systemen.",
        "Umfang und Abgrenzung: betroffene Prozesse, Organisationseinheiten und Systeme sowie das, was ausdrücklich nicht dazugehört.",
        "Ist-Analyse: heutige Abläufe und Systeme und ihre Schwachstellen, etwa Medienbrüche oder unklare Zuständigkeiten. Die Ist-Analyse dient dem Verständnis und sollte deshalb knapp bleiben.",
        "Soll-Prozesse: die künftigen Abläufe, zum Beispiel als BPMN-Diagramme mit einer kurzen Beschreibung der Schritte, Verantwortlichkeiten und Ausnahmen.",
        "Fachliche Anforderungen: was die Lösung in jedem Prozessschritt leisten muss. Jede Anforderung erhält eine Kennung und eine Priorität.",
        "Fachliche Objekte und Daten: die zentralen Begriffe wie Kunde, Vertrag oder Gesuch, ihre Merkmale und Beziehungen. Üblich sind ein Glossar und ein fachliches Datenmodell, zum Beispiel als UML-Klassendiagramm.",
        "Schnittstellen aus fachlicher Sicht: welche Informationen mit welchen anderen Systemen oder Organisationen ausgetauscht werden, wann und in welche Richtung. Das technische Format gehört ins IT-Konzept.",
        "Rollen und Berechtigungen: welche Benutzergruppen es gibt und wer welche Daten sehen, erfassen, ändern oder freigeben darf.",
        "Mengengerüst: erwartete Anzahl Benutzer, Geschäftsfälle, Dokumente oder Datensätze pro Zeiteinheit und das absehbare Wachstum. Diese Angaben braucht es für die Lösungswahl und für vergleichbare Angebote.",
        "Lösungsoptionen und Bewertung: mögliche Varianten wie eine Prozessanpassung, eine Standardsoftware, die Anpassung eines bestehenden Systems oder eine Eigenentwicklung, bewertet nach vorab festgelegten Kriterien.",
        "Offene Punkte und Entscheide: was noch zu klären ist und wer dafür zuständig ist, sowie bereits getroffene Entscheide mit Datum und Begründung.",
      ],
    },
    {
      type: "p",
      text: "Das IREB unterscheidet funktionale Anforderungen, Qualitätsanforderungen und Randbedingungen. Ins Fachkonzept gehören auch Qualitätsanforderungen, soweit sie fachlich begründet sind, zum Beispiel Antwortzeiten bei der Erfassung am Schalter oder die Nachvollziehbarkeit von Änderungen. Halten Sie zudem die Randbedingungen fest, etwa gesetzliche Vorgaben oder bestehende Systeme, an die die Lösung angebunden werden muss.",
    },
    {
      type: "p",
      text: "Wenn Personendaten bearbeitet werden, halten Sie fest, welche Daten betroffen sind und wofür sie verwendet werden. Welche Vorgaben daraus folgen, klären Sie mit Ihrer Rechts- oder Datenschutzstelle.",
    },
    {
      type: "callout",
      title: "Fachlich und lösungsneutral bleiben",
      text: "Beschreiben Sie im Fachkonzept, was die Lösung fachlich leisten muss, und nicht, wie sie technisch gebaut wird. Jede Anforderung sollte auf ein Ziel oder einen Prozessschritt zurückführbar und prüfbar sein. So bleibt das Fachkonzept für den Lösungsentscheid und später für den Test brauchbar.",
    },
    { type: "h2", id: "vorgehen", text: "Ein Fachkonzept erstellen: das Vorgehen" },
    {
      type: "p",
      text: "Ein Fachkonzept entsteht im Austausch mit den Beteiligten. Ein üblicher Ablauf umfasst fünf Schritte, die sich in der Praxis teilweise überlappen.",
    },
    { type: "h3", text: "1. Ziele, Umfang und Beteiligte klären" },
    {
      type: "p",
      text: "Halten Sie mit dem Auftraggeber zuerst die Ziele und den Umfang des Vorhabens fest. Klären Sie dann, wer davon betroffen ist, wer das Fachwissen hat und wer entscheidet. Neben dem Fachbereich gehören oft auch IT, Betrieb, Datenschutz und Informationssicherheit dazu. Reservieren Sie die Zeit der Schlüsselpersonen früh und verbindlich.",
    },
    { type: "h3", text: "2. Interviews und Workshops durchführen" },
    {
      type: "p",
      text: "Einzelinterviews eignen sich, um Abläufe und Probleme kennenzulernen. In Workshops erarbeiten die Beteiligten die Soll-Prozesse und Anforderungen gemeinsam, und Widersprüche werden sichtbar. Ergänzend helfen bestehende Dokumente und Formulare sowie die Beobachtung der Arbeit am Arbeitsplatz.",
    },
    { type: "h3", text: "3. Modellieren und dokumentieren" },
    {
      type: "p",
      text: "Modellieren Sie Prozesse, Daten und Rollen, und halten Sie die Anforderungen schriftlich fest. Ein BPMN-Diagramm macht einen Ablauf oft schneller verständlich als eine lange Beschreibung. Beschreiben Sie Geschäftsregeln und Ausnahmen ausdrücklich, zum Beispiel Fristen oder Schwellenwerte, weil sie in Diagrammen leicht untergehen.",
    },
    { type: "h3", text: "4. Prüfen lassen" },
    {
      type: "p",
      text: "Lassen Sie Entwürfe früh und in Teilen prüfen, nicht erst das fertige Dokument. Fachpersonen kontrollieren, ob Abläufe und Regeln stimmen. IT und Architektur beurteilen, ob die Anforderungen verständlich und umsetzbar sind, und das Testmanagement, ob sie sich testen lassen.",
    },
    { type: "h3", text: "5. Freigeben" },
    {
      type: "p",
      text: "Der Auftraggeber gibt das Fachkonzept formell frei. Damit wird es zur verbindlichen Grundlage für die nächsten Schritte. Spätere Änderungen laufen über ein vereinbartes Änderungsverfahren und werden mit Datum und Begründung festgehalten.",
    },
    {
      type: "p",
      text: "Methoden für das Ermitteln, Dokumentieren, Prüfen und Verwalten von Anforderungen bietet das [Requirements Engineering](/leistungen/requirements-engineering).",
    },
    { type: "h2", id: "agile-projekte", text: "Fachkonzept in agilen Projekten" },
    {
      type: "p",
      text: "In agilen Vorhaben, etwa nach Scrum oder SAFe, entsteht selten ein umfangreiches Fachkonzept vor Beginn der Entwicklung. Die Anforderungen werden schrittweise im Product Backlog konkretisiert, und der Product Owner entscheidet über die Reihenfolge. Die fachliche Klärung entfällt dadurch nicht. Sie verteilt sich über die Laufzeit des Vorhabens.",
    },
    {
      type: "p",
      text: "Sinnvoll ist oft ein schlankes Fachkonzept zu Beginn. Es hält Ziele, Umfang, die wichtigsten Soll-Prozesse, das Glossar, das fachliche Datenmodell und übergreifende Qualitätsanforderungen fest. Die Details folgen als Epics und User Stories im Backlog.",
    },
    {
      type: "p",
      text: "User Stories erhalten Akzeptanzkriterien, zum Beispiel im Format Given-When-Then. Wie Sie diese formulieren, zeigt der Beitrag «[Akzeptanzkriterien](/insights/akzeptanzkriterien)». Führen Sie das schlanke Fachkonzept während des Vorhabens nach. So können neue Teammitglieder und später der Betrieb nachvollziehen, wie die Lösung fachlich gedacht ist.",
    },
    {
      type: "p",
      text: "Auch HERMES sieht in der Ausgabe 2022 neben dem klassischen ein agiles Vorgehen vor. In beiden Fällen braucht ein Vorhaben eine fachliche Grundlage. Der Unterschied liegt darin, wie ausführlich sie vor der Umsetzung sein muss und wann die Details entstehen.",
    },
    { type: "h2", id: "haeufige-fehler", text: "Häufige Fehler" },
    {
      type: "p",
      text: "Manche Probleme in späteren Projektphasen haben ihre Ursache in Lücken im Fachkonzept. Die folgenden Fehler kommen häufig vor:",
    },
    {
      type: "ul",
      items: [
        "Technik statt Fachlichkeit: Das Fachkonzept legt Bildschirmmasken oder Datenbankfelder fest, bevor klar ist, welches fachliche Problem gelöst werden soll.",
        "Zu viel Ist-Analyse: Der heutige Zustand wird bis ins Detail beschrieben, während der Soll-Zustand vage bleibt.",
        "Fehlende Ziele: Ohne messbare Ziele lässt sich weder eine Lösungsoption begründen noch später prüfen, ob das Vorhaben erfolgreich war.",
        "Unklare Begriffe: Fachbereich und IT verstehen unter demselben Wort Verschiedenes. Ein gemeinsames Glossar hilft dagegen.",
        "Beteiligte zu spät einbezogen: Betrieb, Datenschutz oder Benutzergruppen mit Sonderfällen kommen erst in der Abnahme zu Wort.",
        "Kein Mengengerüst: Ohne Angaben zu Benutzern und Volumen sind Angebote kaum vergleichbar.",
        "Keine Freigabe: Ein Fachkonzept ohne formellen Entscheid wird später oft neu verhandelt.",
        "Keine Pflege: Nach der Freigabe wird das Fachkonzept nicht mehr nachgeführt und stimmt bald nicht mehr mit der Lösung überein.",
      ],
    },
    { type: "h2", id: "unterstuetzung", text: `Fachkonzept mit ${site.brand}` },
    {
      type: "p",
      text: `${site.brand} übernimmt die [Business Analysis](/leistungen/business-analysis) für Ihr Vorhaben ganz oder in Teilen, von der Klärung der Ziele bis zum freigegebenen Fachkonzept. Die Ergebnisse legen wir so ab, dass Ihr Team das Fachkonzept danach selbst nachführen kann. Für eine Anfrage schreiben Sie uns eine E-Mail an die Adresse unter [Kontakt](/kontakt) und nennen darin Aufgabe, Start, Dauer, Pensum und Ort.`,
    },
  ],
};
