import { describe, expect, it } from "vitest";
import {
  ahvSelfEmployed,
  akAdminPercent,
  assignmentEarningsInput,
  computeEarnings,
  computeEarningsTotal,
  COST_RATE_TOO_LOW,
  EARNINGS_DEFAULTS,
  EARNINGS_FIELDS,
  hoursPerYear,
  modelLabel,
  netLabel,
  netTaxNote,
  rateParts,
  rateSummary,
  ratePartsText,
  sourcesFor,
  vatSettlement,
  workingDaysPerYear,
  type Earnings,
  type EarningsInput,
  type EarningsSettings,
} from "./earnings";
import { earningsFormSchema, parseEarningsSettings, settingsFromForm, withFirmVat } from "./earnings-settings";
import { formatChf } from "./format";
import { HOURS_PER_DAY, hoursPerDayOf, toHourly } from "./rates";

/**
 * Expected values were worked out by hand (calculator), step by step in the comments, with the
 * default settings: 5 weeks vacation, 9 public holidays, age 40, Säule 3a 10 %, Krankentaggeld
 * 2 %, accident 3.2 %, liability 1’000, fiduciary 2’500, no tax reserve, not VAT-registered
 * (with MWST: Saldosteuersatz 6.2 %). Made-up round figures only.
 */

const S = EARNINGS_DEFAULTS;
const at = (overrides: Partial<EarningsInput>): EarningsInput => ({
  rate: 120,
  unit: "stunde",
  workload: 100,
  billing: "rechnung",
  rateBasis: "brutto",
  ...overrides,
});
const run = (input: EarningsInput, settings: EarningsSettings = S) => computeEarnings(input, settings)!;
const year = (e: Earnings, key: string) => e.lines.find((l) => l.key === key)?.year;
const deducted = (e: Earnings) => e.lines.filter((l) => l.group !== "info").reduce((a, l) => a + l.year, 0);
const partYears = (e: Earnings) => Object.fromEntries(e.revenue.parts.map((x) => [x.key, x.year]));
const sumParts = (e: Earnings) => e.revenue.parts.reduce((a, x) => a + x.year, 0);
const label = (e: Earnings, key: string) => e.lines.find((l) => l.key === key)?.label;

describe("hours", () => {
  it("counts 8.4 hours on 226 working days at full time", () => {
    // 260 − 5 × 5 − 9 = 226 days; × 8.4 = 1’898.4 hours; ÷ 12 = 158.2 per month
    expect(workingDaysPerYear(S)).toBe(226);
    expect(hoursPerYear(100, S)).toBeCloseTo(1898.4, 9);
    const e = run(at({}));
    expect(e.hoursPerMonth).toBeCloseTo(158.2, 9);
    expect(e.hoursOverridden).toBe(false);
  });

  it("scales with the workload and honours an override", () => {
    // 80 %: 0.8 × 1’898.4 = 1’518.72 hours, 126.56 per month
    expect(run(at({ workload: 80 })).hoursPerYear).toBeCloseTo(1518.72, 9);
    // 160 hours per month replace the computed value: 1’920 per year, 120 × 1’920 = 230’400
    const o = run(at({ hoursPerMonth: 160, workload: 50 }));
    expect(o.hoursPerYear).toBe(1920);
    expect(o.hoursOverridden).toBe(true);
    expect(o.revenue.year).toBeCloseTo(230_400, 9);
  });

  it("follows vacation weeks and public holidays from the settings", () => {
    // 260 − 4 × 5 − 10 = 230 days × 8.4 = 1’932 hours
    expect(hoursPerYear(100, { vacationWeeks: 4, publicHolidays: 10 })).toBeCloseTo(1932, 9);
  });

  it("uses the hours per working day of the assignment", () => {
    // 8 hours × 226 days = 1’808 at 100 %, 904 at 50 %; nothing valid means 8.4
    expect(hoursPerYear(100, S, 8)).toBe(1808);
    expect(hoursPerYear(50, S, 8)).toBe(904);
    for (const invalid of [null, undefined, 0, -8, 25, Number.NaN]) expect(hoursPerYear(100, S, invalid)).toBeCloseTo(1898.4, 9);
    expect(hoursPerDayOf(24)).toBe(24);
    expect(hoursPerDayOf(null)).toBe(HOURS_PER_DAY);
    // A day rate: 800 ÷ 8 = 100 per hour; 840 ÷ 8.4 = 100 by default
    expect(toHourly(800, "tag", 8)).toBe(100);
    expect(toHourly(840, "tag")).toBe(100);
    expect(toHourly(800, "stunde", 8)).toBe(800);
    // CHF 800 per day at 8 hours: 100 × 1’808 = 180’800
    const e = run(at({ rate: 800, unit: "tag", hoursPerDay: 8 }));
    expect(e.hoursPerYear).toBe(1808);
    expect(e.revenue.year).toBeCloseTo(180_800, 9);
    expect(e.revenue.hourly).toBeCloseTo(100, 9);
    // The override of the hours per month still wins: 160 × 12 = 1’920
    expect(run(at({ hoursPerDay: 8, hoursPerMonth: 160 })).hoursPerYear).toBe(1920);
  });
});

describe("AHV for the self-employed", () => {
  it("matches the worked examples of the research", () => {
    // 150’000: 10 % = 15’000, administrative costs 3 % = 450, FAK 1.25 % × 148’200 = 1’852.50
    expect(ahvSelfEmployed(150_000, S)).toEqual({ amount: 15_000, percent: 10, basis: "voll" });
    expect(akAdminPercent(150_000, S)).toBe(3);
    // 50’000: step 48’000–50’500 = 7.840 % → 3’920; administrative costs 5 %
    expect(ahvSelfEmployed(50_000, S).amount).toBeCloseTo(3_920, 9);
    expect(akAdminPercent(50_000, S)).toBe(5);
    // 9’000: minimum contribution
    expect(ahvSelfEmployed(9_000, S)).toEqual({ amount: 530, percent: null, basis: "minimum" });
  });

  it("applies the step boundaries of the sliding scale", () => {
    expect(ahvSelfEmployed(10_099, S).basis).toBe("minimum");
    expect(ahvSelfEmployed(10_100, S).percent).toBe(5.371);
    expect(ahvSelfEmployed(17_599, S).percent).toBe(5.371);
    expect(ahvSelfEmployed(17_600, S).percent).toBe(5.494);
    expect(ahvSelfEmployed(60_499, S).percent).toBe(9.321);
    expect(ahvSelfEmployed(60_500, S).percent).toBe(10);
    expect(akAdminPercent(50_001, S)).toBe(4);
    expect(akAdminPercent(100_000, S)).toBe(4);
    expect(akAdminPercent(100_001, S)).toBe(3);
  });
});

