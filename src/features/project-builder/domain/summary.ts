import { formatProjectBudget } from "./budget";
import type { ProjectBuilderContent } from "../content";
import type { ProjectDraft, ProjectStepId } from "./types";

type ProjectSummaryField =
  | "type"
  | "objectives"
  | "capabilities"
  | "appearance"
  | "color"
  | "materials"
  | "delivery"
  | "budget"
  | "requirements";

export interface ProjectSummaryEntry {
  field: ProjectSummaryField;
  step: ProjectStepId;
  label: string;
  value: string;
}

export function getProjectSummary(
  draft: ProjectDraft,
  content: ProjectBuilderContent,
): ProjectSummaryEntry[] {
  const empty = content.fields.unspecified;
  const entries: ProjectSummaryEntry[] = [
    {
      field: "type",
      step: "type",
      label: content.steps.type,
      value: draft.projectType ? content.types[draft.projectType] : empty,
    },
    {
      field: "objectives",
      step: "scope",
      label: content.steps.objectives,
      value: draft.objectives.map((id) => content.objectives[id]).join(", ") || empty,
    },
    {
      field: "capabilities",
      step: "scope",
      label: content.steps.capabilities,
      value: draft.capabilities.map((id) => content.capabilities[id]).join(", ") || empty,
    },
  ];

  if (draft.visual === true) {
    entries.push(
      {
        field: "appearance",
        step: "design",
        label: content.steps.appearance,
        value: draft.appearance ? content.appearances[draft.appearance] : empty,
      },
      {
        field: "color",
        step: "design",
        label: content.steps.color,
        value: draft.color
          ? `${content.colors[draft.color]} / ${content.accents[draft.colorAccent]}`
          : empty,
      },
    );
  }

  entries.push(
    {
      field: "materials",
      step: "details",
      label: content.steps.materials,
      value: draft.materials.map((id) => content.materials[id]).join(", ") || empty,
    },
    {
      field: "delivery",
      step: "details",
      label: content.steps.delivery,
      value: [
        draft.timeline ? content.timelines[draft.timeline] : empty,
        draft.timeline === "specific-deadline" ? draft.deadline : "",
      ].filter(Boolean).join(" / "),
    },
    {
      field: "budget",
      step: "details",
      label: content.fields.budget,
      value: formatProjectBudget(draft.budget) || empty,
    },
    {
      field: "requirements",
      step: "details",
      label: content.fields.notes,
      value: draft.notes.trim() || empty,
    },
  );

  return entries;
}
