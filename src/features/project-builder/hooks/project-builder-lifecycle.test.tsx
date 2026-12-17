import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { useProjectBuilder } from "./use-project-builder";
import { createProjectDraft } from "../domain/draft";
import { appearanceIds, colorIds } from "../domain/catalog";
import { selectProjectType } from "../domain/transitions";
import { writeWorkspace } from "../lib/project-workspace-store";
import type { ProjectDraft } from "../domain/types";

beforeEach(() => {
  writeWorkspace(null);
});

afterEach(() => {
  cleanup();
  writeWorkspace(null);
});

const completeVisualDraft: ProjectDraft = {
  ...createProjectDraft(),
  projectType: "website",
  visual: true,
  objectives: ["manage-data"],
  appearance: appearanceIds[0],
  color: colorIds[0],
};

const completeNonvisualDraft: ProjectDraft = {
  ...createProjectDraft(),
  projectType: "automation",
  visual: false,
  objectives: ["automate-workflows"],
};

function seedReview(draft: ProjectDraft) {
  writeWorkspace({
    draft,
    current: "review",
    editing: null,
  });
}

describe("Project builder lifecycle", () => {
  it("prevents skipping required steps", () => {
    const { result } = renderHook(useProjectBuilder);

    expect(result.current.navigation.step).toBe("type");
    expect(result.current.navigation.canContinue).toBe(false);

    act(() => result.current.next());
    act(() => result.current.back());
    act(() => result.current.goTo("review"));

    expect(result.current.navigation.step).toBe("type");
  });

  it("completes a visual project in the intended order", () => {
    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.updateDraft(
      draft => selectProjectType(draft, "website"),
    ));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("objectives");

    act(() => result.current.patchDraft({
      objectives: ["manage-data"],
    }));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("capabilities");

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("appearance");

    act(() => result.current.patchDraft({
      appearance: appearanceIds[0],
    }));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("color");

    act(() => result.current.patchDraft({
      color: colorIds[0],
    }));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("materials");

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("delivery");

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("requirements");

    act(() => result.current.patchDraft({
      notes: "Additional project requirements.",
    }));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("review");
    expect(result.current.navigation.progress).toBe(100);
    expect(result.current.navigation.next).toBeNull();

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("review");
  });

  it("skips visual steps for a nonvisual project", () => {
    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.updateDraft(
      draft => selectProjectType(draft, "automation"),
    ));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("objectives");

    act(() => result.current.patchDraft({
      objectives: ["automate-workflows"],
    }));

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("capabilities");

    act(() => result.current.next());
    expect(result.current.navigation.step).toBe("materials");

    act(() => result.current.goTo("appearance"));
    expect(result.current.navigation.step).toBe("materials");

    act(() => result.current.back());
    expect(result.current.navigation.step).toBe("capabilities");
  });

  it("restores the current step and choices after remounting", () => {
    const first = renderHook(useProjectBuilder);

    act(() => first.result.current.updateDraft(
      draft => selectProjectType(draft, "website"),
    ));

    act(() => first.result.current.next());

    act(() => first.result.current.patchDraft({
      objectives: ["manage-data"],
      notes: "Keep my work.",
    }));

    act(() => first.result.current.next());

    first.unmount();

    const second = renderHook(useProjectBuilder);

    expect(second.result.current.navigation.step).toBe("capabilities");
    expect(second.result.current.draft.projectType).toBe("website");
    expect(second.result.current.draft.objectives).toEqual(["manage-data"]);
    expect(second.result.current.draft.notes).toBe("Keep my work.");
  });

  it("saves review edits without restarting the workflow", () => {
    seedReview(completeVisualDraft);

    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.goTo("color"));

    expect(result.current.editing).toBe(true);
    expect(result.current.editingStep).toBe("color");
    expect(result.current.displayNavigation.step).toBe("review");

    act(() => result.current.patchDraft({
      color: colorIds[1],
    }));

    act(() => result.current.next());

    expect(result.current.navigation.step).toBe("review");
    expect(result.current.editing).toBe(false);
    expect(result.current.editingStep).toBeNull();
    expect(result.current.draft.color).toBe(colorIds[1]);
  });

  it("cancels a review edit and restores the original values", () => {
    seedReview(completeVisualDraft);

    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.goTo("color"));

    act(() => result.current.patchDraft({
      color: colorIds[1],
    }));

    act(() => result.current.back());

    expect(result.current.navigation.step).toBe("review");
    expect(result.current.editing).toBe(false);
    expect(result.current.draft).toEqual(completeVisualDraft);
  });

  it("resolves newly required design choices before returning to review", () => {
    seedReview(completeNonvisualDraft);

    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.goTo("type"));

    act(() => result.current.updateDraft(
      draft => selectProjectType(draft, "website"),
    ));

    act(() => result.current.next());

    expect(result.current.editing).toBe(true);
    expect(result.current.editingStep).toBe("appearance");
    expect(result.current.displayNavigation.step).toBe("review");

    act(() => result.current.patchDraft({
      appearance: appearanceIds[0],
    }));

    act(() => result.current.next());
    expect(result.current.editingStep).toBe("color");

    act(() => result.current.patchDraft({
      color: colorIds[0],
    }));

    act(() => result.current.next());

    expect(result.current.navigation.step).toBe("review");
    expect(result.current.editing).toBe(false);
    expect(result.current.draft.projectType).toBe("website");
    expect(result.current.draft.objectives).toEqual(["automate-workflows"]);
  });

  it("retains an in-progress review edit after remounting", () => {
    seedReview(completeVisualDraft);

    const first = renderHook(useProjectBuilder);

    act(() => first.result.current.goTo("requirements"));

    act(() => first.result.current.patchDraft({
      notes: "Unsaved change",
    }));

    first.unmount();

    const second = renderHook(useProjectBuilder);

    expect(second.result.current.editing).toBe(true);
    expect(second.result.current.editingStep).toBe("requirements");
    expect(second.result.current.draft.notes).toBe("Unsaved change");

    act(() => second.result.current.back());

    expect(second.result.current.draft).toEqual(completeVisualDraft);
    expect(second.result.current.navigation.step).toBe("review");
  });

  it("resets the entire workspace explicitly", () => {
    seedReview(completeVisualDraft);

    const { result } = renderHook(useProjectBuilder);

    act(() => result.current.reset());

    expect(result.current.draft).toEqual(createProjectDraft());
    expect(result.current.navigation.step).toBe("type");
    expect(result.current.editing).toBe(false);
  });
});
