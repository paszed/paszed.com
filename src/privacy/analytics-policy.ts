export const ANALYTICS_PREFERENCE_KEY =
  "paszed:privacy:analytics";

export const ANALYTICS_SESSION_KEYS = [
  "paszed:analytics:session",
  "paszed:analytics:started",
  "paszed:analytics:history-index",
] as const;

export function isAnalyticsEnabled(): boolean {
  if (typeof window === "undefined") return false;

  try {
    return (
      window.localStorage.getItem(ANALYTICS_PREFERENCE_KEY) ===
      "enabled"
    );
  } catch {
    return false;
  }
}

export function clearAnalyticsSession(): boolean {
  if (typeof window === "undefined") return false;

  try {
    for (const key of ANALYTICS_SESSION_KEYS) {
      window.sessionStorage.removeItem(key);
    }
    return true;
  } catch {
    return false;
  }
}

export function setAnalyticsEnabled(enabled: boolean): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(
      ANALYTICS_PREFERENCE_KEY,
      enabled ? "enabled" : "disabled",
    );
  } catch {
    return false;
  }

  if (!enabled) clearAnalyticsSession();

  window.dispatchEvent(new Event("paszed:privacy:change"));

  return true;
}


export function hasAnalyticsPreference(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const value = window.localStorage.getItem(ANALYTICS_PREFERENCE_KEY);
    return value === "enabled" || value === "disabled";
  } catch {
    return false;
  }
}

export function hasAnalyticsSessionData(): boolean {
  if (typeof window === "undefined") return false;

  try {
    return ANALYTICS_SESSION_KEYS.some(
      (key) => window.sessionStorage.getItem(key) !== null,
    );
  } catch {
    return false;
  }
}
