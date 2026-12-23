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

  it("rounds to two decimals as the database does, so a tiny value cannot break its checks", () => {
    // numeric(…, 2) with a check `> 0`: 0.001 hours and CHF 0.004 would be stored as 0.00.
    const issues = (values: Record<string, string>) => parse({ billing: "gemischt", wageAmount: "400", ...values }).error?.issues.map((i) => [i.path[0], i.message]) ?? [];
    expect(issues({ hoursPerDay: "0,001" })).toEqual([["hoursPerDay", "Bitte Stunden zwischen 0 und 24 eingeben."]]);
    expect(issues({ hoursPerMonth: "0.004" })).toEqual([["hoursPerMonth", "Bitte Stunden zwischen 0 und 400 eingeben."]]);
    expect(issues({ wageAmount: "0.004" })).toEqual([["wageAmount", "Bitte mindestens CHF 0.01 eingeben."]]);
    expect(parse({ billing: "gemischt", wageAmount: "0,005", hoursPerDay: "8,333", hoursPerMonth: "160,126" }).data).toMatchObject({ wageAmount: 0.01, hoursPerDay: 8.33, hoursPerMonth: 160.13 });
  });

  it("asks for a cost rate above the allowance", () => {
    const message = "Der Kostensatz muss höher sein als die Spesenpauschale.";
    const issues = (values: Record<string, string>) => parse({ rateBasis: "kostensatz", hoursPerDay: "8", ...values }).error?.issues.map((i) => [i.path[0], i.message]) ?? [];
    // Wage part 15 per day, allowance 20 per day: nothing left for a wage.
    expect(issues({ billing: "gemischt", wageAmount: "15", wageUnit: "tag", allowanceDaily: "20" })).toEqual([["wageAmount", message]]);
    // Cost rate 2.50 per hour = 20 per day at 8 hours: equal is not enough either.
    expect(issues({ billing: "lohn", rateAmount: "2.50", allowanceDaily: "20" })).toEqual([["rateAmount", message]]);
    expect(issues({ billing: "lohn", rateAmount: "2.51", allowanceDaily: "20" })).toEqual([]);
    // An empty field means 8.4 hours: 20 ÷ 8.4 = 2.381 per hour.
    expect(issues({ billing: "lohn", rateAmount: "2.38", allowanceDaily: "20", hoursPerDay: "" })).toEqual([["rateAmount", message]]);
    expect(issues({ billing: "lohn", rateAmount: "2.40", allowanceDaily: "20", hoursPerDay: "" })).toEqual([]);
    // A gross wage gets the allowance on top, and without an allowance there is nothing to check.
    expect(issues({ billing: "gemischt", rateBasis: "brutto", wageAmount: "15", wageUnit: "tag", allowanceDaily: "20" })).toEqual([]);
    expect(issues({ billing: "gemischt", wageAmount: "15", wageUnit: "tag" })).toEqual([]);
  });
});
