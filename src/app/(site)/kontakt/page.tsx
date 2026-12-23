import { Suspense } from "react";
import { CopyButton, EmailLink } from "@/components/contact/email";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageBanner } from "@/components/sections/page-banner";
import { Portrait } from "@/components/sections/portrait";
import { buttonClasses } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Tile } from "@/components/ui/tile";
import { responseClause, site } from "@/config/site";
import { inquiryBody, inquiryDetailList, inquiryDetails, inquirySubject, publicEmail } from "@/content/contact";
import { isContactFormActive, serverEnv } from "@/lib/env";
import type { EmailParts } from "@/lib/email-address";
import { pageMetadata } from "@/lib/seo";
import { keepTogether } from "@/lib/utils";
import { ContactForm } from "./contact-form";
import { PreselectedContactForm } from "./preselected-form";

export const metadata = pageMetadata({
  title: "Kontakt: Anfrage für Ihr IT-Projekt",
  description: `Anfrage an ${site.brand}: Nennen Sie Aufgabe, Start, Dauer, Pensum und Ort. ${site.contact.person} meldet sich persönlich mit einer ersten Einschätzung.`,
  path: "/kontakt",
});

/**
 * Contact page. With the contact form switched on (isContactFormActive; Ferhat Demir,
 * 22.12.2026: "kontaktformular wieder einbauen"): the direct contact on the left (e-mail address
 * with copy button, Ferhat Demir as the contact person) and the form card on the right. Without
 * it: the e-mail card with "E-Mail schreiben" and "Adresse kopieren", and what belongs in an
 * inquiry. The address is protected against simple collectors in both (src/lib/email-address.ts).
 * No closing band: this page is the contact itself.
 */
export default function KontaktPage() {
  const formActive = isContactFormActive();
  const email = publicEmail();
  const intro = `${keepTogether(site.contact.person)} liest jede Anfrage selbst und meldet sich mit einer ersten Einschätzung${responseClause()}.`;
  return (
    <>
      <PageBanner
        title="Kontakt"
        lead={formActive ? `Beschreiben Sie Ihr Vorhaben im Formular oder per E-Mail. ${intro}` : `Schreiben Sie uns eine E-Mail. ${intro}`}
      />
      {formActive ? <WithForm email={email} /> : <EmailOnly email={email} />}
      <Breadcrumbs
        crumbs={[
          { name: "Start", path: "/" },
          { name: "Kontakt", path: "/kontakt" },
        ]}
      />
    </>
  );
}

const linkClass = "transition-colors hover:text-blue-700 hover:underline hover:decoration-2 hover:underline-offset-[6px]";

function ContactPerson() {
  return (
    <div className="flex items-center gap-4 py-6">
      <Portrait size="md" />
      <div className="min-w-0">
        <p className="font-semibold leading-snug text-graphite">{site.contact.person}</p>
        <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{site.contact.role}</p>
      </div>
    </div>
  );
}

/** Direct contact on the left, the form on the right (below it on small screens). */
function WithForm({ email }: { email: EmailParts }) {
  return (
    <Section labelledBy="kontakt-title" space="tight" className="pt-0 md:pt-0 lg:pb-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start lg:pt-4">
          <h2 id="kontakt-title" className="text-h2s text-graphite">
            Was wir für eine erste Einschätzung brauchen
          </h2>
          <p className="mt-4 text-muted">
            Nennen Sie {inquiryDetailList}. Stichworte genügen, ein Anforderungsprofil können Sie mitsenden.
          </p>

          <div className="mt-10 border-t border-hairline pt-8">
            <p className="text-[0.875rem] text-muted">Lieber per E-Mail?</p>
            <p className="mt-1 break-words text-h4 font-semibold text-blue">
              <EmailLink parts={email} subject={inquirySubject()} body={inquiryBody} className={linkClass} />
            </p>
            <CopyButton parts={email} label="Adresse kopieren" variant="outline" size="sm" className="mt-4" />
          </div>
          <div className="mt-8 border-t border-hairline">
            <ContactPerson />
          </div>
        </div>

        <div id="formular" className="scroll-mt-20 lg:col-span-8">
          <Tile reveal={false} className="p-6 sm:p-10 lg:p-14">
            <h2 className="sr-only">Kontaktformular</h2>
            <Suspense fallback={<ContactForm email={email} testMode={serverEnv.dryRun} />}>
              <PreselectedContactForm email={email} testMode={serverEnv.dryRun} />
            </Suspense>
          </Tile>
        </div>
      </div>
    </Section>
  );
}

/** The e-mail card with the template, and what belongs in an inquiry. */
function EmailOnly({ email }: { email: EmailParts }) {
  const subject = inquirySubject();
  return (
    <Section labelledBy="anfrage-title" space="tight" className="pt-0 md:pt-0 lg:pb-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="rounded-[1.375rem] bg-canvas p-7 sm:p-10 md:rounded-tile lg:p-12">
            <h2 id="anfrage-title" className="text-h3 text-graphite">
              Anfrage per E-Mail
            </h2>
            <p className="mt-3 text-muted">Für Unternehmen, öffentliche Organisationen, Beratungen und IT-Dienstleister.</p>
            <p className="mt-6 break-words text-h2s font-semibold text-blue">
              <EmailLink parts={email} subject={subject} body={inquiryBody} className={linkClass} />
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

          <div className="mt-10 border-t border-hairline">
            <ContactPerson />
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
  );
}
