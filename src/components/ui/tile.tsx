import { cn } from "@/lib/utils";

/**
 * A large, calm tile with round corners (28 px, 22 px on phones), no border and no shadow, as
 * on apple.com. Tiles take the other tone than their section: canvas tiles on white sections,
 * white tiles on canvas sections. Tiles of one grid get different sizes through their grid
 * span (see `span`), so a row never shows three equal cards.
 */
export type TileTone = "canvas" | "white";

const tones: Record<TileTone, string> = {
  canvas: "bg-canvas",
  white: "bg-white",
};

/** Column spans on the 12-column grid from lg; every tile is full width below. */
export const span = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
} as const;

export function Tile({
  tone = "canvas",
  as: Tag = "div",
  padded = true,
  reveal = true,
  delay,
  className,
  children,
  ...rest
}: {
  tone?: TileTone;
  as?: "div" | "article" | "li" | "section" | "figure";
  /** Inner padding; off for tiles whose content (a graphic) runs to the edge. */
  padded?: boolean;
  /** Fade in when scrolled into view. */
  reveal?: boolean;
  /** Stagger of the fade-in in seconds, for tiles side by side. */
  delay?: number;
  className?: string;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children">) {
  return (
    <Tag
      {...rest}
      data-reveal={reveal ? "" : undefined}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
      className={cn(
        "relative overflow-hidden rounded-[1.375rem] md:rounded-tile",
        tones[tone],
        padded && "p-7 sm:p-9 lg:p-12",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** The 12-column tile grid with 12 px gaps (16 px from md). */
export function TileGrid({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "ul";
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn("grid grid-cols-1 gap-3 md:gap-4 lg:grid-cols-12", className)}>{children}</Tag>;
}
