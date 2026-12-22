/**
 * The public e-mail address is protected against simple address collectors: it never appears
 * in one piece in the HTML, the page data or the JavaScript of the public site. Server
 * components pass it on as two parts (`EmailParts`); the client components in
 * src/components/contact/email.tsx join them in the browser and add the mailto link only after
 * the page has loaded. Structured data escapes the "@" (src/components/seo/json-ld.tsx).
 */

/** "info" and "kovali.ch" for info@kovali.ch. */
export interface EmailParts {
  user: string;
  domain: string;
}

/** Splits an address at the last "@". */
export function splitAddress(address: string): EmailParts {
  const at = address.lastIndexOf("@");
  return { user: address.slice(0, at), domain: address.slice(at + 1) };
}

/** The address in one piece. Only for the browser and for tests, never for rendered HTML. */
export function joinAddress(parts: EmailParts): string {
  return `${parts.user}@${parts.domain}`;
}

/**
 * mailto link with an optional subject and body. Line breaks become CRLF, as RFC 6068 asks,
 * so every mail program shows the template lines one below the other.
 */
export function mailtoHref(parts: EmailParts, options: { subject?: string; body?: string } = {}): string {
  const query = [
    options.subject ? `subject=${encodeURIComponent(options.subject)}` : null,
    options.body ? `body=${encodeURIComponent(options.body.replace(/\r?\n/g, "\r\n"))}` : null,
  ].filter(Boolean);
  return `mailto:${joinAddress(parts)}${query.length ? `?${query.join("&")}` : ""}`;
}
