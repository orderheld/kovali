"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { EmailLink } from "@/components/contact/email";
import { buttonClasses } from "@/components/ui/button";
import { mainNav, primaryCta } from "@/content/navigation";
import type { EmailParts } from "@/lib/email-address";
import { cn } from "@/lib/utils";

/**
 * Menu button and full-screen panel below lg (v5): two thin lines that turn into a cross, and a
 * white panel with large links that fade in one after the other (instantly with «Bewegung
 * reduzieren»). The panel belongs to the page it was opened on:
 * it is closed as soon as the route changes (links, logo, back and forward), on Escape, on a
 * click on any link and when the window grows to the desktop navigation.
 */
export function MobileNav({ email, ctaHref = primaryCta.href }: { email: EmailParts; ctaHref?: string }) {
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const setOpen = (value: boolean) => setOpenedAt(value ? pathname : null);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // The panel covers the page: take main content and footer out of the tab order and the
    // accessibility tree while it is open, so focus never lands on something hidden behind it.
    const behind = Array.from(document.querySelectorAll<HTMLElement>("#inhalt, #inhalt ~ footer"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedAt(null);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    // A click on any link (also the logo or the header button on the current page) closes it.
    const onLinkClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest("a[href]")) setOpenedAt(null);
    };
    document.addEventListener("click", onLinkClick);
    // From the lg breakpoint the desktop navigation takes over: close the panel, so the page is
    // not left inert and unscrollable after the window grows.
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => {
      if (wide.matches) setOpenedAt(null);
    };
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      behind.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onLinkClick);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-graphite"
      >
        <span className="sr-only">{open ? "Menü schliessen" : "Menü öffnen"}</span>
        <span aria-hidden className="relative block h-3 w-[1.125rem]">
          <span
            className={cn(
              "absolute left-0 top-0.5 block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none",
              open && "translate-y-[4px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute bottom-0.5 left-0 block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none",
              open && "-translate-y-[4px] -rotate-45",
            )}
          />
        </span>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[3.25rem] z-40 overflow-y-auto bg-white text-graphite"
      >
        <nav aria-label="Hauptnavigation mobil" className="px-5 pb-12 pt-6 sm:px-8">
          <ul>
            {mainNav.map((item, i) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li
                  key={item.href}
                  style={{ animationDelay: `${0.04 + i * 0.04}s` }}
                  className="motion-safe:animate-[kv-menu-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center text-[1.75rem] font-semibold tracking-[-0.03em]",
                      active ? "text-graphite" : "text-graphite/80",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div
            style={{ animationDelay: "0.22s" }}
            className="mt-10 border-t border-hairline pt-8 motion-safe:animate-[kv-menu-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <Link href={ctaHref} onClick={close} className={buttonClasses({ className: "w-full sm:w-auto" })}>
              {primaryCta.label}
            </Link>
            <p className="mt-8 text-[0.875rem] text-muted">E-Mail</p>
            <p className="mt-1">
              <EmailLink parts={email} className="inline-flex min-h-10 items-center text-lg text-blue hover:underline hover:underline-offset-4" />
            </p>
          </div>
        </nav>
      </div>
    </div>
  );
}
