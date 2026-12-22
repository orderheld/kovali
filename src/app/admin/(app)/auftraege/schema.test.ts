import { describe, expect, it } from "vitest";
import { assignmentSchema } from "./schema";

/** The assignment form as the server reads it. Fictional values only. */

const base = {
  title: "Business Analyst",
  status: "laufend",
  companyId: "",
  contactId: "",
  mandateId: "",
  endClient: "",
  startDate: "",
  endDate: "",
  workload: "100",
  rateAmount: "50",
  rateUnit: "stunde",
  billing: "rechnung",
  rateBasis: "brutto",
  hoursPerMonth: "",
  expensesMonthly: "",
  location: "",
  remote: "",
  notes: "",
};

const parse = (values: Record<string, string>) => assignmentSchema.safeParse({ ...base, ...values });

describe("assignment form", () => {
  it("reads a form without the new fields with their defaults", () => {
    const r = parse({});
    expect(r.success).toBe(true);
    expect(r.data).toMatchObject({ billing: "rechnung", wageAmount: null, wageUnit: "stunde", hoursPerDay: null, allowanceDaily: 0, invoicingParty: null });
  });

  it("keeps both parts of a mixed assignment", () => {
    const r = parse({
      billing: "gemischt",
      wageAmount: "1’200,50",
      wageUnit: "tag",
      hoursPerDay: "8",
      allowanceDaily: "20",
      invoicingParty: "  Muster Einzelfirma  ",
    });
    expect(r.data).toMatchObject({ billing: "gemischt", rateAmount: 50, wageAmount: 1200.5, wageUnit: "tag", hoursPerDay: 8, allowanceDaily: 20, invoicingParty: "Muster Einzelfirma" });
  });

  it("asks for the wage part when the invoice part has a rate", () => {
    const missing = parse({ billing: "gemischt", wageAmount: "" });
    expect(missing.success).toBe(false);
    expect(missing.error!.issues.map((i) => [i.path[0], i.message])).toEqual([["wageAmount", "Bitte auch den Lohnteil eingeben."]]);
    // 0 counts as missing (the database only takes a wage above 0).
    expect(parse({ billing: "gemischt", wageAmount: "0" }).success).toBe(false);
    // Without any rate yet the assignment can still be saved.
    expect(parse({ billing: "gemischt", rateAmount: "", wageAmount: "" }).success).toBe(true);
    expect(parse({ billing: "gemischt", rateAmount: "", wageAmount: "400" }).data).toMatchObject({ rateAmount: null, wageAmount: 400 });
  });

  it("stores only what belongs to the model", () => {
    const filled = { wageAmount: "400", wageUnit: "tag", allowanceDaily: "20", invoicingParty: "Muster Einzelfirma" };
    // Invoice: no wage, no allowance; the invoicing party stays.
    expect(parse({ ...filled, billing: "rechnung" }).data).toMatchObject({ wageAmount: null, wageUnit: "stunde", allowanceDaily: 0, invoicingParty: "Muster Einzelfirma" });
    // Wage: no wage part (the rate is the wage) and no invoicing party; the allowance stays.
    expect(parse({ ...filled, billing: "lohn" }).data).toMatchObject({ wageAmount: null, wageUnit: "stunde", allowanceDaily: 20, invoicingParty: null });
  });

  it("checks the ranges", () => {
    const issues = (values: Record<string, string>) => parse({ billing: "gemischt", wageAmount: "400", ...values }).error?.issues.map((i) => i.path[0]) ?? [];
    expect(issues({ wageAmount: "100001" })).toEqual(["wageAmount"]);
    expect(parse({ billing: "gemischt", wageAmount: "100001" }).error!.issues[0].message).toBe("Höchstens CHF 100’000.");
    expect(parse({ billing: "gemischt", wageAmount: "400", allowanceDaily: "10001" }).error!.issues[0].message).toBe("Höchstens CHF 10’000 pro Tag.");
    expect(issues({ wageAmount: "-5" })).toEqual(["wageAmount"]);
    expect(issues({ wageUnit: "woche" })).toEqual(["wageUnit"]);
    expect(issues({ hoursPerDay: "0" })).toEqual(["hoursPerDay"]);
    expect(issues({ hoursPerDay: "24,5" })).toEqual(["hoursPerDay"]);
    expect(issues({ hoursPerDay: "8,5" })).toEqual([]);
    expect(issues({ allowanceDaily: "-1" })).toEqual(["allowanceDaily"]);
    expect(issues({ allowanceDaily: "10001" })).toEqual(["allowanceDaily"]);
    expect(issues({ invoicingParty: "x".repeat(161) })).toEqual(["invoicingParty"]);
    expect(issues({ billing: "bar" })).toEqual(["billing"]);
  });
});
