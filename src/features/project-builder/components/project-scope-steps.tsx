"use client";

import { ProjectCircleIndicator } from "./project-circle-indicator";
import { objectiveIcons, capabilityGroupIcons } from "./project-option-icons";

import { projectTypes, projectObjectives, projectCapabilities } from "../domain/catalog";
import { selectProjectType, selectVisualDirection, toggleSelection } from "../domain/transitions";
import type { ProjectBuilderContent } from "../content";
import type { useProjectBuilder } from "../hooks/use-project-builder";
import { projectTypeIcons } from "./project-type-icons";
import { ProjectChoiceGrid } from "./project-choice-grid";

interface ProjectScopeStepsProps {
  builder: ReturnType<typeof useProjectBuilder>;
  content: ProjectBuilderContent;
}

export function ProjectScopeSteps({ builder, content }: ProjectScopeStepsProps) {
  const { draft, navigation, updateDraft } = builder;

  switch (navigation.step) {
    case "type":
      return (
        <div className="space-y-2">
          <ProjectChoiceGrid
            label={content.steps.type}
            options={projectTypes.map(({ id }) => ({
              id,
              label: content.types[id],
              description: content.typeDescriptions[id],
              icon: projectTypeIcons[id],
            }))}
            selected={draft.projectType ? [draft.projectType] : []}
            onSelect={(id) => updateDraft((previous) => selectProjectType(previous, id))}
          />
          {draft.projectType === "custom" ? (
            <section className="space-y-2 border-t border-border pt-3">
              <h3 className="font-semibold">{content.fields.visual}</h3>
              <ProjectChoiceGrid
                label={content.fields.visual}
                options={[
                  { id: "yes", label: content.fields.yes },
                  { id: "no", label: content.fields.no },
                ] as const}
                selected={draft.visual === null ? [] : [draft.visual ? "yes" : "no"]}
                onSelect={(id) => updateDraft((previous) => selectVisualDirection(previous, id === "yes"))}
              />
            </section>
          ) : null}
        </div>
      );

    case "objectives":
      return (
        <ProjectChoiceGrid
          label={content.steps.objectives}
          options={projectObjectives.map((id) => ({ id, label: content.objectives[id], icon: objectiveIcons[id] }))}
          selected={draft.objectives}
          onSelect={(id) => updateDraft((previous) => ({
            ...previous,
            objectives: toggleSelection(previous.objectives, id),
          }))}
        />
      );

    case "capabilities":
      return (
        <div className="space-y-2">
          {(Object.keys(projectCapabilities) as (keyof typeof projectCapabilities)[]).map((group) => {
            const capabilities = projectCapabilities[group];
            const count = capabilities.filter((id) => draft.capabilities.includes(id)).length;
            const Icon = capabilityGroupIcons[group];

            return (
              <details key={group} className="group rounded-sm border border-border">
                <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-3 py-2 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  <span className="min-w-0 flex-1 text-sm font-semibold">
                    {content.groups[group]}
                  </span>
                  <ProjectCircleIndicator
                    fraction={count / capabilities.length}
                    className="size-5 shrink-0 text-accent"
                  />
                  <span className="font-mono text-xs tabular-nums text-fg-secondary">
                    {count}/{capabilities.length}
                  </span>
                  <span aria-hidden="true" className="relative size-3 shrink-0 text-fg-secondary">
                    <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                    <span className="absolute left-1/2 top-0 h-full w-px bg-current group-open:hidden" />
                  </span>
                </summary>
                <div className="border-t border-border p-2">
                  <ProjectChoiceGrid
                    label={content.groups[group]}
                    options={capabilities.map((id) => ({ id, label: content.capabilities[id] }))}
                    selected={draft.capabilities}
                    onSelect={(id) => updateDraft((previous) => ({
                      ...previous,
                      capabilities: toggleSelection(previous.capabilities, id),
                    }))}
                  />
                </div>
              </details>
            );
          })}
        </div>
      );

    default:
      return null;
  }
}
