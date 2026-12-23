import { cn } from "@/lib/utils";

/**
 * Page width of the public site: 1240 px of content at most, with side margins of 20 px on
 * phones, 32 px on tablets and 40 px from laptops up. `narrow` keeps text-only blocks at 980 px.
 */
export function Container({
  className,
  children,
  narrow = false,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  narrow?: boolean;
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return (
    <Tag className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", narrow ? "max-w-[calc(var(--container-text)+5rem)]" : "max-w-[calc(var(--container-site)+5rem)]", className)}>
      {children}
    </Tag>
  );
}
