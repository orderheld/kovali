# Go-live-Anleitung KOVALI

Diese Anleitung führt Schritt für Schritt von diesem Repository zur öffentlichen Website unter `www.kovali.ch`.
Reihenfolge einhalten: Zuerst die offenen Angaben klären, dann Vercel, Domain, Kontaktformular und zum Schluss Search Console.

| Schritt | Wo | Dauer |
| --- | --- | --- |
| 1. Offene Angaben bestätigen | `src/config/site.ts` | kurz |
| 2. Vercel-Projekt anlegen | vercel.com | kurz |
| 3. Domain bei cyon verbinden | my.cyon.ch + Vercel | DNS braucht bis zu einigen Stunden |
| 4. Kontaktformular (Resend) | resend.com + my.cyon.ch + Vercel | DNS-Prüfung kann einige Stunden dauern |
| 5. Neon (Datenbank) | neon.tech | kurz |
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
| `RESEND_API_KEY` | Schritt 4 | leer | Versand der Formular-Anfragen |
| `CONTACT_TO_EMAIL` | `info@kovali.ch` | – | Postfach für Anfragen |
| `CONTACT_FROM_EMAIL` | `KOVALI Website <website@kovali.ch>` | – | Absender auf der in Resend verifizierten Domain |
| `CONTACT_IP_SALT` | Zufallswert (`openssl rand -hex 32`) | – | Nicht umkehrbare IP-Kennung für die Mengenbegrenzung |
| `CONTACT_FORM_ENABLED` | `true`, erst wenn Resend «Verified» zeigt | leer | Schaltet das Formular ein. Ohne den Wert zeigt die Website nur die E-Mail-Adresse |
| `CONTACT_DRY_RUN` | leer oder `false` | `true` | `true` zeigt das Formular im Testmodus und versendet nichts |
| `DATABASE_URL` | Schritt 5 | leer | Datenbank des Admin-Bereichs, auch Ablage der Anfragen |
| `CRON_SECRET` | Zufallswert | – | Schützt den täglichen Lösch-Job |
| `CONTACT_RETENTION_DAYS` | `365` | – | Löschfrist der gespeicherten Anfragen |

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

## 4. Kontaktformular (Resend)

