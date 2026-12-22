import { Mail } from "lucide-react";
import { CopyButton, EmailLink } from "@/components/contact/email";
import { PageBanner } from "@/components/sections/page-banner";
import { Portrait } from "@/components/sections/portrait";
import { buttonClasses } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { responseClause, site } from "@/config/site";
import { inquiryBody, inquiryDetailList, inquiryDetails, inquirySubject, publicEmail } from "@/content/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kontakt: Anfrage für Ihr IT-Projekt per E-Mail",
  description: `Anfrage an ${site.brand} per E-Mail: Nennen Sie Aufgabe, Start, Dauer, Pensum und Ort. ${site.contact.person} meldet sich persönlich mit einer ersten Einschätzung.`,
  path: "/kontakt",
});

/**
 * Contact page (since 22.12.2026 without a form, Ferhat Demir: spam): the e-mail address large
 * with "E-Mail schreiben" (opens the mail program with a short template) and "Adresse kopieren",
 * Ferhat Demir as the contact person, and what belongs in an inquiry. The address is protected
 * against simple collectors (src/lib/email-address.ts). No closing band: this page is the
 * contact itself.
 */
export default function KontaktPage() {
  const email = publicEmail();
  const subject = inquirySubject();
  return (
    <>
      <PageBanner
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ]}
        title="Kontakt"
        lead={`Schreiben Sie uns eine E-Mail. ${site.contact.person} liest jede Anfrage selbst und meldet sich mit einer ersten Einschätzung${responseClause()}.`}
      />

      <Section labelledBy="anfrage-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-hairline bg-canvas p-7 sm:p-10">
              <Mail aria-hidden strokeWidth={1.25} className="size-10 text-blue" />
              <h2 id="anfrage-title" className="mt-8 text-h3 text-graphite">
                Anfrage per E-Mail
              </h2>
              <p className="mt-3 text-muted">Für Unternehmen, öffentliche Organisationen, Beratungen und IT-Dienstleister.</p>
              <p className="mt-6 break-words text-h2s font-semibold text-blue">
                <EmailLink
                  parts={email}
                  subject={subject}
                  body={inquiryBody}
                  className="transition-colors hover:text-blue-700 hover:underline hover:decoration-2 hover:underline-offset-[6px]"
                />
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
                  E-Mail schreiben
                </EmailLink>
                <CopyButton parts={email} label="Adresse kopieren" variant="outline" />
              </div>
              <p className="mt-5 text-[0.9375rem] text-muted">
                «E-Mail schreiben» öffnet Ihr E-Mail-Programm mit einer kurzen Vorlage. Arbeiten Sie mit einem Webmail,
                kopieren Sie die Adresse.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-4 border-y border-hairline py-6">
              <Portrait size="md" />
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-graphite">{site.contact.person}</p>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{site.contact.role}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-h3 text-graphite">Was in Ihre Anfrage gehört</h2>
            <p className="mt-3 text-muted">
              Mit {inquiryDetailList} können wir Ihre Anfrage schnell einschätzen. Stichworte genügen.
            </p>
            <dl className="mt-6 border-b border-hairline">
              {inquiryDetails.map((d) => (
                <div key={d.label} className="grid grid-cols-[6rem_1fr] gap-x-4 border-t border-hairline py-4">
                  <dt className="font-semibold text-graphite">{d.label}</dt>
                  <dd className="text-[0.9375rem] text-muted">{d.hint}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[0.9375rem] text-muted">
              Gibt es ein Anforderungsprofil oder eine Ausschreibung, senden Sie diese als Anhang mit.
            </p>
            <CopyButton value={inquiryBody} label="Vorlage kopieren" variant="outline" size="sm" className="mt-6" />
          </div>
        </div>
      </Section>
    </>
  );
}
