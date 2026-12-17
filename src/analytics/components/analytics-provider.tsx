"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAnalyticsConsent } from "@/privacy/use-analytics-consent";
import { isAnalyticsEnabled, clearAnalyticsSession } from "@/privacy/analytics-policy";

type AnalyticsLifecycle = typeof import("@/analytics/collection/lifecycle");

export interface AnalyticsProviderProps {
  loadLifecycle?: () => Promise<AnalyticsLifecycle>;
}

function loadAnalyticsLifecycle(): Promise<AnalyticsLifecycle> {
  return import("@/analytics/collection/lifecycle");
}

async function safelyLoadLifecycle(
  load: () => Promise<AnalyticsLifecycle>,
): Promise<AnalyticsLifecycle> {
  return load();
}

export function AnalyticsProvider({
  loadLifecycle = loadAnalyticsLifecycle,
}: AnalyticsProviderProps) {
  const pathname = usePathname();
  const enabled = useAnalyticsConsent();
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      previousPathname.current = null;
      clearAnalyticsSession();
      return;
    }

    let active = true;
    let cleanup: (() => void) | undefined;

    void safelyLoadLifecycle(loadLifecycle).then(({ startGlobalAnalytics }) => {
      if (!active || !isAnalyticsEnabled()) return;
      cleanup = startGlobalAnalytics();
    }).catch(() => undefined);

    return () => {
      active = false;
      try {
        cleanup?.();
      } catch {
        // Optional analytics cleanup must not interrupt the website.
      }
    };
  }, [enabled, loadLifecycle]);

  useEffect(() => {
    if (!enabled || !pathname) return;

    let active = true;
    let cleanup: (() => void) | undefined;

    void safelyLoadLifecycle(loadLifecycle).then(
      ({ recordRouteAnalytics, startRouteAnalytics }) => {
        if (!active || !isAnalyticsEnabled()) return;

        if (previousPathname.current !== pathname) {
          recordRouteAnalytics(pathname, previousPathname.current);
          previousPathname.current = pathname;
        }

        cleanup = startRouteAnalytics(pathname);
      },
    ).catch(() => undefined);

    return () => {
      active = false;
      try {
        cleanup?.();
      } catch {
        // Optional analytics cleanup must not interrupt the website.
      }
    };
  }, [enabled, loadLifecycle, pathname]);

  return null;
}