describe("invoice via the Einzelfirma", () => {
  it("breaks down CHF 120 per hour at 100 %", () => {
    // Revenue 120 × 1’898.4 = 227’808 (18’984 per month)
    const e = run(at({}));
    expect(e.model).toBe("rechnung");
    expect(e.revenue.year).toBeCloseTo(227_808, 9);
    expect(e.revenue.month).toBeCloseTo(18_984, 9);
    expect(e.revenue.hourly).toBeCloseTo(120, 9);
    // Profit before social contributions: 227’808 − 1’000 − 2’500 = 224’308
    expect(year(e, "ahv")).toBeCloseTo(22_430.8, 6); // 10 %
    expect(year(e, "akAdmin")).toBeCloseTo(672.924, 6); // 3 % of 22’430.80
    expect(year(e, "fak")).toBeCloseTo(1_852.5, 6); // 1.25 % × 148’200 (ceiling)
    // Säule 3a 10 % = 22’430.80; limit 20 % × (224’308 − 22’430.80 − 672.924 − 1’852.50) = 39’870.36, max 36’288
    expect(year(e, "vorsorge")).toBeCloseTo(22_430.8, 6);
    expect(year(e, "ktg")).toBeCloseTo(4_486.16, 6); // 2 % × 224’308
    expect(year(e, "unfall")).toBeCloseTo(4_742.4, 6); // 3.2 % × 148’200 (ceiling)
    expect(year(e, "haftpflicht")).toBe(1_000);
    expect(year(e, "treuhand")).toBe(2_500);
    // Total 60’115.584; net 227’808 − 60’115.584 = 167’692.416 per year, 13’974.368 per month
    expect(deducted(e)).toBeCloseTo(60_115.584, 6);
    expect(e.net.year).toBeCloseTo(167_692.416, 6);
    expect(e.net.month).toBeCloseTo(13_974.368, 6);
    expect(e.net.hourly).toBeCloseTo(167_692.416 / 1898.4, 9);
    expect(e.lines.some((l) => l.key === "steuern" || l.key === "mwst")).toBe(false);
  });

  it("breaks down CHF 120 per hour at 80 %", () => {
    // Revenue 120 × 1’518.72 = 182’246.40; profit 178’746.40
    // AHV 17’874.64 + AK 3 % 536.2392 + FAK 1’852.50 + 3a 17’874.64 + KTG 3’574.928 + accident 4’742.40
    //   + 1’000 + 2’500 = 49’955.3472; net 132’291.0528
    const e = run(at({ workload: 80 }));
    expect(e.revenue.year).toBeCloseTo(182_246.4, 6);
    expect(year(e, "ahv")).toBeCloseTo(17_874.64, 6);
    expect(year(e, "akAdmin")).toBeCloseTo(536.2392, 6);
    expect(deducted(e)).toBeCloseTo(49_955.3472, 6);
    expect(e.net.year).toBeCloseTo(132_291.0528, 6);
  });

  it("uses the sliding scale and the higher administrative costs at a low income", () => {
    // CHF 100 at 28 %: 0.28 × 1’898.4 = 531.552 hours; revenue 53’155.20; profit 49’655.20
    const e = run(at({ rate: 100, workload: 28 }));
    expect(e.revenue.year).toBeCloseTo(53_155.2, 6);
    const ahv = e.lines.find((l) => l.key === "ahv")!;
    expect(ahv.percent).toBe(7.84); // step 48’000–50’500
    expect(ahv.year).toBeCloseTo(3_892.96768, 6); // 7.84 % × 49’655.20
    expect(year(e, "akAdmin")).toBeCloseTo(194.648384, 6); // 5 % (income up to 50’000)
    expect(year(e, "fak")).toBeCloseTo(620.69, 6); // 1.25 % × 49’655.20
    expect(year(e, "vorsorge")).toBeCloseTo(4_965.52, 6); // 10 %, below 20 % of 44’946.89
    expect(year(e, "ktg")).toBeCloseTo(993.104, 6);
    // Accident: insured earnings at least 66’690 → 2’134.08
    expect(year(e, "unfall")).toBeCloseTo(2_134.08, 6);
    // 3’892.96768 + 194.648384 + 620.69 + 4’965.52 + 993.104 + 2’134.08 + 3’500 = 16’301.010064
    expect(e.net.year).toBeCloseTo(53_155.2 - 16_301.010064, 6);
    expect(e.notices).toEqual([]);
  });

  it("charges the minimum contribution on a very small income", () => {
    // CHF 50 at 10 %: 189.84 hours, revenue 9’492, profit 5’992 → minimum CHF 530
    const e = run(at({ rate: 50, workload: 10 }));
    expect(year(e, "ahv")).toBe(530);
    expect(e.lines.find((l) => l.key === "ahv")!.note).toContain("Mindestbeitrag");
    expect(year(e, "akAdmin")).toBeCloseTo(26.5, 9); // 5 % of 530
  });

  it("caps the Säule 3a at the legal maximum", () => {
    // 30 % of 224’308 = 67’292.40; limit min(20 % × 199’351.776 = 39’870.36, 36’288) = 36’288
    const e = run(at({}), { ...S, pensionPercent: 30 });
    expect(year(e, "vorsorge")).toBe(36_288);
    expect(e.lines.find((l) => l.key === "vorsorge")!.note).toContain("gekürzt");
  });

  it("lets half of voluntary BVG contributions reduce the AHV income", () => {
    // BVG 10 % × 224’308 = 22’430.80; AHV income 224’308 − 11’215.40 = 213’092.60 → AHV 21’309.26
    const e = run(at({}), { ...S, pensionMode: "bvg" });
    expect(year(e, "vorsorge")).toBeCloseTo(22_430.8, 6);
    expect(year(e, "ahv")).toBeCloseTo(21_309.26, 6);
    expect(e.lines.find((l) => l.key === "vorsorge")!.label).toContain("Pensionskasse");
  });

  it("subtracts own expenses before AHV and adds a tax reserve on what is left", () => {
    // Expenses 300 per month = 3’600; profit 220’708 → AHV 22’070.80
    const e = run(at({ expensesMonthly: 300 }), { ...S, taxReservePercent: 20 });
    expect(year(e, "spesen")).toBe(3_600);
    expect(year(e, "ahv")).toBeCloseTo(22_070.8, 6);
    const beforeTax = e.revenue.year - deducted(e) + year(e, "steuern")!;
    expect(year(e, "steuern")).toBeCloseTo(beforeTax * 0.2, 6);
    expect(e.net.year).toBeCloseTo(beforeTax * 0.8, 6);
  });

  it("converts a daily rate with 8.4 hours", () => {
    // 1’008 per day = 120 per hour
    expect(run(at({ rate: 1008, unit: "tag" })).net.year).toBeCloseTo(run(at({})).net.year, 6);
  });

  it("warns about MWST above CHF 100’000 revenue and shows it as pass-through once registered (effective method)", () => {
    expect(run(at({})).notices.join(" ")).toContain("wird deine Einzelfirma MWST-pflichtig");
    // 40 %: 120 × 759.36 = 91’123.20, below the threshold
    expect(run(at({ workload: 40 })).notices).toEqual([]);
    const registered = run(at({}), { ...S, vatRegistered: true, vatMethod: "effektiv" });
    expect(registered.notices).toEqual([]);
    const vat = registered.lines.find((l) => l.key === "mwst")!;
    expect(vat.group).toBe("info");
    expect(vat.year).toBeCloseTo(18_452.448, 6); // 8.1 % × 227’808
    expect(vat.note).toBe("kommt auf die Rechnung dazu, abgerechnet mit der ESTV");
    // Pass-through: the net does not change.
    expect(registered.net.year).toBeCloseTo(run(at({})).net.year, 9);
    expect(registered.revenue.parts.map((x) => x.key)).toEqual(["rechnung"]);
  });

  it("returns null without a usable rate", () => {
    expect(computeEarnings(at({ rate: 0 }), S)).toBeNull();
    expect(computeEarnings(at({ rate: Number.NaN }), S)).toBeNull();
  });
});

