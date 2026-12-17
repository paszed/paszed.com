export const projectTypes = [
  { id: "landing-page", visual: true },
  { id: "website", visual: true },
  { id: "commerce", visual: true },
  { id: "web-app", visual: true },
  { id: "mobile-app", visual: true },
  { id: "community", visual: true },
  { id: "form", visual: true },
  { id: "calculator", visual: true },
  { id: "automation", visual: false },
  { id: "integration", visual: false },
  { id: "infrastructure", visual: false },
  { id: "custom", visual: null },
] as const;

export const projectObjectives = [
  "establish-presence",
  "present-product",
  "present-service",
  "generate-leads",
  "drive-signups",
  "validate-idea",
  "sell-products",
  "sell-services",
  "manage-content",
  "manage-customers",
  "manage-data",
  "improve-operations",
  "automate-workflows",
  "connect-systems",
  "build-community",
  "measure-performance",
  "modernize-existing",
  "other",
] as const;

export const projectCapabilities = {
  commerce: [
    "product-catalogue",
    "cart-checkout",
    "payments",
    "subscriptions",
    "order-management",
  ],
  operations: [
    "booking-scheduling",
    "crm",
    "workflow-automation",
    "internal-dashboard",
    "reporting",
  ],
  content: [
    "cms",
    "structured-content",
    "content-migration",
    "editorial-workflows",
    "localization",
  ],
  growth: [
    "seo",
    "analytics",
    "lead-generation",
    "conversion-tracking",
    "campaign-infrastructure",
  ],
  community: [
    "authentication",
    "access-control",
    "user-profiles",
    "member-areas",
    "user-interaction",
  ],
  integrations: [
    "third-party-platforms",
    "external-apis",
    "data-synchronization",
    "custom-integrations",
    "webhooks",
  ],
  infrastructure: [
    "database",
    "backend",
    "deployment",
    "monitoring",
    "security-hardening",
    "testing",
  ],
} as const;

export const appearanceIds = [
  "minimal", "bold", "warm", "technical", "playful", "editorial",
] as const;

export const colorIds = [
  "neutral", "monochrome", "warm", "cool", "colorful", "brand",
] as const;

export const colorAccentIds = [
  "primary", "secondary", "tertiary", "quaternary",
] as const;

export const materialIds = [
  "design-file", "website-reference", "brand-assets", "content", "images", "existing-codebase", "nothing",
] as const;

export const timelineIds = [
  "flexible", "within-month", "one-to-three-months", "three-months-plus", "specific-deadline",
] as const;
