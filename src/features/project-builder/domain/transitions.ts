import { projectTypes } from "./catalog";
import type { ProjectDraft, ProjectTypeId, ProjectStepId } from "./types";

export function selectProjectType(
  draft: ProjectDraft,
  projectType: ProjectTypeId,
): ProjectDraft {
  const definition = projectTypes.find((type) => type.id === projectType);

  if (!definition || draft.projectType === projectType) return draft;

  return {
    ...draft,
    projectType,
    visual: definition.visual,
    appearance: definition.visual === false ? null : draft.appearance,
    color: definition.visual === false ? null : draft.color,
    colorAccent: definition.visual === false ? "primary" : draft.colorAccent,
  };
}

export function selectVisualDirection(
  draft: ProjectDraft,
  visual: boolean,
): ProjectDraft {
  if (draft.projectType !== "custom") return draft;

  return {
    ...draft,
    visual,
    appearance: visual ? draft.appearance : null,
    color: visual ? draft.color : null,
    colorAccent: visual ? draft.colorAccent : "primary",
  };
}

export function toggleSelection<T extends string>(
  selected: readonly T[],
  value: T,
): T[] {
  return selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value];
}

export function getProjectSteps(draft: ProjectDraft): ProjectStepId[] {
  return [
    "type",
    "objectives",
    "capabilities",
    ...(draft.visual === true
      ? (["appearance", "color"] as const)
      : []),
    "materials",
    "delivery",
    "requirements",
    "review",
  ];
}

export function toggleProjectMaterial(
  draft: ProjectDraft,
  material: ProjectDraft["materials"][number],
): ProjectDraft {
  const materials = toggleSelection(draft.materials, material);

  return {
    ...draft,
    materials: material === "nothing"
      ? materials.filter((item) => item === "nothing")
      : materials.filter((item) => item !== "nothing"),
  };
}
