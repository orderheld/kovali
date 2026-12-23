export interface NavItem {
  label: string;
  href: string;
}

/**
 * Main navigation (v5, 23.12.2026): the services first, then the company, the articles and the
 * contact page. No menus. "Über uns" lives at /unternehmen (/warum-kovali, /ueber-uns, /branchen
 * and /zusammenarbeit redirect there); "Fachartikel" at /insights, an address Google already
 * knows.
 */
export const mainNav: NavItem[] = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Über uns", href: "/unternehmen" },
  { label: "Fachartikel", href: "/insights" },
  { label: "Kontakt", href: "/kontakt" },
];

/**
 * The one action of the header, a small pill at the right. The header points it at the form
 * (/kontakt#formular) while the contact form is switched on. The site addresses companies only.
 */
export const primaryCta: NavItem = { label: "Anfrage senden", href: "/kontakt" };

/** Page links in the footer. */
export const footerNav: NavItem[] = mainNav;

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];