describe("payroll at the provider", () => {
  it("treats CHF 100 as an all-in gross wage", () => {
    // Gross 100 × 1’898.4 = 189’840 per year. Deductions: AHV 5.3 % = 10’061.52; ALV 1.1 % up to
    // 148’200 = 1’630.20; NBU 1.2 % up to 148’200 = 1’778.40; KTG 0.6 % = 1’139.04;
    // BVG (64’260 × 12 %) ÷ 2 = 3’855.60. Total 18’464.76; net 171’375.24 (14’281.27 per month)
    const e = run(at({ rate: 100, billing: "lohn", rateBasis: "brutto" }));
    expect(e.model).toBe("lohn");
    expect(e.rateBasis).toBe("brutto");
    expect(e.revenue.year).toBeCloseTo(189_840, 6);
    expect(year(e, "lohn-ahvIvEo")).toBeCloseTo(10_061.52, 6);
    expect(year(e, "lohn-alv")).toBeCloseTo(1_630.2, 6);
    expect(year(e, "lohn-uvgNbu")).toBeCloseTo(1_778.4, 6);
    expect(year(e, "lohn-ktg")).toBeCloseTo(1_139.04, 6);
    expect(year(e, "lohn-bvg")).toBeCloseTo(3_855.6, 6);
    expect(deducted(e)).toBeCloseTo(18_464.76, 6);
    expect(e.net.year).toBeCloseTo(171_375.24, 6);
    expect(e.net.month).toBeCloseTo(14_281.27, 6);
    // Employer side, information only: AHV 10’061.52 + ALV 1’630.20 + FAK 2’373 + FamEL 227.808
    //   + AK 4 % × 20’123.04 = 804.9216 + BU 148.20 + KTG 1’139.04 + BVG 3’855.60 = 20’240.2896
    const employer = e.lines.find((l) => l.key === "lohn-arbeitgeber")!;
    expect(employer.group).toBe("info");
    expect(employer.year).toBeCloseTo(20_240.2896, 6);
    // The supplements are part of the gross wage: base 100 ÷ 1.241591536 = 80.541786 per hour
    const parts = ["lohn-ferien", "lohn-feiertage", "lohn-13"].reduce((a, k) => a + year(e, k)!, 0);
    expect(e.revenue.year - parts).toBeCloseTo(80.54178617 * 1898.4, 4);
  });

  it("treats CHF 120 as the provider's total cost per hour", () => {
    // Employer cost = gross × (1 + 5.3 % + 1.25 % + 0.12 % + 4 % × 10.6 % + 0.6 %) + capped parts per hour
    //   (ALV 1’630.20 + BU 148.20 + BVG 3’855.60) ÷ 1’898.4 = 2.967762. Gross = (120 − 2.967762) ÷ 1.07694
    //   = 108.671084 per hour, 206’301.19 per year.
    // Deductions = 5.9 % × gross + (1’630.20 + 1’778.40 + 3’855.60) ÷ 1’898.4 = 10.238079 per hour;
    // net 98.433005 per hour = 186’865.22 per year.
    const e = run(at({ rate: 120, billing: "lohn", rateBasis: "kostensatz" }));
    expect(e.rateBasis).toBe("kostensatz");
    expect(e.revenue.year).toBeCloseTo(227_808, 6);
    expect(year(e, "lohn-brutto")).toBeCloseTo(108.6710844 * 1898.4, 2);
    expect(e.net.year).toBeCloseTo(186_865.2167, 2);
    expect(e.net.hourly).toBeCloseTo(98.433005, 5);
    // Both sides of AHV/IV/EO come off the rate: 10.6 % of the gross wage
    const ahv = e.lines.find((l) => l.key === "lohn-ahvIvEo")!;
    expect(ahv.percent).toBeCloseTo(10.6, 9);
    expect(ahv.year).toBeCloseTo(0.106 * 108.6710844 * 1898.4, 2);
    expect(e.lines.some((l) => l.key === "lohn-gebuehr")).toBe(false);
  });

  it("subtracts a provider fee from the cost rate", () => {
    // 3 % of 227’808 = 6’834.24; the rest pays wage and contributions
    const e = run(at({ rate: 120, billing: "lohn", rateBasis: "kostensatz" }), { ...S, providerFeePercent: 3 });
    expect(year(e, "lohn-gebuehr")).toBeCloseTo(6_834.24, 6);
    expect(e.net.year).toBeLessThan(186_865);
  });

  it("does not charge the Einzelfirma's fixed costs on payroll", () => {
    const e = run(at({ rate: 100, billing: "lohn" }));
    expect(e.lines.some((l) => ["haftpflicht", "treuhand", "ahv", "fak"].includes(l.key))).toBe(false);
    expect(e.notices).toEqual([]);
  });
});

describe("several assignments", () => {
  it("adds invoiced revenue first, so AHV and fixed costs count once", () => {
    // Two assignments at 50 % each equal one at 100 %.
    const total = computeEarningsTotal([at({ workload: 50 }), at({ workload: 50 })], S)!;
    const single = run(at({}));
    expect(total.revenue.year).toBeCloseTo(single.revenue.year, 6);
    expect(total.net.year).toBeCloseTo(single.net.year, 6);
    expect(year(total, "haftpflicht")).toBe(1_000);
  });

  it("combines invoice and payroll", () => {
    const invoice = run(at({ workload: 50 }));
    const payroll = run(at({ rate: 100, workload: 50, billing: "lohn" }));
    const total = computeEarningsTotal([at({ workload: 50 }), at({ rate: 100, workload: 50, billing: "lohn" }), at({ rate: 0 })], S)!;
    expect(total.model).toBe("gemischt");
    expect(total.revenue.year).toBeCloseTo(invoice.revenue.year + payroll.revenue.year, 6);
    // The payroll part (gross 100 × 949.2 = 94’920, above the BVG entry threshold) insures him in a
    // pension fund, so the Säule 3a of the Einzelfirma drops from 10 % × 110’404 = 11’040.40 to 7’258.
    expect(year(invoice, "vorsorge")).toBeCloseTo(11_040.4, 6);
    expect(year(total, "vorsorge")).toBe(7_258);
    expect(total.net.year).toBeCloseTo(invoice.net.year + payroll.net.year + 11_040.4 - 7_258, 6);
    expect(total.hoursPerYear).toBeCloseTo(1898.4, 6);
    expect(computeEarningsTotal([at({ rate: 0 })], S)).toBeNull();
  });

  it("caps the Säule 3a at the small amount next to a payroll assignment with a pension fund", () => {
    // Rechnung 125 × 1’518.72 = 189’840, profit 186’340, 3a wanted 10 % = 18’634.
    // Lohn brutto 95/h at 100 %: gross 180’348, BVG applies → 3a at most 7’258.
    const mix = [at({ rate: 125, workload: 80 }), at({ rate: 95, billing: "lohn", rateBasis: "brutto" })];
    const total = computeEarningsTotal(mix, S)!;
    const vorsorge = total.lines.find((l) => l.key === "vorsorge")!;
    expect(vorsorge.year).toBe(7_258);
    expect(vorsorge.note).toContain("mit Pensionskasse aus dem Lohn");
    const separate = run(mix[0]).net.year + run(mix[1]).net.year;
    expect(total.net.year).toBeCloseTo(separate + 18_634 - 7_258, 6);
    expect(total.net.year).toBeCloseTo(312_011, 0);
    // A small payroll job below the BVG entry threshold (30 × 379.68 = 11’390.40) leaves the large 3a.
    const small = computeEarningsTotal([at({ rate: 125, workload: 80 }), at({ rate: 30, workload: 20, billing: "lohn" })], S)!;
    expect(year(small, "vorsorge")).toBeCloseTo(18_634, 6);
  });

  it("says where a line comes from when both models are combined", () => {
    const mix = [at({ rate: 125, workload: 40 }), at({ rate: 95, workload: 50, billing: "lohn", rateBasis: "brutto" })];
    const total = computeEarningsTotal(mix, S)!;
    const labels = total.lines.filter((l) => l.group !== "info").map((l) => l.label);
    expect(new Set(labels).size).toBe(labels.length);
    expect(total.lines.find((l) => l.key === "ahv")!.label).toBe("AHV/IV/EO (Einzelfirma)");
    expect(total.lines.find((l) => l.key === "lohn-ahvIvEo")!.label).toBe("AHV/IV/EO (Lohn)");
    expect(total.lines.find((l) => l.key === "ktg")!.label).toBe("Krankentaggeld (Einzelfirma)");
    expect(total.lines.find((l) => l.key === "lohn-ktg")!.label).toBe("Krankentaggeld (Lohn)");
    // Lines that occur once keep their name; a single model keeps all names.
    expect(total.lines.find((l) => l.key === "haftpflicht")!.label).toBe("Berufshaftpflicht");
    expect(computeEarningsTotal([at({ workload: 50 }), at({ workload: 50 })], S)!.lines.find((l) => l.key === "ahv")!.label).toBe("AHV/IV/EO");
  });
});

