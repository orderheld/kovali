import "server-only";

/**
 * Server-side configuration of the public site. Secrets are only read on the server and are
 * never exposed to the browser (no NEXT_PUBLIC_ prefix). See .env.example. The admin area has
 * its own variables (src/lib/admin/env.ts).
 */
export const serverEnv = {
  /** Neon Postgres connection string (admin area and the stored requests of the former form). */
  databaseUrl: process.env.DATABASE_URL,
  /** Protects the retention cron endpoint. */
  cronSecret: process.env.CRON_SECRET,
  /** Days after which requests stored by the former contact form are deleted. */
  retentionDays: Number.parseInt(process.env.CONTACT_RETENTION_DAYS ?? "365", 10) || 365,
};
