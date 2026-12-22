# Go-live-Anleitung KOVALI

Diese Anleitung führt Schritt für Schritt von diesem Repository zur öffentlichen Website unter `www.kovali.ch`.
Reihenfolge einhalten: Zuerst die offenen Angaben klären, dann Vercel, Domain und zum Schluss Search Console.

| Schritt | Wo | Dauer |
| --- | --- | --- |
| 1. Offene Angaben bestätigen | `src/config/site.ts` | kurz |
| 2. Vercel-Projekt anlegen | vercel.com | kurz |
| 3. Domain bei cyon verbinden | my.cyon.ch + Vercel | DNS braucht bis zu einigen Stunden |
| 4. E-Mail-Empfang prüfen | cyon | kurz |
| 5. Neon (für den Admin-Bereich) | neon.tech | kurz |
| 6. Google Search Console | search.google.com/search-console | kurz |
| 7. Rechtliche Schlusskontrolle | Checkliste unten | |
| 8. Abnahmetest nach Go-live | Browser | kurz |

---

## 1. Offene Angaben bestätigen

```bash
npm run check:launch
```

Das Skript listet alle Werte in `src/config/site.ts`, die noch `confirmed: false` haben, und fehlende Umgebungsvariablen.
Bestätigt sind bereits Firmenname in der Schreibweise des Handelsregisters (webnova solutions F. Demir), Handelsregister (Kanton Solothurn, laut Zefix am 27.11.2026), E-Mail (info@kovali.ch) sowie UID und MWST-Nummer (`legal.uid`, `legal.vatNumber`, laut ESTV-Portal am 26.11.2026).

Noch offen:

- **Domain**: `kovali.ch` registriert? Falls ja, `url.confirmed` auf `true` setzen.
- **Telefon**: nur eintragen, wenn die Nummer öffentlich sein soll.

Beim Wechsel zur GmbH: `legal.form` auf `"gmbh"` setzen, Firmenname, UID, MWST-Nummer und Handelsregister anpassen. Impressum, Footer und strukturierte Daten übernehmen die Werte automatisch. Die E-Mail-Signatur (Projektdateien, `kovali-brand/email-signatur/`) muss von Hand nachgeführt werden.

## 2. Vercel

