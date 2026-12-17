"use client";

import { useLocale } from "@/i18n/locale-provider";
import { projectDeliveryCopy } from "@/content/project-builder/delivery";
import { Input } from "@/ui/primitives/input";
import {
  CUSTOM_BUDGET_PREFIX,
  projectBudgetRanges,
  isValidProjectBudget,
} from "../domain/budget";
import { ProjectChoiceGrid } from "./project-choice-grid";

interface ProjectBudgetSelectorProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function ProjectBudgetSelector({
  label,
  value,
  onChange,
}: ProjectBudgetSelectorProps) {
  const copy = projectDeliveryCopy[useLocale()];
  const custom = value.startsWith(CUSTOM_BUDGET_PREFIX);
  const known = projectBudgetRanges.some((range) => range.id === value);
  const legacy = Boolean(value) && !custom && !known;

  return (
    <section className="space-y-3 border-t border-border pt-4">
      <div>
        <h3 className="text-sm font-semibold text-fg">{label} (USD)</h3>
        <p className="mt-1 text-xs leading-5 text-fg-secondary">
          {copy.explanation}
        </p>
      </div>

      <ProjectChoiceGrid
        label={label}
        options={[
          { id: "", label: copy.undecided },
          ...projectBudgetRanges.map(({ id, label }) => ({ id, label })),
          { id: CUSTOM_BUDGET_PREFIX, label: copy.custom },
        ]}
        selected={legacy ? [] : [custom ? CUSTOM_BUDGET_PREFIX : value]}
        onSelect={(id) => {
          if (id === CUSTOM_BUDGET_PREFIX && custom) return;
          onChange(id);
        }}
      />

      {legacy ? (
        <div className="rounded-sm border border-border p-3 text-sm text-fg-secondary">
          {copy.saved}: <span className="text-fg">{value}</span>
        </div>
      ) : null}

      {custom ? (
        <label className="block space-y-2">
          <span className="text-sm font-medium">{copy.amount}</span>
          <div className="flex items-center rounded-sm border border-border bg-background">
            <span aria-hidden="true" className="border-r border-border px-3 text-sm text-fg-secondary">
              USD
            </span>
            <Input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={8}
              required
              aria-invalid={value !== CUSTOM_BUDGET_PREFIX && !isValidProjectBudget(value)}
              className="border-0"
              value={value.slice(CUSTOM_BUDGET_PREFIX.length)}
              onChange={(event) => {
                if (/^\d{0,8}$/.test(event.target.value)) {
                  onChange(CUSTOM_BUDGET_PREFIX + event.target.value);
                }
              }}
            />
          </div>
        </label>
      ) : null}
    </section>
  );
}
