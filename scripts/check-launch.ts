/**
 * Pre-launch check: lists all company and contact data in src/config/site.ts that
 * still has to be confirmed. Inquiries come by e-mail only (no contact form since 22.12.2026),
 * so the public site needs no e-mail service variables.
 * Run with: npm run check:launch
 */
import { site, unconfirmedFields } from "../src/config/site.ts";

const open = unconfirmedFields();
let problems = 0;

console.log(`\n${site.brand} launch check\n`);

if (open.length) {
  console.log("Noch zu bestätigen (src/config/site.ts):");
  for (const f of open) {
    console.log(`  - ${f.field}: ${f.value === null ? "(leer)" : String(f.value)}${f.note ? `  -> ${f.note}` : ""}`);
  }
  problems += open.length;
} else {
  console.log("Alle Firmen- und Kontaktangaben sind bestätigt.");
}

if (!process.env.NEXT_PUBLIC_SITE_URL) {
  console.log("");
  console.log("Hinweis: NEXT_PUBLIC_SITE_URL erst setzen, wenn die eigene Domain verbunden ist.");
}

console.log(`\nDomain: ${site.url.value}\n`);
process.exitCode = problems ? 1 : 0;
