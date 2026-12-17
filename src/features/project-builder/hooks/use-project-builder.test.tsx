import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useProjectBuilder } from "./use-project-builder";
import { selectProjectType } from "../domain/transitions";
import { PROJECT_WORKSPACE_KEY } from "../lib/project-workspace-storage";

describe("persistent project workspace", () => {
  beforeEach(() => localStorage.removeItem(PROJECT_WORKSPACE_KEY));
  afterEach(() => localStorage.removeItem(PROJECT_WORKSPACE_KEY));

  it("restores the draft and active step after remounting", () => {
    const first = renderHook(() => useProjectBuilder());

    act(() => first.result.current.updateDraft(
      (draft) => selectProjectType(draft, "website"),
    ));
    act(() => first.result.current.next());
    act(() => first.result.current.patchDraft({
      objectives: ["generate-leads"],
      budget: "5000 EUR",
      notes: "Existing website redesign",
    }));
    act(() => first.result.current.next());

    const expected = first.result.current.draft;
    expect(first.result.current.navigation.step).toBe("capabilities");
    expect(localStorage.getItem(PROJECT_WORKSPACE_KEY)).not.toBeNull();
    first.unmount();

    const restored = renderHook(() => useProjectBuilder());
    expect(restored.result.current.draft).toEqual(expected);
    expect(restored.result.current.navigation.step).toBe("capabilities");
    restored.unmount();
  });

  it("clears the workspace only when explicitly reset", () => {
    const { result } = renderHook(() => useProjectBuilder());
    act(() => result.current.patchDraft({ notes: "Keep this" }));
    expect(result.current.draft.notes).toBe("Keep this");
    act(() => result.current.reset());
    expect(result.current.draft.notes).toBe("");
    expect(localStorage.getItem(PROJECT_WORKSPACE_KEY)).toBeNull();
  });
});
