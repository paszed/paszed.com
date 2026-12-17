import type { Locale } from "@/i18n";
import { useCallback, useState } from "react";
import { getCookiePreferences } from "@/content/cookie-preferences";
import {
  clearAnalyticsSession,
  hasAnalyticsSessionData,
  isAnalyticsEnabled,
  setAnalyticsEnabled,
} from "@/privacy/analytics-policy";

import type { Section, Status } from "./types";

export function useCookiePreferences(locale: Locale) {
  const content = getCookiePreferences(locale);

  const [open, setOpen] = useState(false);

  const [analytics, setAnalytics] = useState(false);

  const [initialAnalytics, setInitialAnalytics] = useState(false);

  const [hasSessionData, setHasSessionData] = useState(false);

  const [expanded, setExpanded] = useState<ReadonlySet<Section>>(new Set());

  const [status, setStatus] = useState<Status>(
    "idle",
  );

  const dirty = analytics !== initialAnalytics;

  const refresh = useCallback(() => {
    const enabled = isAnalyticsEnabled();
    setAnalytics(enabled);
    setInitialAnalytics(enabled);
    setHasSessionData(hasAnalyticsSessionData());
    setExpanded(new Set());
    setStatus("idle");
  }, []);

  function save(enabled: boolean) {
    if (!setAnalyticsEnabled(enabled)) {
      setStatus("error");
      return;
    }

    setAnalytics(enabled);
    setInitialAnalytics(enabled);
    setHasSessionData(hasAnalyticsSessionData());
    setStatus("saved");
    setOpen(false);
  }

  function clearSession() {
    const cleared = clearAnalyticsSession();
    setHasSessionData(hasAnalyticsSessionData());
    setStatus(cleared ? "cleared" : "error");
  }

  function toggleSection(section: Section) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(section)) next.delete(section);
      else next.add(section);
      return next;
    });
  }

  const row =
    "flex w-full items-center justify-between gap-4 py-4 text-left text-fg-secondary transition-colors duration-200 hover:text-fg focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none";

  return {
    content,
    open,
    setOpen,
    analytics,
    setAnalytics,
    initialAnalytics,
    hasSessionData,
    expanded,
    status,
    setStatus,
    dirty,
    refresh,
    save,
    clearSession,
    toggleSection,
    row,
  };
}