describe("MWST with the Saldosteuersatz", () => {
  const vat = { ...S, vatRegistered: true } as const;

  it("works out what goes to the ESTV", () => {
    // 100’000: charged 8.1 % = 8’100; paid (100’000 + 8’100) × 6.2 % = 6’702.20; advantage 1’397.80
    const saldo = vatSettlement(100_000, vat);
    expect(saldo.method).toBe("saldo");
    expect(saldo.charged).toBeCloseTo(8_100, 9);
    expect(saldo.paid).toBeCloseTo(6_702.2, 9);
    expect(saldo.advantage).toBeCloseTo(1_397.8, 9);
    expect(vatSettlement(100_000, { ...vat, vatMethod: "effektiv" })).toEqual({ method: "effektiv", charged: 8_100, paid: 8_100, advantage: 0 });
    expect(vatSettlement(100_000, S)).toEqual({ method: null, charged: 0, paid: 0, advantage: 0 });
  });

  it("adds the advantage to the revenue, so AHV, FAK, Säule 3a and KTG see it", () => {
    // CHF 120 at 100 %: 227’808. Charged 8.1 % = 18’452.448; paid 246’260.448 × 6.2 % = 15’268.147776;
    // advantage 3’184.300224. Profit 227’808 + 3’184.300224 − 3’500 = 227’492.300224
    const e = run(at({}), vat);
    expect(e.revenue.label).toBe("Einnahmen");
    expect(partYears(e).rechnung).toBeCloseTo(227_808, 6);
    expect(partYears(e)["mwst-vorteil"]).toBeCloseTo(3_184.300224, 6);
    expect(e.revenue.year).toBeCloseTo(230_992.300224, 6);
    expect(e.revenue.parts.find((x) => x.key === "mwst-vorteil")!.label).toBe("MWST-Vorteil Saldosteuersatz");
    // AHV 10 % = 22’749.2300224; AK 3 % = 682.476900672; FAK 1’852.50 (ceiling);
    // Säule 3a 10 % = 22’749.2300224 (limit 20 % × 202’208.093301 = 40’441.62, max 36’288);
    // KTG 2 % = 4’549.84600448; accident 4’742.40; fixed costs 3’500 → 60’825.682949952
    expect(year(e, "ahv")).toBeCloseTo(22_749.2300224, 6);
    expect(year(e, "akAdmin")).toBeCloseTo(682.476900672, 6);
    expect(year(e, "vorsorge")).toBeCloseTo(22_749.2300224, 6);
    expect(year(e, "ktg")).toBeCloseTo(4_549.84600448, 6);
    expect(deducted(e)).toBeCloseTo(60_825.682949952, 6);
    // Net 230’992.300224 − 60’825.682949952 = 170’166.617274048 (2’474.20 more than effective)
    expect(e.net.year).toBeCloseTo(170_166.617274048, 6);
    const line = e.lines.find((l) => l.key === "mwst")!;
    expect(line.label).toBe("MWST 8.1 % auf deinen Rechnungen");
    expect(line.group).toBe("info");
    expect(line.year).toBeCloseTo(18_452.448, 6);
    expect(line.note).toBe(`davon gehen ${formatChf(15_268.147776, { round: true })} pro Jahr an die ESTV (6.2 % vom Umsatz inkl. MWST)`);
    expect(sumParts(e)).toBeCloseTo(e.revenue.year, 9);
    expect(netTaxNote(e)).toBe("vor Steuern");
  });

  it("shows a negative advantage as a cost under Steuern", () => {
    // Saldosteuersatz 10 %: paid 246’260.448 × 10 % = 24’626.0448 > 18’452.448 charged → cost 6’173.5968
    const e = run(at({}), { ...vat, vatSaldoRate: 10 });
    expect(e.revenue.parts.map((x) => x.key)).toEqual(["rechnung"]);
    const cost = e.lines.find((l) => l.key === "mwst-saldo")!;
    expect(cost.group).toBe("steuern");
    expect(cost.year).toBeCloseTo(6_173.5968, 6);
    // Profit 227’808 − 6’173.5968 − 3’500 = 218’134.4032 → AHV 10 % = 21’813.44032
    expect(year(e, "ahv")).toBeCloseTo(21_813.44032, 6);
    // Not a tax reserve: «Bleibt dir» is still before taxes.
    expect(netTaxNote(e)).toBe("vor Steuern");
    expect(netTaxNote(run(at({}), { ...vat, vatSaldoRate: 10, taxReservePercent: 20 }))).toBe("nach Steuer-Rücklage");
  });

  it("only applies once the Einzelfirma is registered", () => {
    const e = run(at({}));
    expect(e.revenue.parts.map((x) => x.key)).toEqual(["rechnung"]);
    expect(e.revenue.label).toBe("Umsatz ohne MWST");
    expect(e.lines.some((l) => l.key === "mwst" || l.key === "mwst-saldo")).toBe(false);
  });
});

describe("revenue parts and the all-in figure", () => {
  it("keeps one part for a plain invoice and a plain wage", () => {
    const invoice = run(at({}));
    expect(invoice.revenue.parts).toEqual([{ key: "rechnung", label: "Rechnung ohne MWST", month: 18_984, year: 227_808 }]);
    expect(invoice.allInHourly).toBeNull();
    expect(invoice.lines.some((l) => l.key === "allin")).toBe(false);
    const wage = run(at({ rate: 100, billing: "lohn" }));
    expect(wage.revenue.parts.map((x) => [x.key, x.label])).toEqual([["lohn", "Bruttolohn inkl. Zuschläge"]]);
    expect(wage.revenue.label).toBe("Bruttolohn inkl. Zuschläge");
    const cost = run(at({ rate: 120, billing: "lohn", rateBasis: "kostensatz" }));
    expect(cost.revenue.parts.map((x) => [x.key, x.label])).toEqual([["kostensatz", "Kostensatz × Stunden"]]);
    expect(cost.revenue.label).toBe("Kostensatz × Stunden");
  });

  it("adds what the firm pays on top of a gross wage", () => {
    // CHF 100 gross: 189’840 + employer contributions 20’240.2896 = 210’080.2896 ÷ 1’898.4 = 110.661762 per hour
    const e = run(at({ rate: 100, billing: "lohn" }));
    expect(e.allInHourly).toBeCloseTo(110.661762, 5);
    const allin = e.lines.find((l) => l.key === "allin")!;
    expect(allin).toMatchObject({ label: "Kostet die Firma insgesamt (all-in)", group: "info", note: "CHF 110.66 pro Stunde ohne MWST" });
    expect(allin.year).toBeCloseTo(210_080.2896, 6);
    // Information only: the net stays.
    expect(deducted(e)).toBeCloseTo(18_464.76, 6);
  });

  it("takes the cost rate as the all-in figure", () => {
    expect(run(at({ rate: 120, billing: "lohn", rateBasis: "kostensatz" })).allInHourly).toBeCloseTo(120, 9);
  });
});

