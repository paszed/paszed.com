export const enCookiePreferences = {
  trigger: "Privacy preferences",
  title: "Privacy preferences",
  description: "Manage optional analytics and browser data used by paszed.com.",
  closeLabel: "Close privacy preferences",
  status: {
    saved: "Privacy preferences saved.",
    cleared: "Analytics session data cleared.",
    error: "Unable to save privacy preferences.",
  },
  manage: {
    title: "Manage preferences",
    description: "Review each category and choose which optional processing to allow.",
  },
  essential: {
    title: "Strictly necessary",
    status: "Always active",
    description: "Used for essential website functionality and remembering your preferences.",
  },
  analytics: {
    title: "Website analytics",
    switchLabel: "Allow optional website analytics",
    description: "Optional usage measurement may include page views, navigation events, and browser context. Collection only takes place when optional browser analytics are enabled.",
  },
  storage: {
    title: "Browser data",
    action: "Manage",
    description: "paszed.com stores privacy preferences in localStorage and may use sessionStorage for analytics session data. Language and appearance preferences are managed separately.",
    sessionTitle: "Analytics session data",
    sessionPresent: "Stored in this browser session",
    sessionAbsent: "No analytics session data found",
    clear: "Clear",
  },
  notice: "Essential browser storage remains available. Optional browser analytics are disabled by default.",
  privacyPolicy: "Privacy Policy",
  reject: "Reject optional",
  save: "Save choices",
} as const;
