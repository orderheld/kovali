import { site } from "@/config/site";
import type { ServiceSlug } from "@/content/types";
import { splitAddress, type EmailParts } from "@/lib/email-address";

/**
 * Inquiries come through the contact form on /kontakt when it is switched on
 * (isContactFormActive in src/lib/env.ts), otherwise by e-mail to `site.contact.email`; the
 * e-mail address is offered next to the form in any case. These are the details a first
 * assessment needs, in the order of the e-mail template.
 */
export const inquiryDetails = [
  { label: "Aufgabe", hint: "Welche Leistung Sie brauchen und worum es im Projekt geht." },
  { label: "Start", hint: "Ab wann die Unterstützung beginnen soll." },
  { label: "Dauer", hint: "Wie lange der Einsatz voraussichtlich dauert." },
  { label: "Pensum", hint: "Wie viele Prozent oder Tage pro Woche." },
  { label: "Ort", hint: "Wo gearbeitet wird: vor Ort, remote oder gemischt." },
] as const;

/** "Aufgabe, Start, Dauer, Pensum und Ort" */
export const inquiryDetailList = `${inquiryDetails
  .slice(0, -1)
  .map((d) => d.label)
  .join(", ")} und ${inquiryDetails[inquiryDetails.length - 1].label}`;

/** Subject of the e-mail template; service pages add the service name. */
export function inquirySubject(serviceName?: string): string {
  return serviceName ? `Anfrage ${serviceName}` : "Anfrage";
}

/** Body of the e-mail template: one line per detail, ready to fill in. */
export const inquiryBody = ["Guten Tag", "", ...inquiryDetails.map((d) => `${d.label}: `), "", "Freundliche Grüsse", ""].join(
  "\n",
);

/** The public address in two parts, for the client components (never render it in one piece). */
export function publicEmail(): EmailParts {
  return splitAddress(site.contact.email.value);
}

/** Link to the contact form, with the service preselected (read by preselected-form.tsx). */
export function contactFormHref(service?: ServiceSlug): string {
  return service ? `/kontakt?leistung=${service}#formular` : "/kontakt#formular";
}
