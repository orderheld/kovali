"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus, Settings2 } from "lucide-react";
import { SelectField, TextField } from "@/components/admin/form";
import { Card, CardBody, CardHeader, LinkButton, Notice, StatTile } from "@/components/admin/ui";
import {
  computeEarnings,
  formatHours,
  formatRate,
  hoursPerYear,
  netLabel,
  netTaxNote,
  ratePartsText,
  workingDaysPerYear,
  type BillingModel,
  type Earnings,
  type EarningsSettings,
  type RateBasis,
} from "@/lib/admin/earnings";
import { formatChf, formatNumber, formatPercent } from "@/lib/admin/format";
import { rateUnits } from "@/lib/admin/options";
import { parseDecimal } from "@/lib/admin/payroll";
import { HOURS_PER_DAY, hoursPerDayOf } from "@/lib/admin/rates";
import { cn } from "@/lib/utils";
import { EarningsBreakdown } from "../_shared/earnings-breakdown";
import { RateParts } from "../_shared/rate-parts";
import { PrintButton, PrintStyles } from "./print";

/**
 * "Was bleibt mir?" in two modes. "vergleich": one rate read three ways (invoice, gross wage,
 * provider's cost rate). "gemischt": the same hours paid partly as a wage and partly by an
 * invoice of the Einzelfirma, as one result. Ferhat's saved assumptions apply; nothing is
 * stored. "Als Auftrag erfassen" carries the inputs over to a new assignment.
 */

export type CalculatorMode = "vergleich" | "gemischt";

export interface CalculatorInitial {
  mode: CalculatorMode;
  /** "vergleich": the rate; "gemischt": the invoice part excl. MWST. */
  rate: number | null;
  unit: "stunde" | "tag";
  workload: number;
  /** The reading selected in "vergleich". */
  billing: BillingModel;
  /** "vergleich": the selected payroll reading; "gemischt": the basis of the wage part. */
  rateBasis: RateBasis;
  hoursPerMonth: number | null;
  expensesMonthly: number;
  wage: number | null;
  wageUnit: "stunde" | "tag";
  hoursPerDay: number | null;
  allowanceDaily: number;
}

/** The fields as typed; a field of the other mode keeps its entry while it is hidden. */
const FIELDS = ["rate", "unit", "wage", "wageUnit", "wageBasis", "allowanceDaily", "hoursPerDay", "workload", "hoursPerMonth", "expensesMonthly"] as const;
type Raw = Record<(typeof FIELDS)[number], string>;

const text = (v: number | null | undefined) => (v === null || v === undefined || v === 0 ? "" : String(v));

function rawFrom(i: CalculatorInitial): Raw {
  return {
    rate: text(i.rate),
    unit: i.unit,
    wage: text(i.wage),
    wageUnit: i.wageUnit,
    wageBasis: i.rateBasis,
    allowanceDaily: text(i.allowanceDaily),
    hoursPerDay: text(i.hoursPerDay),
    workload: String(i.workload),
    hoursPerMonth: text(i.hoursPerMonth),
    expensesMonthly: text(i.expensesMonthly),
  };
}

function readRaw(form: HTMLFormElement): Partial<Raw> {
  const fd = new FormData(form);
  const entries: Partial<Raw> = {};
  for (const key of FIELDS) {
    const v = fd.get(key);
    if (typeof v === "string") entries[key] = v;
  }
  return entries;
}

const variants: readonly { billing: BillingModel; rateBasis: RateBasis; title: string; description: string }[] = [
  { billing: "rechnung", rateBasis: "brutto", title: "Rechnung über Einzelfirma", description: "Der Satz ist dein Honorar ohne MWST." },
  { billing: "lohn", rateBasis: "brutto", title: "Lohn, Satz ist brutto", description: "Stundenlohn inkl. Ferien, Feiertage und 13. Monatslohn." },
  { billing: "lohn", rateBasis: "kostensatz", title: "Lohn, Satz ist Kostensatz", description: "Was die Firma pro Stunde insgesamt für dich ausgibt." },
];

const wageBases = [
  { value: "brutto", label: "Bruttolohn inkl. Zuschläge" },
  { value: "kostensatz", label: "Kostensatz der Firma" },
] as const;

const money = (v: number) => formatChf(v, { round: true });