describe("allowance per working day", () => {
  // CHF 50 gross per hour, 8 hours per day, 100 %: 1’808 hours, 226 days; allowance 20 × 226 = 4’520
  const wage = at({ rate: 50, billing: "lohn", hoursPerDay: 8 });

  it("is paid on top of a gross wage, without deductions", () => {
    const plain = run(wage);
    const e = run({ ...wage, allowanceDaily: 20 });
    expect(partYears(e)).toEqual({ lohn: 90_400, pauschale: 4_520 });
    expect(e.revenue.parts.find((x) => x.key === "pauschale")).toMatchObject({ label: "Spesenpauschale", note: "steuer- und AHV-frei" });
    expect(e.revenue.label).toBe("Einnahmen");
    expect(e.revenue.year).toBe(94_920);
    expect(deducted(e)).toBeCloseTo(deducted(plain), 9);
    expect(e.net.year).toBeCloseTo(plain.net.year + 4_520, 9);
    // The firm pays it too: all-in grows by 20 ÷ 8 = 2.50 per hour.
    expect(e.allInHourly! - plain.allInHourly!).toBeCloseTo(2.5, 9);
    // The tax reserve leaves it out.
    const taxed = { ...S, taxReservePercent: 20 };
    expect(year(run({ ...wage, allowanceDaily: 20 }, taxed), "steuern")).toBeCloseTo(year(run(wage, taxed), "steuern")!, 9);
  });

  it("is part of a cost rate and comes off before the wage", () => {
    // Cost rate 60 per hour, allowance 20 ÷ 8 = 2.50 per hour: the wage is that of a cost rate of 57.50.
    const e = run({ ...wage, rate: 60, rateBasis: "kostensatz", allowanceDaily: 20 });
    const without = run({ ...wage, rate: 57.5, rateBasis: "kostensatz" });
    expect(year(e, "lohn-brutto")).toBeCloseTo(year(without, "lohn-brutto")!, 4);
    // Revenue 60 × 1’808 = 108’480 = 103’960 + 4’520
    expect(e.revenue.year).toBeCloseTo(108_480, 9);
    expect(partYears(e)).toEqual({ kostensatz: 103_960, pauschale: 4_520 });
    expect(e.revenue.parts[0].note).toBe("ohne Spesenpauschale");
    expect(e.net.year).toBeCloseTo(without.net.year + 4_520, 3);
    expect(e.allInHourly).toBeCloseTo(60, 9);
  });

  it("counts working days from the hours and ignores it for an invoice", () => {
    // 160 hours per month = 1’920 per year ÷ 8 = 240 days × 20 = 4’800
    expect(partYears(run({ ...wage, hoursPerMonth: 160, allowanceDaily: 20 })).pauschale).toBeCloseTo(4_800, 9);
    // Default day of 8.4 hours: 1’898.4 ÷ 8.4 = 226 days
    expect(partYears(run(at({ rate: 50, billing: "lohn", allowanceDaily: 20 }))).pauschale).toBeCloseTo(4_520, 9);
    expect(run(at({ allowanceDaily: 20 })).net.year).toBeCloseTo(run(at({})).net.year, 9);
    // An allowance the cost rate cannot pay leaves nothing to compute.
    expect(computeEarnings({ ...wage, rate: 2, rateBasis: "kostensatz", allowanceDaily: 20 }, S)).toBeNull();
  });
});

describe("pension fund with a fixed percentage", () => {
  const fixed = { ...S, payroll: { ...S.payroll, bvgFixedEmployeePercent: 3 } };

  it("deducts the fixed share of the gross wage", () => {
    // CHF 100 gross × 1’898.4 = 189’840; 3 % = 5’695.20 instead of 3’855.60 under the minimum plan.
    // Deductions 18’464.76 − 3’855.60 + 5’695.20 = 20’304.36; net 169’535.64
    const e = run(at({ rate: 100, billing: "lohn" }), fixed);
    const bvg = e.lines.find((l) => l.key === "lohn-bvg")!;
    expect(bvg.year).toBeCloseTo(5_695.2, 6);
    expect(bvg.percent).toBe(3);
    expect(bvg.note).toBe("fester Satz 3 % vom Bruttolohn, die Firma zahlt 3 % dazu");
    expect(deducted(e)).toBeCloseTo(20_304.36, 6);
    expect(e.net.year).toBeCloseTo(169_535.64, 6);
  });

  it("takes both shares off a cost rate", () => {
    const e = run(at({ rate: 120, billing: "lohn", rateBasis: "kostensatz" }), fixed);
    const bvg = e.lines.find((l) => l.key === "lohn-bvg")!;
    // Firm 3 % + you 3 % of the gross wage
    expect(bvg.percent).toBe(6);
    expect(bvg.year).toBeCloseTo(0.06 * year(e, "lohn-brutto")!, 6);
    expect(bvg.note).toBe("fester Satz vom Bruttolohn: Firma 3 %, du 3 %");
  });

  it("counts as a pension fund for the Säule 3a, also on a small wage", () => {
    // 30 × 379.68 = 11’390.40 is below the BVG entry threshold, but the fixed plan insures it.
    const mix = [at({ rate: 125, workload: 80 }), at({ rate: 30, workload: 20, billing: "lohn" })];
    expect(year(computeEarningsTotal(mix, fixed)!, "vorsorge")).toBe(7_258);
    expect(run(mix[1], fixed).notices).toEqual([]);
  });
});

