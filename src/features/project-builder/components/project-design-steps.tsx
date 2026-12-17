"use client";

import { materialIcons } from "./project-option-icons";

import { appearanceIds, colorIds, materialIds } from "../domain/catalog";
import { toggleProjectMaterial } from "../domain/transitions";
import type { ProjectBuilderContent } from "../content";
import type { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectAppearanceThumbnail } from "./project-appearance-thumbnail";
import { ProjectPaletteSwatch } from "./project-palette-swatch";
import { ProjectAccentSelector } from "./project-accent-selector";
import { ProjectChoiceGrid } from "./project-choice-grid";

interface ProjectDesignStepsProps {
  builder: ReturnType<typeof useProjectBuilder>;
  content: ProjectBuilderContent;
}

export function ProjectDesignSteps({ builder, content }: ProjectDesignStepsProps) {
  const { draft, navigation, patchDraft, updateDraft } = builder;

  switch (navigation.step) {
    case "appearance":
      return (
        <ProjectChoiceGrid
          label={content.steps.appearance}
          options={appearanceIds.map((id) => ({
            id,
            label: content.appearances[id],
            preview: <ProjectAppearanceThumbnail appearance={id} />,
          }))}
          selected={draft.appearance ? [draft.appearance] : []}
          onSelect={(appearance) => patchDraft({ appearance })}
        />
      );

    case "color":
      return (
        <div className="space-y-2">
          <ProjectChoiceGrid
            label={content.steps.color}
            options={colorIds.map((id) => ({
              id,
              label: content.colors[id],
              preview: <ProjectPaletteSwatch color={id} />,
            }))}
            selected={draft.color ? [draft.color] : []}
            onSelect={(color) => patchDraft({ color, colorAccent: "primary" })}
          />
          {draft.color ? (
            <ProjectAccentSelector
              color={draft.color}
              selected={draft.colorAccent}
              labels={content.accents}
              label={content.steps.color}
              onSelect={(colorAccent) => patchDraft({ colorAccent })}
            />
          ) : null}
        </div>
      );

    case "materials":
      return (
        <ProjectChoiceGrid
          label={content.steps.materials}
          options={materialIds.map((id) => ({ id, label: content.materials[id], icon: materialIcons[id] }))}
          selected={draft.materials}
          onSelect={(id) => updateDraft((previous) => toggleProjectMaterial(previous, id))}
        />
      );

    default:
      return null;
  }
}
