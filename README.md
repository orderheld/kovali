# KOVALI Website

Website von **KOVALI – Business & Technology Consulting** (*From Requirements to Value.*).
Business Analysis, Requirements Engineering, Testmanagement und Test Engineering für IT-Projekte in der Schweiz.

- Go-live: [docs/GO-LIVE.md](docs/GO-LIVE.md)
- Redaktionsplan Insights: [docs/REDAKTIONSPLAN.md](docs/REDAKTIONSPLAN.md)
- Logo und Markenzeichen: [brand/README.md](brand/README.md)

## Technik

| Bereich | Lösung |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Rendering | Alle Seiten der Website statisch vorgerendert: `cacheComponents` und `ensureStatic = "navigation"` im Layout der Routengruppe `(site)`. Eine Änderung, die eine Seite dynamisch machen würde, lässt den Build fehlschlagen. |
| Styling | Tailwind CSS 4 mit Design-Tokens in `src/app/globals.css` |
| Komponenten | Eigene Komponenten im shadcn/ui-Stil (`cn`, Varianten). Das Leistungs-Menü im Kopf und das Handy-Menü sind kleine eigene Disclosure-Komponenten (Escape, Klick ausserhalb, Fokus verlassen), deshalb keine shadcn-CLI. |
| Icons | Lucide |
| Schrift | Inter auf der Website (`next/font`), Geist Sans und Geist Mono im Admin-Bereich |
| Animation | Nur CSS (Hero-Linien, Hover). Keine Motion-Bibliothek, um JavaScript zu sparen. `prefers-reduced-motion` wird respektiert. |
| Formular | Server Action mit Zod-Validierung, Resend für den Versand, Neon optional |
| Hosting | Vercel (Region Frankfurt), Domain und DNS bei cyon |

## Lokal starten

```bash
npm install
cp .env.example .env.local   # CONTACT_DRY_RUN=true setzen, dann wird nichts versendet
npm run dev                  # http://localhost:3000
```

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build, prüft TypeScript und die statische Ausgabe |
| `npm run start` | Produktions-Build lokal starten |
| `npm run lint` | ESLint |
| `npm run typecheck` | Routentypen erzeugen und `tsc` ausführen |
| `npm run check:launch` | Offene Firmen- und Kontaktangaben sowie fehlende Umgebungsvariablen auflisten |
| `npm run brand` | Logo-Dateien neu erzeugen (Python 3 und `fonttools` nötig) |

## Struktur

```
src/
  app/                    Root-Layout, sitemap.ts, robots.ts, manifest.ts, Icons, 404
    (site)/               Öffentliche Website (statisch vorgerendert, eigenes Layout mit Header und Footer)
      kontakt/actions.ts  Server Action des Kontaktformulars (Unternehmen)
    api/cron/retention/   Täglicher Lösch-Job für gespeicherte Anfragen (nur mit Neon)
  components/             Layout, Abschnitte, UI-Bausteine, Logo
  config/site.ts          Firmen-, Kontakt- und Rechtsangaben, aktive Logo-Richtung
  content/                Alle Texte: Startseite, Leistungen, Unternehmen, Insights
  lib/                    SEO und strukturierte Daten, Kontaktformular, Hilfsfunktionen
brand/                    Logo-Generator und alle drei Logo-Richtungen als SVG
docs/                     Go-live-Anleitung, Redaktionsplan
```

## Inhalte pflegen

- **Firmendaten** (Name, Rechtsform, UID, MWST-Nummer, Adresse, E-Mail, Telefon, Domain): nur in `src/config/site.ts`. Impressum, Footer, Kontaktseite und strukturierte Daten lesen von dort. Werte mit `confirmed: false` meldet `npm run check:launch`.
- **Markenname**: nur `site.brand` in `src/config/site.ts`. Seiten, Metadaten und strukturierte Daten lesen ihn von dort. Logo-Dateien, Favicon und Teilen-Bild (`public/opengraph-image.jpg`) zeigen den Namen als Grafik und müssen bei einem neuen Namen neu erzeugt werden (siehe `brand/README.md`).
- **Umfang** (Ferhat Demir, 17.12.2026): Inhalte wie montevia-solutions.ch aufgebaut, nur deren Gliederung, kein Text und kein Design übernommen. Seiten: Start, Leistungen, Über uns, Insights, Kontakt, Impressum, Datenschutz. Keine Leistungsseiten, keine Seite «Zusammenarbeit», kein Menü mit Unterpunkten, keine Werkzeuge oder Tool-Logos.
- **Leistungen**: `src/content/services.ts`, genau drei: Business Analysis, Requirements Engineering, Testmanagement und Test Engineering. Jede hat Name, einen Satz für die Kachel auf der Startseite (`summary`), eine Einleitung und höchstens sechs Aufgaben für `/leistungen`. Jede Leistung ist dort ein Abschnitt mit dem Slug als Anker (`/leistungen#business-analysis`); die alten Adressen `/leistungen/<slug>` leiten dorthin weiter.
- **Startseite und Über uns**: `src/content/home.ts` und `src/content/about.ts`.
- **Bilder**: Keine Beispiel- oder Use-Case-Bilder als Titelbilder (Ferhat Demir, 17.12.2026). Ausser dem Porträt des Geschäftsführers nur Text und Linien-Icons.
- **Insights**: neue Datei in `src/content/insights/` nach dem Muster der bestehenden Artikel anlegen und in `src/content/insights/index.ts` eintragen. Sitemap, Übersicht und strukturierte Daten folgen automatisch.
- **Links im Text**: `[Linktext](/pfad)`.
- **Sprache**: Schweizer Hochdeutsch, immer «ss» statt «ß».
- **Sitemap-Datum**: `SITE_UPDATED` in `src/app/sitemap.ts` anpassen, wenn sich Seiteninhalte ändern.

