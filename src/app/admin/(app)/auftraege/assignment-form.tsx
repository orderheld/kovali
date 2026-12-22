"use client";

import { useId, useState } from "react";
import { ActionForm, FormSection, SelectField, TextAreaField, TextField, useFormState } from "@/components/admin/form";
import { LinkButton } from "@/components/admin/ui";
import { computeEarnings, formatHours, hoursPerYear, netTaxNote, workingDaysPerYear, type BillingModel, type EarningsSettings, type RateBasis } from "@/lib/admin/earnings";
import { formatChf, formatNumber } from "@/lib/admin/format";
import type { ActionState } from "@/lib/admin/forms";
import { assignmentStatuses, billingModels, rateBases, rateUnits, remoteOptions, type Option } from "@/lib/admin/options";
import { parseDecimal } from "@/lib/admin/payroll";
import { hoursPerDayOf } from "@/lib/admin/rates";

export interface Choice {
  value: number;
  label: string;
}

export interface ContactChoice extends Choice {
  companyId: number;
}

/** Values of the form; an existing assignment or the prefill of a new one. */
export interface AssignmentValues {
  title?: string | null;
  status?: string | null;
  companyId?: number | null;
  contactId?: number | null;
  mandateId?: number | null;
  endClient?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  workload?: number | null;
  rateAmount?: number | null;
  rateUnit?: string | null;
  billing?: string | null;
  rateBasis?: string | null;
  hoursPerMonth?: number | null;
  expensesMonthly?: number | null;
  wageAmount?: number | null;
  wageUnit?: string | null;
  hoursPerDay?: number | null;
  allowanceDaily?: number | null;
  invoicingParty?: string | null;
  location?: string | null;
  remote?: string | null;
  notes?: string | null;
}

