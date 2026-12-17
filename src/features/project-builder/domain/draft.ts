import type { ProjectDraft } from "./types";

export function createProjectDraft(): ProjectDraft {
  return {
    projectType: null,
    objectives: [],
    capabilities: [],
    visual: null,
    appearance: null,
    color: null,
    colorAccent: "primary",
    materials: [],
    timeline: null,
    deadline: "",
    budget: "",
    notes: "",
  };
}
