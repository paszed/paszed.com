"use client";

import { useLocale } from "@/i18n/locale-provider";
import { projectDeliveryCopy } from "@/content/project-builder/delivery";
import { ProjectBudgetSelector } from "./project-budget-selector";
import { getProjectToday, getDefaultProjectDeadline, isValidProjectDeadline } from "../domain/validation";

import { toggleProjectMaterial } from "../domain/transitions";
import { ProjectTimelineIndicator } from "./project-timeline-indicator";

import { Input } from "@/ui/primitives/input";

import { Textarea } from "@/ui/primitives/textarea";
import { materialIds, timelineIds } from "../domain/catalog";
import { projectLimits } from "../domain/limits";
import type { ProjectBuilderContent } from "../content";
import type { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectChoiceGrid } from "./project-choice-grid";

interface ProjectRequirementStepsProps {
  builder: ReturnType<typeof useProjectBuilder>;
  content: ProjectBuilderContent;
}

const fieldClass = "w-full min-w-0 rounded-sm border border-border bg-background px-4 py-3 text-fg focus-visible:outline-2 focus-visible:outline-accent";

export function ProjectRequirementSteps({ builder, content }: ProjectRequirementStepsProps) {
  const { draft, navigation, patchDraft, updateDraft } = builder;
  const copy = projectDeliveryCopy[useLocale()];

  if (navigation.step !== "details") return null;

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h3 className="font-semibold">{content.steps.delivery}</h3>
          <ProjectChoiceGrid
            label={content.steps.delivery}
            options={timelineIds.map((id) => ({ id, label: content.timelines[id], indicator: <ProjectTimelineIndicator id={id} /> }))}
            selected={draft.timeline ? [draft.timeline] : []}
            onSelect={(timeline) => {
              const next = draft.timeline === timeline ? null : timeline;

              patchDraft({
                timeline: next,
                deadline: next === "specific-deadline"
                  ? isValidProjectDeadline(draft.deadline)
                    ? draft.deadline
                    : getDefaultProjectDeadline()
                  : "",
              });
            }}
          />
          {draft.timeline === "specific-deadline" ? (
            <label className="block space-y-2">
              <span className="block text-sm font-semibold">{content.fields.deadline}</span>
              <Input
                type="date"
                min={getProjectToday()}
                required
                className={fieldClass}
                value={isValidProjectDeadline(draft.deadline) ? draft.deadline : ""}
                onChange={(event) => patchDraft({
                  deadline: isValidProjectDeadline(event.target.value)
                    ? event.target.value
                    : "",
                })}
              />
              <span className="block text-xs text-fg-secondary">
                {copy.deadline}
              </span>
            </label>
          ) : null}
          <ProjectBudgetSelector
            label={`${content.fields.budget} (${content.fields.optional})`}
            value={draft.budget}
            onChange={(budget) => patchDraft({ budget })}
          />
      </section>

      <details className="rounded-sm border border-border p-3">
        <summary className="cursor-pointer text-sm font-medium text-fg">
          {content.steps.materials} ({content.fields.optional})
        </summary>
        <div className="mt-3">
          <ProjectChoiceGrid
            label={content.steps.materials}
            options={materialIds
              .filter((id) => id !== "nothing" || draft.materials.includes(id))
              .map((id) => ({ id, label: content.materials[id] }))}
            selected={draft.materials}
            onSelect={(id) => updateDraft((previous) => toggleProjectMaterial(previous, id))}
          />
        </div>
      </details>

        <label className="block space-y-2">
          <span className="block text-sm font-semibold">
            {content.fields.notes} ({content.fields.optional})
          </span>
          <Textarea
            limitBlankLines
            className={`${fieldClass} min-h-32 resize-none leading-7`}
            maxLength={projectLimits.notes}
            value={draft.notes}
            onChange={(event) => patchDraft({ notes: event.target.value })}
          />
          <span className="block text-right font-mono text-xs text-fg-muted">
            {draft.notes.length} / {projectLimits.notes}
          </span>
        </label>
    </div>
  );
}
