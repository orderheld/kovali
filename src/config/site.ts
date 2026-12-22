/**
 * Central company, contact and legal data for KOVALI.
 *
 * Everything that can change when the legal form changes (sole proprietorship
 * today, GmbH later) lives here. Pages, footer, imprint and structured data
 * read from this file only.
 *
 * Values with `confirmed: false` must be verified before going live.
 * `npm run check:launch` lists them.
 */

export interface Confirmable<T> {
  value: T;
  confirmed: boolean;
  note?: string;
}

export type LegalForm = "einzelunternehmen" | "gmbh";

/**
 * Production address Vercel reports at build time, without "https://": the shortest
 * custom domain, or the *.vercel.app address while no custom domain is connected.
 * Unset outside Vercel.
 */
/** Title shown with Ferhat Demir's name. He does not want to be called "Gründer" (13.10.2026). */
const contactTitle = "Geschäftsführer";

const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const legalFormLabel: Record<LegalForm, string> = {
  einzelunternehmen: "Einzelunternehmen",
  gmbh: "Gesellschaft mit beschränkter Haftung (GmbH)",
};

/**
 * Brand name shown on the website: header and footer wordmark, page titles, structured data
 * and every sentence that names the company. Change it here and nowhere else when the new
 * name is decided (Ferhat Demir, 24.11.2026: a new name with "Consulting" is being chosen).
 * The legal name in the imprint is `legal.entityName` below.
 */
const brand = "KOVALI";

export const site = {
  brand,
  /** Second line of the wordmark in header and footer, e.g. "KOVALI" over "Consulting". */
  descriptor: "Consulting",
  tagline: "Business & Technology Consulting",
  description: `${brand} bietet IT-Consulting in der Schweiz: Business Analysis, Requirements Engineering, Testmanagement und Test Engineering für IT-Projekte.`,
  /**
   * What the letters of the name stand for, shown on the company page ("Wofür unser Name
   * steht"). Set to null when the name changes and the letters no longer fit.
   */
  nameMeaning: [
    { letters: "KO", word: "Konzeption", text: "Klären, was gebaut wird." },
    { letters: "VA", word: "Value Analysis", text: "Nutzen und Aufwand abwägen." },
    { letters: "LI", word: "Lösungsintegration", text: "Die Lösung testen und in den Betrieb begleiten." },
  ] as readonly { letters: string; word: string; text: string }[] | null,
  locale: "de-CH",

  /** Active logo direction: "signature" | "tech" | "minimal" (see brand/README.md). */
  logoDirection: "signature",

  /**
   * Public base URL. While Vercel serves production on a *.vercel.app address, that address
   * is used even if NEXT_PUBLIC_SITE_URL is set, so links and share images point to the page
   * being served. With a custom domain NEXT_PUBLIC_SITE_URL wins; outside Vercel the
   * planned domain is the fallback.
   */
  url: {
    value:
      (vercelProductionHost?.endsWith(".vercel.app") ? undefined : process.env.NEXT_PUBLIC_SITE_URL) ||
      (vercelProductionHost ? `https://${vercelProductionHost}` : "https://www.kovali.ch"),
    confirmed: true,
    note: "kovali.ch registriert, Nameserver bei cyon, www.kovali.ch live (DNS geprüft am 22.12.2026).",
  } satisfies Confirmable<string>,

  legal: {
    form: "einzelunternehmen" as LegalForm,
    /**
     * Exact name as registered (Handelsregister / Zefix), including lower case: the Firma must
     * appear unchanged (Art. 954a OR), also mid-sentence.
     */
    entityName: {
      value: "webnova solutions F. Demir",
      confirmed: true,
      note: "Schreibweise wie im Handelsregister (Zefix, geprüft am 27.11.2026), von Ferhat Demir bestätigt.",
    } satisfies Confirmable<string>,
    owner: "Ferhat Demir",
    /** e.g. "CHE-123.456.789". If there is none, keep null and set confirmed: true. */
    uid: {
      value: "CHE-439.891.660",
      confirmed: true,
      note: "Laut ESTV-Portal (Unternehmensprofil), von Ferhat Demir am 26.11.2026 geschickt.",
    } as Confirmable<string | null>,
    /** UID plus " MWST", e.g. "CHE-123.456.789 MWST", only if VAT-registered. */
    vatNumber: {
      value: "CHE-439.891.660 MWST",
      confirmed: true,
      note: "Im MWST-Register laut ESTV-Portal, von Ferhat Demir am 26.11.2026 geschickt.",
    } as Confirmable<string | null>,
    /** e.g. "Handelsregister des Kantons Solothurn", only if registered; the imprint reads "Eingetragen im …". */
    commercialRegister: {
      value: "Handelsregister des Kantons Solothurn",
      confirmed: true,
      note: "Laut Zefix eingetragen (Einzelunternehmen, Sitz Grenchen, geprüft am 27.11.2026), von Ferhat Demir bestätigt.",
    } as Confirmable<string | null>,
  },

  contact: {
    person: "Ferhat Demir",
    title: contactTitle,
    role: `${contactTitle} und fachlicher Ansprechpartner`,
    email: {
      value: "info@kovali.ch",
      confirmed: true,
      note: "Von Ferhat Demir bestätigt (13.10.2026).",
    } satisfies Confirmable<string>,
    /** Leave null to hide the phone number on the website. */
    phone: {
      value: null,
      confirmed: false,
      note: "Optional. Leer lassen, wenn keine Telefonnummer veröffentlicht werden soll.",
    } as Confirmable<string | null>,
    /**
     * Postal address, shown only in the imprint and the privacy policy. Marketing pages,
     * footer and structured data do not name the town (Ferhat Demir, 13.10.2026).
     */
    address: {
      street: "Bettlachstrasse 45",
      postalCode: "2540",
      city: "Grenchen",
      region: "SO",
      country: "Schweiz",
      countryCode: "CH",
    },
  },

  /**
   * Terms of the offer. Each clause appears on the site only once its `confirmed` is true.
   * The site shows no prices (Ferhat Demir, 14.10.2026).
   */
  offer: {
    /** Named in the closing band and on the contact page (responseClause). */
    responseWorkingDays: {
      value: 2,
      confirmed: false,
      note: "Antwort «in der Regel innert zwei Arbeitstagen» versprechen?",
    } as Confirmable<number>,
  },

  /** Regions in which the services are offered. */
  areaServed: ["Schweiz"],
  languages: ["Deutsch", "Französisch", "Englisch"],

  social: {
    linkedin: null as string | null,
  },

  /**
   * Token of the HTML-tag verification in Google Search Console (URL-prefix property
   * https://www.kovali.ch/, added 22.12.2026). It is public by design: Google reads it from the
   * meta tag on the home page. The domain property kovali.ch is verified by a TXT record at cyon
   * with the same token. GOOGLE_SITE_VERIFICATION overrides it.
   */
  googleSiteVerification: "dWfqNQWelWNKKH7m7eLdevX8giShMO80mhjw6YC9kOM",
} as const;

