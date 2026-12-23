import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageBanner } from "@/components/sections/page-banner";
import { Section } from "@/components/ui/section";

/**
 * Imprint and privacy policy (v5): the page header with the title and the date of the current
 * version, then the text in a calm reading column on white.
 */
export function LegalPage({
  title,
  heading,
  path,
  updated,
  children,
}: {
  title: string;
  /** The H1 where it differs from `title`, e.g. with a soft hyphen in a word too long for a phone. */
  heading?: React.ReactNode;
  path: string;
  updated: string;
  children: React.ReactNode;
}) {
  const crumbs = [
    { name: "Start", path: "/" },
    { name: title, path },
  ];
  return (
    <>
      <PageBanner title={heading ?? title}>
        <p className="text-[0.9375rem] text-muted">Stand: {updated}</p>
      </PageBanner>
      <Section tone="white" space="tight" className="pt-0 md:pt-0 lg:pb-32">
        <div className="prose-kovali min-w-0 border-t border-hairline pt-12 md:pt-14">{children}</div>
      </Section>
      <Breadcrumbs crumbs={crumbs} />
    </>
  );
}

/**
 * Numbers the H2s of a legal page in render order, so adding or removing a section needs no
 * renumbering: `const section = sectionCounter();` then `<h2>{section("Anbieter")}</h2>`
 * renders the number in front of the heading text ("1. Anbieter").
 */
export function sectionCounter() {
  let n = 0;
  return function section(title: string) {
    const number = ++n;
    return (
      <>
        <span className="tabular-nums text-muted">{number}.</span> {title}
      </>
    );
  };
}
