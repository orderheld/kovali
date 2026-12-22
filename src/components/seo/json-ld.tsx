/**
 * Renders schema.org data as a native script tag (see Next.js JSON-LD guide). "<" is escaped so
 * the data cannot close the script tag. The "@" of an e-mail address is escaped as \u0040: JSON
 * parsers (and Google) read the address unchanged, simple address collectors do not find it
 * (see src/lib/email-address.ts). Keys like "@context" are not affected.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
          .replace(/</g, "\\u003c")
          .replace(/@(?=[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}")/gi, "\\u0040"),
      }}
    />
  );
}
