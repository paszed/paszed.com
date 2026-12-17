import { describe, expect, it } from "vitest";
import { getProjectBuilder } from "@/content/project-builder";
import { createProjectDraft } from "./draft";
import { getProjectSummary } from "./summary";
import { appearanceIds, colorIds } from "./catalog";

const content = getProjectBuilder("en");

describe("Project summary", () => {
  it("represents unspecified values without visual sections initially", () => {
    const summary = getProjectSummary(createProjectDraft(), content);

    expect(summary.every(entry =>
      entry.value === content.fields.unspecified,
    )).toBe(true);

    expect(summary.some(entry => entry.field === "appearance")).toBe(false);
    expect(summary.some(entry => entry.field === "color")).toBe(false);
  });

  it("represents incomplete visual selections", () => {
    const summary = getProjectSummary({
      ...createProjectDraft(),
      projectType: "website",
      visual: true,
    }, content);

    expect(summary.find(entry => entry.field === "appearance")?.value)
      .toBe(content.fields.unspecified);

    expect(summary.find(entry => entry.field === "color")?.value)
      .toBe(content.fields.unspecified);
  });

  it("includes selections, deadline, budget and trimmed requirements", () => {
    const summary = getProjectSummary({
      ...createProjectDraft(),
      projectType: "website",
      visual: true,
      appearance: appearanceIds[0],
      color: colorIds[0],
      objectives: ["manage-data"],
      materials: ["brand-assets"],
      timeline: "specific-deadline",
      deadline: "2099-12-31",
      budget: "Discuss later",
      notes: "  Project requirements.  ",
    }, content);

    expect(summary.find(entry => entry.field === "appearance")?.value)
      .toBe(content.appearances[appearanceIds[0]]);

    expect(summary.find(entry => entry.field === "color")?.value)
      .toContain(content.colors[colorIds[0]]);

    expect(summary.find(entry => entry.label === content.steps.delivery)?.value)
      .toContain("2099-12-31");

    expect(summary.find(entry => entry.label === content.fields.budget)?.value)
      .toBe("Discuss later");

    expect(summary.find(entry => entry.field === "requirements")?.value)
      .toBe("Project requirements.");
  });
});
