import type { ReactNode } from "react";

export function SpecimenButton({ children }: { children: ReactNode }) {
  return (
    <span className="specimen-button inline-flex min-h-[clamp(28px,5cqw,44px)] items-center justify-center rounded-[var(--preview-button-radius)] bg-[var(--specimen-accent)] px-[clamp(12px,2.5cqw,24px)] py-2 text-[clamp(10px,1.5cqw,14px)] font-[var(--preview-button-weight)] text-[var(--specimen-accent-fg)]">
      {children}
    </span>
  );
}

export function SpecimenInput({ label }: { label: string }) {
  return (
    <div className="specimen-input min-w-0">
      <span className="mb-2 block text-[clamp(10px,1.35cqw,13px)] font-medium text-[var(--specimen-muted)]">
        {label}
      </span>
      <span className="block min-h-[clamp(30px,5cqw,44px)] rounded-[var(--preview-radius-small)] border border-[var(--specimen-border)] bg-[var(--specimen-raised)]" />
    </div>
  );
}

export function SpecimenPanel({ children }: { children: ReactNode }) {
  return (
    <div
      className="specimen-panel min-w-0 rounded-[var(--preview-radius)] border-[length:var(--preview-panel-border-width)] border-[var(--specimen-border)] p-[clamp(12px,3cqw,28px)] transition-[border-radius,box-shadow] duration-200 ease-out"
      style={{
        background: "color-mix(in srgb, var(--specimen-raised) var(--preview-surface-opacity), transparent)",
        boxShadow: "var(--preview-shadow)",
      }}
    >
      {children}
    </div>
  );
}
