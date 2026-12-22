import "server-only";

const emailVars = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);

/**
 * Server-side configuration. Secrets are only read on the server and are never
 * exposed to the browser (no NEXT_PUBLIC_ prefix). See .env.example.
 */
export const serverEnv = {
  resendApiKey: process.env.RESEND_API_KEY,
  /** Recipient of contact requests, e.g. info@kovali.ch */
  contactTo: process.env.CONTACT_TO_EMAIL,
  /**
   * Verified sender, e.g. "KOVALI Website <website@kovali.ch>". The display name is set in the
   * environment, not from site.brand: update it in Vercel when the brand name changes.
   */
  contactFrom: process.env.CONTACT_FROM_EMAIL,
  /** Optional: Neon Postgres connection string. Without it, requests are only sent by email. */
  databaseUrl: process.env.DATABASE_URL,
  /** Secret salt for hashing IP addresses (rate limiting). */
  ipSalt: process.env.CONTACT_IP_SALT,
  /**
   * Optional key for the contact form's spam token (form-token.ts). Without it the token is
   * signed with a key derived from CONTACT_IP_SALT or RESEND_API_KEY.
   */
  formSecret: process.env.CONTACT_FORM_SECRET,
  /**
   * Log instead of sending (local tests, preview deployments). Previews without Resend run in
   * this test mode automatically, so the forms can be tried before e-mail delivery is set up.
   * Never on the production deployment: a CONTACT_DRY_RUN=true copied to Production would drop
   * every real request while the visitor is told it arrived.
   */
  dryRun:
    process.env.VERCEL_ENV !== "production" &&
    (process.env.CONTACT_DRY_RUN === "true" || (process.env.VERCEL_ENV === "preview" && !emailVars)),
  /**
   * Switch for the contact form in production: CONTACT_FORM_ENABLED=true. Set it only once
   * Resend shows the domain kovali.ch as "Verified", so the form never goes live while delivery
   * fails (the DNS records at cyon were missing in Nov/Dec 2026). Until then every contact
   * button leads to an e-mail. Pages are static: redeploy after changing it.
   */
  formEnabled: process.env.CONTACT_FORM_ENABLED === "true",
  /** Protects the retention cron endpoint. */
  cronSecret: process.env.CRON_SECRET,
  /** Days after which stored requests are deleted. */
  retentionDays: Number.parseInt(process.env.CONTACT_RETENTION_DAYS ?? "365", 10) || 365,
};

export function isEmailConfigured(): boolean {
  return emailVars;
}

/**
 * Whether the public site shows the contact form: e-mail delivery and the IP salt configured
 * (the salt keeps the stored copy and the database rate limit on, see store.ts) and switched on,
 * or a dry run (local tests, previews without Resend). Otherwise /kontakt and every contact
 * button offer the e-mail address instead.
 */
export function isContactFormActive(): boolean {
  return (emailVars && Boolean(serverEnv.ipSalt) && serverEnv.formEnabled) || serverEnv.dryRun;
}
