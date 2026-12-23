import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Buttons of the public site (v5, 23.12.2026): calm pills in normal case, plus a text link with a
 * chevron. One primary button per section at most.
 *
 * primary: Corporate Blue with white text, the one main action ("Anfrage senden").
 * secondary: a blue outline pill, for a second action next to primary.
 * outline: a hairline pill in near-black, for tools such as "Adresse kopieren".
 * link: a blue text link with a chevron ("Leistungen ansehen ›").
 */
type Variant = "primary" | "secondary" | "outline" | "link";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center gap-1.5 rounded-full text-center font-normal max-w-full whitespace-normal sm:whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-blue text-white hover:bg-blue-700",
  secondary: "border border-blue text-blue hover:bg-blue hover:text-white",
  outline: "border border-hairline bg-white text-graphite hover:border-graphite/35",
  link: "text-blue hover:underline hover:underline-offset-4",
};

const sizes: Record<Size, string> = {
  // Minimum heights: a long label may wrap below 640 px instead of overflowing the screen.
  md: "min-h-12 px-6 py-2.5 text-[1.0625rem] tracking-[-0.014em]",
  sm: "min-h-9 px-4 py-1.5 text-[0.875rem] tracking-[-0.01em]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(
    base,
    variants[variant],
    variant === "link"
      ? cn("min-h-11 rounded-none px-0 tracking-[-0.014em]", size === "sm" ? "text-[0.9375rem]" : "text-[1.0625rem]")
      : sizes[size],
    className,
  );
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Chevron after the label; on by default for the link variant only. */
  chevron?: boolean;
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", size, chevron, className }: ButtonLinkProps) {
  const showChevron = chevron ?? variant === "link";
  return (
    <Link href={href} className={buttonClasses({ variant, size, className })}>
      {children}
      {showChevron ? <ButtonChevron /> : null}
    </Link>
  );
}

/** The chevron of text links; moves a little on hover. */
export function ButtonChevron({ className }: { className?: string }) {
  return (
    <ChevronRight
      aria-hidden
      className={cn("-ml-0.5 size-[1em] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5", className)}
      strokeWidth={2.25}
    />
  );
}
