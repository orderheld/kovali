import { cn } from "@/lib/utils";
import { Dots, ExampleFigure, Mark, Paper, PaperHead } from "./primitives";

/**
 * The example graphics of the site. They all tell one invented, generic case, so the pieces fit
 * together: an organisation wants to approve invoices digitally. The requirement (a user story
 * with acceptance criteria), the decision (a comparison of solution variants), the test result
 * (an acceptance test run whose cases trace back to the criteria), the process model, the outline
 * of the business concept and the traceability matrix. Every graphic carries the «Beispiel»
 * caption; none names a client, a tool or a real figure.
 *
 * Line breaks: amounts, ids and short terms are tied with a no-break space (NB) or a
 * non-breaking hyphen (NBH), so «Variante B», «F-27» or «E-Mail» never break apart. The drawing
 * is hidden from screen readers (the figure's caption describes it), so these characters reach
 * neither assistive technology nor search engines.
 */

const NB = "\u00A0";
const NBH = "\u2011";

/* ------------------------------------------------------------------------------------------ */
/* Requirement                                                                                 */
/* ------------------------------------------------------------------------------------------ */

const criteria = [
  "Bis zur Limite gibt die Teamleitung frei.",
  `Darüber gibt zusätzlich die Bereichsleitung${NB}frei.`,
  "Jede Freigabe wird mit Name und Zeit protokolliert.",
];

