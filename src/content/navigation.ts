import { serviceHref, services } from "./services";

export interface NavItem {
  label: string;
  href: string;
}

/** A main navigation entry; `children` turn it into a menu (desktop) or a sub-list (mobile). */
export interface MainNavItem extends NavItem {
  children?: (NavItem & { description?: string })[];
}

/**
 * Main navigation. "Leistungen" opens a menu with the four services; "Über uns" lives at
 * /unternehmen (company, team, management); /warum-kovali, /ueber-uns and /branchen redirect
 * there. "Zusammenarbeit" holds the forms of engagement, the process and the terms.
 */
export const mainNav: MainNavItem[] = [
  {
    label: "Leistungen",
    href: "/leistungen",
    // `services` is already in the order of the chain from requirement to operation.
    children: services.map((s) => ({ label: s.name, href: serviceHref(s.slug), description: s.teaser })),
  },
  { label: "Zusammenarbeit", href: "/zusammenarbeit" },
  { label: "Über uns", href: "/unternehmen" },
  { label: "Insights", href: "/insights" },
];

/** The site addresses companies only: consultancies, IT service providers and end clients. */
export const primaryCta: NavItem = { label: "Kontakt", href: "/kontakt" };

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Leistungen",
    items: services.map((s) => ({ label: s.name, href: serviceHref(s.slug) })),
  },
  {
    title: "Unternehmen",
    items: [
      { label: "Über uns", href: "/unternehmen" },
      { label: "Zusammenarbeit", href: "/zusammenarbeit" },
      { label: "Insights", href: "/insights" },
      { label: "Kontakt", href: "/kontakt" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];