describe("paid partly as a wage, partly by invoice", () => {
  // Invoice part CHF 50 per hour, wage CHF 400 per day gross at 8 hours, allowance CHF 20 per day,
  // 100 %: 1’808 hours on 226 days.
  const mixed = at({ rate: 50, billing: "gemischt", wage: 400, wageUnit: "tag", hoursPerDay: 8, allowanceDaily: 20 });

  it("computes both parts for the same hours", () => {
    const e = run(mixed);
    expect(e.model).toBe("gemischt");
    expect(e.rateBasis).toBe("brutto");
    expect(e.hoursPerYear).toBe(1808);
    // Invoice 50 × 1’808 = 90’400; gross 400 ÷ 8 = 50 per hour = 90’400; allowance 4’520
    expect(e.revenue.label).toBe("Einnahmen");
    expect(e.revenue.parts.map((x) => [x.key, x.label, x.year])).toEqual([
      ["rechnung", "Rechnung ohne MWST", 90_400],
      ["lohn", "Bruttolohn inkl. Zuschläge", 90_400],
      ["pauschale", "Spesenpauschale", 4_520],
    ]);
    expect(e.revenue.year).toBe(185_320);
    expect(e.revenue.hourly).toBeCloseTo(102.5, 9); // 185’320 ÷ 1’808, hours counted once
    // Einzelfirma: profit 90’400 − 3’500 = 86’900. AHV 10 % = 8’690, AK 4 % = 347.60,
    // FAK 1.25 % = 1’086.25; Säule 3a 10 % = 8’690 capped at 7’258 (pension fund from the wage);
    // KTG 2 % = 1’738; accident 3.2 % × 86’900 = 2’780.80; fixed costs 3’500 → 25’400.65
    expect(year(e, "ahv")).toBeCloseTo(8_690, 6);
    expect(year(e, "akAdmin")).toBeCloseTo(347.6, 6);
    expect(year(e, "fak")).toBeCloseTo(1_086.25, 6);
    expect(year(e, "vorsorge")).toBe(7_258);
    expect(year(e, "unfall")).toBeCloseTo(2_780.8, 6);
    // Wage 90’400: AHV 5.3 % = 4’791.20, ALV 1.1 % = 994.40, NBU 1.2 % = 1’084.80, KTG 0.6 % = 542.40,
    // BVG (90’400 − 26’460) × 12 % ÷ 2 = 3’836.40 → 11’249.20
    expect(year(e, "lohn-ahvIvEo")).toBeCloseTo(4_791.2, 6);
    expect(year(e, "lohn-bvg")).toBeCloseTo(3_836.4, 6);
    expect(deducted(e)).toBeCloseTo(25_400.65 + 11_249.2, 6);
    // Net 185’320 − 36’649.85 = 148’670.15
    expect(e.net.year).toBeCloseTo(148_670.15, 6);
    expect(e.net.hourly).toBeCloseTo(148_670.15 / 1808, 9);
    expect(sumParts(e)).toBeCloseTo(e.revenue.year, 9);
    expect(e.notices).toEqual([]);
  });

  it("says where a line comes from", () => {
    const e = run(mixed);
    expect(label(e, "ahv")).toBe("AHV/IV/EO (Einzelfirma)");
    expect(label(e, "lohn-ahvIvEo")).toBe("AHV/IV/EO (Lohn)");
    expect(label(e, "ktg")).toBe("Krankentaggeld (Einzelfirma)");
    expect(label(e, "lohn-ktg")).toBe("Krankentaggeld (Lohn)");
    expect(label(e, "haftpflicht")).toBe("Berufshaftpflicht");
  });

  it("shows what the firm pays in total", () => {
    // Employer contributions on 90’400: AHV 4’791.20 + ALV 994.40 + FAK 1’130 + FamEL 108.48
    //   + AK 4 % × 9’582.40 = 383.296 + BU 90.40 + KTG 542.40 + BVG 3’836.40 = 11’876.576.
    // All-in 90’400 + 90’400 + 11’876.576 + 4’520 = 197’196.576 ÷ 1’808 = 109.068903 per hour
    const e = run(mixed);
    expect(year(e, "lohn-arbeitgeber")).toBeCloseTo(11_876.576, 6);
    expect(year(e, "allin")).toBeCloseTo(197_196.576, 6);
    expect(e.allInHourly).toBeCloseTo(109.068903, 5);
    expect(e.lines.find((l) => l.key === "allin")!.note).toBe("CHF 109.07 pro Stunde ohne MWST");
    // With a cost rate of 480 per day (60 per hour) the all-in is 50 + 60 = 110.
    const cost = run({ ...mixed, rateBasis: "kostensatz", wage: 480 });
    expect(cost.rateBasis).toBe("kostensatz");
    expect(cost.allInHourly).toBeCloseTo(110, 9);
    expect(partYears(cost)).toEqual({ rechnung: 90_400, kostensatz: 103_960, pauschale: 4_520 });
  });

  it("equals two assignments with the same hours, apart from the hours", () => {
    const e = run(mixed);
    const separate = computeEarningsTotal([at({ rate: 50, hoursPerDay: 8 }), at({ rate: 400, unit: "tag", billing: "lohn", hoursPerDay: 8, allowanceDaily: 20 })], S)!;
    expect(separate.hoursPerYear).toBe(3616);
    expect(e.revenue.year).toBeCloseTo(separate.revenue.year, 6);
    expect(e.net.year).toBeCloseTo(separate.net.year, 6);
    expect(e.lines.filter((l) => l.key !== "allin").map((l) => [l.key, l.year])).toEqual(separate.lines.filter((l) => l.key !== "allin").map((l) => [l.key, l.year]));
  });

  it("puts own expenses and the MWST advantage on the invoice part", () => {
    // Expenses 300 per month = 3’600, once: AHV income 86’900 − 3’600 = 83’300 → 8’330
    const withExpenses = run({ ...mixed, expensesMonthly: 300 });
    expect(withExpenses.lines.filter((l) => l.key === "spesen").map((l) => l.year)).toEqual([3_600]);
    expect(year(withExpenses, "ahv")).toBeCloseTo(8_330, 6);
    // Registered with 6.2 %: 90’400 × 8.1 % = 7’322.40; paid 97’722.40 × 6.2 % = 6’058.7888;
    // advantage 1’263.6112; AHV income 88’163.6112 → 8’816.36112. The all-in stays without MWST.
    const vat = run(mixed, { ...S, vatRegistered: true });
    expect(partYears(vat)["mwst-vorteil"]).toBeCloseTo(1_263.6112, 6);
    expect(year(vat, "ahv")).toBeCloseTo(8_816.36112, 6);
    expect(year(vat, "mwst")).toBeCloseTo(7_322.4, 6);
    expect(vat.allInHourly).toBeCloseTo(run(mixed).allInHourly!, 9);
  });

  it("works with one part missing", () => {
    // Without a wage: the invoice alone (no allowance, no all-in).
    const invoice = run({ ...mixed, wage: null });
    expect(invoice.model).toBe("gemischt");
    expect(invoice.revenue.parts.map((x) => x.key)).toEqual(["rechnung"]);
    expect(invoice.allInHourly).toBeNull();
    expect(invoice.net.year).toBeCloseTo(run(at({ rate: 50, hoursPerDay: 8 })).net.year, 9);
    // Without an invoice part: the wage alone.
    const wage = run({ ...mixed, rate: 0 });
    expect(wage.revenue.parts.map((x) => x.key)).toEqual(["lohn", "pauschale"]);
    expect(wage.net.year).toBeCloseTo(run(at({ rate: 400, unit: "tag", billing: "lohn", hoursPerDay: 8, allowanceDaily: 20 })).net.year, 9);
    expect(computeEarnings({ ...mixed, rate: 0, wage: 0 }, S)).toBeNull();
  });

  it("shares the Einzelfirma with other invoiced assignments on the dashboard", () => {
    // Mixed (1’808 h) + invoice CHF 100 at 50 % (949.2 h): one Einzelfirma with 90’400 + 94’920 = 185’320
    const total = computeEarningsTotal([mixed, at({ rate: 100, workload: 50 })], S)!;
    expect(total.model).toBe("gemischt");
    expect(total.hoursPerYear).toBeCloseTo(2757.2, 9);
    expect(partYears(total)).toEqual({ rechnung: 185_320, lohn: 90_400, pauschale: 4_520 });
    expect(total.revenue.label).toBe("Einnahmen aller Aufträge");
    expect(year(total, "haftpflicht")).toBe(1_000);
    // Profit 185’320 − 3’500 = 181’820 → AHV 18’182, FAK on 148’200 at most
    expect(year(total, "ahv")).toBeCloseTo(18_182, 6);
    expect(year(total, "fak")).toBeCloseTo(1_852.5, 6);
    // Above CHF 100’000 invoiced: the MWST notice appears.
    expect(total.notices.join(" ")).toContain("MWST-pflichtig");
    // All-in: both invoices + the wage with contributions and allowance, over all hours.
    expect(total.allInHourly).toBeCloseTo((197_196.576 + 94_920) / 2757.2, 6);
    expect(total.lines.find((l) => l.key === "allin")!.label).toBe("Kosten die Firmen insgesamt (all-in)");
    expect(sumParts(total)).toBeCloseTo(total.revenue.year, 9);
  });
});

