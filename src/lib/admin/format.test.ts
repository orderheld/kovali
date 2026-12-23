import { describe, expect, it } from "vitest";
import { addDaysIso, addMonthsIso, daysBetweenIso, displayNo, formatBytes, formatChf, formatDate, formatNumber, formatPercent, formatRate, todayIso } from "./format";

describe("date helpers", () => {
  it("adds days across months and years", () => {
    expect(addDaysIso("2026-10-13", 30)).toBe("2026-11-12");
    expect(addDaysIso("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDaysIso("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("adds months and keeps the day within the month", () => {
    expect(addMonthsIso("2026-10-13", 6)).toBe("2027-04-13");
    expect(addMonthsIso("2026-01-31", 1)).toBe("2026-02-28");
    expect(addMonthsIso("2028-01-31", 1)).toBe("2028-02-29");
    expect(addMonthsIso("2026-10-13", -12)).toBe("2025-10-13");
  });

  it("counts calendar days between two dates", () => {
    expect(daysBetweenIso("2026-10-14", "2026-10-15")).toBe(1);
    expect(daysBetweenIso("2026-10-14", "2026-10-14")).toBe(0);
    expect(daysBetweenIso("2026-10-14", "2026-10-01")).toBe(-13);
    // Across the switch to winter time (25 October 2026).
    expect(daysBetweenIso("2026-10-20", "2026-10-30")).toBe(10);
  });

  it("uses the calendar day in Zurich", () => {
    // 23:30 UTC on 13 October is already 14 October in Zurich (summer time).
    expect(todayIso(new Date("2026-10-13T23:30:00Z"))).toBe("2026-10-14");
    expect(formatDate("2026-10-14")).toBe("14.10.2026");
  });
});

describe("file sizes", () => {
  it("uses the decimal point", () => {
    expect(formatBytes(820)).toBe("820 B");
    expect(formatBytes(14 * 1024)).toBe("14 KB");
    expect(formatBytes(1.5 * 1024 * 1024)).toBe("1.5 MB");
  });
});

describe("display numbers", () => {
  it("pads ids to four digits", () => {
    expect(displayNo.assignment(12)).toBe("A-0012");
    expect(displayNo.mandate(7)).toBe("M-0007");
    expect(displayNo.company(3)).toBe("F-0003");
    expect(displayNo.snippet(4)).toBe("T-0004");
  });
});

describe("rates", () => {
  it("formats a rate long or short", () => {
    expect(formatRate(125, "stunde")).toBe("CHF 125.00 pro Stunde");
    expect(formatRate(125, "stunde", true)).toBe("CHF 125 / h");
    expect(formatRate(127.5, "stunde", true)).toBe("CHF 127.50 / h");
    expect(formatRate(1100, "tag", true)).toBe("CHF 1’100 / Tag");
    expect(formatRate(null, "tag")).toBe("–");
  });
});

describe("numbers", () => {
  it("separates thousands with ’ whatever the ICU version writes", () => {
    expect(formatChf(1234567.5)).toBe("CHF 1’234’567.50");
    expect(formatChf(-60500, { round: true })).toBe("CHF -60’500");
    expect(formatNumber(1898.4, 1)).toBe("1’898.4");
    expect(formatNumber(12345, 0)).toBe("12’345");
    expect(formatPercent(1250)).toBe("1’250 %");
  });
});