/** A user story with three acceptance criteria. */
export function RequirementCard({ className }: { className?: string }) {
  return (
    <Paper className={className}>
      <PaperHead label="User Story" id={`US${NBH}14`} />
      <p className="mt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-graphite">Rechnung freigeben</p>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">
        Als Teamleiterin möchte ich Rechnungen selbst freigeben, damit sie fristgerecht bezahlt werden.
      </p>
      <p className="mt-5 text-[0.75rem] font-medium text-muted">Akzeptanzkriterien</p>
      <ul className="mt-2 space-y-2.5">
        {criteria.map((c, i) => (
          <li key={c} className="flex gap-2.5 text-[0.875rem] leading-snug text-graphite">
            <Mark kind="done" order={i} className="mt-px" />
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </Paper>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Decision                                                                                    */
/* ------------------------------------------------------------------------------------------ */

const variants = [
  { key: "A", name: `Freigabe per E${NBH}Mail`, benefit: 2, effort: 1 },
  { key: "B", name: "Workflow im bestehenden System", benefit: 4, effort: 2, chosen: true },
  { key: "C", name: "Neue Anwendung", benefit: 5, effort: 5 },
];

/** Columns of the variant table: name, benefit, effort (narrower dots on small phones). */
const variantCols =
  "grid grid-cols-[minmax(0,1fr)_2.25rem_3rem] items-center gap-x-1.5 sm:grid-cols-[minmax(0,1fr)_2.9375rem_3.25rem] sm:gap-x-3.5";

/** Three solution variants rated on benefit and effort, the recommended one highlighted. */
export function DecisionCard({ className }: { className?: string }) {
  return (
    <Paper className={className}>
      <PaperHead label="Variantenvergleich" id={`E${NBH}03`} />
      <p className="mt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-graphite">Wie wird freigegeben?</p>
      <div className={cn(variantCols, "mt-4 text-[0.6875rem] font-medium text-muted sm:text-[0.75rem]")}>
        <span>Variante</span>
        <span>Nutzen</span>
        <span>Aufwand</span>
      </div>
      <ul className="mt-2 space-y-1.5">
        {variants.map((v) => (
          <li
            key={v.key}
            className={cn(
              variantCols,
              "-mx-2.5 rounded-lg px-2.5 py-2 text-[0.875rem] leading-snug",
              v.chosen ? "bg-tint text-graphite" : "text-graphite/85",
            )}
          >
            <span className="flex min-w-0 items-baseline gap-2">
              <span className={cn("font-semibold", v.chosen ? "text-blue" : "text-muted")}>{v.key}</span>
              <span className="min-w-0">{v.name}</span>
            </span>
            <Dots value={v.benefit} accent={v.chosen} />
            <Dots value={v.effort} accent={v.chosen} />
            {v.chosen ? <span className="sr-only">Empfohlen</span> : null}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <p className="flex items-center gap-2 border-t border-hairline pt-4 text-[0.875rem] text-graphite">
          <Mark kind="done" order={3} />
          <span>
            Empfehlung: <span className="font-semibold">Variante{NB}B</span>
          </span>
        </p>
      </div>
    </Paper>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Test result                                                                                 */
/* ------------------------------------------------------------------------------------------ */

const testCases = [
  { id: `TF${NBH}14.1`, name: "Freigabe bis zur Limite", result: "done" as const, label: "bestanden" },
  { id: `TF${NBH}14.2`, name: "Zweite Freigabe über der Limite", result: "done" as const, label: "bestanden" },
  { id: `TF${NBH}14.3`, name: "Protokoll mit Name und Zeit", result: "defect" as const, label: `Fehler F${NBH}27` },
];

/** An acceptance test run: three test cases traced to the criteria of US-14, one with a defect. */
export function TestRunCard({ className }: { className?: string }) {
  return (
    <Paper className={className}>
      <PaperHead label="Abnahmetest" id={`zu US${NBH}14`} />
      <p className="mt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-graphite">Rechnungsfreigabe</p>
      <ul className="mt-4 divide-y divide-hairline/80 border-y border-hairline/80">
        {testCases.map((t, i) => (
          <li key={t.id} className="flex items-center gap-3 py-2.5 text-[0.875rem] leading-snug">
            <Mark kind={t.result} order={i} />
            <span className="min-w-0 flex-1">
              <span className="block text-graphite">{t.name}</span>
              <span className="block text-[0.75rem] text-muted">{t.id}</span>
            </span>
            <span className={cn("shrink-0 whitespace-nowrap text-[0.75rem] font-medium", t.result === "defect" ? "text-fail" : "text-muted")}>
              {t.label}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-4">
        <div className="flex h-1.5 gap-1 overflow-hidden rounded-full">
          <span className="h-full flex-[2] rounded-full bg-blue" />
          <span className="h-full flex-1 rounded-full bg-fail" />
        </div>
        <p className="mt-3 text-[0.8125rem] leading-snug text-muted">
          2 von 3 bestanden. Abnahme nach Korrektur von{NB}F{NBH}27.
        </p>
      </div>
    </Paper>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* The way of the work: requirement, decision, test result                                    */
/* ------------------------------------------------------------------------------------------ */

const flowSteps = [
  { n: "01", label: "Anforderung" },
  { n: "02", label: "Entscheidung" },
  { n: "03", label: "Testergebnis" },
];

/**
 * The home page graphic: the three cards side by side and of equal height, joined by a drawn
 * line through the three stage marks (stacked on phones and tablets, with the line running down
 * the left). The «Beispiel» caption comes first, so a phone shows it before the cards.
 */
export function WorkFlowExample({ className }: { className?: string }) {
  const cards = [
    <RequirementCard key="r" className="h-full" />,
    <DecisionCard key="d" className="h-full" />,
    <TestRunCard key="t" className="h-full" />,
  ];
  return (
    <ExampleFigure
      label="Digitale Rechnungsfreigabe, von der Anforderung bis zum Testergebnis"
      captionPosition="top"
      className={className}
      caption="Eine User Story mit Akzeptanzkriterien, der Vergleich von drei Lösungsvarianten mit einer Empfehlung und ein Abnahmetest, dessen Testfälle auf die Kriterien zurückgehen; ein Testfall zeigt einen offenen Fehler."
    >
      <div className="relative">
        {/* The line through the stage marks, from the first to the last (lg). */}
        <span aria-hidden data-line className="absolute left-[calc(100%/6)] right-[calc(100%/6)] top-[0.625rem] hidden h-px bg-blue/40 lg:block" />
        {/* The same line, running down the left on tablets; phones give the cards the full width. */}
        <span aria-hidden data-line="y" className="absolute bottom-6 left-[0.625rem] top-3 hidden w-px bg-blue/40 sm:block lg:hidden" />
        <ol className="relative grid gap-8 lg:grid-cols-3 lg:gap-6">
          {flowSteps.map((s, i) => (
            <li key={s.n} className="flex flex-col sm:pl-10 lg:pl-0">
              <div className="relative flex items-center gap-3 lg:flex-col lg:gap-3">
                <span
                  data-pop
                  style={{ "--pop": i * 2 } as React.CSSProperties}
                  className="flex size-[1.3125rem] shrink-0 items-center justify-center rounded-full bg-white ring-[1.25px] ring-blue/45 sm:absolute sm:-left-10 lg:static"
                >
                  <span className="size-2 rounded-full bg-blue" />
                </span>
                <p className="flex items-baseline gap-2.5">
                  <span className="text-[0.8125rem] font-semibold text-blue">{s.n}</span>
                  <span className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-graphite">{s.label}</span>
                </p>
              </div>
              <div className="mt-5 flex-1">{cards[i]}</div>
            </li>
          ))}
        </ol>
      </div>
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Process model (Business Analysis)                                                          */
/* ------------------------------------------------------------------------------------------ */

/** A BPMN task: a rounded box with a label of one or two lines. Font size in SVG units. */
function TaskBox({ x, y, w = 118, h = 50, label, size = 13.5 }: { x: number; y: number; w?: number; h?: number; label: string[]; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className="fill-white stroke-graphite/25" strokeWidth="1" />
      {label.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + h / 2 + (i - (label.length - 1) / 2) * (size + 2.5)}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={size}
          className="fill-graphite font-medium"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** An exclusive gateway (a diamond with an X; without the X where flows join), centred on cx/cy. */
function Gateway({ cx, cy, r = 18, mark = true, accent = false }: { cx: number; cy: number; r?: number; mark?: boolean; accent?: boolean }) {
  const d = r * 0.4;
  const stroke = accent ? "stroke-blue" : "stroke-graphite/45";
  return (
    <g>
      <path
        d={`M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`}
        className={cn("fill-white", stroke)}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {mark ? (
        <path
          d={`M${cx - d} ${cy - d}l${2 * d} ${2 * d}M${cx + d} ${cy - d}l${-2 * d} ${2 * d}`}
          className={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
}

/**
 * The to-be process of the invoice approval in BPMN, modelled like the user story US-14: the
 * team lead approves every invoice; above the limit the head of department approves as well. The
 * example names no amount: the daily site check treats any amount in francs as a price.
 * Wide from sm (left to right), narrow below (top to bottom). The text sizes are set for the
 * width each drawing gets, so the labels render at about 12 to 13 px.
 */
export function ProcessExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Soll-Prozess einer Rechnungsfreigabe"
      className={className}
      caption="Ein Soll-Prozess in BPMN: Die Rechnung wird erfasst und von der Teamleitung freigegeben. Über der Limite gibt zusätzlich die Bereichsleitung frei, danach ist die Rechnung freigegeben."
    >
      <Paper className="flex-1 p-4 sm:p-5">
        <PaperHead label="Soll-Prozess" id="BPMN" />
        {/* Wide layout from sm: the main flow at y 126, the second approval above it. */}
        <div className="my-auto hidden pt-5 sm:block">
          <svg viewBox="0 0 574 178" className="h-auto w-full" role="presentation">
            <defs>
              <marker id="kv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0.5L7.5 4L0 7.5z" className="fill-graphite/45" />
              </marker>
            </defs>
            <g className="stroke-graphite/40" strokeWidth="1.25" fill="none" markerEnd="url(#kv-arrow)">
              <path data-draw pathLength={1} d="M23 126H38" />
              <path data-draw pathLength={1} d="M156 126H172" />
              <path data-draw pathLength={1} d="M290 126H308" />
              <path data-draw pathLength={1} d="M326 108V44H366" />
              <path data-draw pathLength={1} d="M344 126H484" />
              <path data-draw pathLength={1} d="M484 44H502V108" />
              <path data-draw pathLength={1} d="M520 126H539" />
            </g>
            <circle cx="12" cy="126" r="11" className="fill-white stroke-graphite/45" strokeWidth="1.5" />
            <TaskBox x={38} y={101} size={14.5} label={["Rechnung", "erfassen"]} />
            <TaskBox x={172} y={101} size={14.5} label={["Teamleitung", "gibt frei"]} />
            <g data-pop style={{ "--pop": 1 } as React.CSSProperties}>
              <Gateway cx={326} cy={126} accent />
            </g>
            <TaskBox x={366} y={19} size={14.5} label={["Bereichsleitung", "gibt frei"]} />
            <Gateway cx={502} cy={126} mark={false} />
            <circle cx="551" cy="126" r="11" className="fill-white stroke-graphite" strokeWidth="3" />
            <text x="318" y="78" textAnchor="end" fontSize="13.5" className="fill-muted">
              ja
            </text>
            <text x="414" y="117" textAnchor="middle" fontSize="13.5" className="fill-muted">
              nein
            </text>
            <text x="326" y="168" textAnchor="middle" fontSize="13.5" className="fill-muted">
              über Limite?
            </text>
            <text x="572" y="160" textAnchor="end" fontSize="13.5" className="fill-muted">
              freigegeben
            </text>
          </svg>
        </div>
        {/* Narrow layout below sm: top to bottom. */}
        <svg viewBox="0 0 280 382" className="mx-auto mt-4 h-auto w-full max-w-[20rem] sm:hidden" role="presentation">
          <defs>
            <marker id="kv-arrow-m" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0.5L7.5 4L0 7.5z" className="fill-graphite/45" />
            </marker>
          </defs>
          <g className="stroke-graphite/40" strokeWidth="1.25" fill="none" markerEnd="url(#kv-arrow-m)">
            <path data-draw pathLength={1} d="M110 23V38" />
            <path data-draw pathLength={1} d="M110 88V104" />
            <path data-draw pathLength={1} d="M110 154V170" />
            <path data-draw pathLength={1} d="M128 188H210V222" />
            <path data-draw pathLength={1} d="M110 206V302" />
            <path data-draw pathLength={1} d="M210 272V320H128" />
            <path data-draw pathLength={1} d="M110 338V350" />
          </g>
          <circle cx="110" cy="12" r="11" className="fill-white stroke-graphite/45" strokeWidth="1.5" />
          <TaskBox x={51} y={38} label={["Rechnung", "erfassen"]} size={14} />
          <TaskBox x={51} y={104} label={["Teamleitung", "gibt frei"]} size={14} />
          <g data-pop style={{ "--pop": 1 } as React.CSSProperties}>
            <Gateway cx={110} cy={188} accent />
          </g>
          <TaskBox x={146} y={222} w={128} label={["Bereichsleitung", "gibt frei"]} size={14} />
          <Gateway cx={110} cy={320} mark={false} />
          <circle cx="110" cy="361" r="11" className="fill-white stroke-graphite" strokeWidth="3" />
          <text x="86" y="184" textAnchor="end" fontSize="12.5" className="fill-muted">
            über
          </text>
          <text x="86" y="200" textAnchor="end" fontSize="12.5" className="fill-muted">
            Limite?
          </text>
          <text x="169" y="180" textAnchor="middle" fontSize="12.5" className="fill-muted">
            ja
          </text>
          <text x="102" y="258" textAnchor="end" fontSize="12.5" className="fill-muted">
            nein
          </text>
          <text x="130" y="366" fontSize="12.5" className="fill-muted">
            freigegeben
          </text>
        </svg>
      </Paper>
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Business concept outline                                                                   */
/* ------------------------------------------------------------------------------------------ */

const outline = [
  { n: "1", t: "Ausgangslage und Ziele", lines: [86, 64] },
  { n: "2", t: "Soll-Prozesse", lines: [92, 40] },
  { n: "3", t: "Fachliche Anforderungen", lines: [78, 88, 52] },
  { n: "4", t: "Daten und Rollen", lines: [70] },
  { n: "5", t: "Offene Punkte und Entscheide", lines: [60] },
];

/** The table of contents of a business concept, with faint text lines under each chapter. */
export function ConceptOutline({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Inhaltsverzeichnis eines Fachkonzepts"
      className={className}
      caption="Das Inhaltsverzeichnis eines Fachkonzepts: Ausgangslage und Ziele, Soll-Prozesse, fachliche Anforderungen, Daten und Rollen, offene Punkte und Entscheide."
    >
      <Paper>
        <PaperHead label="Fachkonzept" id="Version 1.2" />
        <p className="mt-4 text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-graphite">Digitale Rechnungsfreigabe</p>
        <ol className="mt-4 space-y-3.5">
          {outline.map((o) => (
            <li key={o.n}>
              <p className="flex gap-2.5 text-[0.875rem] font-medium leading-snug text-graphite">
                <span className="w-3 tabular-nums text-muted">{o.n}</span>
                {o.t}
              </p>
              <div className="ml-[1.375rem] mt-2 space-y-1.5">
                {o.lines.map((w, i) => (
                  <span key={i} className="block h-[5px] rounded-full bg-graphite/[0.08]" style={{ width: `${w}%` }} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Paper>
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Traceability                                                                                */
/* ------------------------------------------------------------------------------------------ */

const trace = [
  { req: `US${NBH}14 / AK${NB}1`, test: `TF${NBH}14.1`, kind: "done" as const },
  { req: `US${NBH}14 / AK${NB}2`, test: `TF${NBH}14.2`, kind: "done" as const },
  { req: `US${NBH}14 / AK${NB}3`, test: `TF${NBH}14.3`, kind: "defect" as const },
  { req: `US${NBH}15 / AK${NB}1`, test: `TF${NBH}15.1`, kind: "open" as const },
];

/** Header and rows share these columns, so every label stands over its values. */
const traceCols = "grid grid-cols-[minmax(0,1fr)_4rem_3.5rem] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_4.5rem_4rem] sm:gap-x-5";

/** Requirements against test cases with their result: every criterion has a test. */
export function TraceMatrix({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Akzeptanzkriterien und ihre Testfälle"
      className={className}
      caption="Eine Nachverfolgbarkeitsmatrix: Jedes Akzeptanzkriterium hat einen Testfall, mit Ergebnis bestanden, Fehler oder offen."
    >
      <Paper>
        <PaperHead label="Nachverfolgbarkeit" />
        <div className={cn(traceCols, "mt-4 text-[0.75rem] font-medium text-muted")}>
          <span>Anforderung</span>
          <span>Testfall</span>
          <span className="text-center">Ergebnis</span>
        </div>
        <ul className="mt-2 divide-y divide-hairline/80 border-t border-hairline/80">
          {trace.map((t, i) => (
            <li key={t.test} className={cn(traceCols, "py-2.5 text-[0.875rem] text-graphite")}>
              <span className="whitespace-nowrap">{t.req}</span>
              <span className="whitespace-nowrap text-muted">{t.test}</span>
              <span className="flex justify-center">
                <Mark kind={t.kind} order={i} />
              </span>
            </li>
          ))}
        </ul>
      </Paper>
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Single cards with their caption, for the service pages                                     */
/* ------------------------------------------------------------------------------------------ */

export function RequirementExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="User Story mit Akzeptanzkriterien"
      className={className}
      caption="Eine User Story «Rechnung freigeben» mit drei prüfbaren Akzeptanzkriterien."
    >
      <RequirementCard className="flex-1" />
    </ExampleFigure>
  );
}

export function DecisionExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Variantenvergleich mit Empfehlung"
      className={className}
      caption="Drei Lösungsvarianten nach Nutzen und Aufwand bewertet, Variante B wird empfohlen."
    >
      <DecisionCard className="flex-1" />
    </ExampleFigure>
  );
}

export function TestRunExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Abnahmetest mit einem offenen Fehler"
      className={className}
      caption="Ein Abnahmetest mit drei Testfällen: zwei bestanden, einer mit dem offenen Fehler F-27."
    >
      <TestRunCard className="flex-1" />
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* From vague to testable (Requirements Engineering)                                          */
/* ------------------------------------------------------------------------------------------ */

/** A vague requirement crossed out and rewritten so that a test can check it. */
export function TestableRequirementExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label="Eine vage Anforderung wird prüfbar"
      className={className}
      caption="Aus der vagen Anforderung «Die Suche soll schnell sein» wird die prüfbare Anforderung «Die Suche zeigt die ersten Treffer in höchstens 2 Sekunden, bei 200 gleichzeitigen Nutzerinnen und Nutzern»."
    >
      <div className="flex flex-1 flex-col gap-3">
        <Paper className="py-4 sm:py-5">
          <PaperHead label="Vorher" />
          <p className="mt-3 text-[0.9375rem] leading-snug text-muted line-through decoration-graphite/40">«Die Suche soll schnell sein.»</p>
        </Paper>
        <div className="flex justify-center" aria-hidden>
          <svg viewBox="0 0 16 28" className="h-7 w-4 overflow-visible">
            <path data-draw pathLength={1} d="M8 1V25" className="stroke-blue/50" strokeWidth="1.25" fill="none" />
            <path d="M3.5 21L8 26L12.5 21" className="stroke-blue/50" strokeWidth="1.25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <Paper className="flex-1 py-4 ring-blue/25 sm:py-5">
          <PaperHead label="Nachher" id={`NFA${NBH}07`} />
          <p className="mt-3 text-[0.9375rem] font-medium leading-snug text-graphite">
            «Die Suche zeigt die ersten Treffer in höchstens 2{NB}Sekunden, bei 200 gleichzeitigen Nutzerinnen und{NB}Nutzern.»
          </p>
          <p className="mt-auto flex items-center gap-2 pt-3 text-[0.8125rem] text-muted">
            <Mark kind="done" />
            Prüfbar im Lasttest
          </p>
        </Paper>
      </div>
    </ExampleFigure>
  );
}

/* ------------------------------------------------------------------------------------------ */
/* Test levels and go-live (Testmanagement)                                                   */
/* ------------------------------------------------------------------------------------------ */

const levels = [
  { name: "Integrationstest", share: 100, state: "abgeschlossen", kind: "done" as const },
  { name: "Systemtest", share: 100, state: "abgeschlossen", kind: "done" as const },
  { name: "Abnahmetest", share: 67, state: `1${NB}Fehler offen`, kind: "defect" as const },
];

/** Test levels with their progress and the go-live recommendation of the test report. */
export function TestLevelsExample({ className }: { className?: string }) {
  return (
    <ExampleFigure
      label={`Teststand vor dem Go${NBH}live`}
      className={className}
      caption="Ein Teststand vor dem Go-live: Integrations- und Systemtest abgeschlossen, im Abnahmetest ist ein Fehler offen; Empfehlung Go-live nach Korrektur."
    >
      <Paper className="flex-1">
        <PaperHead label="Teststand" id="Release 2.4" />
        <ul className="mt-5 space-y-4">
          {levels.map((l, i) => (
            <li key={l.name}>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem] leading-snug">
                <span className="flex min-w-0 items-center gap-2.5 text-graphite">
                  <Mark kind={l.kind} order={i} />
                  {l.name}
                </span>
                <span className={cn("ml-auto whitespace-nowrap text-[0.75rem] font-medium", l.kind === "defect" ? "text-fail" : "text-muted")}>
                  {l.state}
                </span>
              </p>
              <div className="ml-[1.75rem] mt-2 h-1.5 overflow-hidden rounded-full bg-graphite/[0.08]">
                <span
                  className={cn("block h-full rounded-full", l.kind === "defect" ? "bg-graphite/45" : "bg-blue")}
                  style={{ width: `${l.share}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-5">
          <p className="border-t border-hairline pt-4 text-[0.875rem] leading-snug text-graphite">
            Empfehlung:{" "}
            <span className="font-semibold">
              Go{NBH}live nach Korrektur von{NB}F{NBH}27
            </span>
          </p>
        </div>
      </Paper>
    </ExampleFigure>
  );
}
