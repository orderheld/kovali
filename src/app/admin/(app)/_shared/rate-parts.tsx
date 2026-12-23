import { Fragment } from "react";
import { rateParts, type RateFields } from "@/lib/admin/earnings";

/**
 * The parts of a "gemischt" rate as a hint, "Rechnung CHF 50 / h + Lohn CHF 400 / Tag". Each part
 * stays on one line; a narrow tile breaks only at the "+". Nothing for the other models.
 */
export function RateParts({ rates }: { rates: RateFields }) {
  const parts = rateParts(rates);
  if (!parts.length) return null;
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={p}>
          {i > 0 ? " + " : null}
          <span className="whitespace-nowrap">{p}</span>
        </Fragment>
      ))}
    </>
  );
}
