import type { ProjectDraft, ProjectTypeId, ProjectObjectiveId } from "../domain/types";
import type { BuildTypeId, BuildFunctionId } from "./specimen/specimen-types";

const specimenTypes = {
  "landing-page": "landing-page",
  website: "website",
  commerce: "commerce",
  "web-app": "web-app",
  "mobile-app": "mobile-app",
  community: "web-app",
  form: "form",
  calculator: "calculator",
  automation: null,
  integration: null,
  infrastructure: null,
  custom: "other",
} as const satisfies Record<ProjectTypeId, BuildTypeId | null>;

const specimenFunctions: Record<BuildTypeId, Partial<Record<ProjectObjectiveId, BuildFunctionId>>> = {
  "landing-page": {
    "present-product": "present-product",
    "present-service": "present-service",
    "generate-leads": "collect-leads",
    "drive-signups": "drive-signups",
    "validate-idea": "validate-idea",
  },
  website: {
    "establish-presence": "business-presence",
    "generate-leads": "website-lead-generation",
    "drive-signups": "website-registration",
    "present-product": "product-service-site",
    "present-service": "product-service-site",
    "sell-products": "product-service-site",
    "sell-services": "product-service-site",
    "manage-content": "information-site",
  },
  commerce: {
    "sell-products": "store-products",
    "sell-services": "store-services",
    "generate-leads": "store-enquiry",
  },
  "mobile-app": {
    "validate-idea": "dashboard",
    "manage-customers": "customer-portal",
    "manage-data": "data-manager",
    "improve-operations": "internal-tool",
    "build-community": "customer-portal",
  },
  "web-app": {
    "manage-customers": "customer-portal",
    "manage-data": "data-manager",
    "improve-operations": "internal-tool",
    "automate-workflows": "tracker-workflow",
    "measure-performance": "dashboard",
    "build-community": "customer-portal",
  },
  form: {
    "generate-leads": "contact-information",
    "drive-signups": "signup",
    "manage-customers": "onboarding",
    "manage-data": "application-information",
  },
  calculator: {
    "measure-performance": "calculate-score",
    "sell-services": "estimate-cost",
    "sell-products": "calculate-total",
  },
  other: {
    "validate-idea": "other-prototype",
    "modernize-existing": "other-existing",
    other: "other-describe",
  },
};

export function resolveProjectPreview(draft: ProjectDraft) {
  if (!draft.projectType || draft.visual !== true) return null;

  const buildType = specimenTypes[draft.projectType];
  if (!buildType) return null;

  const functions = specimenFunctions[buildType];
  const buildFunction = draft.objectives
    .map((objective) => functions[objective])
    .find((value) => value !== undefined);

  return {
    buildType,
    buildFunction,
    appearance: draft.appearance ?? undefined,
    color: draft.color ?? undefined,
    colorAccent: draft.colorAccent,
  };
}