/** A choice between a few options shown as cards with their explanation. */
function RadioCards({ name, label, options, defaultValue, columns = 2 }: { name: string; label: string; options: readonly Option[]; defaultValue: string; columns?: 2 | 3 }) {
  const id = useId();
  const { state } = useFormState();
  const error = state.status === "error" ? state.errors?.[name] : undefined;
  return (
    <fieldset className="sm:col-span-full" aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="mb-1.5 text-sm font-medium text-ink">{label}</legend>
      <div className={columns === 3 ? "grid gap-2 md:grid-cols-3" : "grid gap-2 sm:grid-cols-2"}>
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer gap-3 rounded-md border border-line bg-white p-3 transition-colors hover:border-slate/40 has-checked:border-blue has-checked:bg-blue/[0.04] has-checked:ring-1 has-checked:ring-blue"
          >
            <input type="radio" name={name} value={o.value} defaultChecked={o.value === defaultValue} className="mt-0.5 size-4 shrink-0 accent-blue" />
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">{o.label}</span>
              {o.description ? <span className="mt-0.5 block text-[0.8125rem] leading-snug text-slate">{o.description}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

/** Company and contact; the contacts follow the chosen company (without one, all are offered). */
function CompanyContactFields({ companies, contacts, defaultCompanyId, defaultContactId }: { companies: Choice[]; contacts: ContactChoice[]; defaultCompanyId?: number | null; defaultContactId?: number | null }) {
  const [companyId, setCompanyId] = useState(defaultCompanyId ? String(defaultCompanyId) : "");
  const visible = companyId ? contacts.filter((c) => String(c.companyId) === companyId) : contacts;
  const contactDefault = defaultContactId && visible.some((c) => c.value === defaultContactId) ? defaultContactId : null;
  return (
    <>
      {/* The change event bubbles up from the select, so the shared SelectField stays uncontrolled. */}
      <div
        onChange={(e) => {
          const target = e.target as EventTarget;
          if (target instanceof HTMLSelectElement && target.name === "companyId") setCompanyId(target.value);
        }}
      >
        <SelectField
          name="companyId"
          label="Vertragspartner"
          options={companies}
          emptyLabel="– keine –"
          defaultValue={defaultCompanyId}
          hint={companies.length ? "Vermittler wie GHR Group oder der Kunde selbst." : "Noch keine Firmen erfasst. Lege sie unter Firmen & Kontakte an."}
        />
      </div>
      {/* Remounted per company, so a contact of another company is never kept selected. */}
      <SelectField
        key={companyId}
        name="contactId"
        label="Ansprechperson"
        options={visible}
        emptyLabel={visible.length ? "–" : "Keine Kontakte erfasst"}
        defaultValue={contactDefault}
        hint={companyId ? undefined : "Ohne Firma werden alle Kontakte angeboten; die Firma des Kontakts wird übernommen."}
      />
    </>
  );
}

/** The basis of the wage part of "gemischt", worded for that part. */
const wageBases: readonly Option[] = [
  { value: "brutto", label: "Bruttolohn inkl. Zuschläge", description: "Dein Lohn brutto mit Ferien und Feiertagen. Die Spesenpauschale kommt dazu." },
  { value: "kostensatz", label: "Kostensatz der Firma", description: "Was die Firma für den Lohnteil insgesamt ausgibt, mit ihren Beiträgen und der Spesenpauschale." },
];

/**
 * The rate fields as typed. Fields of another model are not rendered (and not sent), but their
 * entry is kept here, so switching the model back brings it back.
 */
const KEPT = [
  "billing",
  "rateBasis",
  "rateAmount",
  "rateUnit",
  "wageAmount",
  "wageUnit",
  "allowanceDaily",
  "invoicingParty",
  "hoursPerDay",
  "hoursPerMonth",
  "expensesMonthly",
  "workload",
] as const;
type Kept = Record<(typeof KEPT)[number], string>;

const text = (v: number | string | null | undefined) => (v === null || v === undefined ? "" : String(v));

function keptFrom(values: AssignmentValues): Kept {
  return {
    billing: values.billing === "lohn" || values.billing === "gemischt" ? values.billing : "rechnung",
    rateBasis: values.rateBasis === "kostensatz" ? "kostensatz" : "brutto",
    rateAmount: text(values.rateAmount),
    rateUnit: values.rateUnit === "tag" ? "tag" : "stunde",
    wageAmount: text(values.wageAmount),
    wageUnit: values.wageUnit === "tag" ? "tag" : "stunde",
    allowanceDaily: values.allowanceDaily ? String(values.allowanceDaily) : "",
    invoicingParty: text(values.invoicingParty),
    hoursPerDay: text(values.hoursPerDay),
    hoursPerMonth: text(values.hoursPerMonth),
    expensesMonthly: values.expensesMonthly ? String(values.expensesMonthly) : "",
    workload: text(values.workload ?? 100),
  };
}

/** The entries of the fields that are rendered now. */
function readKept(form: HTMLFormElement): Partial<Kept> {
  const fd = new FormData(form);
  const entries: Partial<Kept> = {};
  for (const key of KEPT) {
    const v = fd.get(key);
    if (typeof v === "string") entries[key] = v;
  }
  return entries;
}

const numberOrNull = (raw: string) => {
  const n = parseDecimal(raw);
  return Number.isFinite(n) ? n : null;
};

/** One part of a "gemischt" assignment, framed with its title; for the other models just the fields. */
function Part({ framed, title, description, children }: { framed: boolean; title: string; description: string; children: React.ReactNode }) {
  if (!framed) return <>{children}</>;
  return (
    <div className="rounded-md border border-line bg-mist/40 p-4 sm:col-span-full">
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="mt-0.5 text-[0.8125rem] text-slate">{description}</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function AmountWithUnit({ name, unitName, label, value, unit, hint }: { name: string; unitName: string; label: string; value: string; unit: string; hint: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_9rem] items-start gap-3">
      <TextField name={name} label={label} inputMode="decimal" suffix="CHF" defaultValue={value} />
      <SelectField name={unitName} label="Einheit" options={rateUnits} defaultValue={unit} hint={hint} />
    </div>
  );
}

export function AssignmentForm({
  action,
  values = {},
  companies,
  contacts,
  vacancies,
  settings,
  invoicingDefault,
  cancelHref,
  submitLabel,
}: {
  action: (prev: ActionState, fd: FormData) => Promise<ActionState>;
  values?: AssignmentValues;
  companies: Choice[];
  contacts: ContactChoice[];
  vacancies: Choice[];
  settings: EarningsSettings;
  /** Who invoices when "Rechnung über" is empty: the Einzelfirma (kovaliParty().name). */
  invoicingDefault: string;
  cancelHref: string;
  submitLabel: string;
}) {
  const [kept, setKept] = useState<Kept>(() => keptFrom(values));
  const billing = kept.billing as BillingModel;
  const rateBasis: RateBasis = kept.rateBasis === "kostensatz" ? "kostensatz" : "brutto";
  const cost = rateBasis === "kostensatz";
  const hoursPerDay = hoursPerDayOf(numberOrNull(kept.hoursPerDay));
  const dayHint = `1 Tag = ${formatNumber(hoursPerDay, 2)} Stunden`;
  const workload = parseDecimal(kept.workload);
  const workloadValid = workload >= 1 && workload <= 100;
  const computedHours = workloadValid ? hoursPerYear(workload, settings, hoursPerDay) / 12 : null;
  const rate = numberOrNull(kept.rateAmount);
  const wage = numberOrNull(kept.wageAmount);
  const result = workloadValid
    ? computeEarnings(
        {
          rate: rate ?? 0,
          unit: kept.rateUnit === "tag" ? "tag" : "stunde",
          workload,
          billing,
          rateBasis,
          hoursPerMonth: numberOrNull(kept.hoursPerMonth),
          expensesMonthly: numberOrNull(kept.expensesMonthly) ?? 0,
          wage: billing === "gemischt" ? wage : null,
          wageUnit: kept.wageUnit === "tag" ? "tag" : "stunde",
          hoursPerDay,
          allowanceDaily: billing === "rechnung" ? 0 : (numberOrNull(kept.allowanceDaily) ?? 0),
        },
        settings,
      )
    : null;
  const wageGiven = billing === "lohn" ? (rate ?? 0) > 0 : billing === "gemischt" && (wage ?? 0) > 0;
  const showAllIn = result?.allInHourly && (billing === "gemischt" || (billing === "lohn" && !cost));

  const onFormEvent = (e: React.FormEvent<HTMLDivElement>) => {
    const form = (e.target as HTMLInputElement).form;
    if (!form) return;
    const entries = readKept(form);
    setKept((prev) => ({ ...prev, ...entries }));
  };

  const mixed = billing === "gemischt";
  const allowanceField = (
    <TextField
      name="allowanceDaily"
      label="Spesenpauschale pro Arbeitstag"
      inputMode="decimal"
      suffix="CHF"
      defaultValue={kept.allowanceDaily}
      hint={cost ? "Steuer- und AHV-frei, z. B. für Verpflegung. Im Kostensatz enthalten." : "Steuer- und AHV-frei, z. B. für Verpflegung. Kommt zum Lohn dazu."}
    />
  );

  return (
    <div onInput={onFormEvent} onChange={onFormEvent}>
      <ActionForm
        action={action}
        submitLabel={submitLabel}
        secondary={
          <LinkButton href={cancelHref} variant="ghost">
            Abbrechen
          </LinkButton>
        }
      >
        <FormSection title="Auftrag">
          <TextField
            name="title"
            label="Rolle"
            required
            defaultValue={values.title}
            className="sm:col-span-2"
            hint="Wie im Vertrag, z. B. Business Analyst SAP S/4HANA."
          />
          <SelectField name="status" label="Status" options={assignmentStatuses} defaultValue={values.status ?? "laufend"} />
          <SelectField
            name="mandateId"
            label="Aus Vakanz"
            options={vacancies}
            emptyLabel="– keine –"
            defaultValue={values.mandateId}
            hint="Die Bewerbung, aus der der Auftrag entstanden ist."
          />
          <CompanyContactFields companies={companies} contacts={contacts} defaultCompanyId={values.companyId} defaultContactId={values.contactId} />
          <TextField name="endClient" label="Endkunde" defaultValue={values.endClient} hint="Bei wem du arbeitest, wenn der Vertrag über einen Vermittler läuft." />
        </FormSection>

        <FormSection title="Zeitraum und Ort" columns={3}>
          <TextField name="startDate" label="Start" type="date" defaultValue={values.startDate} />
          <TextField name="endDate" label="Ende" type="date" defaultValue={values.endDate} hint="Leer lassen, wenn offen." />
          <TextField name="workload" label="Pensum" required inputMode="numeric" suffix="%" defaultValue={values.workload ?? 100} />
          <TextField name="location" label="Arbeitsort" defaultValue={values.location} className="sm:col-span-2" />
          <SelectField name="remote" label="Remote" options={remoteOptions} emptyLabel="–" defaultValue={values.remote} />
        </FormSection>

        <FormSection title="Satz und Abrechnung" description="Was du pro Stunde oder Tag bekommst und wie.">
          <RadioCards name="billing" label="Abrechnung" options={billingModels} defaultValue={billing} columns={3} />

          {billing !== "lohn" ? (
            <Part framed={mixed} title="Rechnungsteil" description="Was deine Einzelfirma pro Stunde oder Tag in Rechnung stellt.">
              <AmountWithUnit name="rateAmount" unitName="rateUnit" label="Satz ohne MWST" value={kept.rateAmount} unit={kept.rateUnit} hint={dayHint} />
              <TextField name="invoicingParty" label="Rechnung über" defaultValue={kept.invoicingParty} placeholder={invoicingDefault} hint="Bis zur GmbH ist das deine Einzelfirma." />
            </Part>
          ) : null}

          {billing === "lohn" ? (
            <>
              <RadioCards name="rateBasis" label="Der Satz ist" options={rateBases} defaultValue={rateBasis} />
              <AmountWithUnit name="rateAmount" unitName="rateUnit" label={cost ? "Kostensatz" : "Satz (all-in)"} value={kept.rateAmount} unit={kept.rateUnit} hint={dayHint} />
              {allowanceField}
            </>
          ) : mixed ? (
            <Part framed title="Lohnteil" description="Was die Firma dir für dieselben Stunden als Lohn zahlt.">
              <RadioCards name="rateBasis" label="Der Lohnteil ist" options={wageBases} defaultValue={rateBasis} />
              <AmountWithUnit name="wageAmount" unitName="wageUnit" label={cost ? "Kostensatz Lohnteil" : "Bruttolohn"} value={kept.wageAmount} unit={kept.wageUnit} hint={dayHint} />
              {allowanceField}
            </Part>
          ) : (
            <input type="hidden" name="rateBasis" value={rateBasis} />
          )}

          <TextField
            name="hoursPerDay"
            label="Stunden pro Arbeitstag"
            inputMode="decimal"
            suffix="h"
            defaultValue={kept.hoursPerDay}
            placeholder="8.4"
            hint={`Leer lassen für 8.4 Stunden. Gilt für Tagessätze und die Stunden aus dem Pensum${billing === "rechnung" ? "" : ", auch für die Spesenpauschale"}.`}
          />
          <TextField
            name="hoursPerMonth"
            label="Stunden pro Monat"
            inputMode="decimal"
            defaultValue={kept.hoursPerMonth}
            placeholder={computedHours !== null ? String(Math.round(computedHours * 10) / 10) : undefined}
            hint={
              computedHours !== null
                ? `Leer lassen für ${formatHours(computedHours)}: Pensum × ${formatNumber(hoursPerDay, 2)} h × ${workingDaysPerYear(settings)} Arbeitstage ÷ 12.`
                : "Leer lassen, um sie aus dem Pensum zu rechnen."
            }
          />
          <TextField
            name="expensesMonthly"
            label="Eigene Spesen pro Monat"
            inputMode="decimal"
            suffix="CHF"
            defaultValue={kept.expensesMonthly}
            hint={mixed ? "Kosten, die dir niemand vergütet, z. B. Reise. Sie gehen vom Rechnungsteil ab." : "Kosten, die dir niemand vergütet, z. B. Reise."}
          />
          <div className="rounded-md bg-mist/70 px-4 py-3 text-sm sm:col-span-full" aria-live="polite">
            {result ? (
              <p className="text-ink">
                Mit deinen Annahmen bleiben dir {netTaxNote(result)} ca. <strong className="font-semibold">{formatChf(result.net.month, { round: true })} pro Monat</strong> (
                {formatChf(result.net.year, { round: true })} pro Jahr) von {formatChf(result.revenue.month, { round: true })} Einnahmen.
                {showAllIn ? ` Die Firma zahlt insgesamt ${formatChf(result.allInHourly)} pro Stunde ohne MWST (all-in).` : null}
                {mixed && !((wage ?? 0) > 0) ? " Gib noch den Lohnteil ein." : null}
              </p>
            ) : workloadValid && wageGiven && cost ? (
              <p className="font-medium text-red-700">Der Kostensatz reicht nicht für die Gebühr des Anbieters und die Spesenpauschale.</p>
            ) : (
              <p className="text-slate">{mixed ? "Mit Rechnungsteil, Lohnteil und Pensum siehst du hier, was dir bleibt." : "Mit Satz und Pensum siehst du hier, was dir bleibt."}</p>
            )}
          </div>
        </FormSection>

        <FormSection title="Notizen" columns={1}>
          <TextAreaField name="notes" label="Notizen" defaultValue={values.notes} rows={4} hint="Projekt, Team, Rapportierung, Besonderheiten." />
        </FormSection>
      </ActionForm>
    </div>
  );
}