describe("labels of what is left", () => {
  it("says «vor Steuern» without a tax reserve and «nach Steuer-Rücklage» with one", () => {
    expect(netLabel(run(at({})))).toBe("Bleibt dir vor Steuern");
    expect(netTaxNote(run(at({}), { ...S, taxReservePercent: 20 }))).toBe("nach Steuer-Rücklage");
  });

  it("words the MWST notice as a projection", () => {
    const notice = run(at({})).notices.join(" ");
    expect(notice).toContain("Aufs Jahr hochgerechnet sind das CHF 227’808 Umsatz.");
    expect(notice).toContain("Kläre mit der ESTV, ab wann");
  });
});

describe("assignment input", () => {
  it("reads a stored assignment", () => {
    const row = { rateAmount: 950, rateUnit: "tag", workload: 80, billing: "lohn", rateBasis: "kostensatz", hoursPerMonth: null, expensesMonthly: 0 };
    // Rows read without the new columns get their defaults.
    expect(assignmentEarningsInput(row)).toEqual({
      rate: 950,
      unit: "tag",
      workload: 80,
      billing: "lohn",
      rateBasis: "kostensatz",
      hoursPerMonth: null,
      expensesMonthly: 0,
      wage: null,
      wageUnit: "stunde",
      hoursPerDay: null,
      allowanceDaily: 0,
    });
    expect(assignmentEarningsInput({ ...row, rateAmount: null })).toBeNull();
    expect(assignmentEarningsInput({ ...row, hoursPerDay: 8, allowanceDaily: 20 })).toMatchObject({ hoursPerDay: 8, allowanceDaily: 20 });
  });

  it("reads the two parts of a mixed assignment", () => {
    const row = {
      rateAmount: 50,
      rateUnit: "stunde",
      workload: 100,
      billing: "gemischt",
      rateBasis: "brutto",
      hoursPerMonth: null,
      expensesMonthly: 0,
      wageAmount: 400,
      wageUnit: "tag",
      hoursPerDay: 8,
      allowanceDaily: 20,
    };
    expect(assignmentEarningsInput(row)).toMatchObject({ rate: 50, unit: "stunde", billing: "gemischt", wage: 400, wageUnit: "tag", hoursPerDay: 8, allowanceDaily: 20 });
    // Only the wage part, or only the invoice part, is enough; neither is not.
    expect(assignmentEarningsInput({ ...row, rateAmount: null })).toMatchObject({ rate: 0, wage: 400 });
    expect(assignmentEarningsInput({ ...row, wageAmount: null })).toMatchObject({ rate: 50, wage: null });
    expect(assignmentEarningsInput({ ...row, rateAmount: null, wageAmount: null })).toBeNull();
    // The wage and the allowance only count where the model has them.
    expect(assignmentEarningsInput({ ...row, billing: "rechnung" })).toMatchObject({ billing: "rechnung", wage: null, allowanceDaily: 0 });
    expect(assignmentEarningsInput({ ...row, billing: "lohn" })).toMatchObject({ billing: "lohn", wage: null, allowanceDaily: 20 });
  });

  it("names the models", () => {
    expect(modelLabel("rechnung")).toBe("Rechnung");
    expect(modelLabel("lohn", "brutto")).toBe("Lohn, brutto");
    expect(modelLabel("lohn", "kostensatz")).toBe("Lohn, Kostensatz");
    expect(modelLabel("gemischt", "brutto")).toBe("Lohn und Rechnung");
    expect(modelLabel("gemischt", "kostensatz")).toBe("Lohn und Rechnung");
  });

  it("shows the rate of each model, gemischt as all-in with its parts", () => {
    const mixed = { billing: "gemischt", rateBasis: "brutto", rateAmount: 50, rateUnit: "stunde", wageAmount: 400, wageUnit: "tag" };
    expect(rateParts(mixed)).toEqual(["Rechnung CHF 50 / h", "Lohn CHF 400 / Tag"]);
    expect(rateParts({ ...mixed, billing: "lohn" })).toEqual([]);
    expect(ratePartsText(mixed)).toBe("Rechnung CHF 50 / h + Lohn CHF 400 / Tag");
    expect(ratePartsText({ ...mixed, rateBasis: "kostensatz", wageAmount: 480 })).toBe("Rechnung CHF 50 / h + Kostensatz CHF 480 / Tag");
    expect(ratePartsText({ ...mixed, rateAmount: null })).toBe("Lohn CHF 400 / Tag");
    expect(ratePartsText({ ...mixed, rateAmount: null, wageAmount: null })).toBeNull();
    expect(ratePartsText({ ...mixed, billing: "rechnung" })).toBeNull();
    // all-in 110 per hour (the kostensatz fixture: (50 × 1’808 + 480 × 226) ÷ 1’808)
    expect(rateSummary(mixed, { allInHourly: 110 })).toEqual({ label: "Satz all-in", value: "CHF 110 / h", parts: "Rechnung CHF 50 / h + Lohn CHF 400 / Tag" });
    expect(rateSummary(mixed, null).value).toBe("–");
    expect(rateSummary({ ...mixed, billing: "rechnung", rateAmount: 120 }, null)).toEqual({ label: "Satz ohne MWST", value: "CHF 120 / h", parts: null });
    // A gross wage is the wage: «all-in» only names what the firm pays in total.
    expect(rateSummary({ ...mixed, billing: "lohn", rateAmount: 95 }, { allInHourly: 120 })).toEqual({ label: "Bruttolohn", value: "CHF 95 / h", parts: null });
    expect(rateSummary({ ...mixed, billing: "lohn", rateBasis: "kostensatz", rateAmount: 130 }, { allInHourly: 130 }).label).toBe("Kostensatz");
  });

  it("gives a day rate per hour as the rate, not as the revenue per hour", () => {
    // Rechnung CHF 1’000 per day, registered, Saldosteuersatz 6.2 %: 226 days × 1’000 = 226’000;
    // MWST 18’306, to the ESTV 244’306 × 6.2 % = 15’146.972, advantage 3’159.028. Revenue per hour
    // 229’159.028 ÷ 1’898.4 = 120.71; the rate per hour (the hint on the detail page) is 1’000 ÷ 8.4 = 119.05.
    const invoice = run(at({ rate: 1000, unit: "tag" }), { ...S, vatRegistered: true });
    expect(invoice.revenue.hourly).toBeCloseTo(229_159.028 / 1898.4, 9);
    expect(formatChf(invoice.revenue.hourly)).toBe("CHF 120.71");
    expect(formatChf(toHourly(1000, "tag", null)!)).toBe("CHF 119.05");
    // Lohn brutto CHF 400 per day at 8 hours with an allowance of 20: revenue (400 + 20) ÷ 8 = 52.50 per hour, rate 50.
    const wage = run(at({ rate: 400, unit: "tag", billing: "lohn", hoursPerDay: 8, allowanceDaily: 20 }));
    expect(wage.revenue.hourly).toBeCloseTo(52.5, 9);
    expect(toHourly(400, "tag", 8)).toBe(50);
  });

  it("leaves out an assignment whose cost rate does not cover the allowance", () => {
    // Wage part: cost rate 15 per day = 1.875 per hour, allowance 20 ÷ 8 = 2.50 per hour, nothing left for a wage.
    const row = {
      rateAmount: 50,
      rateUnit: "stunde",
      workload: 100,
      billing: "gemischt",
      rateBasis: "kostensatz",
      hoursPerMonth: null,
      expensesMonthly: 0,
      wageAmount: 15,
      wageUnit: "tag",
      hoursPerDay: 8,
      allowanceDaily: 20,
    };
    const input = assignmentEarningsInput(row)!;
    expect(input).not.toBeNull();
    expect(computeEarnings(input, S)).toBeNull();
    // The total leaves the whole assignment out, invoice part included: only 100 × 949.2 = 94’920 of
    // the other one remain. The pages name it with COST_RATE_TOO_LOW instead of «Satz fehlt».
    expect(partYears(computeEarningsTotal([input, at({ rate: 100, workload: 50 })], S)!)).toEqual({ rechnung: 94_920 });
    expect(COST_RATE_TOO_LOW).toBe("Der Kostensatz reicht nicht für die Gebühr des Anbieters und die Spesenpauschale.");
  });
});

