/** Rates: a daily rate as an hourly one. Pure functions. */

/** Hours per working day (Swiss full-time 42 hours per week), unless an assignment sets its own. */
export const HOURS_PER_DAY = 8.4;

/** The hours of one working day: a value above 0 and up to 24, otherwise HOURS_PER_DAY. */
export function hoursPerDayOf(value: number | null | undefined): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 && value <= 24 ? value : HOURS_PER_DAY;
}

/** An amount per hour or per day as an hourly amount; a day has `hoursPerDay` hours (default 8.4). */
export function toHourly(amount: number | null | undefined, unit: string | null | undefined, hoursPerDay?: number | null): number | null {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return null;
  return unit === "tag" ? amount / hoursPerDayOf(hoursPerDay) : amount;
}