Das Formular auf `/kontakt` sendet jede Anfrage über [Resend](https://resend.com) an `info@kovali.ch`. Antworten gehen direkt an die Absenderin oder den Absender (Reply-To). Neben dem Formular steht immer auch die E-Mail-Adresse.

Das Formular erscheint erst, wenn `CONTACT_FORM_ENABLED=true` und `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` sowie `CONTACT_IP_SALT` gesetzt sind. Solange das nicht der Fall ist, zeigen alle Seiten nur die E-Mail-Adresse. So geht keine Anfrage verloren, während Resend die Domain noch nicht bestätigt hat.

1. In Resend unter **Domains** die Domain `kovali.ch` öffnen (Region EU, Irland). Resend zeigt die nötigen DNS-Einträge: einen TXT-Eintrag auf `resend._domainkey` (DKIM) sowie einen MX- und einen TXT-Eintrag auf `send` (Rücklauf und SPF).
2. Diese Einträge exakt so im cyon-DNS-Editor ([my.cyon.ch](https://my.cyon.ch)) anlegen. Sie liegen auf eigenen Namen und berühren MX und SPF der Hauptdomain nicht. Die bestehenden Einträge für `info@kovali.ch` bleiben unverändert.
3. In Resend **Verify** klicken und warten, bis die Domain als *Verified* erscheint.
4. **API Keys → Create API Key** mit Berechtigung *Sending access*, eingeschränkt auf `kovali.ch`. Den Schlüssel als `RESEND_API_KEY` in Vercel (nur Production) eintragen.
5. In Vercel (Production) `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` und `CONTACT_IP_SALT` setzen (siehe Tabelle oben), dann `CONTACT_FORM_ENABLED=true`.
6. Neu deployen (*Deployments → Redeploy*). Die Seiten sind statisch, Variablen greifen erst nach einem neuen Deployment.
7. Auf `www.kovali.ch/kontakt` eine Testanfrage senden und prüfen, ob sie in `info@kovali.ch` ankommt.

**Was passiert bei Fehlern?** Jede Anfrage erhält eine Referenz (z. B. `KOV-20261013-7KQ4`). Diese wird angezeigt, mit der E-Mail versendet und im Vercel-Log protokolliert (ohne Personendaten). Kann die E-Mail nicht versendet werden, sieht die Person eine Fehlermeldung mit Referenz und der E-Mail-Adresse. Ist Neon eingerichtet, wird die Anfrage trotzdem gespeichert, mit Status `failed`.

**Fehlersuche:** Im Vercel-Log (*Logs*) nach `contact.received` suchen. Das Feld `emailError` enthält die Meldung von Resend. Meldet Resend, die Domain sei nicht verifiziert: `dig kovali.ch NS` muss `ns1.cyon.ch` und `ns2.cyon.ch` zeigen, und `dig resend._domainkey.kovali.ch TXT` muss den DKIM-Schlüssel liefern.

**Schutz vor Missbrauch:** verstecktes Honeypot-Feld, signiertes Formular-Token mit Ausfüllzeit, die der Server misst (mindestens 3 Sekunden), Inhaltsprüfung auf Spam-Merkmale (viele Links, Werbetexte, fremde Schriften), Begrenzung auf fünf Anfragen pro 15 Minuten und Absender sowie höchstens 15 verschiedene Absender pro Stunde (zusätzlich über die Datenbank, falls Neon aktiv ist), serverseitige Validierung aller Felder. Abgewiesene Anfragen stehen im Vercel-Log als `contact.spam`. Kein Captcha, keine Cookies, kein Drittanbieter.

**E-Mail-Empfang** (Postfach bei cyon), geprüft am 22.12.2026:

- `dig kovali.ch NS`: `ns1.cyon.ch`, `ns2.cyon.ch`
- `dig kovali.ch MX`: `mail.kovali.ch` (Priorität 0)
- `dig kovali.ch TXT`: SPF `v=spf1 include:spf.protection.cyon.net -all`
- `dig default._domainkey.kovali.ch TXT`: DKIM-Schlüssel von cyon
- `dig _dmarc.kovali.ch TXT`: `v=DMARC1; p=none;`

Am 22.12.2026 fehlten die Resend-Einträge `resend._domainkey` und `send` noch.

## 5. Neon (Datenbank)

Die Datenbank gehört zum Admin-Bereich. Die Tabelle `contact_requests` hält zusätzlich jede Formular-Anfrage, damit bei einer E-Mail-Störung nichts verloren geht, und dient der Mengenbegrenzung. Gespeichert wird erst, wenn `DATABASE_URL`, `CRON_SECRET` und `CONTACT_IP_SALT` gesetzt sind. Der tägliche Cron-Job (`vercel.json`, 03:00 UTC) löscht Anfragen nach `CONTACT_RETENTION_DAYS` (zwölf Monate, wie in der Datenschutzerklärung). Die Tabelle legt die Website bei der ersten Anfrage selbst an. Prüfen: `select reference, created_at, email_status from contact_requests order by created_at desc;`

## 6. Google Search Console

Eingerichtet sind die Domain-Property `kovali.ch` (TXT-Eintrag `google-site-verification=…` bei cyon) und seit 22.12.2026 die URL-Präfix-Property `https://www.kovali.ch/`. Diese ist zusätzlich über das HTML-Tag bestätigt: `site.googleSiteVerification` in `src/config/site.ts`, überschreibbar mit `GOOGLE_SITE_VERIFICATION`.

1. Unter **Sitemaps** `https://www.kovali.ch/sitemap.xml` einreichen.
2. Mit der **URL-Prüfung** die Startseite, `/leistungen`, die drei Leistungsseiten, `/kontakt` und neue Artikel zur Indexierung anmelden.
3. Optional: [Bing Webmaster Tools](https://www.bing.com/webmasters) über den Import aus der Search Console einrichten.

## 7. Rechtliche Schlusskontrolle

- [ ] Impressum: Firmenname, Adresse, E-Mail, UID, MWST-Nummer und Handelsregister (wie in `src/config/site.ts`) korrekt.
- [ ] Datenschutzerklärung: Regionen der Anbieter bestätigen (Vercel Funktionen Frankfurt, Neon Frankfurt, Resend EU) und prüfen, ob Vercel, Neon und Resend unter dem Swiss-U.S. Data Privacy Framework zertifiziert sind ([dataprivacyframework.gov](https://www.dataprivacyframework.gov)). Andernfalls bleibt der Hinweis auf Standardvertragsklauseln massgebend.
- [ ] Auftragsverarbeitungsverträge (DPA) von Vercel, Neon und Resend in den jeweiligen Konten akzeptieren bzw. herunterladen.
- [ ] Markenrecherche für «KOVALI» beim IGE ([swissreg.ch](https://www.swissreg.ch)), bevor Logo und Domain auf Drucksachen erscheinen.
- [ ] Zusammenarbeitsmodelle (Subunternehmen, Teilmandat) rechtlich prüfen lassen. Die Website erwähnt ausdrücklich, dass Personalverleih und Arbeitsvermittlung derzeit nicht angeboten werden.
- [ ] Die Insights-Artikel fachlich gegenlesen.
- [x] Porträtfoto für Startseite, Warum KOVALI, Für Unternehmen und Kontakt: freigestelltes Bild in `src/assets/ferhat-demir.webp` (Avatar: `ferhat-demir-avatar.webp`), eingebunden über `founder.portrait` in `src/content/company.ts`.

## 8. Abnahmetest nach Go-live

- [ ] `https://kovali.ch` leitet auf `https://www.kovali.ch` um, Schloss-Symbol im Browser.
- [ ] Alle Seiten in der Hauptnavigation und im Footer öffnen, auch auf dem Smartphone.
- [ ] Kontaktseite: «Adresse kopieren» kopiert `info@kovali.ch`, der Link auf die Adresse öffnet das Mailprogramm mit Betreff und Vorlage. Eine Test-E-Mail von einer fremden Adresse kommt an.
- [ ] Ohne Formular (`CONTACT_FORM_ENABLED` nicht gesetzt): «E-Mail schreiben» auf der Kontaktseite öffnet das Mailprogramm, der E-Mail-Knopf einer Leistungsseite setzt den Betreff mit dem Namen der Leistung.
- [ ] Mit Formular: leer absenden (Hinweise erscheinen), dann vollständig ausfüllen und senden. Die E-Mail mit allen Angaben und der Referenz kommt bei `info@kovali.ch` an, «Antworten» geht an die eingegebene Adresse (Spam-Ordner prüfen). Auf einer Leistungsseite öffnet «Anfrage stellen» das Formular mit vorgewählter Leistung.
- [ ] `/partner`, `/fachleute`, `/ueber-uns`, `/warum-wir`, `/warum-kovali` und `/branchen` leiten direkt auf `/unternehmen` um, `/it-consulting` auf `/leistungen`.
- [ ] `https://www.kovali.ch/sitemap.xml` und `/robots.txt` sind erreichbar.
- [ ] Vorschau beim Teilen prüfen, z. B. mit dem [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
- [ ] Sicherheits-Header prüfen, z. B. mit [securityheaders.com](https://securityheaders.com).
- [ ] Lighthouse in Chrome (Performance, Barrierefreiheit, SEO) laufen lassen.
