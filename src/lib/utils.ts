import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to know the custom font sizes from globals.css; otherwise it reads
 * `text-h1` as a colour and drops it next to `text-ink`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ["display", "hero", "h1", "title", "h2", "h2s", "h3", "h4", "lead", "body"] },
  },
});

/**
 * A card whose heading link covers the whole card (`after:absolute after:inset-0`): the focus
 * ring is drawn around the card instead of around the link text.
 */
export const cardFocus =
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-blue [&_a:focus-visible]:outline-none";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Joins a list in German: "Deutsch, Französisch und Englisch". */
export function listJoin(items: readonly string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} und ${items[items.length - 1]}`;
}

/** Formats an ISO date (YYYY-MM-DD) as Swiss German date, e.g. 13. Oktober 2026. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
  ];
  return `${d}. ${months[m - 1]} ${y}`;
}

/**
 * Joins the words of a name or fixed term with no-break spaces, so a line never breaks inside it
 * ("Ferhat Demir", "Test Engineering"). For visible text only, never for titles or descriptions
 * in metadata.
 */
export function keepTogether(text: string): string {
  return text.replace(/ /g, "\u00A0");
}

/** Two-word terms of the site that must not break inside ("Testmanagement und Test / Engineering"). */
const fixedTerms = ["Business Analysis", "Requirements Engineering", "Test Engineering"];

/** Keeps the fixed terms of a visible text together; for visible text only, like keepTogether. */
export function keepTerms(text: string): string {
  return fixedTerms.reduce((t, term) => t.replaceAll(term, keepTogether(term)), text);
}
