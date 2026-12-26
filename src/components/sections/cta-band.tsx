import { EmailLink } from "@/components/contact/email";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { contactFormHref, inquiryBody, inquirySubject, publicEmail } from "@/content/contact";
import { contactCta } from "@/content/home";
import type { ServiceSlug } from "@/content/types";
import { isContactFormActive } from "@/lib/env";
import { cn } from "@/lib/utils";

interface CtaBandProps {
  title?: string;
  text?: React.ReactNode;
  /** Subject of the e-mail template, e.g. "Anfrage Business Analysis" on a service page. */
  subject?: string;
  /** Service to preselect in the contact form (service pages). */
  service?: ServiceSlug;
  /** Id of the H2 (the section is labelled by it). Change it if a page has two bands. */
  headingId?: string;
  /** Section colour: white (default) or canvas. The footer below is canvas. */
  tone?: "canvas" | "white";
}

/**
 * Closing call to action before the footer (v5): one calm, centred heading on white with lots of
 * air, the main button «Anfrage senden» and the e-mail address as a quiet alternative (an
 * optional sentence below the heading: the service pages say there that we work directly or
 * as a subcontractor). The
 * button opens the contact form when it is switched on (isContactFormActive), otherwise the mail
 * program with the inquiry template. No image, no person card.
 */
export function CtaBand({
  title = contactCta.title,
  text,
  subject = inquirySubject(),
  service,
  headingId = "cta-title",
  tone = "white",
}: CtaBandProps) {
  const email = publicEmail();
  const formActive = isContactFormActive();
  return (
    <section
      aria-labelledby={headingId}
      className={cn("py-24 md:py-32 lg:py-40", tone === "canvas" ? "bg-canvas" : "bg-white")}
    >
      <Container>
        <div data-reveal className="mx-auto max-w-[48rem] text-center">
          <h2 id={headingId} className="text-h2 text-graphite">
            {title}
          </h2>
          {text ? <div className="mx-auto mt-5 max-w-[36rem] text-lead text-muted">{text}</div> : null}
          <div className="mt-10 flex flex-col items-center gap-5">
            {formActive ? (
              <ButtonLink href={contactFormHref(service)}>Anfrage senden</ButtonLink>
            ) : (
              <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
                Anfrage senden
              </EmailLink>
            )}
            <p className="text-[0.9375rem] text-muted">
              Oder schreiben Sie an{" "}
              <EmailLink
                parts={email}
                subject={subject}
                body={inquiryBody}
                className="text-blue underline decoration-blue/35 underline-offset-4 transition-colors hover:decoration-blue"
              />
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
