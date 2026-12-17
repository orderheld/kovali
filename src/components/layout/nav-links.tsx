"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { mainNav, type MainNavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const itemClass =
  "inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-md px-3.5 text-[0.9375rem] text-graphite/80 transition-colors hover:text-graphite";

/**
 * Menu of an entry with children (the services): a disclosure button that opens a panel below
 * the header. It closes on Escape (focus returns to the button), on a click outside, when focus
 * leaves it, on a link click and on every route change.
 */
function NavMenu({ item, pathname }: { item: MainNavItem; pathname: string }) {
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const panelId = useId();
  const wrapRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = isActive(pathname, item.href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedAt(null);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && e.target instanceof Node && !wrapRef.current.contains(e.target)) setOpenedAt(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenedAt(null);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenedAt(open ? null : pathname)}
        className={cn(itemClass, (active || open) && "text-graphite", active && "font-medium")}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          strokeWidth={2}
          className={cn("size-4 text-muted transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 mt-3 w-[min(44rem,calc(100vw-4rem))] -translate-x-1/2 rounded-2xl border border-hairline bg-white p-3 shadow-[0_24px_48px_-16px_rgb(15_23_42/0.18),0_2px_6px_rgb(15_23_42/0.05)]"
      >
        <ul className="grid grid-cols-2 gap-1">
          {item.children?.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => setOpenedAt(null)}
                  aria-current={current ? "page" : undefined}
                  className="group flex h-full flex-col rounded-xl px-4 py-3.5 transition-colors hover:bg-canvas"
                >
                  <span className={cn("font-semibold leading-snug text-graphite group-hover:text-blue", current && "text-blue")}>
                    {child.label}
                  </span>
                  {child.description ? (
                    <span className="mt-1 text-[0.875rem] leading-snug text-muted">{child.description}</span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex items-center justify-between gap-4 rounded-xl bg-canvas px-4 py-3">
          <span className="text-[0.875rem] text-muted">Analyse und Test auf Wunsch im selben Mandat</span>
          <Link
            href={item.href}
            onClick={() => setOpenedAt(null)}
            className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 text-[0.9375rem] font-medium text-blue hover:text-blue-700"
          >
            Alle Leistungen
            <ArrowRight aria-hidden strokeWidth={2} className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </li>
  );
}

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Hauptnavigation" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        {mainNav.map((item) => {
          if (item.children?.length) return <NavMenu key={item.href} item={item} pathname={pathname} />;
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(itemClass, active && "font-medium text-graphite")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
