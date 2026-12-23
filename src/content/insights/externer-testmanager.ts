import { site } from "@/config/site";
import type { Article } from "../types";

export const article: Article = {
  slug: "externer-testmanager",
  title: "Externer Testmanager: Wann er sinnvoll ist und wie Sie ihn beauftragen",
  metaTitle: "Externer Testmanager: Beauftragung in der Schweiz",
  description:
    "Wann lohnt sich ein externer Testmanager? Aufgaben, Aufteilung mit dem Auftraggeber, eine Checkliste für das Briefing und Wege zur Beauftragung in der Schweiz.",
  keyword: "Externer Testmanager",
  category: "Praxis",
  publishedAt: "2026-12-22",
  excerpt:
    "Ein externer Testmanager plant und steuert die Tests eines Vorhabens, wenn intern die Kapazität oder die Erfahrung fehlt. Der Beitrag zeigt, wann sich das lohnt, was beim Auftraggeber bleibt und wie Sie das Mandat in der Schweiz vorbereiten.",
  relatedServices: ["test-management", "requirements-engineering"],
  blocks: [
    { type: "h2", id: "wann-sinnvoll", text: "Wann ein externer Testmanager sinnvoll ist" },
    {
      type: "p",
      text: "In vielen Organisationen fällt Testmanagement nicht laufend an. Es wird wichtig, wenn ein grösseres Release, eine Systemablösung oder eine Migration ansteht. Für diese Phase braucht es jemanden, der die Tests plant und steuert. Ist intern niemand mit dieser Erfahrung verfügbar, kann ein externer Testmanager die Rolle für eine begrenzte Dauer übernehmen.",
    },
    { type: "p", text: "Typische Situationen sind:" },
    {
      type: "ul",
      items: [
        "Die Testphase beginnt in wenigen Wochen, aber Teststrategie, Testkonzept und Testumgebungen sind noch offen.",
        "Mehrere Teams oder Lieferanten liefern Teile einer Lösung, und jemand muss die Integrations- und Abnahmetests über alle Teile koordinieren.",
        "Der Fachbereich soll die Lösung abnehmen, hat aber wenig Erfahrung mit strukturierten Abnahmetests.",
        "Ein laufendes Projekt hat viele offene Fehler, und niemand hat einen verlässlichen Überblick über den Teststand.",
        "Die intern verantwortliche Person ist ausgelastet oder fällt für längere Zeit aus.",
        "Eine Beratung oder ein IT-Dienstleister braucht für ein Kundenmandat zusätzliche Kapazität im Testmanagement.",
      ],
    },
    {
      type: "p",
      text: "Ein externer Testmanager bringt zudem eine Aussensicht mit. Er gehört nicht zum Entwicklungsteam und kann den Teststand darstellen, ohne eigene Lieferungen verteidigen zu müssen. Diese Unabhängigkeit fehlt, wenn er für den Lieferanten der Lösung arbeitet. Klären Sie diesen Punkt bei der Beauftragung.",
    },
    { type: "h2", id: "aufgaben", text: "Was ein externer Testmanager übernimmt" },
    {
      type: "p",
      text: "Testmanagement legt fest, was vor einem Release getestet wird, und steuert die Durchführung. Test Engineering leitet die Testfälle aus den Anforderungen ab und führt sie durch. In kleineren Vorhaben kann eine Person beides übernehmen. Wie die beiden Teile zusammenhängen, beschreibt die Seite [Testmanagement und Test Engineering](/leistungen/test-management).",
    },
    { type: "h3", text: "Teststrategie und Testkonzept" },
    {
      type: "p",
      text: "Die Teststrategie beschreibt das grundsätzliche Vorgehen: welche Teststufen vorgesehen sind, welche Risiken im Vordergrund stehen und wie intensiv getestet wird. Das Testkonzept macht daraus einen Plan für das konkrete Vorhaben, mit Umfang, Testumgebungen, Rollen, Terminen sowie Eingangs- und Endekriterien. HERMES, die Projektmanagementmethode des Bundes, sieht das Testkonzept als eigenes Ergebnis vor. Wie Sie ein Testkonzept aufbauen, zeigt der Beitrag «[Testkonzept erstellen](/insights/testkonzept-erstellen)».",
    },
    { type: "h3", text: "Testplanung" },
    {
      type: "p",
      text: "Der Testmanager plant die Testzyklen entlang der Releases. Er klärt, wann welche Testumgebung mit welchem Softwarestand bereitsteht und welche Testdaten dafür nötig sind. Er plant auch die Zeit der Fachpersonen, die Abnahmetests durchführen. Diese Zeit muss früh reserviert werden, weil die Fachpersonen daneben ihr Tagesgeschäft erledigen.",
    },
    { type: "h3", text: "Koordination von Fachbereich, Entwicklung und Betrieb" },
    {
      type: "p",
      text: "Am Test sind viele Stellen beteiligt. Der Fachbereich kennt die Abläufe und prüft die fachliche Richtigkeit. Die Entwicklung behebt Fehler und liefert neue Versionen. Der Betrieb stellt Umgebungen bereit und bereitet die Inbetriebnahme vor. Der Testmanager stimmt diese Arbeiten ab, damit Testfenster nicht ungenutzt verstreichen.",
    },
    { type: "h3", text: "Fehlermanagement und Triage" },
    {
      type: "p",
      text: "Gefundene Fehler werden erfasst, nach Schweregrad und Priorität eingestuft und einem Team zugewiesen. In einer regelmässigen Triage legen die Beteiligten fest, welche Fehler vor dem Go-live behoben sein müssen und welche warten können. Der Testmanager leitet die Triage, verfolgt den Status und plant die Nachtests.",
    },
    { type: "h3", text: "Testreporting" },
    {
      type: "p",
      text: "Ein guter Testbericht ist kurz. Er zeigt den Fortschritt gegenüber dem Plan, die offenen Fehler nach Schweregrad und die Risiken, die noch nicht abgedeckt sind. Projektleitung und Auftraggeber sollen daraus ablesen können, ob der geplante Termin realistisch ist.",
    },
    { type: "h3", text: "Abnahme und Go-live-Entscheid vorbereiten" },
    {
      type: "p",
      text: "Gegen Ende prüft der Testmanager, ob die vereinbarten Endekriterien erfüllt sind. Er fasst Teststand, offene Fehler und Restrisiken in einer Entscheidungsvorlage zusammen. Für die fachliche Abnahme braucht es prüfbare Kriterien je Anforderung, wie sie der Beitrag «[Akzeptanzkriterien](/insights/akzeptanzkriterien)» beschreibt. Den Entscheid über Abnahme und Inbetriebnahme trifft der Auftraggeber.",
    },
    { type: "h2", id: "was-beim-auftraggeber-bleibt", text: "Was beim Auftraggeber bleibt" },
    {
      type: "p",
      text: "Ein externer Testmanager steuert die Tests. Die Verantwortung für das Vorhaben bleibt beim Auftraggeber. Einige Dinge lassen sich nicht auslagern:",
    },
    {
      type: "ul",
      items: [
        "Entscheidungen und Freigaben: Testkonzept, Abnahme und Inbetriebnahme gibt eine berechtigte Person auf Ihrer Seite frei. Ob ein Fehler den Go-live verhindert oder ein Restrisiko tragbar ist, entscheiden Auftraggeber und Fachverantwortliche.",
        "Fachwissen: Die Fachpersonen kennen Abläufe, Sonderfälle und Geschäftsregeln. Ohne sie bleiben die Testfälle oberflächlich.",
        "Zugang zu Systemen und Testdaten: Umgebungen, Benutzerkonten und Daten stellt Ihre Organisation bereit. Enthalten Testdaten Personendaten, klären Sie mit Ihrer Rechts- oder Datenschutzstelle, ob und in welcher Form Sie diese verwenden dürfen.",
      ],
    },
    {
      type: "p",
      text: "Die folgende Tabelle zeigt als Beispiel eine mögliche Aufteilung. Die konkrete Aufteilung vereinbaren Sie im Mandat.",
    },
    {
      type: "table",
      caption: "Beispiel einer Aufgabenteilung zwischen externem Testmanager und Auftraggeber",
      head: ["Thema", "Externer Testmanager", "Auftraggeber"],
      rows: [
        ["Teststrategie und Testkonzept", "Erarbeitet den Entwurf und pflegt ihn", "Prüft und gibt frei"],
        [
          "Testfälle",
          "Leitet sie aus den Anforderungen ab oder prüft die Abdeckung",
          "Liefert Fachwissen und prüft die fachliche Richtigkeit",
        ],
        [
          "Testumgebungen und Testdaten",
          "Plant den Bedarf und koordiniert die Bereitstellung",
          "Stellt Umgebungen, Berechtigungen und Daten bereit",
        ],
        [
          "Fehler",
          "Leitet die Triage und verfolgt den Status",
          "Entscheidet bei fachlichen Zielkonflikten über die Priorität",
        ],
        ["Abnahme", "Prüft die Endekriterien und bereitet den Entscheid vor", "Erteilt die Abnahme"],
        ["Inbetriebnahme", "Stellt Teststand und Restrisiken dar", "Entscheidet über den Go\u2011live"],
      ],
    },
    {
      type: "p",
      text: "Regeln Sie auch das Ende des Mandats. Testkonzept, Testfälle, Testergebnisse und die Liste der offenen Fehler sollten in den Systemen Ihrer Organisation abgelegt sein. Legen Sie früh fest, wer danach die offenen Fehler verfolgt und die Regressionstests weiterführt.",
    },
    { type: "h2", id: "erste-wochen", text: "Die ersten Wochen eines Mandats" },
    {
      type: "p",
      text: "Wie die ersten Wochen verlaufen, hängt vom Stand des Projekts ab. Ein möglicher Ablauf sieht so aus:",
    },
    {
      type: "ol",
      items: [
        "Einarbeitung: Ziele, Umfang, Systemlandschaft und Termine verstehen. Gespräche mit Projektleitung, Fachbereich, Entwicklung und Betrieb führen.",
        "Bestandsaufnahme: Welche Anforderungen, Testfälle, Testumgebungen und offenen Fehler gibt es bereits? Welche Termine sind fest?",
        "Risikoanalyse: Mit Fachbereich und Entwicklung bewerten, welche Funktionen und Schnittstellen besonders kritisch sind. Beim risikobasierten Testen folgt daraus, wo intensiv und wo weniger intensiv getestet wird.",
        "Teststrategie und Testkonzept: Einen Entwurf erstellen, mit den Beteiligten prüfen und freigeben lassen.",
        "Testplan und Reporting: Testzyklen, Rollen und den Rhythmus der Statusberichte festlegen. Der erste Statusbericht zeigt, wo das Vorhaben steht.",
      ],
    },
    {
      type: "p",
      text: "Läuft die Testphase bereits, verschiebt sich der Schwerpunkt. Dann braucht es zuerst einen verlässlichen Überblick über offene Fehler und Termine. Das Testkonzept wird parallel nachgezogen.",
    },
    {
      type: "callout",
      title: "Ein erstes Ergebnis vereinbaren",
      text: "Vereinbaren Sie für die ersten Wochen ein klar umrissenes Ergebnis, zum Beispiel ein freigegebenes Testkonzept mit Risikobewertung und Testplan. So sehen Sie früh, ob Vorgehen und Zusammenarbeit passen. Ausserdem hat das Projekt damit eine verbindliche Grundlage für die Testphase, auch wenn das Mandat später endet.",
    },
    { type: "h2", id: "checkliste-briefing", text: "Checkliste für das Briefing" },
    {
      type: "p",
      text: "Ein gutes Briefing verkürzt die Einarbeitung und macht Angebote vergleichbar. Halten Sie folgende Punkte vorab schriftlich fest:",
    },
    {
      type: "ul",
      items: [
        "Projekt: Ziel, Umfang, betroffene Systeme und Schnittstellen sowie das Vorgehensmodell, zum Beispiel Scrum, SAFe oder HERMES",
        "Teststufen und Testarten: welche Stufen der Auftrag umfasst, zum Beispiel Systemtest, Systemintegrationstest und Abnahmetest, und ob Regressionstests oder nichtfunktionale Tests wie Last- oder Sicherheitstests dazugehören",
        "Termine: geplante Releases, Testfenster und feste Daten wie Stichtage oder der Go-live",
        "Testumgebungen: welche Umgebungen es gibt, wer sie betreibt und wann sie verfügbar sind",
        "Testdaten: Herkunft, Aufbereitung und Zugriffsrechte",
        "Werkzeuge: womit Testfälle, Testergebnisse und Fehler heute verwaltet werden",
        "Endekriterien: ob bereits festgelegt ist, wann eine Teststufe als abgeschlossen gilt, oder ob ihre Definition zum Auftrag gehört",
        "Rollen: Projektleitung, Fachverantwortliche, Testpersonen aus dem Fachbereich, Lieferanten und Betrieb sowie die Person, die Testkonzept und Abnahme freigibt",
        "Vorhandene Unterlagen: Anforderungen, Fachkonzept, bestehende Testfälle und frühere Testberichte",
        "Rahmen: erwartetes Ergebnis, Start, Dauer, Pensum, Arbeitsort mit Anteil vor Ort und remote sowie die nötigen Sprachen",
      ],
    },
    { type: "h2", id: "beauftragung-schweiz", text: "Wege zur Beauftragung in der Schweiz" },
    {
      type: "p",
      text: "In der Schweiz gibt es im Wesentlichen zwei Wege, einen externen Testmanager zu beauftragen. Welcher passt, hängt von Ihrer Organisation und Ihren Einkaufsprozessen ab.",
    },
    { type: "h3", text: "Direktes Mandat" },
    {
      type: "p",
      text: "Sie beauftragen eine selbstständige Fachperson oder ein Beratungsunternehmen direkt. Der Vertrag regelt Leistung, Ergebnis oder Aufwand, Laufzeit und Vertraulichkeit. Er regelt auch die Rechte an den Arbeitsergebnissen, etwa an Testkonzept und Testfällen. Dieser Weg eignet sich, wenn Sie ein bestimmtes Profil suchen und den Einkauf selbst führen.",
    },
    { type: "h3", text: "Über eine Beratung oder einen IT-Dienstleister" },
    {
      type: "p",
      text: "Sie beauftragen eine Beratung oder einen IT\u2011Dienstleister, mit dem Sie bereits zusammenarbeiten, etwa über einen Rahmenvertrag. Dieses Unternehmen übernimmt das Mandat und setzt dafür eigene Mitarbeitende oder ein Subunternehmen ein. Ihr Vertragspartner bleibt dieses Unternehmen. Für Organisationen mit zentralem Einkauf ist das oft der einfachere Weg. Mit einem Subunternehmen kann die Beratung eine abgegrenzte Aufgabe im Mandat vergeben, etwa das Testmanagement für eine Projektphase.",
    },
    {
      type: "p",
      text: "Öffentliche Organisationen unterstehen in der Regel dem öffentlichen Beschaffungsrecht. Welches Verfahren für Ihren Auftrag gilt, klären Sie mit Ihrer Einkaufs- oder Rechtsstelle. Unabhängig vom Weg lohnt es sich, Haftung, Vertraulichkeit und Zugriffsrechte auf Systeme früh mit diesen Stellen zu klären.",
    },
    { type: "h2", id: "eignung-beurteilen", text: "Wie Sie die Eignung beurteilen" },
    {
      type: "p",
      text: "Ein schriftliches Profil zeigt nur einen Teil. Prüfen Sie vor allem, ob die Person Ihr Vorhaben versteht. Hilfreich sind diese Punkte:",
    },
    {
      type: "ul",
      items: [
        "ISTQB-Kenntnisse: Die Zertifizierung ISTQB Certified Tester Foundation Level zeigt, dass die Person die gängigen Begriffe und Methoden kennt. Für Testmanager gibt es darauf aufbauend die Zertifizierung Advanced Level Test Management. Ein Zertifikat ersetzt aber keine Projekterfahrung.",
        "Erfahrung in einem vergleichbaren Umfeld: zum Beispiel eine Kernsystemablösung bei einer Versicherung, eine Anwendung der öffentlichen Verwaltung oder ein Vorhaben mit vielen Schnittstellen. Wer das Fachgebiet kennt, arbeitet sich schneller ein und erkennt Risiken früher.",
        "Konkrete Antworten im Gespräch: Fragen Sie, wie die Person in Ihrer Lage vorgehen würde, welche Risiken sie sieht und wie sie den Teststand berichten würde. Allgemeine Antworten sind ein Warnzeichen.",
        "Verständliche Kommunikation: Ein Testmanager muss den Teststand für Projektleitung und Auftraggeber in wenigen Sätzen zusammenfassen können. Prüfen Sie auch, ob die Person die nötigen Sprachen spricht, etwa Deutsch und Französisch.",
      ],
    },
    { type: "h2", id: "unterstuetzung", text: `Testmanagement mit ${site.brand}` },
    {
      type: "p",
      text: `${site.brand} übernimmt Mandate im [Testmanagement und Test Engineering](/leistungen/test-management) für Unternehmen und öffentliche Organisationen in der Schweiz, auch als Subunternehmen einer Beratung oder eines IT-Dienstleisters. Ihre Anfrage mit Aufgabe, Start, Dauer, Pensum und Ort senden Sie über die [Kontaktseite](/kontakt).`,
    },
  ],
};
