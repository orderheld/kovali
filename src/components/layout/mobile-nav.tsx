"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { EmailLink } from "@/components/contact/email";
import { mainNav, primaryCta } from "@/content/navigation";
import type { EmailParts } from "@/lib/email-address";
import { cn } from "@/lib/utils";

/**
 * Menu button and full-screen panel below lg. The panel belongs to the page it was opened on:
 * it is closed as soon as the route changes (links, logo, back and forward), on Escape, on a
 * click on any link and when the window grows to the desktop navigation.
 */
export function MobileNav({ email }: { email: EmailParts }) {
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
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-graphite hover:bg-canvas"
      >
        <span className="sr-only">{open ? "Menü schliessen" : "Menü öffnen"}</span>
        {open ? <X aria-hidden className="size-6" strokeWidth={1.5} /> : <Menu aria-hidden className="size-6" strokeWidth={1.5} />}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white text-graphite"
      >
        <nav aria-label="Hauptnavigation mobil" className="px-5 pb-12 pt-6 sm:px-8">
          <ul>
            {[...mainNav, primaryCta].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="border-b border-hairline/70">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn("flex py-4 text-[1.625rem] font-semibold tracking-[-0.025em]", active ? "text-blue" : "text-graphite")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-10 text-sm text-muted">E-Mail</p>
          <p className="mt-1">
            <EmailLink
              parts={email}
              className="inline-flex min-h-10 items-center text-lg text-blue hover:underline hover:underline-offset-4"
            />
          </p>
        </nav>
      </div>
    </div>
  );
}
