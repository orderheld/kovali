"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveal of the public site (CSS in globals.css, «Motion»). Elements with `data-reveal`
 * get `data-revealed` once a part of them is on screen; the stylesheet fades and lifts them in.
 *
 * Order matters, so nothing on screen ever flickers: everything already visible is marked first,
 * then `.kv-motion` goes on <html>, which hides only what is still below the fold. Without
 * JavaScript, with «Bewegung reduzieren» or in print, the class never applies and every element
 * stays in place. A client-side navigation scans the new page again.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = (el: Element) => el.setAttribute("data-revealed", "");
    const pending = Array.from(document.querySelectorAll("[data-reveal]:not([data-revealed])"));
    const viewportHeight = window.innerHeight;
    const below: Element[] = [];
    for (const el of pending) {
      const r = el.getBoundingClientRect();
      // On screen or already scrolled past (a page opened at an anchor): show it at once.
      if (r.top < viewportHeight) reveal(el);
      else below.push(el);
    }
    document.documentElement.classList.add("kv-motion");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    below.forEach((el) => observer.observe(el));

    // Keyboard focus moved into a block that is still hidden: show it at once.
    const onFocus = (e: FocusEvent) => {
      const el = e.target instanceof Element ? e.target.closest("[data-reveal]:not([data-revealed])") : null;
      if (el) {
        reveal(el);
        observer.unobserve(el);
      }
    };
    document.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return null;
}
