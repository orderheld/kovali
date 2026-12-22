import { CopyButton, EmailLink } from "@/components/contact/email";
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
  /** Band colour: light grey after a white section (default), white after a grey one. */
  tone?: "canvas" | "white";
}

/**
 * Closing call to action before the footer: heading, one sentence, the main button, the address
 * and a copy button. The main button opens the contact form when it is switched on
 * (isContactFormActive), otherwise the mail program with the inquiry template. No image, no
 * person card. Pick the tone that differs from the section above.
 */
export function CtaBand({
  title = contactCta.title,
  text = contactCta.text,
  subject = inquirySubject(),
  service,
  headingId = "cta-title",
  tone = "canvas",
}: CtaBandProps) {
  const email = publicEmail();
  return (
    <section
      aria-labelledby={headingId}
      className={cn("border-t border-hairline/70 py-20 md:py-24", tone === "canvas" ? "bg-canvas" : "bg-white")}
    >
      <Container>
        <div className="max-w-3xl">
          <h2 id={headingId} className="text-h2 text-graphite">
            {title}
          </h2>
          {text ? <div className="mt-5 max-w-xl text-lead text-muted">{text}</div> : null}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            {isContactFormActive() ? (
              <ButtonLink href={contactFormHref(service)}>Anfrage stellen</ButtonLink>
            ) : (
              <EmailLink parts={email} subject={subject} body={inquiryBody} className={buttonClasses()}>
                E-Mail schreiben
              </EmailLink>
            )}
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <EmailLink
                parts={email}
                subject={subject}
                body={inquiryBody}
                className="inline-flex min-h-10 items-center text-[1.0625rem] text-blue transition-colors hover:text-blue-700 hover:underline hover:underline-offset-4"
              />
              <CopyButton parts={email} label="Kopieren" variant="outline" size="sm" />
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
