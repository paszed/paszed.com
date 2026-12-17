import { describe, expect, it } from "vitest";
import { appearanceIds, colorIds, projectTypes } from "./catalog";
import { createProjectDraft } from "./draft";
import { canVisitProjectStep, getProjectNavigation } from "./navigation";
import {
  getProjectSteps,
  selectProjectType,
  selectVisualDirection,
  toggleProjectMaterial,
  toggleSelection,
} from "./transitions";
import type { ProjectDraft, ProjectTypeId } from "./types";

describe("Project transitions", () => {
  it.each(projectTypes)("applies the visual direction for $id", definition => {
    const updated = selectProjectType(createProjectDraft(), definition.id);

    expect(updated.projectType).toBe(definition.id);
    expect(updated.visual).toBe(definition.visual);
  });

  it("preserves the draft when selecting the current type", () => {
    const draft = selectProjectType(createProjectDraft(), "website");

    expect(selectProjectType(draft, "website")).toBe(draft);
  });

  it("ignores an unknown project type", () => {
    const draft = createProjectDraft();

    expect(selectProjectType(draft, "unknown" as ProjectTypeId)).toBe(draft);
  });

  it("clears incompatible visual information without removing requirements", () => {
    const draft: ProjectDraft = {
      ...createProjectDraft(),
      projectType: "website",
      visual: true,
      appearance: appearanceIds[0],
      color: colorIds[0],
      objectives: ["manage-data"],
      notes: "Keep these requirements.",
    };

    const updated = selectProjectType(draft, "automation");

    expect(updated.visual).toBe(false);
    expect(updated.appearance).toBeNull();
    expect(updated.color).toBeNull();
    expect(updated.colorAccent).toBe("primary");
    expect(updated.objectives).toEqual(draft.objectives);
    expect(updated.notes).toBe(draft.notes);
  });

  it("allows explicit visual choices only for custom projects", () => {
    const website = selectProjectType(createProjectDraft(), "website");

    expect(selectVisualDirection(website, false)).toBe(website);

    const custom = selectProjectType(createProjectDraft(), "custom");

    expect(selectVisualDirection(custom, true).visual).toBe(true);
    expect(selectVisualDirection(custom, false).visual).toBe(false);
  });

  it("preserves or clears custom visual selections appropriately", () => {
    const draft: ProjectDraft = {
      ...createProjectDraft(),
      projectType: "custom",
      visual: true,
      appearance: appearanceIds[0],
      color: colorIds[0],
    };

    expect(selectVisualDirection(draft, true).appearance).toBe(draft.appearance);

    const nonvisual = selectVisualDirection(draft, false);

    expect(nonvisual.appearance).toBeNull();
    expect(nonvisual.color).toBeNull();
    expect(nonvisual.colorAccent).toBe("primary");
  });

  it("toggles selections without mutating the original array", () => {
    const selected = ["one", "two"];

    expect(toggleSelection(selected, "one")).toEqual(["two"]);
    expect(toggleSelection(selected, "three")).toEqual(["one", "two", "three"]);
    expect(selected).toEqual(["one", "two"]);
  });

  it("enforces the exclusive nothing materials selection", () => {
    let draft = createProjectDraft();

    draft = toggleProjectMaterial(draft, "design-file");
    draft = toggleProjectMaterial(draft, "brand-assets");

    expect(draft.materials).toEqual(["design-file", "brand-assets"]);

    draft = toggleProjectMaterial(draft, "nothing");
    expect(draft.materials).toEqual(["nothing"]);

    draft = toggleProjectMaterial(draft, "brand-assets");
    expect(draft.materials).toEqual(["brand-assets"]);

    draft = toggleProjectMaterial(draft, "brand-assets");
    expect(draft.materials).toEqual([]);

    draft = toggleProjectMaterial(draft, "nothing");
    draft = toggleProjectMaterial(draft, "nothing");
    expect(draft.materials).toEqual([]);
  });
});

describe("Project navigation", () => {
  it("starts at the first valid step for an unavailable route", () => {
    const draft = selectProjectType(createProjectDraft(), "automation");
    const navigation = getProjectNavigation(draft, "appearance");

    expect(navigation.step).toBe("type");
    expect(navigation.previous).toBeNull();
    expect(navigation.position).toBe(0);
    expect(canVisitProjectStep(draft, "appearance")).toBe(false);
  });

  it("does not allow incomplete required steps to be skipped", () => {
    const draft = createProjectDraft();

    expect(canVisitProjectStep(draft, "type")).toBe(true);
    expect(canVisitProjectStep(draft, "objectives")).toBe(false);
    expect(canVisitProjectStep(draft, "review")).toBe(false);
  });

  it("constructs distinct visual and nonvisual workflows", () => {
    const visual = getProjectSteps(
      selectProjectType(createProjectDraft(), "website"),
    );

    const nonvisual = getProjectSteps(
      selectProjectType(createProjectDraft(), "automation"),
    );

    expect(visual).toContain("appearance");
    expect(visual).toContain("color");
    expect(nonvisual).not.toContain("appearance");
    expect(nonvisual).not.toContain("color");
    expect(visual.length).toBe(nonvisual.length + 2);
    expect(visual.at(-1)).toBe("review");
    expect(nonvisual.at(-1)).toBe("review");
  });
});
