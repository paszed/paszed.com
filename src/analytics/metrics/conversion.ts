import type { AnalyticsEvent } from "../events/types";

const stages = [
  "contactCta",
  "contactStart",
  "contactSubmit",
  "projectHandoffStored",
  "contactPreview",
  "emailComposeAttempt",
] as const;

type Stage = (typeof stages)[number];

export type ConversionMetrics = {
  [Key in Stage as `${Key}Count`]: number;
} & {
  [Key in Stage as `${Key}SessionCount`]: number;
};

export function buildConversionMetrics(events: AnalyticsEvent[]): ConversionMetrics {
  const counts = Object.fromEntries(
    stages.map((stage) => [stage, 0]),
  ) as Record<Stage, number>;

  const sessions = Object.fromEntries(
    stages.map((stage) => [stage, new Set<string>()]),
  ) as Record<Stage, Set<string>>;

  function record(stage: Stage, sessionId: string): void {
    counts[stage] += 1;
    sessions[stage].add(sessionId);
  }

  for (const event of events) {
    const metadata = event.context?.metadata;

    switch (event.type) {
      case "contact_cta":
        record("contactCta", event.sessionId);

        if (metadata?.target === "compose-email") {
          record("emailComposeAttempt", event.sessionId);
        }

        break;

      case "contact_start":
        record("contactStart", event.sessionId);
        break;

      case "contact_submit":
        record("contactSubmit", event.sessionId);
        break;

      case "form_interaction":
        if (
          metadata?.target === "project-builder"
          && metadata.action === "handoff-stored"
        ) {
          record("projectHandoffStored", event.sessionId);
        }

        if (
          metadata?.target === "contact"
          && metadata.action === "preview-opened"
        ) {
          record("contactPreview", event.sessionId);
        }

        break;
    }
  }

  return Object.fromEntries(
    stages.flatMap((stage) => [
      [`${stage}Count`, counts[stage]],
      [`${stage}SessionCount`, sessions[stage].size],
    ]),
  ) as ConversionMetrics;
}
