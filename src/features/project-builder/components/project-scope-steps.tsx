"use client";

import { objectiveIcons } from "./project-option-icons";
import {
  selectProjectType,
  selectVisualDirection,
  toggleSelection,
} from "../domain/transitions";
import { getProjectScope, getProjectTypeOptions } from "../domain/scope-options";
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
        <div className="space-y-3">
          <ProjectChoiceGrid
            label={content.steps.type}
            options={getProjectTypeOptions(draft).map(({ id }) => ({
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
                onSelect={(id) => updateDraft((previous) =>
                  selectVisualDirection(previous, id === "yes"),
                )}
              />
            </section>
          ) : null}
        </div>
      );

    case "scope": {
      const scope = getProjectScope(draft);

      return (
        <div className="space-y-5">
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-fg">
              {content.steps.objectives}
            </h3>
            <ProjectChoiceGrid
              label={content.steps.objectives}
              options={scope.objectives.map((id) => ({
                id,
                label: content.objectives[id],
                icon: objectiveIcons[id],
              }))}
              selected={draft.objectives}
              onSelect={(id) => updateDraft((previous) => ({
                ...previous,
                objectives: toggleSelection(previous.objectives, id),
              }))}
            />
          </section>

          <section className="space-y-2 border-t border-border pt-4">
            <h3 className="text-sm font-semibold text-fg">
              {content.steps.capabilities} ({content.fields.optional})
            </h3>
            <ProjectChoiceGrid
              label={content.steps.capabilities}
              options={scope.capabilities.map((id) => ({
                id,
                label: content.capabilities[id],
              }))}
              selected={draft.capabilities}
              onSelect={(id) => updateDraft((previous) => ({
                ...previous,
                capabilities: toggleSelection(previous.capabilities, id),
              }))}
            />
          </section>
        </div>
      );
    }

    default:
      return null;
  }
}
