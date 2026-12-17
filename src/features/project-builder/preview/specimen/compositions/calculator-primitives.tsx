import type { ReactNode } from "react";
import { SpecimenPanel } from "../modules/primitives";

export function CalcShell({ children }: { children: ReactNode }) {
  return <SpecimenPanel>{children}</SpecimenPanel>;
}

export function ValueRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[clamp(10px,1.35cqw,13px)]">
      <span className="text-[var(--specimen-muted)]">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

export function ResultValue({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{label}</span>
      <span className="mt-0.5 block text-[clamp(20px,3.2cqw,32px)] font-semibold tracking-[-0.04em]">{value}</span>
    </div>
  );
}

export function CompareValue({ label, value, detail, accent = false }: { label: string; value: string; detail: string; accent?: boolean }) {
  return (
    <div className={["rounded-[var(--preview-radius-small)] border p-2", accent ? "border-[var(--specimen-accent)]" : "border-[var(--specimen-border)]"].join(" ")}>
      <span className="block text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{label}</span>
      <span className="mt-1 block text-[clamp(16px,2.4cqw,24px)] font-semibold">{value}</span>
      <span className="block text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{detail}</span>
    </div>
  );
}

export function ValueBox({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <span className="mb-1 block text-[clamp(9px,1.15cqw,11px)] font-semibold text-[var(--specimen-muted)]">{label}</span>
      <div className={["rounded-[var(--preview-radius-small)] border px-2 py-2 text-[clamp(15px,2.2cqw,22px)] font-semibold", accent ? "border-[var(--specimen-accent)] bg-[var(--specimen-surface)]" : "border-[var(--specimen-border)]"].join(" ")}>{value}</div>
    </div>
  );
}

export function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[var(--preview-radius-small)] bg-[var(--specimen-surface)] px-2 py-1.5">
      <span className="block text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{label}</span>
      <span className="text-[clamp(11px,1.5cqw,14px)] font-semibold">{value}</span>
    </div>
  );
}
