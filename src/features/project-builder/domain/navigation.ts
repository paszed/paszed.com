import { getProjectSteps } from "./transitions";
import { isProjectStepComplete } from "./validation";
import type { ProjectDraft, ProjectStepId } from "./types";

export function getProjectNavigation(
  draft: ProjectDraft,
  current: ProjectStepId,
) {
  const steps = getProjectSteps(draft);
  const index = steps.indexOf(current);
  const position = index < 0 ? 0 : index;
  const step = steps[position];

  return {
    step,
    position,
    total: steps.length,
    progress: ((position + 1) / steps.length) * 100,
    previous: steps[position - 1] ?? null,
    next: steps[position + 1] ?? null,
    canContinue: isProjectStepComplete(step, draft),
  };
}

export function canVisitProjectStep(
  draft: ProjectDraft,
  target: ProjectStepId,
): boolean {
  const steps = getProjectSteps(draft);
  const index = steps.indexOf(target);

  return index >= 0
    && steps.slice(0, index)
      .every((step) => isProjectStepComplete(step, draft));
}
