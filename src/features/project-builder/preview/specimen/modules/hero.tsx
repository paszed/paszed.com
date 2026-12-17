import { SPECIMEN_CONTENT } from "../content/specimen-content";
import { SpecimenButton } from "./primitives";

type HeroModuleProps = {
  compact?: boolean;
};

export function HeroModule({ compact = false }: HeroModuleProps) {
  return (
    <div className="flex h-full min-w-0 flex-col justify-center">
      <span className="mb-[2cqw] text-[clamp(9px,1.3cqw,12px)] font-semibold uppercase tracking-[var(--preview-eyebrow-spacing)] text-[var(--specimen-muted)]">
        {SPECIMEN_CONTENT.eyebrow}
      </span>
      <h3
        className="specimen-headline max-w-[16ch] leading-[1.05]"
        style={{
          fontSize: compact ? "clamp(22px,4cqw,40px)" : "clamp(28px,5.8cqw,64px)",
          letterSpacing: "var(--preview-letter-spacing)",
          fontWeight: "var(--preview-font-weight)",
        }}
      >
        {SPECIMEN_CONTENT.headline}
      </h3>
      <p className="mt-[2cqw] max-w-[36ch] text-[clamp(11px,1.8cqw,17px)] leading-relaxed text-[var(--specimen-muted)]">
        {SPECIMEN_CONTENT.description}
      </p>
      <div className="mt-[3cqw] flex flex-wrap items-center gap-[2cqw]">
        <SpecimenButton>{SPECIMEN_CONTENT.primaryAction}</SpecimenButton>
        {!compact ? (
          <span className="text-[clamp(10px,1.4cqw,14px)] font-medium text-[var(--specimen-muted)]">
            {SPECIMEN_CONTENT.secondaryAction}
          </span>
        ) : null}
      </div>
    </div>
  );
}
