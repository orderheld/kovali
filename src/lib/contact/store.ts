import "server-only";
import { neon } from "@neondatabase/serverless";
import { getDb } from "@/lib/admin/db/client";
import { serverEnv } from "@/lib/env";

/**
 * Requests sent through the former contact form (until 22.12.2026) are kept in the table
 * contact_requests (admin migration 0006_contact_requests). Since then inquiries come by e-mail
 * only and nothing new is stored. The daily retention job keeps the promise of the privacy
 * policy and deletes each stored request after the retention period.
 */
export async function deleteExpiredRequests(days: number): Promise<number> {
  if (!serverEnv.databaseUrl) return 0;
  await getDb();
  const sql = neon(serverEnv.databaseUrl);
  const rows = await sql`
    delete from contact_requests
    where created_at < now() - make_interval(days => ${days})
    returning id`;
  return rows.length;
}
