import { projectTypes } from "./catalog";
import type {
  ProjectCapabilityId,
  ProjectDraft,
  ProjectObjectiveId,
  ProjectTypeId,
} from "./types";

interface ScopeOptions {
  objectives: readonly ProjectObjectiveId[];
  capabilities: readonly ProjectCapabilityId[];
}

const primaryTypes: readonly ProjectTypeId[] = [
  "landing-page",
  "website",
  "commerce",
  "web-app",
  "mobile-app",
  "automation",
  "custom",
];

const website: ScopeOptions = {
  objectives: [
    "establish-presence", "present-service", "present-product",
    "generate-leads", "manage-content", "other",
  ],
  capabilities: [
    "cms", "localization", "booking-scheduling",
    "lead-generation", "payments", "authentication",
  ],
};

const application: ScopeOptions = {
  objectives: [
    "validate-idea", "manage-customers", "manage-data",
    "improve-operations", "build-community", "other",
  ],
  capabilities: [
    "authentication", "access-control", "user-profiles",
    "payments", "subscriptions", "internal-dashboard",
    "external-apis", "reporting",
  ],
};

const automation: ScopeOptions = {
  objectives: [
    "automate-workflows", "connect-systems",
    "improve-operations", "modernize-existing", "other",
  ],
  capabilities: [
    "workflow-automation", "data-synchronization",
    "third-party-platforms", "external-apis",
    "reporting", "monitoring",
  ],
};

const scopes: Record<ProjectTypeId, ScopeOptions> = {
  "landing-page": {
    objectives: [
      "present-product", "present-service", "generate-leads",
      "drive-signups", "validate-idea", "other",
    ],
    capabilities: [
      "lead-generation", "localization", "booking-scheduling",
      "conversion-tracking", "cms", "external-apis",
    ],
  },
  website,
  commerce: {
    objectives: [
      "sell-products", "sell-services", "generate-leads", "other",
    ],
    capabilities: [
      "product-catalogue", "cart-checkout", "payments",
      "subscriptions", "order-management", "authentication",
      "localization",
    ],
  },
  "web-app": application,
  "mobile-app": application,
  community: application,
  form: {
    objectives: ["generate-leads", "drive-signups", "manage-data", "other"],
    capabilities: ["authentication", "external-apis", "payments", "workflow-automation"],
  },
  calculator: {
    objectives: ["measure-performance", "sell-services", "sell-products", "other"],
    capabilities: ["external-apis", "reporting", "lead-generation"],
  },
  automation,
  integration: automation,
  infrastructure: automation,
  custom: {
    objectives: [
      "validate-idea", "modernize-existing",
      "improve-operations", "other",
    ],
    capabilities: [
      "authentication", "payments", "cms",
      "workflow-automation", "external-apis", "reporting",
    ],
  },
};

export function withSelected<T extends string>(
  options: readonly T[],
  selected: readonly T[],
): T[] {
  return [...new Set([...options, ...selected])];
}

export function getProjectTypeOptions(draft: ProjectDraft) {
  return projectTypes.filter(({ id }) =>
    primaryTypes.includes(id) || id === draft.projectType,
  );
}

export function getProjectScope(draft: ProjectDraft): ScopeOptions {
  const relevant = scopes[draft.projectType ?? "custom"];

  return {
    objectives: withSelected(relevant.objectives, draft.objectives),
    capabilities: withSelected(relevant.capabilities, draft.capabilities),
  };
}
