import { isAnalyticsEnabled } from "@/privacy/analytics-policy";
import { createEventPayload } from "./transport";
import type { TrackEventInput } from "../events";

export async function track(event: TrackEventInput): Promise<void> {
  if (!isAnalyticsEnabled()) return;

  try {
    const payload = createEventPayload(event);
    if (!payload) return;

    const response = await fetch("/api/analytics", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: AbortSignal.timeout(5_000),
    });

    if (!response.ok) {
      console.error("[analytics:delivery]", response.status);
    }
  } catch (error) {
    console.error("[analytics:delivery]", error);
  }
}
