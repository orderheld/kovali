export interface NavItem {
  label: string;
  href: string;
}

/**
 * Main navigation, as lean as montevia-solutions.ch (Ferhat Demir, 17.12.2026): Über uns,
 * Leistungen, Insights and the contact button. No menus. "Über uns" lives at /unternehmen;
 * /warum-kovali, /ueber-uns, /branchen and /zusammenarbeit redirect there.
 */
export const mainNav: NavItem[] = [
  { label: "Über uns", href: "/unternehmen" },
  { label: "Leistungen", href: "/leistungen" },
  { label: "Insights", href: "/insights" },
];

/** The site addresses companies only: consultancies, IT service providers and end clients. */
export const primaryCta: NavItem = { label: "Kontakt", href: "/kontakt" };

/** Page links in the footer. */
export const footerNav: NavItem[] = [...mainNav, primaryCta];

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];
