import { site } from "@/config/site";
import type { Article } from "../types";

export const article: Article = {
  slug: "akzeptanzkriterien",
  title: "Akzeptanzkriterien mit Beispielen: Anforderungen testbar formulieren",
  metaTitle: "Akzeptanzkriterien: Anforderungen testbar formulieren",
  description:
    "Akzeptanzkriterien mit Beispielen: wie Sie Anforderungen testbar formulieren, Kriterien als Regeln oder mit Given-When-Then schreiben und mit Tests verknüpfen.",
  keyword: "Akzeptanzkriterien",
  category: "Praxis",
  publishedAt: "2026-12-22",
  excerpt:
    "Unklare Anforderungen fallen oft erst im Test oder in der Abnahme auf. Der Beitrag zeigt, was eine Anforderung testbar macht und wie Sie Akzeptanzkriterien als Regeln und im Format Given\u2011When\u2011Then formulieren.",
  relatedServices: ["requirements-engineering", "test-management", "business-analysis"],
  blocks: [
    { type: "h2", id: "was-sind-akzeptanzkriterien", text: "Was Akzeptanzkriterien sind und wozu sie dienen" },
    {
      type: "p",
      text: "Akzeptanzkriterien beschreiben die Bedingungen, unter denen der Fachbereich eine Anforderung oder eine User Story als erfüllt akzeptiert. Sie werden vor der Umsetzung festgelegt und sind die Grundlage für Test und Abnahme.",
    },
    {
      type: "p",
      text: "Eine Anforderung ohne prüfbare Kriterien wird leicht unterschiedlich verstanden. Der Fachbereich hat ein bestimmtes Verhalten im Kopf, die Entwicklung setzt ihre eigene Auslegung um, und der Test prüft gegen eine dritte. Solange niemand die Unterschiede bemerkt, scheint alles klar.",
    },
    {
      type: "p",
      text: "Sichtbar werden solche Missverständnisse oft erst spät, etwa im Systemtest oder in der fachlichen Abnahme. Dann ist bereits Arbeit auf einer falschen Annahme aufgebaut. Die Korrektur braucht mehr Aufwand als eine Klärung vor der Umsetzung, und Termine geraten unter Druck.",
    },
    {
      type: "p",
      text: "Akzeptanzkriterien verhindern solche Missverständnisse nicht vollständig, aber sie machen Erwartungen früh überprüfbar und verbinden die Anforderung mit dem Test. Im [Requirements Engineering](/leistungen/requirements-engineering) gehört das prüfbare Formulieren von Anforderungen deshalb zu den Kernaufgaben.",
    },
    { type: "h2", id: "eigenschaften", text: "Was eine Anforderung testbar macht" },
    {
      type: "p",
      text: "Eine testbare Anforderung erlaubt es, einen Test mit einem klaren erwarteten Ergebnis abzuleiten. Dafür muss sie einige Eigenschaften erfüllen:",
    },
    {
      type: "ul",
      items: [
        "Eindeutig: Sie lässt nur eine Auslegung zu. Fachbegriffe sind in einem Glossar definiert und werden überall gleich verwendet.",
        "Messbar: Sie nennt Werte, Grenzen oder beobachtbare Ergebnisse statt vager Eigenschaftswörter wie «schnell» oder «benutzerfreundlich».",
        "Vollständig: Sie beschreibt neben dem Normalfall auch Fehlerfälle, Grenzwerte und Berechtigungen.",
        "Konsistent: Sie widerspricht keiner anderen Anforderung und keiner geltenden Geschäftsregel.",
        "Nachverfolgbar: Sie hat eine eindeutige Kennung und eine bekannte Quelle und lässt sich mit Zielen und Testfällen verknüpfen.",
        "Umsetzbar: Sie ist technisch, zeitlich und organisatorisch realisierbar. Eine Anforderung, die niemand erfüllen kann, lässt sich auch nicht sinnvoll testen.",
      ],
    },
    {
      type: "p",
      text: "Der Lehrplan IREB CPRE Foundation Level beschreibt ähnliche Qualitätskriterien. Er unterscheidet Kriterien für einzelne Anforderungen, etwa Eindeutigkeit und Prüfbarkeit, von Kriterien für Arbeitsergebnisse mit mehreren Anforderungen, etwa Konsistenz und Nachverfolgbarkeit.",
    },
    {
      type: "p",
      text: "Eine einfache Prüffrage hilft im Alltag: Kann eine Fachperson aus dem Test, die nicht an der Besprechung teilgenommen hat, aus der Anforderung einen Testfall mit erwartetem Ergebnis ableiten? Wenn nicht, fehlt der Anforderung noch etwas.",
    },
    { type: "h2", id: "akzeptanzkriterien-user-stories", text: "Akzeptanzkriterien für User Stories" },
    {
      type: "p",
      text: "Eine User Story beschreibt ein Bedürfnis aus Sicht der Nutzerin oder des Nutzers. Die Akzeptanzkriterien legen fest, wann die Story erfüllt ist. Sie beschreiben, was das System tun muss, nicht wie es technisch umgesetzt wird. Braucht eine Story sehr viele Kriterien, ist sie oft zu gross und sollte geteilt werden.",
    },
    {
      type: "p",
      text: "In Scrum ist der Product Owner für das Product Backlog verantwortlich, unter anderem dafür, dass die Einträge klar formuliert und verstanden sind. Akzeptanzkriterien nennt der Scrum Guide nicht ausdrücklich. In vielen Teams sorgt aber der Product Owner dafür, dass sie vor der Umsetzung geklärt sind. Formuliert werden sie häufig gemeinsam mit Business Analysts oder Requirements Engineers, der Entwicklung und dem Test. Wie sich die Rollen dabei unterscheiden, beschreibt der Beitrag «[Business Analysis vs. Requirements Engineering](/insights/business-analysis-vs-requirements-engineering)».",
    },
    {
      type: "p",
      text: "Beispiel für eine User Story: «Als Kundin oder Kunde mit Benutzerkonto möchte ich mein Passwort zurücksetzen, damit ich mich wieder anmelden kann, wenn ich es vergessen habe.»",
    },
    { type: "h3", text: "Kriterien als Regeln" },
    {
      type: "p",
      text: "In der Regelform ist jedes Kriterium eine Aussage, die nach dem Test entweder zutrifft oder nicht. Für das Beispiel könnten die Regeln so lauten:",
    },
    {
      type: "ul",
      items: [
        "Der Link zum Zurücksetzen wird nur an die im Konto hinterlegte E-Mail-Adresse gesendet.",
        "Der Link ist 30 Minuten gültig und kann nur einmal verwendet werden.",
        "Das neue Passwort muss die geltenden Passwortregeln erfüllen. Andernfalls erscheint eine Meldung mit der verletzten Regel.",
        "Die Bestätigung nach dem Absenden ist immer gleich, unabhängig davon, ob die eingegebene Adresse registriert ist.",
        "Nach dem erfolgreichen Zurücksetzen werden alle aktiven Sitzungen des Kontos beendet.",
      ],
    },
    { type: "h3", text: "Kriterien im Format Given\u2011When\u2011Then" },
    {
      type: "p",
      text: "Das Format Given\u2011When\u2011Then, auf Deutsch Gegeben-Wenn-Dann, stammt aus dem Behavior-Driven Development (BDD). Es beschreibt ein Szenario in drei Teilen: die Ausgangslage, die Handlung oder das Ereignis und das erwartete Ergebnis. Mit «Und» lassen sich weitere Bedingungen oder Ergebnisse anfügen. Zwei Szenarien zum selben Beispiel:",
    },
    {
      type: "ul",
      items: [
        "Szenario «Gültiger Link»: Gegeben ist ein Link zum Zurücksetzen, der vor 10\u00A0Minuten angefordert wurde. Wenn die Kundin den Link öffnet und ein neues Passwort eingibt, das die Regeln erfüllt, dann wird das Passwort geändert. Und die Kundin kann sich mit dem neuen Passwort anmelden.",
        "Szenario «Abgelaufener Link»: Gegeben ist ein Link zum Zurücksetzen, der vor 45\u00A0Minuten angefordert wurde. Wenn die Kundin den Link öffnet, dann erscheint die Meldung, dass der Link abgelaufen ist. Und das bisherige Passwort bleibt unverändert.",
      ],
    },
    {
      type: "p",
      text: "Beide Formen haben ihren Platz. Regeln eignen sich für Bedingungen, die für die ganze Story gelten. Szenarien eignen sich für Abläufe, Ausnahmen und Grenzfälle. Oft ist eine Kombination am klarsten: wenige Regeln für die festen Bedingungen und einige Szenarien für die wichtigsten Abläufe. Szenarien mit konkreten Werten lassen sich direkt in Testfälle übernehmen und, wo das sinnvoll ist, automatisieren.",
    },
    { type: "h2", id: "vorher-nachher", text: "Vage und testbare Formulierungen im Vergleich" },
    {
      type: "p",
      text: "Viele unklare Anforderungen lassen sich schärfen, wenn Sie fragen, was genau geschehen soll, woran man das erkennt und unter welchen Bedingungen es gilt. Die Tabelle zeigt typische Umformulierungen. Die Werte sind Beispiele und müssen in jedem Vorhaben mit dem Fachbereich festgelegt werden.",
    },
    {
      type: "table",
      caption: "Beispiele für vage und testbare Formulierungen",
      head: ["Vage formuliert", "Testbar formuliert (Beispiel)", "Was präzisiert wurde"],
      widths: ["26%", "42%", "32%"],
      rows: [
        [
          "Die Suche soll schnell sein.",
          "Die Trefferliste der Kundensuche erscheint bei 95 Prozent der Anfragen innerhalb von 2\u00A0Sekunden, gemessen mit 100 gleichzeitig angemeldeten Nutzerinnen und Nutzern.",
          "Messgrösse, Zielwert und Messbedingung",
        ],
        [
          "Das Formular soll benutzerfreundlich sein.",
          "Pflichtfelder sind gekennzeichnet. Bei einer fehlerhaften Eingabe erscheint die Meldung beim betroffenen Feld, und bereits erfasste Werte bleiben erhalten.",
          "Beobachtbares Verhalten statt Eigenschaftswort",
        ],
        [
          "Ungültige Adressen werden abgefangen.",
          "Bei Adressen in der Schweiz akzeptiert das System nur eine vierstellige Postleitzahl. Sonst erscheint die Meldung «Bitte geben Sie eine gültige Postleitzahl ein».",
          "Prüfregel und erwartete Meldung",
        ],
        [
          "Die Kundin kann ihre Adresse ändern.",
          "Die neue Adresse gilt ab dem gewählten Datum für Rechnungen und Korrespondenz. Die bisherige Adresse bleibt in der Historie des Kontos sichtbar.",
          "Gültigkeit und Umgang mit alten Daten",
        ],
        [
          "Die Daten werden regelmässig gesichert.",
          "Eine vollständige Datensicherung läuft täglich. Nach einem Ausfall ist das System innerhalb von 4 Stunden wiederhergestellt, und es gehen höchstens die Daten der letzten 24\u00A0Stunden verloren.",
          "Häufigkeit und Wiederherstellungs\u00ADziele",
        ],
      ],
    },
    {
      type: "callout",
      title: "Prüfbar formulieren, früh abstimmen",
      text: "Formulieren Sie jedes Akzeptanzkriterium so, dass ein Test eindeutig «erfüllt» oder «nicht erfüllt» ergibt. Stimmen Sie die Kriterien vor der Umsetzung mit Fachbereich, Entwicklung und Test ab, nicht erst in der Abnahme.",
    },
    { type: "h2", id: "nichtfunktionale-anforderungen", text: "Nichtfunktionale Anforderungen messbar machen" },
    {
      type: "p",
      text: "Das IREB fasst unter nichtfunktionalen Anforderungen Qualitätsanforderungen und Randbedingungen zusammen. Qualitätsanforderungen beschreiben, wie gut ein System arbeiten muss. Randbedingungen schränken den Lösungsraum ein, zum Beispiel durch rechtliche oder organisatorische Vorgaben. Gerade bei Qualitätsanforderungen bleiben Formulierungen oft vage, etwa «performant», «sicher» oder «hoch verfügbar». Eine messbare Formulierung nennt die Messgrösse, den Zielwert, die Bedingungen der Messung und wenn möglich die Messmethode.",
    },
    {
      type: "ul",
      items: [
        "Kapazität, Beispiel: Das System verarbeitet am Monatsende bis zu 2000 Anträge pro Stunde, ohne dass die vereinbarten Antwortzeiten überschritten werden.",
        "Verfügbarkeit, Beispiel: Die Anwendung ist während der Servicezeit von Montag bis Freitag, 7 bis 19 Uhr, zu 99,5 Prozent pro Monat verfügbar. Angekündigte Wartungsfenster sind ausgenommen.",
        "Sicherheit, Beispiel: Nach fünf fehlgeschlagenen Anmeldeversuchen wird das Konto für 15 Minuten gesperrt, und die Kontoinhaberin erhält eine Benachrichtigung.",
        "Barrierefreiheit, Beispiel: Alle Formulare erfüllen die Erfolgskriterien der WCAG 2.1 auf Konformitätsstufe AA.",
        "Aufbewahrung und Löschung, Beispiel: Personendaten aus abgelehnten Anträgen werden nach Ablauf der festgelegten Frist automatisch gelöscht. Welche Frist gilt, klären Sie mit Ihrer Rechts- oder Datenschutzstelle.",
      ],
    },
    {
      type: "p",
      text: "Die Zielwerte sollten aus dem fachlichen Bedarf stammen. Fragen Sie, was geschieht, wenn ein Wert nicht erreicht wird, und wer davon betroffen ist. Ein Qualitätsmodell wie ISO/IEC 25010 kann als Checkliste dienen, damit keine wichtige Qualitätseigenschaft vergessen geht. Gelten Qualitätsanforderungen für viele Stories, führen Sie sie besser einmal zentral, zum Beispiel in der Definition of Done, statt sie in jeder Story zu wiederholen.",
    },
    { type: "h2", id: "abgrenzung", text: "Definition\u00A0of\u00A0Ready, Definition\u00A0of\u00A0Done und Abnahmekriterien" },
    {
      type: "p",
      text: "Akzeptanzkriterien gelten für ein einzelnes Backlog Item. Zwei weitere Vereinbarungen gelten für alle Items eines Teams und ergänzen sie. Hinzu kommt der Begriff der Abnahmekriterien.",
    },
    { type: "h3", text: "Definition of Ready" },
    {
      type: "p",
      text: "Die Definition of Ready legt fest, welche Bedingungen ein Item erfüllen muss, bevor das Team es in einen Sprint übernimmt. Typische Punkte sind: Die Akzeptanzkriterien liegen vor und sind mit dem Fachbereich abgestimmt, Abhängigkeiten sind bekannt, und benötigte Testdaten sind beschrieben. Die Definition of Ready ist kein Bestandteil des Scrum Guides, wird aber in vielen Teams genutzt. Sie sollte als Hilfe dienen und nicht zu einer starren Hürde werden.",
    },
    { type: "h3", text: "Definition of Done" },
    {
      type: "p",
      text: "Die Definition of Done beschreibt die Qualitätsanforderungen, die jedes Inkrement erfüllen muss. Im Scrum Guide 2020 ist sie das Commitment, das zum Inkrement gehört. In der Praxis gilt ein Item erst als fertig, wenn seine Akzeptanzkriterien erfüllt sind und es zusätzlich die Definition of Done erfüllt. Beispiele für Punkte einer Definition of Done:",
    },
    {
      type: "ul",
      items: [
        "Alle Akzeptanzkriterien sind getestet und erfüllt.",
        "Die Regressionstests sind ohne offene kritische Fehler durchgelaufen.",
        "Die vereinbarten Qualitätsanforderungen, etwa zur Antwortzeit, sind geprüft.",
        "Die fachliche und technische Dokumentation ist nachgeführt.",
      ],
    },
    { type: "h3", text: "Abnahmekriterien" },
    {
      type: "p",
      text: "In klassischen Vorhaben und im Test ist oft von Abnahmekriterien die Rede. Teils meint der Begriff dasselbe wie Akzeptanzkriterien, teils die Bedingungen, unter denen der Auftraggeber eine ganze Lieferung abnimmt, zum Beispiel dass keine kritischen Fehler offen sind. Legen Sie im Vorhaben fest, welche Bedeutung gilt.",
    },
    { type: "h2", id: "nachverfolgbarkeit", text: "Nachverfolgbarkeit von der Anforderung zum Testfall" },
    {
      type: "p",
      text: "Nachverfolgbarkeit zeigt, welche Anforderung mit welchem Testfall geprüft wird. Damit lässt sich vor der Abnahme beantworten, welche Anforderungen abgedeckt sind und welche noch offen sind. Ändert sich eine Anforderung, ist sichtbar, welche Testfälle angepasst werden müssen.",
    },
    {
      type: "ul",
      items: [
        "Vergeben Sie für jede Anforderung und jedes Akzeptanzkriterium eine eindeutige Kennung.",
        "Verknüpfen Sie jeden Testfall mit der Kennung, die er prüft. Ein Kriterium kann mehrere Testfälle haben, etwa für Normalfall und Grenzwerte.",
        "Führen Sie Änderungen an Anforderungen über einen festgelegten Änderungsprozess und passen Sie die betroffenen Testfälle an.",
        "Werten Sie vor der Abnahme aus, welche Kriterien getestet, welche bestanden und welche offen sind.",
      ],
    },
    {
      type: "p",
      text: "Die Verbindung zwischen Anforderungen und Tests ist eine gemeinsame Aufgabe von Requirements Engineering und [Testmanagement](/leistungen/test-management). Wie Testumfang, Teststufen und Abnahmekriterien in einem Vorhaben festgelegt werden, beschreibt der Beitrag «[Testkonzept erstellen](/insights/testkonzept-erstellen)».",
    },
    { type: "h2", id: "checkliste-review", text: "Checkliste für das Review" },
    {
      type: "p",
      text: "Vor der Umsetzung lohnt sich ein kurzes Review jeder Anforderung und ihrer Akzeptanzkriterien. Am besten nehmen daran Fachbereich, Entwicklung und Test teil. Die folgenden Fragen helfen dabei:",
    },
    {
      type: "ul",
      items: [
        "Hat die Anforderung eine eindeutige Kennung und eine bekannte Quelle?",
        "Sind alle Fachbegriffe im Glossar definiert?",
        "Führt jedes Kriterium zu einem beobachtbaren Ergebnis, das erfüllt oder nicht erfüllt sein kann?",
        "Kommen vage Wörter wie «schnell», «einfach», «flexibel», «möglichst» oder «usw.» vor?",
        "Sind Fehlerfälle, Grenzwerte und Berechtigungen beschrieben?",
        "Widerspricht die Anforderung einer anderen Anforderung oder einer Geschäftsregel?",
        "Haben Qualitätsanforderungen einen Zielwert und eine Messbedingung?",
        "Beschreibt das Kriterium, was das System tun soll, und nicht, wie es technisch umgesetzt wird?",
        "Kann der Test daraus Testfälle mit erwartetem Ergebnis ableiten?",
        "Hat der Fachbereich die Kriterien bestätigt?",
      ],
    },
    { type: "h2", id: "unterstuetzung", text: `Akzeptanzkriterien mit ${site.brand}` },
    {
      type: "p",
      text: `${site.brand} unterstützt Sie im [Requirements Engineering](/leistungen/requirements-engineering) dabei, Anforderungen und Akzeptanzkriterien prüfbar zu formulieren und bis zum Testfall nachzuverfolgen. Auf Wunsch prüfen wir auch ein bestehendes Backlog oder Anforderungsdokument auf Prüfbarkeit. Ihre Anfrage senden Sie über die [Kontaktseite](/kontakt). Nennen Sie darin Aufgabe, Start, Dauer, Pensum und Ort.`,
    },
  ],
};
