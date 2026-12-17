import { track } from "../core/client";
import { startClickTracking } from "./clicks";
import { startCtaExposureTracking } from "./cta-exposure";
import { startDwellTracking } from "./dwell";
import { startDiscoveryTracking } from "./discovery-observer";
import { startExitTracking } from "./exit";
import { startHeartbeat } from "./heartbeat";
import { startNavigationTracking } from "./navigation";
import { startScrollTracking } from "./scrolling";
import { startSession } from "./session";
import { startVisibilityTracking } from "./visibility";

type Cleanup = () => void;

function startTrackers(starters: readonly (() => Cleanup)[]): Cleanup {
  const cleanups: Cleanup[] = [];

  for (const start of starters) {
    try {
      cleanups.push(start());
    } catch {
      // Optional trackers must remain isolated.
    }
  }

  return () => {
    for (const cleanup of cleanups.reverse()) {
      try {
        cleanup();
      } catch {
        // Continue cleaning up the remaining trackers.
      }
    }
    cleanups.length = 0;
  };
}

export function startGlobalAnalytics(): Cleanup {
  return startTrackers([
    startClickTracking,
    startExitTracking,
    startNavigationTracking,
    startVisibilityTracking,
  ]);
}

export function recordRouteAnalytics(
  pathname: string,
  previousPath: string | null,
): void {
  if (!previousPath) {
    startSession(pathname);
  } else if (previousPath !== pathname) {
    void track({
      type: "route_transition",
      path: pathname,
      previousPath,
    });
  }

  void track({
    type: "page_view",
    path: pathname,
    ...(previousPath ? { previousPath } : {}),
  });
}

export function startRouteAnalytics(pathname: string): Cleanup {
  return startTrackers([
    () => startHeartbeat(pathname),
    () => startCtaExposureTracking(pathname),
    startDwellTracking,
    startDiscoveryTracking,
    startScrollTracking,
  ]);
}
