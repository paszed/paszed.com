import { describe, expect, it } from "vitest";
import { createProjectDraft } from "../domain/draft";
import { resolveProjectPreview } from "./resolve-project-preview";

describe("Preview resolution boundaries", () => {
  it("does not produce a preview without a project type", () => {
    expect(resolveProjectPreview({
      ...createProjectDraft(),
      visual: true,
    })).toBeNull();
  });

  it.each(["automation", "integration", "infrastructure"] as const)(
    "rejects visual previews for unsupported project type %s",
    projectType => {
      expect(resolveProjectPreview({
        ...createProjectDraft(),
        projectType,
        visual: true,
      })).toBeNull();
    },
  );

  it("supports visual projects before an appearance is selected", () => {
    const preview = resolveProjectPreview({
      ...createProjectDraft(),
      projectType: "website",
      visual: true,
    });

    expect(preview).toEqual({
      buildType: "website",
      buildFunction: undefined,
      appearance: undefined,
      color: undefined,
      colorAccent: "primary",
    });
  });

  it("uses the first supported objective", () => {
    expect(resolveProjectPreview({
      ...createProjectDraft(),
      projectType: "website",
      visual: true,
      objectives: ["automate-workflows", "generate-leads", "drive-signups"],
    })?.buildFunction).toBe("website-lead-generation");
  });
});
