import { Check } from "lucide-react";
import type { ColorId, ColorAccentId } from "../domain/types";
import { COLOR_ACCENTS, getPreviewAccent, getPreviewAccentForeground } from "../preview/palette/preview-palette";

interface ProjectAccentSelectorProps {
  color: ColorId;
  selected: ColorAccentId;
  labels: Record<ColorAccentId, string>;
  label: string;
  onSelect: (id: ColorAccentId) => void;
}

export function ProjectAccentSelector({
  color, selected, labels, label, onSelect,
}: ProjectAccentSelectorProps) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-2 border-t border-border pt-3">
      {COLOR_ACCENTS.map((id) => {
        const active = selected === id;
        const hex = getPreviewAccent(color, id);

        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(id)}
            className={`motion-press min-w-0 rounded-sm border p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${active ? "border-accent bg-accent/10" : "border-border hover:border-fg-muted"}`}
          >
            <span
              className="flex h-9 items-center justify-center rounded-sm border border-black/10"
              style={{ backgroundColor: hex, color: getPreviewAccentForeground(color, id) }}
            >
              {active ? <Check aria-hidden="true" className="size-5" /> : null}
            </span>
            <span className="mt-1.5 block text-xs font-medium text-fg">{labels[id]}</span>
            <span className="mt-0.5 block font-mono text-xs uppercase text-fg-secondary">{hex}</span>
          </button>
        );
      })}
    </div>
  );
}