/**
 * Search engines may index the site only in production on its own domain. Previews and
 * the *.vercel.app address stay out of the index until a custom domain is connected and
 * the project is redeployed. Outside Vercel the site counts as indexable.
 */
export const isIndexable =
  (process.env.VERCEL_ENV ?? "production") === "production" && !vercelProductionHost?.endsWith(".vercel.app");

/** Display name of the contracting party, e.g. in the imprint. */
export function legalEntityName(): string {
  return site.legal.entityName.value;
}

export function absoluteUrl(path = "/"): string {
  const base = site.url.value.replace(/\/$/, "");
  return path === "/" ? base : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** All values that still need confirmation, for the launch check. */
export function unconfirmedFields(): { field: string; value: unknown; note?: string }[] {
  const entries: [string, Confirmable<unknown>][] = [
    ["Domain (url)", site.url],
    ["Firmenname (legal.entityName)", site.legal.entityName],
    ["UID (legal.uid)", site.legal.uid],
    ["MWST-Nummer (legal.vatNumber)", site.legal.vatNumber],
    ["Handelsregister (legal.commercialRegister)", site.legal.commercialRegister],
    ["E-Mail (contact.email)", site.contact.email],
    ["Telefon (contact.phone)", site.contact.phone],
    ["Antwortzeit in Arbeitstagen (offer.responseWorkingDays)", site.offer.responseWorkingDays],
  ];
  return entries
    .filter(([, c]) => !c.confirmed)
    .map(([field, c]) => ({
      field,
      // Object values print readably in the launch check.
      value: c.value !== null && typeof c.value === "object" ? JSON.stringify(c.value) : c.value,
      note: c.note,
    }));
}

const numberWords = ["null", "einem", "zwei", "drei", "vier", "fünf"];

/**
 * ", in der Regel innert zwei Arbeitstagen" once the response time is confirmed, otherwise
 * an empty string. Append directly after the sentence that names Ferhat Demir's reply.
 */
export function responseClause(): string {
  const { value, confirmed } = site.offer.responseWorkingDays;
  if (!confirmed) return "";
  const days = value === 1 ? "einem Arbeitstag" : `${numberWords[value] ?? value} Arbeitstagen`;
  return `, in der Regel innert ${days}`;
}

/** VAT wording next to every amount (contracts in the admin area): "allfälliger" until a VAT number is confirmed. */
export function vatClause(): string {
  const vat = site.legal.vatNumber;
  return vat.confirmed && vat.value ? "zuzüglich 8,1 % MWST" : "zuzüglich allfälliger MWST";
}
