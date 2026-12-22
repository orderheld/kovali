import type { Metadata } from "next";
import { absoluteUrl, site } from "@/config/site";
import { company } from "@/content/company-ref";
import { services } from "@/content/services";
import type { Article, Service } from "@/content/types";

interface PageMetaInput {
  /** Title without the " | <site.brand>" suffix (the layout template adds it). */
  title: string;
  description: string;
  /** Open Graph and Twitter text when it must differ from the meta description. */
  shareDescription?: string;
  path: string;
  /** Use for the home page, where the template must not apply. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/**
 * Default share image (public/opengraph-image.jpg), set on every page: by pageMetadata and,
 * for pages without their own metadata (404, admin), by the root layout. It holds no text (the
 * K symbol on a white tile on a light surface, rendered by brand/tools/og-image/render.mjs), so
 * a new brand name needs no new image; the alt text takes the name from site.brand.
 */
export const shareImage = {
  // ?v=3: the image changed with design v3; a new URL makes LinkedIn, WhatsApp and others load it again.
  url: "/opengraph-image.jpg?v=3",
  width: 1200,
  height: 630,
  alt: `${site.brand}: das Logo-Symbol auf hellem Grund`,
};

/** Metadata for a page: canonical URL, Open Graph and Twitter. */
export function pageMetadata(input: PageMetaInput): Metadata {
  const url = input.path;
  const ogTitle = input.absoluteTitle ? input.title : `${input.title} | ${site.brand}`;
  const shareDescription = input.shareDescription ?? input.description;
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: site.brand,
      locale: "de_CH",
      title: ogTitle,
      description: shareDescription,
      images: [shareImage],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime ?? input.publishedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: shareDescription,
      images: [shareImage.url],
    },
    // Articles carry no personal byline until Ferhat Demir confirms authorship (spec 3.10):
    // replaces the root layout's author, matching the BlogPosting JSON-LD below.
    ...(input.type === "article" ? { authors: [{ name: site.brand, url: absoluteUrl("/") }] } : {}),
    ...(input.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------- Structured data (schema.org). Only facts that are true today. ---------- */

const ORG_ID = `${absoluteUrl("/")}#organization`;
/** Ferhat Demir's person block on the company page (/unternehmen) carries the anchor #ferhat-demir. */
const PERSON_ID = `${absoluteUrl("/unternehmen")}#ferhat-demir`;
const WEBSITE_ID = `${absoluteUrl("/")}#website`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.brand,
    ...(site.legal.entityName.confirmed ? { legalName: site.legal.entityName.value } : {}),
    description: site.description,
    url: absoluteUrl("/"),
    // The symbol only: the full logo has the name drawn into it.
    logo: absoluteUrl("/brand/kovali-app-icon-512.png"),
    image: absoluteUrl(shareImage.url),
    email: site.contact.email.value,
    ...(site.contact.phone.value ? { telephone: site.contact.phone.value } : {}),
    // Only the country: the full address belongs in the imprint, not in marketing data.
    address: { "@type": "PostalAddress", addressCountry: site.contact.address.countryCode },
    // Public register numbers (UID and MWST register), the same as in the imprint.
    ...(site.legal.uid.confirmed && site.legal.uid.value ? { taxID: site.legal.uid.value } : {}),
    ...(site.legal.vatNumber.confirmed && site.legal.vatNumber.value ? { vatID: site.legal.vatNumber.value } : {}),
    areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
    knowsLanguage: ["de", "fr", "en"],
    knowsAbout: company.knowsAbout,
    // Inquiries through /kontakt (form or e-mail). The "@" is escaped in the output (JsonLd).
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.contact.email.value,
      url: absoluteUrl("/kontakt"),
      availableLanguage: ["de", "fr", "en"],
      areaServed: site.contact.address.countryCode,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": `${absoluteUrl(`/leistungen/${s.slug}`)}#service`, name: s.name },
      })),
    },
    ...(site.social.linkedin ? { sameAs: [site.social.linkedin] } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.brand,
    url: absoluteUrl("/"),
    inLanguage: site.locale,
    publisher: { "@id": ORG_ID },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: company.founder.name,
    jobTitle: company.founder.role,
    worksFor: { "@id": ORG_ID },
    url: absoluteUrl("/unternehmen"),
    image: absoluteUrl(company.founder.portrait.src),
    knowsLanguage: ["de", "fr", "en"],
    hasCredential: company.certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.credential,
      credentialCategory: "certification",
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(service: Service, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.page.metaDescription,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
    availableLanguage: ["de", "fr", "en"],
  };
}

export function articleJsonLd(article: Article, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: site.locale,
    keywords: article.keyword,
    articleSection: article.category,
    // The organisation until Ferhat Demir approves a personal byline (spec 3.10 and 7.19).
    author: { "@type": "Organization", "@id": ORG_ID, name: site.brand, url: absoluteUrl("/") },
    publisher: { "@id": ORG_ID },
    image: absoluteUrl(shareImage.url),
  };
}
