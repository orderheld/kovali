import type { ReactNode } from "react";

/**
 * For large headings: a word joined with the non-breaking hyphen U+2011 (e.g. "IT\u2011Projekte")
 * is shown with a normal hyphen inside a span that does not wrap. The served Inter subset has no
 * glyph for U+2011, so the browser would draw that hyphen from a fallback font, which shows at
 * display sizes. Text without U+2011 is returned unchanged.
 */
export function keepHyphenated(text: string): ReactNode {
  if (!text.includes("\u2011")) return text;
  return text.split(/(\S*\u2011\S*)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part.replaceAll("\u2011", "-")}
      </span>
    ) : (
      part
    ),
  );
}
