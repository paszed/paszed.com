"use client";

import { useSyncExternalStore } from "react";
import { hasAnalyticsPreference, isAnalyticsEnabled } from "./analytics-policy";

function subscribe(onChange: () => void) {
  window.addEventListener("paszed:privacy:change", onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener("paszed:privacy:change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getServerSnapshot() {
  return false;
}

export function useAnalyticsConsent() {
  return useSyncExternalStore(subscribe, isAnalyticsEnabled, getServerSnapshot);
}

export function useAnalyticsPreference(): boolean | null {
  return useSyncExternalStore<boolean | null>(
    subscribe,
    hasAnalyticsPreference,
    () => null,
  );
}
