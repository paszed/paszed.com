import type { ProjectBuilderContent } from "../content";
import type { ProjectDraft } from "../domain/types";
import { projectCapabilities } from "../domain/catalog";
import { getProjectSummary } from "../domain/summary";
import { isProjectDraftComplete } from "../domain/validation";
import { getPreviewAccent } from "../preview/palette/preview-palette";
import { isProjectHandoff, type ProjectHandoff } from "./project-handoff";

function formatList(items: readonly string[], indent = ""): string {
  return items.map((item) => `${indent}- ${item}`).join("\n");
}

function formatSection(label: string, value: string): string {
  return `${label}: ${value}`;
}

function formatListSection(
  label: string,
  items: readonly string[],
  empty: string,
): string {
  return items.length
    ? `${label}:\n${formatList(items)}`
    : formatSection(label, empty);
}

function formatCapabilities(
  draft: ProjectDraft,
  content: ProjectBuilderContent,
): string {
  return (Object.keys(projectCapabilities) as (keyof typeof projectCapabilities)[])
    .map((group) => {
      const selected = projectCapabilities[group].filter(
        (id) => draft.capabilities.includes(id),
      );

      return selected.length
        ? `${content.groups[group]}:\n${formatList(selected.map((id) => content.capabilities[id]), "  ")}`
        : "";
    })
    .filter(Boolean)
    .join("\n");
}

export function createProjectHandoff(
  draft: ProjectDraft,
  content: ProjectBuilderContent,
): ProjectHandoff | null {
  if (!draft.projectType || !isProjectDraftComplete(draft)) return null;

  const colorSuffix = draft.color
    ? ` (${getPreviewAccent(draft.color, draft.colorAccent)})`
    : "";

  const sections = getProjectSummary(draft, content).map(({ field, label, value }) => {
    switch (field) {
      case "objectives":
        return formatListSection(
          label,
          draft.objectives.map((id) => content.objectives[id]),
          value,
        );

      case "capabilities": {
        const capabilities = formatCapabilities(draft, content);

        return capabilities
          ? `${label}:\n${capabilities}`
          : formatSection(label, value);
      }

      case "materials":
        return formatListSection(
          label,
          draft.materials.map((id) => content.materials[id]),
          value,
        );

      case "color":
        return formatSection(
          label,
          `${value}${colorSuffix}`,
        );

      case "requirements":
        return draft.notes.trim()
          ? `${label}:\n${value}`
          : formatSection(label, value);

      default:
        return formatSection(label, value);
    }
  });

  const handoff: ProjectHandoff = {
    version: 1,
    subject: `${content.steps.review}: ${content.types[draft.projectType]}`,
    brief: [content.steps.review, ...sections].join("\n\n"),
  };

  return isProjectHandoff(handoff) ? handoff : null;
}