describe("settings", () => {
  it("documents a source for every editable value", () => {
    for (const f of EARNINGS_FIELDS) expect(sourcesFor([f.key]).length, f.key).toBeGreaterThan(0);
  });

  it("keeps valid stored values and falls back for missing, old or invalid ones", () => {
    const parsed = parseEarningsSettings({
      vacationWeeks: 4,
      ahvRate: "kaputt",
      fakEnabled: false,
      pensionMode: "lebensversicherung",
      retainedPercent: 5,
      payroll: { ahvIvEo: 5.4, alv: -3 },
      savedAt: "2026-10-14T10:00:00.000Z",
    });
    expect(parsed.vacationWeeks).toBe(4);
    expect(parsed.ahvRate).toBe(10);
    expect(parsed.fakEnabled).toBe(false);
    expect(parsed.pensionMode).toBe("saeule3a");
    expect(parsed.payroll.ahvIvEo).toBe(5.4);
    expect(parsed.payroll.alv).toBe(1.1);
    expect(parsed.payroll.uvgNbu).toBe(1.2);
    expect("retainedPercent" in parsed).toBe(false);
    expect(parseEarningsSettings(null)).toEqual(EARNINGS_DEFAULTS);
    expect(parseEarningsSettings("text", { ...S, vatRegistered: true }).vatRegistered).toBe(true);
    // A missing boolean keeps the fallback instead of becoming false.
    expect(parseEarningsSettings({}, { ...S, vatRegistered: true }).vatRegistered).toBe(true);
  });

  it("gives settings saved before the Saldosteuersatz and the fixed pension rate their defaults", () => {
    // A value as stored before: every field of that time, none of the new ones.
    const { vatMethod, vatSaldoRate, ...before } = S;
    const { bvgFixedEmployeePercent, ...payrollBefore } = S.payroll;
    expect([vatMethod, vatSaldoRate, bvgFixedEmployeePercent]).toEqual(["saldo", 6.2, 0]);
    const old = { ...before, vatRegistered: true, ktgPercent: 1.3, payroll: payrollBefore, savedAt: "2026-10-14T10:00:00.000Z" };
    const parsed = parseEarningsSettings(old);
    expect(parsed.vatMethod).toBe("saldo");
    expect(parsed.vatSaldoRate).toBe(6.2);
    expect(parsed.payroll.bvgFixedEmployeePercent).toBe(0);
    expect(parsed.ktgPercent).toBe(1.3);
    expect(parsed.vatRegistered).toBe(true);
    // Invalid new values fall back as well; valid ones are kept.
    const odd = parseEarningsSettings({ vatMethod: "pauschal", vatSaldoRate: 25, payroll: { bvgFixedEmployeePercent: -1 } });
    expect([odd.vatMethod, odd.vatSaldoRate, odd.payroll.bvgFixedEmployeePercent]).toEqual(["saldo", 6.2, 0]);
    const own = parseEarningsSettings({ vatMethod: "effektiv", vatSaldoRate: "5,9", payroll: { bvgFixedEmployeePercent: 3 } });
    expect([own.vatMethod, own.vatSaldoRate, own.payroll.bvgFixedEmployeePercent]).toEqual(["effektiv", 5.9, 3]);
  });

  it("lets a confirmed MWST number win over older saved assumptions", () => {
    const savedBefore = parseEarningsSettings({ ...S, vatRegistered: false }, { ...S, vatRegistered: true });
    expect(savedBefore.vatRegistered).toBe(false);
    expect(withFirmVat(savedBefore, true).vatRegistered).toBe(true);
    // Without a number in site.ts, the saved checkbox decides either way.
    expect(withFirmVat(savedBefore, false).vatRegistered).toBe(false);
    expect(withFirmVat({ ...S, vatRegistered: true }, false).vatRegistered).toBe(true);
    // The MWST line appears once registered; the notice about registering does not.
    const e = run(at({}), withFirmVat(savedBefore, true));
    expect(e.lines.some((l) => l.key === "mwst")).toBe(true);
    expect(e.notices.join(" ")).not.toContain("MWST-pflichtig");
  });

  it("validates the settings form", () => {
    const form = Object.fromEntries(
      EARNINGS_FIELDS.map((f) => {
        const v = f.key.startsWith("payroll.") ? (S.payroll as unknown as Record<string, unknown>)[f.key.slice(8)] : (S as unknown as Record<string, unknown>)[f.key];
        return [f.key, typeof v === "boolean" ? (v ? "on" : undefined) : String(v)];
      }),
    );
    const ok = earningsFormSchema.safeParse({ ...form, vacationWeeks: "4,5", ktgPercent: "1.3" });
    expect(ok.success).toBe(true);
    const settings = settingsFromForm(ok.data!);
    expect(settings.vacationWeeks).toBe(4.5);
    expect(settings.ktgPercent).toBe(1.3);
    expect(settings.payroll.thirteenthEnabled).toBe(true);
    expect(settings.payroll.gavEnabled).toBe(false);
    expect(settings.fakEnabled).toBe(true);
    const bad = earningsFormSchema.safeParse({ ...form, ahvRate: "abc", age: "40.5" });
    expect(bad.error!.issues.map((i) => i.path[0])).toEqual(["ahvRate", "age"]);
    const range = earningsFormSchema.safeParse({ ...form, accidentMaxIncome: "1000" });
    expect(range.error!.issues.map((i) => i.path[0])).toEqual(["accidentMaxIncome"]);
    // The new MWST and pension fields come with the form.
    expect(settings.vatMethod).toBe("saldo");
    expect(settings.vatSaldoRate).toBe(6.2);
    const fixed = earningsFormSchema.safeParse({ ...form, vatMethod: "effektiv", vatSaldoRate: "5.9", "payroll.bvgFixedEmployeePercent": "3,5" });
    expect(settingsFromForm(fixed.data!)).toMatchObject({ vatMethod: "effektiv", vatSaldoRate: 5.9, payroll: { bvgFixedEmployeePercent: 3.5 } });
    const wrong = earningsFormSchema.safeParse({ ...form, vatMethod: "pauschal", vatSaldoRate: "21", "payroll.bvgFixedEmployeePercent": "30" });
    expect(wrong.error!.issues.map((i) => i.path[0])).toEqual(["vatMethod", "vatSaldoRate", "payroll.bvgFixedEmployeePercent"]);
    // A fixed plan with 100 % for the firm would be 3 × 100 ÷ 0: at most 90 %, without a fixed plan up to 100 %.
    const share = (fixedPercent: string, employerShare: string) =>
      earningsFormSchema.safeParse({ ...form, "payroll.bvgFixedEmployeePercent": fixedPercent, "payroll.bvgEmployerShare": employerShare }).error?.issues.map((i) => [i.path[0], i.message]) ?? [];
    expect(share("3", "100")).toEqual([["payroll.bvgEmployerShare", "Mit festem Satz höchstens 90 %. Mit 50 % zahlt die Firma gleich viel wie du."]]);
    expect(share("3", "90")).toEqual([]);
    expect(share("0", "100")).toEqual([]);
  });
});
