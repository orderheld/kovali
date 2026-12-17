import { Portrait } from "@/components/sections/portrait";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Ferhat Demir as the contact person: round portrait, name, title and, optionally, the
 * e-mail address. The only person named on the site.
 */
export function ContactPerson({
  label = "Ihr Ansprechpartner",
  showEmail = false,
  className,
}: {
  /** Small line above the name; null hides it. */
  label?: string | null;
  showEmail?: boolean;
  className?: string;
}) {
  const email = site.contact.email.value;
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Portrait size="md" />
      <div className="min-w-0">
        {label ? <p className="text-[0.8125rem] leading-snug text-muted">{label}</p> : null}
        <p className="font-semibold leading-snug text-graphite">{site.contact.person}</p>
        <p className="text-[0.9375rem] leading-snug text-muted">{site.contact.title}</p>
        {showEmail ? (
          <a
            href={`mailto:${email}`}
            className="mt-1 inline-flex min-h-8 items-center text-[0.9375rem] text-blue hover:text-blue-700 hover:underline hover:underline-offset-4"
          >
            {email}
          </a>
        ) : null}
      </div>
    </div>
  );
}
