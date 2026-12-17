"use client";

import { useSyncExternalStore } from "react";
import { clearProjectHandoff } from "../lib/project-handoff";
import { createProjectDraft } from "../domain/draft";
import { getProjectNavigation, canVisitProjectStep } from "../domain/navigation";
import { getProjectSteps } from "../domain/transitions";
import { isProjectStepComplete } from "../domain/validation";
import type { ProjectDraft, ProjectStepId } from "../domain/types";
import { parseProjectWorkspace } from "../lib/project-workspace-storage";
import {
  getWorkspaceSnapshot,
  getWorkspaceServerSnapshot,
  subscribeWorkspace,
  writeWorkspace,
} from "../lib/project-workspace-store";

function readWorkspace(raw: string | null) {
  return parseProjectWorkspace(raw) ?? {
    draft: createProjectDraft(),
    current: "type" as const,
    editing: null,
  };
}

export function useProjectBuilder() {
  const raw = useSyncExternalStore(
    subscribeWorkspace,
    getWorkspaceSnapshot,
    getWorkspaceServerSnapshot,
  );
  const state = readWorkspace(raw);
  const { draft, current, editing } = state;
  const navigation = getProjectNavigation(draft, current);

  function updateDraft(update: (previous: ProjectDraft) => ProjectDraft) {
    const latest = readWorkspace(getWorkspaceSnapshot());
    writeWorkspace({ ...latest, draft: update(latest.draft) });
  }

  function patchDraft(patch: Partial<ProjectDraft>) {
    updateDraft((previous) => ({ ...previous, ...patch }));
  }

  function goTo(step: ProjectStepId) {
    if (!canVisitProjectStep(draft, step)) return;
    writeWorkspace({
      ...state,
      current: step,
      editing: current === "review" && step !== "review" ? draft : editing,
    });
  }

  function next() {
    if (!navigation.canContinue) return;

    if (editing) {
      const incomplete = getProjectSteps(draft).find(
        (step) => step !== "review" && !isProjectStepComplete(step, draft),
      );
      writeWorkspace({
        ...state,
        current: incomplete ?? "review",
        editing: incomplete ? editing : null,
      });
      return;
    }

    if (navigation.next) goTo(navigation.next);
  }

  function back() {
    if (editing) {
      writeWorkspace({ draft: editing, current: "review", editing: null });
      return;
    }
    if (navigation.previous) {
      writeWorkspace({ ...state, current: navigation.previous });
    }
  }

  function reset() {
    clearProjectHandoff();
    writeWorkspace(null);
  }

  return {
    draft, navigation, updateDraft, patchDraft,
    displayNavigation: editing
      ? getProjectNavigation(draft, "review")
      : navigation,
    editingStep: editing ? navigation.step : null,
    goTo, next, back, reset, editing: editing !== null,
  };
}
