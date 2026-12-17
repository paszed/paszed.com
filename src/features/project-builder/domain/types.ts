import type {
  projectTypes,
  projectObjectives,
  projectCapabilities,
  appearanceIds,
  colorIds,
  colorAccentIds,
  materialIds,
  timelineIds,
} from "./catalog";

export type ProjectTypeId = (typeof projectTypes)[number]["id"];
export type ProjectObjectiveId = (typeof projectObjectives)[number];
export type CapabilityGroupId = keyof typeof projectCapabilities;
export type ProjectCapabilityId = (typeof projectCapabilities)[CapabilityGroupId][number];
export type AppearanceId = (typeof appearanceIds)[number];
export type ColorId = (typeof colorIds)[number];
export type ColorAccentId = (typeof colorAccentIds)[number];
export type MaterialId = (typeof materialIds)[number];
export type TimelineId = (typeof timelineIds)[number];

export interface ProjectDraft {
  projectType: ProjectTypeId | null;
  objectives: ProjectObjectiveId[];
  capabilities: ProjectCapabilityId[];
  visual: boolean | null;
  appearance: AppearanceId | null;
  color: ColorId | null;
  colorAccent: ColorAccentId;
  materials: MaterialId[];
  timeline: TimelineId | null;
  deadline: string;
  budget: string;
  notes: string;
}

export type ProjectStepId =
  | "type"
  | "objectives"
  | "capabilities"
  | "appearance"
  | "color"
  | "materials"
  | "delivery"
  | "requirements"
  | "review";
