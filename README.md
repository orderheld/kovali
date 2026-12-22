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
| Kontakt | Kontaktformular (Server Action, Versand über Resend, Spamschutz ohne Cookies), eingeschaltet mit `CONTACT_FORM_ENABLED`. Daneben immer die E-Mail-Adresse, gegen einfache Adress-Sammler geschützt |
| Hosting | Vercel (Region Frankfurt), Domain und DNS bei cyon |

## Lokal starten

```bash
npm install
cp .env.example .env.local   # für die Website selbst ist keine Variable nötig
npm run dev                  # http://localhost:3000
```

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build, prüft TypeScript und die statische Ausgabe |
| `npm run start` | Produktions-Build lokal starten |
| `npm run lint` | ESLint |
| `npm run typecheck` | Routentypen erzeugen und `tsc` ausführen |
| `npm run check:launch` | Offene Firmen- und Kontaktangaben auflisten |
| `npm run brand` | Logo-Dateien neu erzeugen (Python 3 und `fonttools` nötig) |

## Struktur

```
src/
  app/                    Root-Layout, sitemap.ts, robots.ts, manifest.ts, Icons, 404
    (site)/               Öffentliche Website (statisch vorgerendert, eigenes Layout mit Header und Footer)
      leistungen/[slug]/  Eigene Seite pro Leistung
    (site)/kontakt/       Kontaktseite, Formular und Server Action
    api/cron/retention/   Täglicher Lösch-Job für gespeicherte Anfragen (Neon)
  components/             Layout, Abschnitte, UI-Bausteine, Logo
  config/site.ts          Firmen-, Kontakt- und Rechtsangaben, aktive Logo-Richtung
  content/                Alle Texte: Startseite, Leistungen, Unternehmen, Insights
  lib/                    SEO und strukturierte Daten, E-Mail-Adresse, Hilfsfunktionen
brand/                    Logo-Generator und alle drei Logo-Richtungen als SVG
docs/                     Go-live-Anleitung, Redaktionsplan
```

## Inhalte pflegen

- **Firmendaten** (Name, Rechtsform, UID, MWST-Nummer, Adresse, E-Mail, Telefon, Domain): nur in `src/config/site.ts`. Impressum, Footer, Kontaktseite und strukturierte Daten lesen von dort. Werte mit `confirmed: false` meldet `npm run check:launch`.
- **Markenname**: nur `site.brand` in `src/config/site.ts`. Seiten, Metadaten und strukturierte Daten lesen ihn von dort. Logo-Dateien, Favicon und Teilen-Bild (`public/opengraph-image.jpg`) zeigen den Namen als Grafik und müssen bei einem neuen Namen neu erzeugt werden (siehe `brand/README.md`).
- **Umfang** (Ferhat Demir, 17.12.2026): Inhalte wie montevia-solutions.ch aufgebaut, nur deren Gliederung, kein Text und kein Design übernommen. Seiten: Start, Leistungen mit je einer eigenen Seite pro Leistung (seit 22.12.2026), Über uns, Insights, Kontakt, Impressum, Datenschutz. Keine Seite «Zusammenarbeit», kein Menü mit Unterpunkten, keine Werkzeuge oder Tool-Logos.
- **Leistungen**: `src/content/services.ts`, genau drei: Business Analysis, Requirements Engineering, Testmanagement und Test Engineering. Jede hat Name, einen Satz für die Kachel auf der Startseite (`summary`), eine Einleitung und höchstens sechs Aufgaben für `/leistungen` sowie unter `page` den Inhalt ihrer eigenen Seite `/leistungen/<slug>`: Meta-Titel und -Beschreibung, Ausgangslage, was KOVALI übernimmt, was der Kunde erhält, Ablauf, passende Artikel und Schlussaufruf.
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

## Kontakt

Anfragen kommen über das Kontaktformular auf `/kontakt` oder per E-Mail an die Adresse aus `site.contact.email` in `src/config/site.ts`.

- **Formular**: erscheint nur, wenn `CONTACT_FORM_ENABLED=true` und die Resend-Werte sowie `CONTACT_IP_SALT` gesetzt sind (`isContactFormActive()` in `src/lib/env.ts`), oder im Testmodus mit `CONTACT_DRY_RUN=true`. Sonst zeigen Kontaktseite, Schlussband und Leistungsseiten nur die E-Mail-Adresse. Einrichtung in `docs/GO-LIVE.md`, Abschnitt 4.
- Server Action `src/app/(site)/kontakt/actions.ts`, Logik in `src/lib/contact/` (Validierung, Spamschutz, Mengenbegrenzung, Versand, Ablage). Spamschutz: Honeypot, signiertes Formular-Token mit Mindestzeit, Inhaltsprüfung, Begrenzung pro Absender und insgesamt. Kein Captcha, keine Cookies.
- Leistungsseiten verlinken auf `/kontakt?leistung=<slug>#formular`, das Formular wählt die Leistung vor.
- `src/components/contact/email.tsx`: `EmailLink`, `EmailText` und `CopyButton`. Der Server gibt die Adresse nur in zwei Teilen weiter (`publicEmail()` in `src/content/contact.ts`). Im HTML steht sie deshalb nie am Stück, und der `mailto:`-Link entsteht erst im Browser.
- In strukturierten Daten wird das «@» als `\u0040` geschrieben (`src/components/seo/json-ld.tsx`).
- Gespeicherte Anfragen liegen in der Tabelle `contact_requests` (Neon) und werden vom täglichen Lösch-Job nach der Frist gelöscht (`CONTACT_RETENTION_DAYS`, Standard 365 Tage). Die Tabelle und ihre Migration gehören zum Admin-Bereich.

## Qualitätssicherung

Vor jedem Merge:

```bash
npm run lint && npm run typecheck && npm run build
```

Geprüft beim Aufbau: Build und TypeScript ohne Fehler, ESLint ohne Befund, axe-Prüfung (WCAG 2.2 AA) auf allen Seiten in Desktop- und Mobilbreite ohne Befund, keine horizontale Scrollbar bei 390 px, 404 für unbekannte Seiten. Seit 22.12.2026 zusätzlich: Die E-Mail-Adresse steht in keinem ausgelieferten HTML am Stück.
