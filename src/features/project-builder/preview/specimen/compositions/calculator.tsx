import type { BuildFunctionId } from "../specimen-types";
import { SpecimenButton, SpecimenInput } from "../modules/primitives";
import {
  CalcShell,
  ValueRow,
  ResultValue,
  CompareValue,
  ValueBox,
  Metric,
} from "./calculator-primitives";

type CalculatorFunctionId =
  | "calculate-total"
  | "estimate-cost"
  | "compare-values"
  | "convert-values"
  | "calculate-score"
  | "show-result";

function getCalculatorFunction(id?: BuildFunctionId): CalculatorFunctionId {
  switch (id) {
    case "estimate-cost":
    case "compare-values":
    case "convert-values":
    case "calculate-score":
    case "show-result":
      return id;
    default:
      return "calculate-total";
  }
}

const COPY: Record<CalculatorFunctionId, [string, string]> = {
  "calculate-total": ["Calculate total", "Combine several values into one total."],
  "estimate-cost": ["Cost estimate", "Get a useful range from a few inputs."],
  "compare-values": ["Compare values", "Put two values side by side."],
  "convert-values": ["Convert values", "Turn one value into another."],
  "calculate-score": ["Calculate score", "Turn several inputs into one score."],
  "show-result": ["Your result", "Keep the final answer front and center."],
};

export function CalculatorComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const functionId = getCalculatorFunction(buildFunction);
  const copy = COPY[functionId];

  return (
    <div className="grid min-h-full min-w-0 grid-cols-1 gap-3 px-3 py-3 @min-[480px]:h-full @min-[480px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] @min-[480px]:gap-5 @min-[480px]:px-5">
      <div className="flex min-w-0 flex-col justify-center">
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold uppercase tracking-[0.14em] text-[var(--specimen-muted)]">
          Calculator
        </span>
        <h3 className="mt-1 text-[clamp(20px,3.2cqw,32px)] font-semibold leading-none tracking-[-0.04em]">{copy[0]}</h3>
        <p className="mt-1.5 text-[clamp(10px,1.35cqw,13px)] leading-relaxed text-[var(--specimen-muted)]">{copy[1]}</p>
      </div>

      <CalculatorVariant id={functionId} />
    </div>
  );
}

function CalculatorVariant({ id }: { id: CalculatorFunctionId }) {
  switch (id) {
    case "estimate-cost":
      return <Estimate />;
    case "compare-values":
      return <Comparison />;
    case "convert-values":
      return <Conversion />;
    case "calculate-score":
      return <Score />;
    case "show-result":
      return <Result />;
    default:
      return <Total />;
  }
}

function Total() {
  return (
    <CalcShell>
      <div className="space-y-1.5">
        <ValueRow label="Base" value="€96" />
        <ValueRow label="Delivery" value="€24" />
        <ValueRow label="Tax" value="€8" />
      </div>
      <div className="mt-2 flex items-end justify-between border-t border-[var(--specimen-border)] pt-2">
        <ResultValue label="Total" value="€128" />
        <SpecimenButton>Calculate</SpecimenButton>
      </div>
    </CalcShell>
  );
}

function Estimate() {
  return (
    <CalcShell>
      <div className="grid grid-cols-2 gap-2">
        <SpecimenInput label="Scope" />
        <SpecimenInput label="Timeline" />
      </div>
      <div className="mt-2 flex items-end justify-between">
        <ResultValue label="Estimated range" value="€1,240–1,680" />
        <SpecimenButton>Estimate</SpecimenButton>
      </div>
    </CalcShell>
  );
}

function Comparison() {
  return (
    <CalcShell>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <CompareValue label="Option A" value="€79" detail="12 months" />
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold text-[var(--specimen-muted)]">VS</span>
        <CompareValue label="Option B" value="€64" detail="Annual" accent />
      </div>
      <div className="mt-2 text-right text-[clamp(9px,1.15cqw,11px)] font-semibold text-[var(--specimen-accent)]">Save €180 / year</div>
    </CalcShell>
  );
}

function Conversion() {
  return (
    <CalcShell>
      <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
        <ValueBox label="EUR" value="100.00" />
        <span className="pb-2 text-[clamp(10px,1.35cqw,13px)] text-[var(--specimen-muted)]">=</span>
        <ValueBox label="USD" value="117.40" accent />
      </div>
      <div className="mt-2 flex items-center justify-between text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">
        <span>1 EUR = 1.174 USD</span>
        <span>Example rate</span>
      </div>
    </CalcShell>
  );
}

function Score() {
  return (
    <CalcShell>
      <div className="flex items-end justify-between">
        <ResultValue label="Northstar score" value="84 / 100" />
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold text-[var(--specimen-accent)]">Excellent</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--specimen-surface)]">
        <div className="h-full w-[84%] rounded-full bg-[var(--specimen-accent)]" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        <Metric label="Speed" value="91" />
        <Metric label="Quality" value="88" />
        <Metric label="Fit" value="73" />
      </div>
    </CalcShell>
  );
}

function Result() {
  return (
    <CalcShell>
      <div className="flex h-full min-h-[72px] flex-col items-center justify-center text-center">
        <span className="text-[clamp(9px,1.15cqw,11px)] font-semibold uppercase tracking-[0.12em] text-[var(--specimen-muted)]">Calculated result</span>
        <span className="mt-1 text-[22px] font-semibold tracking-[-0.055em]">€14,875</span>
        <span className="mt-1 text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">Based on your current inputs</span>
        <span className="mt-2 text-[clamp(10px,1.35cqw,13px)] font-semibold text-[var(--specimen-accent)]">View breakdown</span>
      </div>
    </CalcShell>
  );
}
