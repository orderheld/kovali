import { z } from "zod";
import { f } from "@/lib/admin/forms";
import { assignmentStatuses, billingModels, rateBases, rateUnits, remoteOptions, valuesOf } from "@/lib/admin/options";

/** Server-side validation of the assignment form. */

const optId = () =>
  z.preprocess((v) => (v === "" || v === null || v === undefined ? null : Number(v)), z.number({ error: "Ungültige Auswahl." }).int().positive().nullable());

/** Optional decimal (hours), accepts 160,5 and 160.5. */
const optDecimal = (min: number, max: number, message: string) =>
  z.preprocess(
    (v) => {
      if (typeof v !== "string") return v ?? null;
      const s = v.trim().replace(/['’\s]/g, "").replace(",", ".");
      return s === "" ? null : Number(s);
    },
    z.number({ error: message }).gt(min, message).max(max, message).nullable(),
  );

/** Optional amount that must be above 0: empty and 0 become null. */
const optPositiveAmount = (max: number, maxMessage: string) => f.optAmount(max, maxMessage).transform((v) => (v === null || v === 0 ? null : v));

/** A unit that older forms do not send yet: missing means per hour. */
const unitOrHour = () => z.preprocess((v) => (v === undefined || v === null || v === "" ? "stunde" : v), z.enum(valuesOf(rateUnits), { error: "Bitte auswählen." }));

/**
 * The assignment form. Model rules: "gemischt" has an invoice part (rateAmount) and a wage part
 * (wageAmount), both for the same hours; other models store no wage. The allowance belongs to
 * the wage ("lohn", "gemischt"), the invoicing party to the invoice ("rechnung", "gemischt").
 * Fields an older form does not send take their defaults.
 */
export const assignmentSchema = z
  .object({
    title: f.text(200, "Bitte die Rolle oder den Titel eingeben."),
    status: f.enum(valuesOf(assignmentStatuses)),
    companyId: optId(),
    contactId: optId(),
    mandateId: optId(),
    endClient: f.optText(160),
    startDate: f.optDate(),
    endDate: f.optDate(),
    workload: z.preprocess(
      (v) => (typeof v === "string" ? (v.trim() === "" ? undefined : Number(v.trim().replace("%", ""))) : v),
      z.number({ error: "Bitte ein Pensum zwischen 1 und 100 % eingeben." }).int("Bitte eine ganze Zahl eingeben.").min(1, "Mindestens 1 %.").max(100, "Höchstens 100 %."),
    ),
    rateAmount: f.optAmount(100_000),
    rateUnit: f.enum(valuesOf(rateUnits)),
    billing: f.enum(valuesOf(billingModels)),
    rateBasis: f.enum(valuesOf(rateBases)),
    hoursPerMonth: optDecimal(0, 400, "Bitte Stunden zwischen 0 und 400 eingeben."),
    expensesMonthly: z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? "0" : v), f.optAmount(1_000_000)).transform((v) => v ?? 0),
    wageAmount: optPositiveAmount(100_000, "Höchstens CHF 100’000."),
    wageUnit: unitOrHour(),
    hoursPerDay: optDecimal(0, 24, "Bitte Stunden zwischen 0 und 24 eingeben."),
    allowanceDaily: z.preprocess((v) => (v === undefined || v === null || (typeof v === "string" && v.trim() === "") ? "0" : v), f.optAmount(10_000, "Höchstens CHF 10’000 pro Tag.")).transform((v) => v ?? 0),
    invoicingParty: f.optText(160),
    location: f.optText(160),
    remote: f.optEnum(valuesOf(remoteOptions)),
    notes: f.optText(5000),
  })
  .superRefine((v, ctx) => {
    if (v.startDate && v.endDate && v.endDate < v.startDate) {
      ctx.addIssue({ code: "custom", path: ["endDate"], message: "Das Ende liegt vor dem Start." });
    }
    if (v.billing === "gemischt" && v.rateAmount !== null && v.rateAmount > 0 && v.wageAmount === null) {
      ctx.addIssue({ code: "custom", path: ["wageAmount"], message: "Bitte auch den Lohnteil eingeben." });
    }
  })
  .transform((v) => ({
    ...v,
    wageAmount: v.billing === "gemischt" ? v.wageAmount : null,
    wageUnit: v.billing === "gemischt" ? v.wageUnit : ("stunde" as const),
    allowanceDaily: v.billing === "rechnung" ? 0 : v.allowanceDaily,
    invoicingParty: v.billing === "lohn" ? null : v.invoicingParty,
  }));

export type AssignmentInput = z.output<typeof assignmentSchema>;