/**
 * Only the invoice reading deducts the planned Vorsorge (Säule 3a or voluntary BVG); the payroll
 * readings deduct the employee's BVG share. The card says so, or the comparison looks unfair.
 * An allowance only counts in the payroll readings: on top of the gross wage, inside the cost rate.
 */
function cardText(v: (typeof variants)[number], settings: EarningsSettings, allowance: number): string {
  if (v.billing === "rechnung") {
    return settings.pensionPercent > 0 ? `${v.description} Abgezogen ist auch deine Vorsorge (${formatPercent(settings.pensionPercent)} des Gewinns, Annahme).` : v.description;
  }
  if (!(allowance > 0)) return v.description;
  return `${v.description} ${v.rateBasis === "kostensatz" ? "Die Spesenpauschale ist darin enthalten." : "Die Spesenpauschale kommt dazu."}`;
}

function ModeSwitch({ mode, onChange }: { mode: CalculatorMode; onChange: (mode: CalculatorMode) => void }) {
  const modes: { id: CalculatorMode; label: string }[] = [
    { id: "vergleich", label: "Einen Satz vergleichen" },
    { id: "gemischt", label: "Lohn und Rechnung" },
  ];
  return (
    <div role="group" aria-label="Was du rechnest" className="inline-flex rounded-md border border-line bg-mist p-0.5">
      {modes.map((m) => (
        <button
          key={m.id}
          type="button"
          aria-pressed={mode === m.id}
          onClick={() => onChange(m.id)}
          className={cn(
            "h-8 rounded-[5px] px-3 text-[0.8125rem] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
            mode === m.id ? "bg-white text-ink shadow-[0_1px_2px_rgb(11_23_51/0.08)] ring-1 ring-line" : "text-slate hover:text-ink",
          )}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

/** A framed group of inputs in the mode "Lohn und Rechnung". */
function Group({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-line bg-mist/40 p-4">
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="mt-0.5 text-[0.8125rem] text-slate">{description}</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_10rem]">{children}</div>
    </div>
  );
}

const numberOrNull = (raw: string) => {
  const n = parseDecimal(raw);
  return Number.isFinite(n) ? n : null;
};

export function EarningsCalculator({ settings, initial, saved }: { settings: EarningsSettings; initial: CalculatorInitial; saved: boolean }) {
  const [mode, setMode] = useState<CalculatorMode>(initial.mode);
  const [raw, setRaw] = useState<Raw>(() => rawFrom(initial));
  const [model, setModel] = useState({ billing: initial.billing === "lohn" ? ("lohn" as const) : ("rechnung" as const), rateBasis: initial.rateBasis });
  const mixed = mode === "gemischt";

  const rate = numberOrNull(raw.rate);
  const unit = raw.unit === "tag" ? "tag" : "stunde";
  const wage = numberOrNull(raw.wage);
  const wageUnit = raw.wageUnit === "tag" ? "tag" : "stunde";
  const wageBasis: RateBasis = raw.wageBasis === "kostensatz" ? "kostensatz" : "brutto";
  const workload = parseDecimal(raw.workload);
  const workloadValid = Number.isFinite(workload) && workload >= 1 && workload <= 100;
  const rateValid = rate !== null && rate > 0 && rate < 100_000;
  const wageValid = wage !== null && wage > 0 && wage < 100_000;
  const hoursOverride = numberOrNull(raw.hoursPerMonth);
  const hours = hoursOverride !== null && hoursOverride > 0 ? hoursOverride : null;
  const expensesRaw = numberOrNull(raw.expensesMonthly);
  const expenses = expensesRaw !== null && expensesRaw > 0 ? expensesRaw : 0;
  const allowanceRaw = numberOrNull(raw.allowanceDaily);
  const allowance = allowanceRaw !== null && allowanceRaw > 0 ? allowanceRaw : 0;
  const hoursPerDayRaw = numberOrNull(raw.hoursPerDay);
  const hoursPerDay = hoursPerDayOf(hoursPerDayRaw);
  const hoursPerDayInvalid = raw.hoursPerDay.trim() !== "" && hoursPerDay !== hoursPerDayRaw;
  const computedHours = workloadValid ? hoursPerYear(workload, settings, hoursPerDay) / 12 : null;
  const common = { unit, workload, hoursPerMonth: hours, expensesMonthly: expenses, hoursPerDay, allowanceDaily: allowance } as const;

  const results = variants.map((v) => ({
    ...v,
    earnings: rateValid && workloadValid ? computeEarnings({ ...common, rate: rate!, billing: v.billing, rateBasis: v.rateBasis }, settings) : null,
  }));
  const selected = results.find((r) => r.billing === model.billing && (r.billing === "rechnung" || r.rateBasis === model.rateBasis)) ?? results[0];
  const mixedEarnings =
    mixed && workloadValid && (rateValid || wageValid)
      ? computeEarnings({ ...common, rate: rateValid ? rate! : 0, billing: "gemischt", rateBasis: wageBasis, wage: wageValid ? wage : null, wageUnit }, settings)
      : null;
  const earnings = mixed ? mixedEarnings : selected.earnings;

  const newAssignment = new URLSearchParams();
  const set = (key: string, value: string | number | null | false) => {
    if (value !== null && value !== false && value !== "") newAssignment.set(key, String(value));
  };
  set("modell", mixed ? "gemischt" : selected.billing);
  if (rateValid) {
    set("satz", rate);
    set("einheit", unit);
  }
  if (mixed && wageValid) {
    set("lohn", wage);
    set("lohneinheit", wageUnit);
  }
  set("basis", mixed ? wageBasis : selected.billing === "lohn" && selected.rateBasis);
  if (workloadValid) set("pensum", Math.round(workload));
  set("stunden", hours);
  set("spesen", expenses || null);
  set("stundenProTag", hoursPerDayRaw !== null && !hoursPerDayInvalid ? hoursPerDayRaw : null);
  set("pauschale", (mixed || selected.billing === "lohn") && allowance ? allowance : null);

  const onFormEvent = (e: React.FormEvent<HTMLFormElement>) => {
    const entries = readRaw(e.currentTarget);
    setRaw((prev) => ({ ...prev, ...entries }));
  };

  const dayHint = `1 Tag = ${formatNumber(hoursPerDay, 2)} Stunden`;
  const hoursPerMonthField = (
    <TextField
      name="hoursPerMonth"
      label="Stunden pro Monat"
      inputMode="decimal"
      defaultValue={raw.hoursPerMonth}
      placeholder={computedHours !== null ? String(Math.round(computedHours * 10) / 10) : undefined}
      hint="Leer lassen, um sie aus dem Pensum zu rechnen."
    />
  );
  const workloadField = <TextField name="workload" label="Pensum" inputMode="numeric" suffix="%" defaultValue={raw.workload} />;
  const hoursPerDayField = (
    <TextField name="hoursPerDay" label="Stunden pro Arbeitstag" inputMode="decimal" suffix="h" defaultValue={raw.hoursPerDay} placeholder="8.4" hint="Leer lassen für 8.4 Stunden." />
  );
  const allowanceField = (hint: string) => (
    <TextField name="allowanceDaily" label="Spesenpauschale pro Arbeitstag" inputMode="decimal" suffix="CHF" defaultValue={raw.allowanceDaily} hint={hint} />
  );
  const mixedRates = { billing: "gemischt", rateBasis: wageBasis, rateAmount: rateValid ? rate : null, rateUnit: unit, wageAmount: wageValid ? wage : null, wageUnit };
  const parts = ratePartsText(mixedRates);

  return (
    <div className="space-y-6">
      <PrintStyles />
      {saved ? null : (
        <Notice tone="blue" icon={Settings2} title="Du rechnest mit den Standardwerten" className="print:hidden">
          Ferien, Versicherungen, Vorsorge und Fixkosten sind geschätzt. Prüfe sie einmal unter{" "}
          <Link href="/admin/rechner?ansicht=annahmen" className="font-medium underline underline-offset-2">
            Annahmen
          </Link>{" "}
          und speichere sie. Dann rechnen auch Aufträge und Übersicht mit deinen Werten.
        </Notice>
      )}
      <Card className="print:hidden">
        <CardHeader
          title={mixed ? "Lohn und Rechnung" : "Satz und Pensum"}
          description={
            mixed
              ? "Für dieselben Stunden: ein Teil als Lohn, der Rest als Rechnung deiner Einzelfirma. Gespeichert wird hier nichts."
              : "Die Rechnung läuft direkt mit. Gespeichert wird hier nichts."
          }
          actions={<ModeSwitch mode={mode} onChange={setMode} />}
        />
        <CardBody>
          <form onInput={onFormEvent} onChange={onFormEvent} onSubmit={(e) => e.preventDefault()}>
            {mixed ? (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <Group title="Rechnungsteil" description="Was deine Einzelfirma in Rechnung stellt, ohne MWST.">
                    <TextField name="rate" label="Satz ohne MWST" inputMode="decimal" suffix="CHF" defaultValue={raw.rate} placeholder="0" />
                    <SelectField name="unit" label="Einheit" options={rateUnits} defaultValue={raw.unit} hint={dayHint} />
                    <TextField
                      name="expensesMonthly"
                      label="Eigene Spesen pro Monat"
                      inputMode="decimal"
                      suffix="CHF"
                      defaultValue={raw.expensesMonthly}
                      hint="Reise und anderes, das dir niemand vergütet. Geht vom Rechnungsteil ab."
                      className="sm:col-span-full"
                    />
                  </Group>
                  <Group title="Lohnteil" description="Was die Firma dir für dieselben Stunden als Lohn zahlt.">
                    <SelectField name="wageBasis" label="Der Lohnteil ist" options={wageBases} defaultValue={raw.wageBasis} className="sm:col-span-full" />
                    <TextField name="wage" label={wageBasis === "kostensatz" ? "Kostensatz Lohnteil" : "Bruttolohn"} inputMode="decimal" suffix="CHF" defaultValue={raw.wage} />
                    <SelectField name="wageUnit" label="Einheit" options={rateUnits} defaultValue={raw.wageUnit} hint={dayHint} />
                    <div className="sm:col-span-full">
                      {allowanceField(wageBasis === "kostensatz" ? "Steuer- und AHV-frei, z. B. für Verpflegung. Im Kostensatz enthalten." : "Steuer- und AHV-frei, z. B. für Verpflegung. Kommt zum Lohn dazu.")}
                    </div>
                  </Group>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {workloadField}
                  {hoursPerMonthField}
                  {hoursPerDayField}
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <TextField name="rate" label="Satz" inputMode="decimal" suffix="CHF" defaultValue={raw.rate} placeholder="120" />
                <SelectField name="unit" label="Einheit" options={rateUnits} defaultValue={raw.unit} hint={dayHint} />
                {workloadField}
                {hoursPerMonthField}
                {hoursPerDayField}
                {allowanceField("Nur beim Lohn. Steuer- und AHV-frei, z. B. für Verpflegung.")}
                <TextField name="expensesMonthly" label="Eigene Spesen pro Monat" inputMode="decimal" suffix="CHF" defaultValue={raw.expensesMonthly} hint="Reise und anderes, das dir niemand vergütet." />
              </div>
            )}
          </form>
          {!workloadValid ? <p className="mt-3 text-sm font-medium text-red-700">Das Pensum muss zwischen 1 und 100 % liegen.</p> : null}
          {hoursPerDayInvalid ? <p className="mt-3 text-sm font-medium text-red-700">Ein Arbeitstag hat mehr als 0 und höchstens 24 Stunden. Gerechnet wird mit 8.4.</p> : null}
        </CardBody>
      </Card>

      <p className="hidden text-sm print:block">
        {mixed
          ? `${parts ?? "Lohn und Rechnung"}${wageValid ? ` (${wageBasis === "kostensatz" ? "Kostensatz" : "brutto"})` : ""}`
          : `Satz ${rateValid ? formatRate(rate, unit) : "–"}`}
        , Pensum {workloadValid ? `${workload} %` : "–"}
        {hours ? `, ${formatHours(hours)} pro Monat` : ""}
        {hoursPerDay !== HOURS_PER_DAY ? `, ${formatNumber(hoursPerDay, 2)} Stunden pro Arbeitstag` : ""}
        {allowance && (mixed || selected.billing === "lohn") ? `, Spesenpauschale ${formatChf(allowance)} pro Arbeitstag` : ""}
        {expenses ? `, Spesen ${money(expenses)} pro Monat` : ""}.
      </p>

      {mixed ? null : (
        <section aria-labelledby="modelle">
          <h2 id="modelle" className="mb-3 text-[0.9375rem] font-semibold text-ink">
            Derselbe Satz in drei Lesarten
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {results.map((r) => {
              const active = r === selected;
              return (
                <button
                  key={`${r.billing}-${r.rateBasis}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setModel({ billing: r.billing === "lohn" ? "lohn" : "rechnung", rateBasis: r.rateBasis })}
                  className={cn(
                    "rounded-lg border bg-white p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-blue/40 focus-visible:outline-none",
                    active ? "border-blue ring-1 ring-blue" : "border-line hover:border-slate/40 print:hidden",
                  )}
                >
                  <span className="block text-sm font-medium text-ink">{r.title}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-slate">{cardText(r, settings, allowance)}</span>
                  <span className="mt-3 block text-xl font-semibold text-ink tabular-nums">{r.earnings ? money(r.earnings.net.month) : "–"}</span>
                  <span className="block text-[0.8125rem] text-slate">
                    {r.earnings ? `bleibt dir ${netTaxNote(r.earnings)} pro Monat, ${formatChf(r.earnings.net.hourly)} pro Stunde` : rateValid && workloadValid ? "Satz reicht nicht" : "Satz fehlt"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <Card>
        <CardHeader
          title={`Was dir bleibt: ${mixed ? "Lohn und Rechnung" : selected.title}`}
          description={earnings ? hoursText(earnings, workload, settings, hoursPerDay) : undefined}
          actions={
            <span className="flex flex-wrap gap-2 print:hidden">
              <LinkButton href={`/admin/auftraege/neu?${newAssignment.toString()}`} icon={Plus} size="sm">
                Als Auftrag erfassen
              </LinkButton>
              <PrintButton />
            </span>
          }
        />
        {earnings ? (
          <>
            <div className="grid gap-3 px-5 pt-4 sm:grid-cols-2 xl:grid-cols-4">
              {mixed ? (
                <StatTile label="Satz all-in" value={earnings.allInHourly ? formatRate(earnings.allInHourly, "stunde", true) : "–"} hint={<RateParts rates={mixedRates} />} />
              ) : null}
              <StatTile label={mixed ? "Einnahmen pro Monat" : earnings.revenue.label} value={money(earnings.revenue.month)} hint={`${money(earnings.revenue.year)} pro Jahr`} />
              <StatTile
                label={`${netLabel(earnings)} pro Monat`}
                value={<span className={earnings.net.month < 0 ? "text-red-700" : "text-blue-700"}>{money(earnings.net.month)}</span>}
                hint={`${formatChf(earnings.net.hourly)} pro Stunde`}
              />
              <StatTile label={`${netLabel(earnings)} pro Jahr`} value={money(earnings.net.year)} hint="aufs Jahr hochgerechnet" />
              {mixed ? null : <StatTile label="Abzüge und Kosten" value={money(earnings.revenue.month - earnings.net.month)} hint="pro Monat" />}
            </div>
            {earnings.notices.length ? (
              <div className="space-y-2 px-5 pt-4">
                {earnings.notices.map((n) => (
                  <Notice key={n} tone="amber">
                    {n}
                  </Notice>
                ))}
              </div>
            ) : null}
            <EarningsBreakdown earnings={earnings} />
          </>
        ) : (
          <CardBody>
            <p className="text-sm text-slate">{emptyText(mixed, rateValid, wageValid, workloadValid, wageBasis)}</p>
          </CardBody>
        )}
      </Card>
    </div>
  );
}

function emptyText(mixed: boolean, rateValid: boolean, wageValid: boolean, workloadValid: boolean, wageBasis: RateBasis): string {
  if (!workloadValid) return "Gib ein Pensum zwischen 1 und 100 % ein.";
  if (mixed) {
    if (wageValid && wageBasis === "kostensatz") return "Der Kostensatz reicht nicht für die Gebühr des Anbieters und die Spesenpauschale.";
    return "Gib den Rechnungsteil, den Lohnteil oder beide ein.";
  }
  return rateValid ? "Der Kostensatz reicht nicht für die Gebühr des Anbieters und die Spesenpauschale." : "Gib einen Satz und ein Pensum ein.";
}

function hoursText(e: Earnings, workload: number, s: EarningsSettings, hoursPerDay: number): string {
  if (e.hoursOverridden) return `${formatHours(e.hoursPerMonth)} pro Monat, von dir festgelegt.`;
  return `${formatHours(e.hoursPerMonth)} pro Monat: ${workload} % × ${formatNumber(hoursPerDay, 2)} h × ${workingDaysPerYear(s)} Arbeitstage ÷ 12.`;
}
