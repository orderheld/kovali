import { ContactPerson } from "@/components/sections/contact-person";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/config/site";
import { contactCta } from "@/content/home";
import { cn } from "@/lib/utils";

interface CtaLink {
  label: string;
  href: string;
}

interface CtaBandProps {
  title?: string;
  text?: React.ReactNode;
  primary?: CtaLink;
  /** Id of the H2 (the section is labelled by it). Change it if a page has two bands. */
  headingId?: string;
  /** Band colour: light grey after a white section (default), white after a grey one. */
  tone?: "canvas" | "white";
}

/**
 * Closing call to action before the footer (v4): a light grey band across the page with the
 * heading, text and button on the left and the contact person with the e-mail address on the
 * right from lg. No image. Pick the tone that differs from the section above.
 */
export function CtaBand({
  title = contactCta.title,
  text = contactCta.text,
  primary = contactCta.primary,
  headingId = "cta-title",
  tone = "canvas",
}: CtaBandProps) {
  const email = site.contact.email.value;
  return (
    <section
      aria-labelledby={headingId}
      className={cn("border-t border-hairline/70 py-20 md:py-24", tone === "canvas" ? "bg-canvas" : "bg-white")}
    >
      <Container>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="kicker">Kontakt</p>
            <h2 id={headingId} className="mt-3 max-w-2xl text-h2 text-graphite">
              {title}
            </h2>
            {text ? <div className="mt-5 max-w-xl text-lead text-muted">{text}</div> : null}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-10 items-center text-[1.0625rem] text-blue transition-colors hover:text-blue-700 hover:underline hover:underline-offset-4"
              >
                {email}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className={cn("rounded-2xl border border-hairline p-6 sm:p-8", tone === "canvas" ? "bg-white" : "bg-canvas")}>
              <ContactPerson />
              <p className="mt-6 border-t border-hairline pt-6 text-[0.9375rem] leading-relaxed text-muted">
                Sie besprechen Ihr Vorhaben direkt mit dem Geschäftsführer. Er bleibt Ihre Ansprechperson bis zur Übergabe.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
