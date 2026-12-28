import { site } from "@/config/site";
import type { Article } from "../types";

export const article: Article = {
  slug: "testkonzept-erstellen",
  title: "Testkonzept erstellen: Inhalt, Aufbau und Vorgehen in klassischen und agilen Projekten",
  metaTitle: "Testkonzept erstellen: Inhalt, Aufbau und Vorgehen",
  description:
    "Testkonzept erstellen: welche Inhalte hineingehören, wie es sich von Teststrategie und Testplan unterscheidet und was in agilen Projekten und in HERMES gilt.",
  keyword: "Testkonzept erstellen",
  category: "Grundlagen",
  publishedAt: "2026-12-22",
  excerpt:
    "Ein Testkonzept legt fest, was in einem Vorhaben getestet wird, von wem, womit und wann der Test abgeschlossen ist. Der Beitrag beschreibt die typischen Inhalte, ein Vorgehen in Schritten und eine schlanke Form für agile Projekte.",
  relatedServices: ["test-management", "requirements-engineering"],
  blocks: [
    { type: "h2", id: "wozu-ein-testkonzept", text: "Wozu ein Testkonzept dient" },
    {
      type: "p",
      text: "Ein Testkonzept beschreibt, wie in einem Vorhaben getestet wird. Es legt fest, was getestet wird und was nicht, mit welchen Teststufen und Testarten, in welchen Umgebungen, mit welchen Daten und durch wen. Es regelt auch, wie Fehler behandelt werden und wann der Test als abgeschlossen gilt. Damit ist es die gemeinsame Grundlage für Projektleitung, Fachbereich, Entwicklung und Betrieb.",
    },
    {
      type: "p",
      text: "Der Nutzen zeigt sich im Projektverlauf. Testumgebungen und Fachpersonen für den Abnahmetest sind rechtzeitig eingeplant, und über die Freigabe eines Releases wird anhand vereinbarter Kriterien entschieden. Das gelingt nur, wenn das Testkonzept zu Beginn des Vorhabens entsteht und nicht erst kurz vor der Testphase.",
    },
    { type: "h2", id: "abgrenzung", text: "Testkonzept, Teststrategie und Testplan" },
    {
      type: "p",
      text: "Die drei Begriffe werden in Organisationen unterschiedlich verwendet. Im deutschsprachigen Glossar des ISTQB entspricht das Testkonzept dem englischen «test plan». Im Projektalltag bezeichnet «Testplan» dagegen oft nur die zeitliche Planung der Testdurchführung. Die Tabelle zeigt eine verbreitete Abgrenzung. Wichtig ist vor allem, dass Ihr Vorhaben die Begriffe einheitlich verwendet.",
    },
    {
      type: "table",
      caption: "Teststrategie, Testkonzept und Testplan im Vergleich",
      head: ["Dokument", "Leitfrage", "Geltungsbereich", "Änderungen"],
      rows: [
        [
          "Teststrategie",
          "Nach welchen Grundsätzen testen wir?",
          "Meist eine ganze Organisation, ein Programm oder eine Produktlinie",
          "Selten, etwa bei neuen Vorgaben oder einem neuen Vorgehensmodell",
        ],
        [
          "Testkonzept",
          "Wie testen wir in diesem Vorhaben, und wann sind wir fertig?",
          "Ein Projekt, ein Release oder eine Systemablösung",
          "Bei neuen Erkenntnissen, etwa einem geänderten Umfang oder neuen Risiken",
        ],
        [
          "Testplan",
          "Wer testet was bis wann?",
          "Eine Testphase, ein Testzyklus oder ein Sprint",
          "Laufend, entsprechend dem Projektfortschritt",
        ],
      ],
    },
    {
      type: "p",
      text: "Gibt es in Ihrer Organisation keine Teststrategie, nimmt das Testkonzept die wichtigsten Grundsätze selbst auf. Umgekehrt muss ein Testkonzept nicht wiederholen, was eine bestehende Teststrategie bereits regelt. Ein Verweis genügt.",
    },
    { type: "h2", id: "inhalt-testkonzept", text: "Inhalt eines Testkonzepts" },
    {
      type: "p",
      text: "Die folgende Gliederung deckt die Punkte ab, die in den meisten Vorhaben geklärt werden müssen. Sie können sie als Vorlage verwenden und an Umfang und Risiko Ihres Projekts anpassen. Nicht jedes Kapitel braucht mehrere Seiten. Bei kleinen Vorhaben reichen oft wenige Sätze pro Punkt. Wer sich an einer Norm orientieren will, findet in ISO/IEC/IEEE 29119-3 Vorlagen für die Testdokumentation, darunter eine für den «test plan».",
    },
    { type: "h3", text: "1. Ausgangslage und Testziele" },
    {
      type: "p",
      text: "Beschreiben Sie kurz das Vorhaben und was der Test leisten soll. Testziele sollten konkreter sein als «die Software testen». Beispiel: Nachweisen, dass die Kernprozesse im neuen System durchgängig funktionieren und die migrierten Daten vollständig sind. Verweisen Sie auf die Anforderungen und Konzepte, auf denen der Test aufbaut.",
    },
    { type: "h3", text: "2. Testobjekte und Testumfang" },
    {
      type: "p",
      text: "Legen Sie fest, welche Systeme, Komponenten, Schnittstellen und Prozesse getestet werden. Ebenso wichtig ist die Abgrenzung: Was wird bewusst nicht getestet, und warum? Eine klare Abgrenzung verhindert späte Diskussionen, zum Beispiel über Umsysteme, für die ein anderes Projekt verantwortlich ist.",
    },
    { type: "h3", text: "3. Teststufen und Testarten" },
    {
      type: "p",
      text: "Teststufen gliedern den Test nach dem Stand der Integration, etwa in Komponententest, Integrationstest, Systemtest und Abnahmetest. Testarten beschreiben, welche Eigenschaft geprüft wird, zum Beispiel Funktionalität, Performance, Informationssicherheit oder Benutzbarkeit. Dazu kommen Regressionstests nach Änderungen. Halten Sie fest, wer welche Teststufe verantwortet. Den Komponententest übernimmt meist die Entwicklung, den Abnahmetest der Fachbereich.",
    },
    { type: "h3", text: "4. Testvorgehen und Priorisierung" },
    {
      type: "p",
      text: "Im Testvorgehen beschreiben Sie, wie Testfälle entstehen und in welcher Reihenfolge getestet wird. Ein verbreiteter Ansatz ist das risikobasierte Testen: Funktionen mit hohem Schadenspotenzial oder hoher Fehlerwahrscheinlichkeit werden früher und gründlicher getestet als solche mit geringem Risiko. Halten Sie auch fest, welche Testentwurfsverfahren zum Einsatz kommen, etwa Äquivalenzklassenbildung oder Grenzwertanalyse, und welche Tests automatisiert werden. Legen Sie ausserdem fest, wie Testfälle den Anforderungen zugeordnet werden. So bleibt nachvollziehbar, welche Anforderungen getestet sind.",
    },
    { type: "h3", text: "5. Testumgebungen und Testdaten" },
    {
      type: "p",
      text: "Beschreiben Sie, welche Umgebungen es braucht, wie sie sich von der Produktion unterscheiden und wer sie bereitstellt. Testdaten sind oft ein Engpass. Sie müssen fachlich passen, reproduzierbar sein und rechtzeitig vorliegen. Planen Sie auch die Umsysteme ein, die im Test angebunden oder simuliert werden müssen.",
    },
    {
      type: "p",
      text: "Wenn Testdaten Personendaten enthalten, zum Beispiel Kopien aus der Produktion, klären Sie mit Ihrer Rechts- oder Datenschutzstelle, ob und unter welchen Bedingungen das zulässig ist. Prüfen Sie als Alternative anonymisierte oder synthetisch erzeugte Testdaten.",
    },
    { type: "h3", text: "6. Testorganisation und Verantwortlichkeiten" },
    {
      type: "p",
      text: "Halten Sie fest, wie der Test organisiert ist: wer das Testkonzept verantwortet, wer Testfälle erstellt und durchführt, wer Fehler behebt und wer über die Freigabe entscheidet. Fachpersonen für den Abnahmetest sollten Sie früh verbindlich einplanen, weil sie meist parallel im Tagesgeschäft arbeiten. Wie eine externe Fachperson die Rolle der Testleitung übernehmen kann, beschreibt der Beitrag «[Externer Testmanager](/insights/externer-testmanager)».",
    },
    { type: "h3", text: "7. Fehlerprozess und Schweregrade" },
    {
      type: "p",
      text: "Beschreiben Sie, wie Fehler erfasst, bewertet, behoben und nachgetestet werden und wer an der Bewertung beteiligt ist. Unterscheiden Sie dabei Schweregrad und Priorität. Der Schweregrad beschreibt die Auswirkung eines Fehlers, die Priorität die Dringlichkeit der Behebung. Beispiel für eine einfache Einteilung der Schweregrade:",
    },
    {
      type: "ul",
      items: [
        "Kritisch: Ein Kernprozess ist blockiert, und es gibt keine Umgehung.",
        "Hoch: Eine wichtige Funktion ist fehlerhaft, eine Umgehung ist aber möglich.",
        "Mittel: Eine Funktion ist eingeschränkt, die Arbeit kann aber weitergehen.",
        "Gering: Ein kosmetischer Mangel ohne Einfluss auf den Ablauf.",
      ],
    },
    {
      type: "p",
      text: "Welche Stufen Sie verwenden, ist weniger wichtig, als dass alle Beteiligten dieselben Definitionen anwenden.",
    },
    { type: "h3", text: "8. Eingangskriterien, Endekriterien und Abnahmekriterien" },
    {
      type: "p",
      text: "Eingangskriterien legen fest, wann eine Teststufe beginnen kann, zum Beispiel wenn die Testumgebung bereitsteht und die Testdaten geladen sind. Endekriterien legen fest, wann sie abgeschlossen ist. Abnahmekriterien beschreiben, unter welchen Bedingungen der Auftraggeber die Lösung abnimmt. Formulieren Sie alle Kriterien prüfbar. Beispiel: Alle Testfälle mit hoher Priorität sind durchgeführt, und es sind keine kritischen Fehler offen. Wie sich prüfbare Kriterien formulieren lassen, zeigt der Beitrag zu [Akzeptanzkriterien](/insights/akzeptanzkriterien).",
    },
    { type: "h3", text: "9. Reporting" },
    {
      type: "p",
      text: "Legen Sie fest, wer wann welche Informationen erhält. Üblich sind regelmässige Statusberichte während der Durchführung und ein Testabschlussbericht als Grundlage für den Freigabeentscheid. Ein brauchbarer Bericht zeigt den Testfortschritt, die offenen Fehler nach Schweregrad und die Risiken, die noch bestehen.",
    },
    { type: "h3", text: "10. Risiken und Annahmen" },
    {
      type: "p",
      text: "Halten Sie fest, welche Risiken den Test selbst gefährden, etwa eine verspätete Testumgebung oder Fachpersonen, die nicht verfügbar sind. Nennen Sie zu jedem Risiko eine Massnahme und die zuständige Person. Dokumentieren Sie auch die Annahmen, auf denen die Planung beruht. Die Risiken des Produkts selbst fliessen dagegen in die Priorisierung der Tests ein (Punkt 4).",
    },
    { type: "h3", text: "11. Testplanung und Terminplan" },
    {
      type: "p",
      text: "Der Terminplan zeigt die Testphasen, Testzyklen und Meilensteine sowie ihre Abhängigkeiten zu Entwicklung, Datenmigration und Einführung. Die genaue Planung einzelner Testzyklen kann in einem separaten Testplan stehen, der häufiger angepasst wird. Planen Sie genügend Zeit für Nachtests und Regressionstests nach Fehlerkorrekturen ein. Dieser Aufwand wird oft unterschätzt.",
    },
    { type: "h2", id: "vorgehen", text: "Vorgehen in sieben Schritten" },
    {
      type: "p",
      text: "In der Regel verantwortet die Person, die das Testmanagement führt, das Testkonzept. Erarbeitet wird es am besten gemeinsam mit Fachbereich, Entwicklung und Betrieb. Die folgenden Schritte eignen sich für klassische Vorhaben und in kürzerer Form auch für agile.",
    },
    {
      type: "ol",
      items: [
        "Grundlagen sammeln: Projektauftrag, Anforderungen, Architektur, Betriebs- und Migrationskonzept sowie bestehende Vorgaben wie eine Teststrategie.",
        "Risiken analysieren: Mit Fachbereich, Entwicklung und Betrieb bewerten, welche Funktionen und Schnittstellen besonders kritisch sind.",
        "Umfang festlegen: Testobjekte, Abgrenzungen, Teststufen und Testarten bestimmen und mit der Projektleitung abstimmen.",
        "Infrastruktur planen: Testumgebungen, Testdaten und Zugriffe definieren und die Bereitstellung früh in Auftrag geben.",
        "Organisation regeln: Rollen, Fehlerprozess, Kriterien und Reporting beschreiben.",
        "Abstimmen und freigeben: Den Entwurf mit den Beteiligten in einem Review besprechen und vom Auftraggeber oder von der Projektleitung freigeben lassen.",
        "Nachführen: Das Testkonzept anpassen, wenn sich Umfang, Termine oder Risiken ändern.",
      ],
    },
    {
      type: "p",
      text: "Stossen Sie Punkte mit langen Vorlaufzeiten früh an, auch wenn das Konzept noch nicht fertig ist. Testumgebungen, Testdaten und die Zeit von Fachpersonen lassen sich selten kurzfristig beschaffen. Die einzelnen Testfälle entstehen später, parallel zur Entwicklung. Fehlen intern die Zeit oder die Erfahrung, kann das Testkonzept auch im Rahmen eines Mandats für [Testmanagement und Test Engineering](/leistungen/test-management) erarbeitet werden. Wichtig ist dann, dass Projektleitung und Fachbereich den Entwurf prüfen und mittragen.",
    },
    {
      type: "callout",
      title: "Früh beginnen und Entscheidungen festhalten",
      text: "Erstellen Sie das Testkonzept zu Beginn des Vorhabens und halten Sie es so kurz wie möglich. Es soll Entscheidungen dokumentieren: was getestet wird und was nicht, wer testet, mit welchen Umgebungen und Daten getestet wird und wann der Test abgeschlossen ist. Allgemeines Lehrbuchwissen gehört nicht hinein.",
    },
    { type: "h2", id: "agile-projekte", text: "Testkonzept in agilen Projekten" },
    {
      type: "p",
      text: "Auch agile Teams brauchen eine gemeinsame Vorstellung davon, wie getestet wird. Das Testkonzept ist hier aber kein umfangreiches Dokument, das vor dem ersten Sprint fertig sein muss. Es ist ein kurzes Dokument, das mit dem Produkt wächst und regelmässig angepasst wird.",
    },
    {
      type: "p",
      text: "Innerhalb eines Sprints übernehmen Akzeptanzkriterien und die Definition of Done einen Teil dessen, was ein klassisches Testkonzept regelt. Akzeptanzkriterien beschreiben, wann eine User Story fachlich erfüllt ist. Die Definition of Done legt fest, welche Qualitätsanforderungen jedes Inkrement erfüllen muss. Dazu kann zum Beispiel gehören, dass automatisierte Tests vorhanden sind und die Regressionstests erfolgreich durchlaufen. Das Testkonzept sollte auf die Definition of Done verweisen, statt sie zu wiederholen.",
    },
    {
      type: "p",
      text: "Ein agiles Testkonzept konzentriert sich deshalb auf das, was über den einzelnen Sprint hinausgeht:",
    },
    {
      type: "ul",
      items: [
        "Teststufen und Testarten ausserhalb des Sprints, etwa Integrationstests mit Umsystemen, Performancetests oder Abnahmetests vor einem Release",
        "Testumgebungen und Testdaten, die mehrere Teams gemeinsam nutzen",
        "Grundsätze zur Testautomatisierung und zum Regressionstest",
        "Umgang mit Fehlern, die ausserhalb des Sprints gefunden werden",
        "Kriterien für die Freigabe eines Releases",
      ],
    },
    {
      type: "p",
      text: "Legen Sie das Testkonzept dort ab, wo das Team ohnehin arbeitet, und überprüfen Sie es regelmässig, zum Beispiel bei der Release-Planung. Arbeiten mehrere Teams an einem Produkt, etwa nach SAFe, lohnt sich ein gemeinsames Testkonzept auf Ebene des Produkts oder des Agile Release Trains. Die einzelnen Teams ergänzen es mit kurzen eigenen Festlegungen.",
    },
    { type: "h2", id: "hermes", text: "Testkonzept in HERMES" },
    {
      type: "p",
      text: "HERMES, die Projektmanagementmethode des Bundes, führt das Testkonzept als eigenes Ergebnis und sieht für seine Erarbeitung eine eigene Aufgabe vor. Gemäss HERMES beschreibt das Testkonzept unter anderem Testziele, Testobjekte, Testarten, Testinfrastruktur und Testorganisation und enthält auch die Testplanung und die Testfallbeschreibungen. Es wird nachgeführt, wenn neue Erkenntnisse vorliegen. Vor dem Projektabschluss werden Testkonzept und Testinfrastruktur an die Betriebsorganisation übergeben, damit sie für Wartung und Weiterentwicklung zur Verfügung stehen.",
    },
    {
      type: "p",
      text: "Wenn Ihr Vorhaben nach HERMES geführt wird, richten Sie die Gliederung an der Ergebnisbeschreibung der Methode und an den Vorgaben Ihrer Organisation aus. Die in diesem Beitrag beschriebenen Inhalte lassen sich darin abbilden. Ergänzen Sie dann die Testfallbeschreibungen, die in HERMES zum Testkonzept gehören. HERMES lässt sich mit klassischer und mit agiler Lösungsentwicklung anwenden. Massgebend ist jeweils die aktuelle Fassung der Methode.",
    },
    { type: "h2", id: "haeufige-fehler", text: "Häufige Fehler" },
    {
      type: "ul",
      items: [
        "Die Vorlage wird vollständig ausgefüllt, ohne auf das Vorhaben einzugehen. Das Dokument wird lang und beantwortet die entscheidenden Fragen trotzdem nicht.",
        "Das Testkonzept entsteht erst kurz vor der Testphase. Testumgebungen und Testdaten fehlen dann genau, wenn sie gebraucht werden.",
        "Endekriterien fehlen oder sind nicht prüfbar. Der Freigabeentscheid wird dann zur Verhandlungssache.",
        "Der Fachbereich ist nicht eingebunden. Abnahmetests werden ohne die Personen geplant, die sie durchführen sollen.",
        "Nichtfunktionale Anforderungen wie Performance oder Informationssicherheit werden nicht berücksichtigt und fallen erst kurz vor der Einführung auf.",
        "Personendaten werden ohne vorgängige Klärung als Testdaten verwendet.",
        "Das Testkonzept wird nach der Freigabe nicht mehr nachgeführt und beschreibt bald ein Vorhaben, das es so nicht mehr gibt.",
      ],
    },
    { type: "h2", id: "unterstuetzung", text: "Testkonzept erstellen lassen" },
    {
      type: "p",
      text: `${site.brand} unterstützt Sie beim Erstellen eines Testkonzepts und übernimmt auf Wunsch auch die Testplanung, die Testkoordination und die Begleitung der Abnahme. Einen Überblick gibt die Seite [Testmanagement und Test Engineering](/leistungen/test-management). Ihre Anfrage senden Sie über die [Kontaktseite](/kontakt). Nennen Sie darin Aufgabe, Start, Dauer, Pensum und Ort.`,
    },
  ],
};
