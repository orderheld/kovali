import { EmailLink } from "@/components/contact/email";
import { LegalPage, sectionCounter } from "@/components/sections/legal-page";
import { legalEntityName, site } from "@/config/site";
import { publicEmail } from "@/content/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Datenschutzerklärung",
  description:
    `Datenschutzerklärung von ${site.brand} nach dem Schweizer Datenschutzgesetz (DSG): welche Personendaten bearbeitet werden, zu welchem Zweck und welche Rechte Sie haben.`,
  path: "/datenschutz",
});


export default function DatenschutzPage() {
  const { contact } = site;
  const { address } = contact;
  const email = publicEmail();
  const section = sectionCounter();
  return (
    <LegalPage
      title="Datenschutzerklärung"
      heading={<>Datenschutz&shy;erklärung</>}
      path="/datenschutz"
      updated="Dezember 2026"
    >
      <p>
        Diese Datenschutzerklärung informiert darüber, welche Personendaten beim Besuch dieser Website, bei einer
        Kontaktaufnahme und in der Zusammenarbeit mit Kunden und Partnern bearbeitet werden. Sie richtet sich nach dem
        Schweizer Bundesgesetz über den Datenschutz (DSG).
      </p>

      <h2>{section("Verantwortliche Stelle")}</h2>
      <p>
        {legalEntityName()} ({site.brand})
        <br />
        {contact.person}
        <br />
        {address.street}, {address.postalCode}&nbsp;{address.city}, {address.country}
        <br />
        E-Mail: <EmailLink parts={email} />
      </p>
      <p>Für alle Anliegen zum Datenschutz können Sie sich an diese Adresse wenden.</p>

      <h2>{section("Besuch der Website")}</h2>
      <p>
        Die Website wird bei Vercel Inc. (USA) betrieben. Beim Aufruf einer Seite werden technisch notwendige Daten
        bearbeitet und in Server-Protokollen kurzzeitig gespeichert: IP-Adresse, Datum und Uhrzeit, aufgerufene
        Adresse, Referrer sowie Browser und Betriebssystem. Diese Daten dienen dem sicheren und stabilen Betrieb der
        Website und werden nicht mit anderen Daten zusammengeführt.
      </p>

      <h2>{section("Cookies und Tracking")}</h2>
      <p>
        Die öffentlichen Seiten dieser Website setzen keine Cookies und verwenden keine Analyse-, Werbe- oder
        Tracking-Dienste. Es sind keine Social-Media-Plugins eingebunden. Schriften und Grafiken werden direkt von dieser
        Website geladen, es besteht keine Verbindung zu Schriftanbietern wie Google Fonts.
      </p>
      <p>
        Nur wer sich im internen Verwaltungsbereich von {site.brand} anmeldet, erhält ein technisch notwendiges Sitzungscookie. Es enthält eine zufällige Kennung, dient
        ausschliesslich der Anmeldung und wird beim Abmelden gelöscht.
      </p>

      <h2>{section("Kontakt per E-Mail")}</h2>
      <p>
        Anfragen nimmt {site.brand} per E-Mail entgegen. Wenn Sie eine E-Mail senden, werden Ihre E-Mail-Adresse, Ihr
        Name, die Angaben in Ihrer Nachricht und allfällige Anhänge bearbeitet. Zweck ist die Beantwortung Ihrer Anfrage
        und gegebenenfalls die Vorbereitung einer Zusammenarbeit. Das Postfach von {site.brand} liegt beim Schweizer
        Hosting-Anbieter cyon AG.
      </p>
      <p>
        Bis Dezember 2026 bot diese Website ein Kontaktformular an. Soweit damals Anfragen über das Formular eingingen,
        liegen sie in einer Datenbank des Anbieters Neon (Neon, Inc., USA) mit Speicherort in Frankfurt am Main
        (Deutschland) und werden nach der unten genannten Frist automatisch gelöscht. Über die Website werden keine
        neuen Anfragen mehr gespeichert.
      </p>

      <h2>{section("Zusammenarbeit mit Kunden und Partnern")}</h2>
      <p>
        Entsteht eine Zusammenarbeit, speichert {site.brand} Name, Funktion, E-Mail-Adresse und Telefonnummer der
        Kontaktpersonen bei Kunden und Partnern sowie Verträge und Korrespondenz in einer internen Datenbank beim
        Anbieter Neon in Frankfurt am Main (Deutschland). Dokumente werden dort verschlüsselt gespeichert. Zugriff hat
        nur {site.brand}.
      </p>

      <h2>{section("Bekanntgabe ins Ausland")}</h2>
      <p>
        Die interne Datenbank liegt in Frankfurt am Main (Deutschland), die Server-Funktionen dieser Website laufen
        ebenfalls in Frankfurt. Deutschland bietet nach dem Schweizer Datenschutzrecht einen angemessenen Schutz. Die
        Website wird bei Vercel betrieben, die Datenbank bei Neon. Beide sind Unternehmen aus den USA und können
        Personendaten auch dort bearbeiten. Die Bekanntgabe in die USA erfolgt gestützt auf die Zertifizierung der
        Anbieter unter dem Swiss-U.S. Data Privacy Framework, das der Bundesrat als angemessenen Schutz anerkannt hat,
        oder auf Standardvertragsklauseln, die vom Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)
        anerkannt sind. Die Dienstleister bearbeiten die Daten ausschliesslich im Auftrag und nach Weisung von{" "}
        {site.brand}.
      </p>

      <h2>{section("Aufbewahrung")}</h2>
      <p>
        Personendaten werden nur so lange aufbewahrt, wie es für den jeweiligen Zweck nötig ist. Über das frühere
        Kontaktformular gespeicherte Anfragen werden nach spätestens zwölf Monaten automatisch gelöscht. Entsteht eine
        Geschäftsbeziehung, gelten die gesetzlichen Aufbewahrungspflichten, insbesondere für Verträge,
        Geschäftskorrespondenz und Buchhaltungsunterlagen.
      </p>

      <h2>{section("Datensicherheit")}</h2>
      <ul>
        <li>Die Übertragung zwischen Ihrem Browser und dieser Website ist mit TLS verschlüsselt.</li>
        <li>Dokumente werden vor dem Speichern verschlüsselt (AES-256).</li>
        <li>
          Auf die interne Datenbank hat nur {site.brand} Zugriff. Die Anmeldung erfordert ein Passwort und einen Code aus
          einer Authenticator-App, die Zahl der Fehlversuche ist begrenzt. Das Passwort wird nur als Hashwert gespeichert.
        </li>
        <li>
          Anmeldungen, Änderungen und Abrufe von Dokumenten werden in einem Zugriffsprotokoll festgehalten, das selbst
          keine Namen enthält.
        </li>
        <li>Der interne Verwaltungsbereich wird nicht von Suchmaschinen erfasst.</li>
      </ul>

      <h2>{section("Ihre Rechte")}</h2>
      <p>Im Rahmen des DSG haben Sie insbesondere folgende Rechte:</p>
      <ul>
        <li>Auskunft darüber, ob und welche Personendaten über Sie bearbeitet werden</li>
        <li>Berichtigung unrichtiger Personendaten</li>
        <li>Löschung oder Einschränkung der Bearbeitung, soweit keine Pflicht zur Aufbewahrung besteht</li>
        <li>Herausgabe oder Übertragung Ihrer Personendaten in einem gängigen elektronischen Format</li>
        <li>Widerspruch gegen eine Bearbeitung</li>
      </ul>
      <p>
        Für die Ausübung dieser Rechte genügt eine E-Mail an <EmailLink parts={email} />. Die Auskunft ist
        kostenlos und erfolgt innerhalb von 30&nbsp;Tagen, auf Wunsch auch in einem maschinenlesbaren Format. Zur Prüfung
        Ihrer Identität kann ein Nachweis verlangt werden. Eine erteilte Einwilligung können Sie jederzeit widerrufen.
        Sie haben zudem das Recht, sich beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) zu
        beschweren.
      </p>

      <h2>{section("Änderungen")}</h2>
      <p>
        Diese Datenschutzerklärung kann angepasst werden, wenn sich die Website oder die eingesetzten Dienste ändern.
        Massgebend ist die auf dieser Seite veröffentlichte Fassung.
      </p>
    </LegalPage>
  );
}
