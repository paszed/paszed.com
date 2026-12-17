"use client";

import type { AppearanceId, ColorId } from "../domain/types";
import { withSelected } from "../domain/scope-options";
import type { ProjectBuilderContent } from "../content";
import type { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectAppearanceThumbnail } from "./project-appearance-thumbnail";
import { ProjectPaletteSwatch } from "./project-palette-swatch";
import { ProjectChoiceGrid } from "./project-choice-grid";

interface ProjectDesignStepsProps {
  builder: ReturnType<typeof useProjectBuilder>;
  content: ProjectBuilderContent;
}

const appearances: readonly AppearanceId[] = [
  "minimal", "bold", "warm", "editorial",
];

const applicationAppearances: readonly AppearanceId[] = [
  "minimal", "bold", "technical", "playful",
];

const colors: readonly ColorId[] = [
  "neutral", "monochrome", "warm", "cool", "colorful",
];

export function ProjectDesignSteps({ builder, content }: ProjectDesignStepsProps) {
  const { draft, navigation, patchDraft } = builder;

  if (navigation.step !== "design") return null;

  const application = draft.projectType === "web-app"
    || draft.projectType === "mobile-app"
    || draft.projectType === "community";

  const availableAppearances = withSelected(
    application ? applicationAppearances : appearances,
    draft.appearance ? [draft.appearance] : [],
  );

  const availableColors = withSelected(
    colors,
    draft.color ? [draft.color] : [],
  );

  return (
    <div className="space-y-5">
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-fg">
          {content.steps.appearance} ({content.fields.optional})
        </h3>
        <ProjectChoiceGrid
          label={content.steps.appearance}
          options={availableAppearances.map((id) => ({
            id,
            label: content.appearances[id],
            preview: <ProjectAppearanceThumbnail appearance={id} />,
          }))}
          selected={draft.appearance ? [draft.appearance] : []}
          onSelect={(appearance) => patchDraft({
            appearance: draft.appearance === appearance ? null : appearance,
          })}
        />
      </section>

      <section className="space-y-2 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-fg">
          {content.steps.color} ({content.fields.optional})
        </h3>
        <ProjectChoiceGrid
          label={content.steps.color}
          options={availableColors.map((id) => ({
            id,
            label: content.colors[id],
            preview: <ProjectPaletteSwatch color={id} />,
          }))}
          selected={draft.color ? [draft.color] : []}
          onSelect={(color) => patchDraft({
            color: draft.color === color ? null : color,
            colorAccent: "primary",
          })}
        />
      </section>
    </div>
  );
}
