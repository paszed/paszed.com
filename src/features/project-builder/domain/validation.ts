import { isValidProjectBudget } from "./budget";
import {
  hasInvalidMultilineText,
  hasExcessiveBlankLines,
} from "@/lib/text/validate-text";
import { projectLimits } from "./limits";
import type { ProjectDraft, ProjectStepId } from "./types";
import { getProjectSteps } from "./transitions";

function getProjectDate(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  return [
    String(now.getFullYear()).padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}

export function getProjectToday(): string {
  return getProjectDate();
}

export function getDefaultProjectDeadline(): string {
  return getProjectDate(7);
}

export function isValidProjectDeadline(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00.000Z`);

  const today = getProjectToday();

  return Number.isFinite(date.getTime())
    && date.toISOString().slice(0, 10) === value
    && value >= today;
}

export function isProjectStepComplete(
  step: ProjectStepId,
  draft: ProjectDraft,
): boolean {
  switch (step) {
    case "type":
      return draft.projectType !== null && draft.visual !== null;
    case "objectives":
      return draft.objectives.length > 0;
    case "capabilities":
      return true;
    case "appearance":
      return draft.appearance !== null;
    case "color":
      return draft.color !== null;
    case "materials":
      return true;
    case "delivery":
      return isValidProjectBudget(draft.budget)
        && (draft.timeline !== "specific-deadline"
          || isValidProjectDeadline(draft.deadline));
    case "requirements":
      return draft.notes.length <= projectLimits.notes
        && !hasInvalidMultilineText(draft.notes)
        && !hasExcessiveBlankLines(draft.notes);
    case "review":
      return isProjectDraftComplete(draft);
  }
}

export function isProjectDraftComplete(draft: ProjectDraft): boolean {
  return getProjectSteps(draft)
    .filter((step) => step !== "review")
    .every((step) => isProjectStepComplete(step, draft));
}
