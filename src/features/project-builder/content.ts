import type {
  ProjectTypeId,
  ProjectObjectiveId,
  ProjectCapabilityId,
  CapabilityGroupId,
  AppearanceId,
  ColorId,
  ColorAccentId,
  MaterialId,
  TimelineId,
  ProjectStepId,
} from "./domain/types";

export interface ProjectBuilderContent {
  title: string;
  description: string;
  steps: Record<ProjectStepId, string>;
  types: Record<ProjectTypeId, string>;
  typeDescriptions: Record<ProjectTypeId, string>;
  objectives: Record<ProjectObjectiveId, string>;
  capabilities: Record<ProjectCapabilityId, string>;
  groups: Record<CapabilityGroupId, string>;
  appearances: Record<AppearanceId, string>;
  colors: Record<ColorId, string>;
  accents: Record<ColorAccentId, string>;
  materials: Record<MaterialId, string>;
  timelines: Record<TimelineId, string>;
  preview: {
    title: string;
    empty: string;
    disclaimer: string;
  };
  handoff: {
    failed: string;
    manual: string;
    attached: string;
    remove: string;
    copyFallback: string;
  };
  actions: {
    back: string;
    next: string;
    contact: string;
    reset: string;
    save: string;
    cancel: string;
    confirmReset: string;
  };
  fields: {
    visual: string;
    yes: string;
    no: string;
    budget: string;
    deadline: string;
    notes: string;
    optional: string;
    unspecified: string;
  };
}