1. Auf [vercel.com](https://vercel.com) mit GitHub anmelden, **Add New → Project**, Repository `orderheld/kovali` importieren.
2. Framework wird als Next.js erkannt. Build-Befehl und Output nicht ändern.
3. **Plan**: Für eine geschäftliche Website ist der **Pro-Plan** nötig. Der Hobby-Plan ist laut Vercel nur für private, nicht kommerzielle Nutzung erlaubt.
4. **Umgebungsvariablen** unter *Settings → Environment Variables* (Werte siehe `.env.example`):

| Variable | Production | Preview | Hinweis |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | erst mit eigener Domain: `https://www.kovali.ch` | gleich | Für Canonical-URLs und Sitemap. Solange die Seite auf `*.vercel.app` läuft, gilt diese Adresse |
| `DATABASE_URL` | Schritt 5 | leer | Datenbank des Admin-Bereichs |
| `CRON_SECRET` | Zufallswert | – | Schützt den täglichen Lösch-Job |
| `CONTACT_RETENTION_DAYS` | `365` | – | Löschfrist der früher über das Formular gespeicherten Anfragen |

5. **Deploy** auslösen. Die Funktionsregion ist in `vercel.json` auf Frankfurt (`fra1`) gesetzt.
6. Suchmaschinen indexieren nur die Produktion auf der eigenen Domain. Preview-Deployments und die Adresse `*.vercel.app` tragen ein `noindex`-Tag, bis eine eigene Domain verbunden und neu deployt ist.

## 3. Domain bei cyon verbinden

1. In Vercel unter *Settings → Domains* `www.kovali.ch` und `kovali.ch` hinzufügen.
   `www.kovali.ch` als Hauptdomain wählen, `kovali.ch` leitet darauf um.
2. Im cyon-Kundenbereich ([my.cyon.ch](https://my.cyon.ch)) den DNS-Editor der Domain öffnen und die Einträge setzen, die Vercel anzeigt. Üblich sind:

| Typ | Name | Wert |
| --- | --- | --- |
| A | `kovali.ch` (bzw. `@`) | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

   Zeigt Vercel andere Werte an, gelten die Werte aus Vercel.
3. **Wichtig:** Bestehende **MX-Einträge** und den SPF-Eintrag der E-Mail bei cyon **nicht ändern**, sonst kommt keine E-Mail mehr an `info@kovali.ch` an. Bestehende A- oder AAAA-Einträge für `@` und `www`, die auf cyon zeigen, ersetzen bzw. entfernen.
   **Die Nameserver bleiben bei cyon** (`ns1.cyon.ch`, `ns2.cyon.ch`). Vercel bietet an, auf die Vercel-Nameserver zu wechseln: nicht machen. Sonst gelten die Einträge bei cyon nicht mehr, E-Mails an `@kovali.ch` kommen nicht an.
4. Warten, bis Vercel die Domain als *Valid Configuration* meldet. Das SSL-Zertifikat erstellt Vercel automatisch.
5. `NEXT_PUBLIC_SITE_URL` auf `https://www.kovali.ch` setzen und neu deployen (*Deployments → Redeploy*). Erst danach gibt die Website die Indexierung frei und verweist in Canonical-URLs, Sitemap und Vorschaubildern auf die eigene Domain.

## 4. E-Mail-Empfang prüfen

Anfragen kommen nur per E-Mail an `info@kovali.ch` (kein Formular seit 22.12.2026). Das Postfach liegt bei cyon. Geprüft am 22.12.2026:

- `dig kovali.ch NS`: `ns1.cyon.ch`, `ns2.cyon.ch`
- `dig kovali.ch MX`: `mail.kovali.ch` (Priorität 0)
- `dig kovali.ch TXT`: SPF `v=spf1 include:spf.protection.cyon.net -all`
- `dig default._domainkey.kovali.ch TXT`: DKIM-Schlüssel von cyon
- `dig _dmarc.kovali.ch TXT`: `v=DMARC1; p=none;`

Die früheren Resend-Einträge (`resend._domainkey`, `send`) werden nicht mehr gebraucht.

## 5. Neon (für den Admin-Bereich)

Die Datenbank gehört zum Admin-Bereich. Die Tabelle `contact_requests` enthält die Anfragen, die bis Dezember 2026 über das frühere Kontaktformular eingingen. Der tägliche Cron-Job (`vercel.json`, 03:00 UTC) löscht sie nach `CONTACT_RETENTION_DAYS` (zwölf Monate, wie in der Datenschutzerklärung). Dafür muss `CRON_SECRET` gesetzt sein.

## 6. Google Search Console

Eingerichtet sind die Domain-Property `kovali.ch` (TXT-Eintrag `google-site-verification=…` bei cyon) und seit 22.12.2026 die URL-Präfix-Property `https://www.kovali.ch/`. Diese ist zusätzlich über das HTML-Tag bestätigt: `site.googleSiteVerification` in `src/config/site.ts`, überschreibbar mit `GOOGLE_SITE_VERIFICATION`.

1. Unter **Sitemaps** `https://www.kovali.ch/sitemap.xml` einreichen.
2. Mit der **URL-Prüfung** die Startseite, `/leistungen`, die drei Leistungsseiten, `/kontakt` und neue Artikel zur Indexierung anmelden.
3. Optional: [Bing Webmaster Tools](https://www.bing.com/webmasters) über den Import aus der Search Console einrichten.

## 7. Rechtliche Schlusskontrolle

- [ ] Impressum: Firmenname, Adresse, E-Mail, UID, MWST-Nummer und Handelsregister (wie in `src/config/site.ts`) korrekt.
- [ ] Datenschutzerklärung: Regionen der Anbieter bestätigen (Vercel Funktionen Frankfurt, Neon Frankfurt) und prüfen, ob Vercel und Neon unter dem Swiss-U.S. Data Privacy Framework zertifiziert sind ([dataprivacyframework.gov](https://www.dataprivacyframework.gov)). Andernfalls bleibt der Hinweis auf Standardvertragsklauseln massgebend.
- [ ] Auftragsverarbeitungsverträge (DPA) von Vercel und Neon in den jeweiligen Konten akzeptieren bzw. herunterladen.
- [ ] Sind alle früheren Formular-Anfragen gelöscht (spätestens Dezember 2027): den Absatz zum früheren Kontaktformular in `src/app/(site)/datenschutz/page.tsx` entfernen.
- [ ] Markenrecherche für «KOVALI» beim IGE ([swissreg.ch](https://www.swissreg.ch)), bevor Logo und Domain auf Drucksachen erscheinen.
- [ ] Zusammenarbeitsmodelle (Subunternehmen, Teilmandat) rechtlich prüfen lassen. Die Website erwähnt ausdrücklich, dass Personalverleih und Arbeitsvermittlung derzeit nicht angeboten werden.
- [ ] Die Insights-Artikel fachlich gegenlesen.
- [x] Porträtfoto für Startseite, Warum KOVALI, Für Unternehmen und Kontakt: freigestelltes Bild in `src/assets/ferhat-demir.webp` (Avatar: `ferhat-demir-avatar.webp`), eingebunden über `founder.portrait` in `src/content/company.ts`.

## 8. Abnahmetest nach Go-live

- [ ] `https://kovali.ch` leitet auf `https://www.kovali.ch` um, Schloss-Symbol im Browser.
- [ ] Alle Seiten in der Hauptnavigation und im Footer öffnen, auch auf dem Smartphone.
- [ ] Kontaktseite: «E-Mail schreiben» öffnet das Mailprogramm mit Betreff und Vorlage, «Adresse kopieren» kopiert `info@kovali.ch`. Eine Test-E-Mail von einer fremden Adresse kommt an.
- [ ] Eine Leistungsseite öffnen: Der E-Mail-Knopf setzt den Betreff mit dem Namen der Leistung.
- [ ] `/partner`, `/fachleute`, `/ueber-uns`, `/warum-wir`, `/warum-kovali` und `/branchen` leiten direkt auf `/unternehmen` um, `/it-consulting` auf `/leistungen`.
- [ ] `https://www.kovali.ch/sitemap.xml` und `/robots.txt` sind erreichbar.
- [ ] Vorschau beim Teilen prüfen, z. B. mit dem [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
- [ ] Sicherheits-Header prüfen, z. B. mit [securityheaders.com](https://securityheaders.com).
- [ ] Lighthouse in Chrome (Performance, Barrierefreiheit, SEO) laufen lassen.
