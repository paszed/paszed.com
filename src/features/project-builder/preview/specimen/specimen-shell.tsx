import type { ReactNode } from "react";
import { SPECIMEN_CONTENT } from "./content/specimen-content";

type SpecimenShellProps = {
  children: ReactNode;
};

export function SpecimenShell({ children }: SpecimenShellProps) {
  return (
    <div className="specimen-shell @container flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-[var(--specimen-canvas)] text-[var(--specimen-fg)] transition-[background-color,color] duration-200 ease-out">
      <header className="specimen-header flex min-h-12 shrink-0 items-center justify-between gap-4 border-b border-[var(--specimen-border)] px-[4cqw] @min-[600px]:min-h-16">
        <span className="text-[clamp(10px,1.8cqw,18px)] font-semibold uppercase tracking-[0.16em]">
          {SPECIMEN_CONTENT.brand}
        </span>
        <nav className="specimen-nav hidden items-center gap-[3cqw] @min-[400px]:flex">
          {SPECIMEN_CONTENT.navigation.map((item) => (
            <span
              key={item}
              className="text-[clamp(10px,1.4cqw,14px)] font-medium text-[var(--specimen-muted)]"
            >
              {item}
            </span>
          ))}
        </nav>
      </header>
      <div className="flex min-h-0 min-w-0 flex-1 justify-center overflow-hidden">
        <div
          className="specimen-content h-full min-h-0 min-w-0 max-w-full overflow-y-auto overscroll-contain transition-[width] duration-200 ease-out"
          style={{ width: "var(--preview-content-width)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
