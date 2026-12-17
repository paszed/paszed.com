import {
  projectTypes, projectObjectives, projectCapabilities,
  appearanceIds, colorIds, colorAccentIds, materialIds, timelineIds,
} from "../domain/catalog";
import { projectLimits } from "../domain/limits";
import { isProjectStepComplete } from "../domain/validation";
import { getProjectSteps } from "../domain/transitions";
import type { ProjectDraft, ProjectStepId } from "../domain/types";

export const PROJECT_WORKSPACE_KEY = "paszed:project:workspace:v1";

export interface ProjectWorkspaceState {
  draft: ProjectDraft;
  current: ProjectStepId;
  editing: ProjectDraft | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function includes(values: readonly string[], value: unknown): boolean {
  return typeof value === "string" && values.includes(value);
}

function nullable(values: readonly string[], value: unknown): boolean {
  return value === null || includes(values, value);
}

function selection(values: readonly string[], value: unknown): boolean {
  return Array.isArray(value)
    && value.every((item) => includes(values, item))
    && new Set(value).size === value.length;
}

function text(value: unknown, limit: number): boolean {
  return typeof value === "string" && value.length <= limit;
}

export function isStoredProjectDraft(value: unknown): value is ProjectDraft {
  if (!isRecord(value)) return false;

  const definition = projectTypes.find((type) => type.id === value.projectType);
  const visual = value.visual;

  return nullable(projectTypes.map((type) => type.id), value.projectType)
    && (visual === null || typeof visual === "boolean")
    && (definition?.id === "custom" || visual === (definition?.visual ?? null))
    && selection(projectObjectives, value.objectives)
    && selection(Object.values(projectCapabilities).flat(), value.capabilities)
    && nullable(appearanceIds, value.appearance)
    && nullable(colorIds, value.color)
    && includes(colorAccentIds, value.colorAccent)
    && selection(materialIds, value.materials)
    && nullable(timelineIds, value.timeline)
    && text(value.deadline, projectLimits.deadline)
    && text(value.budget, projectLimits.budget)
    && text(value.notes, projectLimits.notes);
}

function migrateProjectStep(value: unknown): unknown {
  switch (value) {
    case "objectives":
    case "capabilities":
      return "scope";
    case "appearance":
    case "color":
      return "design";
    case "materials":
    case "delivery":
    case "requirements":
      return "details";
    default:
      return value;
  }
}

export function parseProjectWorkspace(raw: string | null): ProjectWorkspaceState | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || !isStoredProjectDraft(value.draft)) return null;
    const draft = value.draft;
    const steps = getProjectSteps(draft);
    const editing = isStoredProjectDraft(value.editing) ? value.editing : null;
    const incomplete = steps.find(
      (step) => step !== "review" && !isProjectStepComplete(step, draft),
    );
    const current = steps.find((step) => step === migrateProjectStep(value.current))
      ?? incomplete
      ?? "review";

    return { draft, current, editing };
  } catch {
    return null;
  }
}
