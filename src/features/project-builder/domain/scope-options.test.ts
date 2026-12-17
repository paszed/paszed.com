import { describe, expect, it } from "vitest";
import { projectTypes } from "./catalog";
import { createProjectDraft } from "./draft";
import { selectProjectType } from "./transitions";
import {
  getProjectScope,
  getProjectTypeOptions,
  withSelected,
} from "./scope-options";

describe("Project scope options", () => {
  it("offers seven primary project types", () => {
    expect(getProjectTypeOptions(createProjectDraft()).map(({ id }) => id))
      .toEqual([
        "landing-page",
        "website",
        "commerce",
        "web-app",
        "mobile-app",
        "automation",
        "custom",
      ]);
  });

  it("preserves an existing legacy project type", () => {
    const draft = selectProjectType(createProjectDraft(), "integration");

    expect(getProjectTypeOptions(draft).map(({ id }) => id))
      .toContain("integration");
  });

  it.each(projectTypes)("provides relevant, unique options for $id", ({ id }) => {
    const scope = getProjectScope(
      selectProjectType(createProjectDraft(), id),
    );

    expect(scope.objectives.length).toBeGreaterThan(0);
    expect(scope.capabilities.length).toBeGreaterThan(0);
    expect(new Set(scope.objectives).size).toBe(scope.objectives.length);
    expect(new Set(scope.capabilities).size).toBe(scope.capabilities.length);
  });

  it("provides a default scope before a project type is selected", () => {
    expect(getProjectScope(createProjectDraft())).toEqual(
      getProjectScope(selectProjectType(createProjectDraft(), "custom")),
    );
  });

  it("retains existing selections outside the current scope", () => {
    const draft = {
      ...selectProjectType(createProjectDraft(), "website"),
      objectives: ["automate-workflows", "generate-leads"] as const,
      capabilities: ["seo", "cms"] as const,
    };

    const scope = getProjectScope({
      ...draft,
      objectives: [...draft.objectives],
      capabilities: [...draft.capabilities],
    });

    expect(scope.objectives).toContain("automate-workflows");
    expect(scope.capabilities).toContain("seo");
    expect(scope.objectives.filter((id) => id === "generate-leads")).toHaveLength(1);
    expect(scope.capabilities.filter((id) => id === "cms")).toHaveLength(1);
  });

  it("deduplicates options while preserving their order", () => {
    expect(withSelected(["a", "b"], ["b", "c"])).toEqual(["a", "b", "c"]);
  });
});
