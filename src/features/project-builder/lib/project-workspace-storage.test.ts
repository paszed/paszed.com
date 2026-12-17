import { describe, expect, it } from "vitest";
import { createProjectDraft } from "../domain/draft";
import { projectLimits } from "../domain/limits";
import {
  isStoredProjectDraft,
  parseProjectWorkspace,
} from "./project-workspace-storage";

const draft = createProjectDraft();

const completed = {
  ...draft,
  projectType: "automation",
  visual: false,
  objectives: ["automate-workflows"],
};

describe("Stored project drafts", () => {
  it.each([
    null,
    undefined,
    [],
    {},
    "invalid",
    { ...draft, projectType: "unknown" },
    { ...draft, visual: "yes" },
    { ...draft, projectType: "website", visual: false },
    { ...draft, objectives: null },
    { ...draft, objectives: [123] },
    { ...draft, objectives: ["unknown"] },
    { ...draft, objectives: ["manage-data", "manage-data"] },
    { ...draft, capabilities: ["unknown"] },
    { ...draft, appearance: "unknown" },
    { ...draft, color: "unknown" },
    { ...draft, colorAccent: "unknown" },
    { ...draft, materials: ["unknown"] },
    { ...draft, timeline: "unknown" },
    { ...draft, deadline: 123 },
    { ...draft, deadline: "a".repeat(projectLimits.deadline + 1) },
    { ...draft, budget: "a".repeat(projectLimits.budget + 1) },
    { ...draft, notes: "a".repeat(projectLimits.notes + 1) },
  ])("rejects malformed or inconsistent drafts", value => {
    expect(isStoredProjectDraft(value)).toBe(false);
  });

  it.each([null, true, false])(
    "allows custom visual direction %s",
    visual => {
      expect(isStoredProjectDraft({
        ...draft,
        projectType: "custom",
        visual,
      })).toBe(true);
    },
  );

  it("accepts a completed nonvisual configuration", () => {
    expect(isStoredProjectDraft(completed)).toBe(true);
  });
});

describe("Stored project workspace parsing", () => {
  it.each([null, "", "invalid JSON", "null", "{}", "[]"])(
    "rejects invalid persisted workspaces",
    value => {
      expect(parseProjectWorkspace(value)).toBeNull();
    },
  );

  it("restores a valid step and editing snapshot", () => {
    const value = {
      draft: completed,
      current: "requirements",
      editing: completed,
    };

    expect(parseProjectWorkspace(JSON.stringify(value))).toEqual({ ...value, current: "details" });
  });

  it("recovers an unavailable step to the earliest incomplete step", () => {
    expect(parseProjectWorkspace(JSON.stringify({
      draft,
      current: "appearance",
      editing: {},
    }))).toEqual({
      draft,
      current: "type",
      editing: null,
    });
  });

  it("recovers a completed workspace to the review", () => {
    expect(parseProjectWorkspace(JSON.stringify({
      draft: completed,
      current: "appearance",
    }))).toEqual({
      draft: completed,
      current: "review",
      editing: null,
    });
  });
});


describe("Legacy project step migration", () => {
  const visual = {
    ...createProjectDraft(),
    projectType: "website",
    visual: true,
    objectives: ["generate-leads"],
  };

  it.each([
    ["objectives", "scope"],
    ["capabilities", "scope"],
    ["appearance", "design"],
    ["color", "design"],
    ["materials", "details"],
    ["delivery", "details"],
    ["requirements", "details"],
    ["type", "type"],
    ["scope", "scope"],
    ["design", "design"],
    ["details", "details"],
    ["review", "review"],
  ])("migrates %s to %s without losing project data", (current, expected) => {
    expect(parseProjectWorkspace(JSON.stringify({
      draft: visual,
      current,
      editing: null,
    }))).toEqual({
      draft: visual,
      current: expected,
      editing: null,
    });
  });
});
