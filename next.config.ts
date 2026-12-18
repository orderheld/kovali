import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy without nonces, so every page can stay static.
 * No third-party scripts, fonts or trackers are loaded.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

/** Admin area: never cached, never indexed. */
const privateHeaders = [
  { key: "Cache-Control", value: "private, no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  env: {
    // Copyright year in the footer, fixed at build time so pages stay static.
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
  experimental: {
    serverActions: {
      // The contact form and the admin upload files of up to 4 MB (ATTACHMENT_MAX_BYTES,
      // DOCUMENT_MAX_BYTES). 4.5 MB is also the request body limit of Vercel Functions,
      // so a larger value would not help.
      bodySizeLimit: "4.5mb",
    },
  },
  async redirects() {
    return [
      // The site's address is www.kovali.ch. The bare domain answered with the same pages, so
      // every page existed twice. Send it to www with path and query, permanently (308).
      {
        source: "/:path*",
        has: [{ type: "host", value: "kovali.ch" }],
        destination: "https://www.kovali.ch/:path*",
        permanent: true,
      },
      // /unternehmen is the company page ("Über uns"). Since 24.11.2026 it replaces "Für Partner",
      // "Warum KOVALI" and "Branchen". Every old path points straight to it, so there is no
      // redirect chain. "warum-wir" is Ferhat Demir's own word for the page.
      { source: "/partner", destination: "/unternehmen", permanent: true },
      { source: "/ueber-uns", destination: "/unternehmen", permanent: true },
      { source: "/warum-wir", destination: "/unternehmen", permanent: true },
      { source: "/warum-kovali", destination: "/unternehmen", permanent: true },
      { source: "/branchen", destination: "/unternehmen", permanent: true },
      // Since 17.12.2026 (scope like montevia-solutions.ch): three services on one page, no service
      // pages. Each old service URL points to its section. Test Engineering is part of
      // Testmanagement; Application Management is no longer offered. /zusammenarbeit (Dec 2026)
      // is folded into "Über uns".
      { source: "/leistungen/business-analysis", destination: "/leistungen#business-analysis", permanent: true },
      { source: "/leistungen/requirements-engineering", destination: "/leistungen#requirements-engineering", permanent: true },
      { source: "/leistungen/test-management", destination: "/leistungen#test-management", permanent: true },
      { source: "/leistungen/test-engineering", destination: "/leistungen#test-management", permanent: true },
      { source: "/leistungen/application-management", destination: "/leistungen", permanent: true },
      { source: "/zusammenarbeit", destination: "/unternehmen", permanent: true },
      // /leistungen is the IT Consulting page: a short URL for cards and LinkedIn, and the old
      // umbrella slug below it.
      { source: "/it-consulting", destination: "/leistungen", permanent: true },
      { source: "/leistungen/it-consulting", destination: "/leistungen", permanent: true },
      // No prices on the site (Ferhat Demir, 14.10.2026). Temporary, in case a price page returns.
      { source: "/preise", destination: "/leistungen", permanent: false },
      // The page for specialists was removed: the site addresses companies only (Ferhat Demir,
      // 14.10.2026). Temporary, so browsers do not cache it in case the path is used again.
      { source: "/fachleute", destination: "/unternehmen", permanent: false },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: privateHeaders },
      { source: "/admin", headers: privateHeaders },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
