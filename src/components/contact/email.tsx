"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Copy } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { copyText } from "@/lib/clipboard";
import { joinAddress, mailtoHref, type EmailParts } from "@/lib/email-address";

/**
 * The public e-mail address, protected against simple address collectors (see
 * src/lib/email-address.ts): server components pass it as two parts, the browser joins them.
 */

const subscribe = () => () => {};

/** False on the server and during hydration, true once the page runs in the browser. */
function useInBrowser(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

/**
 * The address as visible, selectable text. React writes the three pieces as separate text
 * nodes, so the HTML never holds the address in one piece; people see and copy it as usual.
 */
export function EmailText({ parts }: { parts: EmailParts }) {
  return (
    <>
      {parts.user}
      {"@"}
      {parts.domain}
    </>
  );
}

/**
 * A link that opens the visitor's mail program. The mailto address is set in the browser only,
 * so it is not in the HTML. Without `children` the link text is the address itself.
 */
export function EmailLink({
  parts,
  subject,
  body,
  className,
  children,
}: {
  parts: EmailParts;
  subject?: string;
  /** Prefilled text, e.g. the inquiry template with Aufgabe, Start, Dauer, Pensum and Ort. */
  body?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const inBrowser = useInBrowser();
  return (
    <a href={inBrowser ? mailtoHref(parts, { subject, body }) : undefined} className={className}>
      {children ?? <EmailText parts={parts} />}
    </a>
  );
}

/** How long "Kopiert" stays visible. */
const CONFIRM_MS = 2000;

/**
 * Copies the e-mail address (`parts`) or a text (`value`, e.g. the inquiry template) with one
 * click and confirms it with "Kopiert", also for screen readers.
 */
export function CopyButton({
  parts,
  value,
  label,
  variant = "secondary",
  size = "md",
  className,
}: {
  parts?: EmailParts;
  value?: string;
  /** Button text, e.g. "Adresse kopieren". */
  label: string;
  variant?: "secondary" | "outline";
  size?: "md" | "sm";
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onClick = async () => {
    const text = parts ? joinAddress(parts) : (value ?? "");
    const ok = await copyText(text);
    setState(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), ok ? CONFIRM_MS : CONFIRM_MS * 2);
  };

  const Icon = state === "copied" ? Check : Copy;
  return (
    <>
      <button type="button" onClick={onClick} className={buttonClasses({ variant, size, className })}>
        <Icon aria-hidden strokeWidth={1.75} className="size-[1.05em] shrink-0" />
        <span>{state === "copied" ? "Kopiert" : state === "failed" ? "Nicht kopiert" : label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied"
          ? "In die Zwischenablage kopiert"
          : state === "failed"
            ? "Kopieren nicht möglich. Bitte markieren und von Hand kopieren."
            : ""}
      </span>
    </>
  );
}
