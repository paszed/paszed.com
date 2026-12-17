import { isAnalyticsEnabled } from "@/privacy/analytics-policy";
import type { TrackEventInput } from "../events";
import { getBrowserContext } from "../context/browser";
import { getSessionId } from "../session";

export function createEventPayload(event: TrackEventInput) {
  const sessionId = getSessionId();

  if (!sessionId) return null;

  return {
    id: crypto.randomUUID(),
    sessionId,
    source: "browser" as const,
    timestamp: new Date().toISOString(),
    ...event,
    context: {
      ...getBrowserContext(),
      ...event.context,
    },
  };
}

export function sendEventBeacon(event: TrackEventInput): boolean {
  try {
    if (!isAnalyticsEnabled() || !navigator.sendBeacon) {
      return false;
    }

    const eventPayload = createEventPayload(event);
    if (!eventPayload) return false;

    const payload = JSON.stringify(eventPayload);
    return navigator.sendBeacon(
      "/api/analytics",
      new Blob([payload], { type: "application/json" }),
    );
  } catch {
    return false;
  }
}