### Inhaltliche Leitplanken

- Keine erfundenen Teams, Kundenreferenzen, Partnerschaften, Zitate oder Statistiken.
- Keine Angaben aus dem Lebenslauf von Ferhat Demir: keine früheren Arbeitgeber, Projekt- oder Systemnamen, Zeiträume, Funktionsbezeichnungen, Sprachniveaus oder Zertifikatsjahre. Die Website stellt KOVALI und seine Leistungen vor, nicht den Werdegang.
- Banken, Versicherungen und IT-Dienstleister sind Zielmärkte, keine Referenzbranchen.
- Keine Angaben zu Verleih- oder Vermittlungsbewilligungen.
- Die Website richtet sich nur an Unternehmen: Beratungen, IT-Dienstleister und Endkunden. Kein Personalverleih und keine Stellenvermittlung (beides wäre bewilligungspflichtig), keine ausgeschriebenen Stellen behaupten.
- Keine Kundenlogos oder Referenzen ohne eigenes Mandat und schriftliche Freigabe.

## Kontaktformular

Ablauf in `src/app/(site)/kontakt/actions.ts`:

1. Spamschutz ohne Captcha und ohne Cookies: verstecktes Feld (Honeypot) und ein signiertes Formular-Token (`src/lib/contact/form-token.ts`). Das Formular holt das Token beim ersten Klick oder Tastendruck (`requestFormToken`); der Server misst damit die Ausfüllzeit selbst (mindestens 3 Sekunden, höchstens 24 Stunden). Ohne gültiges Token wird nichts gesendet; dieselbe Anfrage zweimal gesendet ergibt keine zweite E-Mail.
2. Validierung aller Felder auf dem Server (Zod, `src/lib/contact/schema.ts`) und des optionalen Anforderungsprofils (PDF oder Word bis 4 MB, geprüft am Dateiinhalt, `src/lib/uploads.ts`)
3. Inhaltsprüfung (`src/lib/contact/spam.ts`): viele Links, Link-Markup, kyrillische oder asiatische Schrift, typische Werbe- und SEO-Texte. Trifft sie zu, wird nichts gesendet und die Person gebeten, direkt an `info@kovali.ch` zu schreiben. So geht auch bei einem Fehlalarm keine Anfrage verloren.
4. Rate Limit pro Absender (gesalzener IP-Hash, im Speicher und optional in Neon) und für eine Welle von vielen Adressen (höchstens 15 verschiedene Absender pro Stunde je Server-Instanz, 20 in Neon; gezählt werden nur zugestellte Anfragen)
5. Referenznummer erzeugen, E-Mail über Resend senden (Reply-To an die Absenderin oder den Absender)
6. Optional in Neon speichern, mit Versandstatus `sent` oder `failed` (nur die Textfelder; ein hochgeladenes Anforderungsprofil geht nur als E-Mail-Anhang mit). Die Tabelle hat eine Spalte `service`: die gewählte Leistung, `mehrere` oder `offen`. Laufzeit, Pensum, Voraussetzungen und bei mehreren Leistungen deren Liste stehen am Anfang von `message`.
7. Erfolgs- oder Fehlermeldung mit Referenz; bei Fehlern mit Hinweis auf `info@kovali.ch`

Das Formular richtet sich an Unternehmen: Pflicht sind Art der Anfrage, Beschreibung, Unternehmen, Name, E-Mail und die Einwilligung. Freiwillig sind Leistungen (Mehrfachauswahl), Beginn, Laufzeit, Pensum, Arbeitsmodell, Einsatzort, Voraussetzungen, Telefon, Nachricht und das Anforderungsprofil.

API-Schlüssel werden nur auf dem Server gelesen (`src/lib/env.ts`, `server-only`). Das Formular braucht JavaScript für das Spamschutz-Token; ohne JavaScript zeigt es einen Hinweis auf `info@kovali.ch`.

Abgewiesene Anfragen stehen im Vercel-Log als `contact.spam` mit dem Grund (`honeypot`, `token_missing`, `token_invalid`, `token_expired`, `token_too_fast`, `content` mit den Signalen), ohne Inhalt der Anfrage.
Ohne Resend-Variablen zeigt die Produktion statt des Formulars die E-Mail-Adresse. Preview-Deployments ohne Resend laufen automatisch im Testmodus (`CONTACT_DRY_RUN`): Das Formular ist sichtbar, prüft alles und versendet nichts.
Vorauswahl per Link: `/kontakt?leistung=business-analysis` oder `/kontakt?anfrage=contracting`.

Wegen des Uploads ist `serverActions.bodySizeLimit` in `next.config.ts` auf 4.5 MB gesetzt, die Obergrenze von Vercel für Anfragen.

## Qualitätssicherung

Vor jedem Merge:

```bash
npm run lint && npm run typecheck && npm run build
```

Geprüft beim Aufbau: Build und TypeScript ohne Fehler, ESLint ohne Befund, axe-Prüfung (WCAG 2.2 AA) auf allen Seiten in Desktop- und Mobilbreite ohne Befund, keine horizontale Scrollbar bei 390 px, alle Formularszenarien (Validierung, Honeypot, zu schnelles Absenden, Rate Limit, Versandfehler, Erfolg, Vorauswahl), 404 für unbekannte Seiten.
