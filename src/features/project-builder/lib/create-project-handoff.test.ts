import { describe, expect, it } from "vitest";
import { getProjectBuilder } from "@/content/project-builder";
import { createProjectDraft } from "../domain/draft";
import {
  appearanceIds,
  colorIds,
  materialIds,
  projectCapabilities,
} from "../domain/catalog";
import type { ProjectDraft } from "../domain/types";
import { getPreviewAccent } from "../preview/palette/preview-palette";
import { createProjectHandoff } from "./create-project-handoff";

const content = getProjectBuilder("en");

const draft: ProjectDraft = {
  ...createProjectDraft(),
  projectType: "website",
  visual: true,
  objectives: ["manage-data", "improve-operations"],
  capabilities: [
    projectCapabilities.operations[0],
    projectCapabilities.content[0],
  ],
  appearance: appearanceIds[0],
  color: colorIds[0],
  materials: [materialIds[0]],
  timeline: "flexible",
  notes: "First requirement.\nSecond requirement.",
};

describe("createProjectHandoff", () => {
  it("rejects incomplete drafts", () => {
    expect(createProjectHandoff(createProjectDraft(), content)).toBeNull();
  });

  it.each(["en", "de", "hu"] as const)(
    "produces a consistent localized brief in %s",
    locale => {
      const copy = getProjectBuilder(locale);
      const handoff = createProjectHandoff(draft, copy);

      expect(handoff).not.toBeNull();
      expect(handoff?.version).toBe(1);

      expect(handoff?.brief).toContain(
        `${copy.steps.type}: ${copy.types.website}`,
      );

      expect(handoff?.brief).toContain(
        `${copy.steps.objectives}:\n- ${copy.objectives["manage-data"]}`,
      );

      expect(handoff?.brief).toContain(
        `${copy.groups.operations}:\n  - ${copy.capabilities[projectCapabilities.operations[0]]}`,
      );

      expect(handoff?.brief).toContain(
        `${copy.groups.content}:\n  - ${copy.capabilities[projectCapabilities.content[0]]}`,
      );

      expect(handoff?.brief).toContain(
        getPreviewAccent(colorIds[0], draft.colorAccent),
      );

      expect(handoff?.brief).toContain(draft.notes);
      expect(handoff?.brief).not.toMatch(/^\d{2}\. /m);
    },
  );

  it("handles absent optional information", () => {
    const handoff = createProjectHandoff({
      ...draft,
      capabilities: [],
      materials: [],
      notes: "",
      budget: "",
    }, content);

    expect(handoff).not.toBeNull();
    expect(handoff?.brief).toContain(
      `${content.steps.capabilities}: ${content.fields.unspecified}`,
    );
    expect(handoff?.brief).toContain(
      `${content.steps.materials}: ${content.fields.unspecified}`,
    );
  });

  it("omits visual design sections for nonvisual projects", () => {
    const handoff = createProjectHandoff({
      ...createProjectDraft(),
      projectType: "automation",
      visual: false,
      objectives: ["automate-workflows"],
    }, content);

    expect(handoff).not.toBeNull();
    expect(handoff?.brief).not.toContain(`${content.steps.appearance}:`);
    expect(handoff?.brief).not.toContain(`${content.steps.color}:`);
  });
});

describe("Project handoff boundaries", () => {
  it("rejects a selected project with incomplete required choices", () => {
    expect(createProjectHandoff({
      ...draft,
      objectives: [],
    }, content)).toBeNull();
  });

  it("rejects a generated brief with an oversized subject", () => {
    expect(createProjectHandoff(draft, {
      ...content,
      types: {
        ...content.types,
        website: "a".repeat(101),
      },
    })).toBeNull();
  });
});
