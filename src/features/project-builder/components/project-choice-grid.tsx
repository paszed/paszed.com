"use client";

import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface ProjectOption<T extends string> {
  id: T;
  label: string;
  description?: string;
  icon?: LucideIcon;
  indicator?: ReactNode;
  preview?: ReactNode;
}

interface ProjectChoiceGridProps<T extends string> {
  label: string;
  options: readonly ProjectOption<T>[];
  selected: readonly T[];
  onSelect: (id: T) => void;
}

export function ProjectChoiceGrid<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: ProjectChoiceGridProps<T>) {
  const simple = options.every(
    (option) => !option.description,
  );

  return (
    <div role="group" aria-label={label} className={`grid gap-1.5 sm:gap-2 ${simple ? "grid-cols-[repeat(auto-fit,minmax(min(100%,155px),1fr))]" : "grid-cols-1"}`}>
      {options.map((option) => {
        const active = selected.includes(option.id);
        const Icon = option.icon;

        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(option.id)}
            className={[
              "motion-press flex min-h-11 min-w-0 items-center justify-between gap-2 rounded-sm border px-2.5 py-1.5 text-left sm:py-2",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              active
                ? "border-accent bg-accent/10"
                : "border-border bg-surface hover:border-fg-muted",
            ].join(" ")}
          >
            {option.indicator ? (
              <span aria-hidden="true" className={`flex shrink-0 items-center justify-center ${active ? "text-accent" : "text-fg-muted"}`}>
                {option.indicator}
              </span>
            ) : null}
            {Icon ? (
              <span className={`flex shrink-0 items-center justify-center rounded-sm ${active ? "text-accent" : "text-fg-muted"}`}>
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
              </span>
            ) : null}
            {option.preview ? (
              <span aria-hidden="true" className="w-14 shrink-0 overflow-hidden rounded-sm">
                {option.preview}
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium leading-5 [overflow-wrap:anywhere] text-fg">{option.label}</span>
              {option.description ? (
                <span className="mt-1 block text-xs leading-5 text-fg-secondary">
                  {option.description}
                </span>
              ) : null}
            </span>
            <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
              {active ? <Check className="size-4 text-accent" /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
