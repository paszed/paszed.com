import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { createProjectDraft } from "../domain/draft";
import {
  PROJECT_HANDOFF_KEY,
  storeProjectHandoff,
} from "../lib/project-handoff";
import { PROJECT_WORKSPACE_KEY } from "../lib/project-workspace-storage";
import { useProjectBuilder } from "./use-project-builder";

afterEach(() => {
  cleanup();
  localStorage.removeItem(PROJECT_WORKSPACE_KEY);
  sessionStorage.removeItem(PROJECT_HANDOFF_KEY);
});

describe("Project Builder reset", () => {
  it("discards the saved workspace and previous contact handoff", () => {
    const { result } = renderHook(() => useProjectBuilder());

    act(() => {
      result.current.patchDraft({ notes: "Previous project requirements" });
    });

    expect(storeProjectHandoff({
      version: 1,
      subject: "Previous project",
      brief: "Previous project requirements",
    })).toBe(true);

    expect(localStorage.getItem(PROJECT_WORKSPACE_KEY)).not.toBeNull();
    expect(sessionStorage.getItem(PROJECT_HANDOFF_KEY)).not.toBeNull();

    act(() => result.current.reset());

    expect(localStorage.getItem(PROJECT_WORKSPACE_KEY)).toBeNull();
    expect(sessionStorage.getItem(PROJECT_HANDOFF_KEY)).toBeNull();
    expect(result.current.draft).toEqual(createProjectDraft());
    expect(result.current.navigation.step).toBe("type");
  });
});
