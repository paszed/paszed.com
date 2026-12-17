import { formatProjectBudget } from "./budget";
import type { ProjectBuilderContent } from "../content";
import type { ProjectDraft, ProjectStepId } from "./types";

export interface ProjectSummaryEntry {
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
      step: "type",
      label: content.steps.type,
      value: draft.projectType ? content.types[draft.projectType] : empty,
    },
    {
      step: "objectives",
      label: content.steps.objectives,
      value: draft.objectives.map((id) => content.objectives[id]).join(", ") || empty,
    },
    {
      step: "capabilities",
      label: content.steps.capabilities,
      value: draft.capabilities.map((id) => content.capabilities[id]).join(", ") || empty,
    },
  ];

  if (draft.visual === true) {
    entries.push(
      {
        step: "appearance",
        label: content.steps.appearance,
        value: draft.appearance ? content.appearances[draft.appearance] : empty,
      },
      {
        step: "color",
        label: content.steps.color,
        value: draft.color
          ? `${content.colors[draft.color]} / ${content.accents[draft.colorAccent]}`
          : empty,
      },
    );
  }

  entries.push(
    {
      step: "materials",
      label: content.steps.materials,
      value: draft.materials.map((id) => content.materials[id]).join(", ") || empty,
    },
    {
      step: "delivery",
      label: content.steps.delivery,
      value: [
        draft.timeline ? content.timelines[draft.timeline] : empty,
        draft.timeline === "specific-deadline" ? draft.deadline : "",
      ].filter(Boolean).join(" / "),
    },
    {
      step: "delivery",
      label: content.fields.budget,
      value: formatProjectBudget(draft.budget) || empty,
    },
    {
      step: "requirements",
      label: content.fields.notes,
      value: draft.notes.trim() || empty,
    },
  );

  return entries;
}
