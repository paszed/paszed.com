import { describe, expect, it } from "vitest";
import type { AnalyticsEvent } from "../events/types";
import { buildConversionMetrics } from "./conversion";

function event(
  id: string,
  sessionId: string,
  type: AnalyticsEvent["type"],
): AnalyticsEvent {
  return {
    id,
    sessionId,
    source: "browser",
    type,
    path: "/en/contact",
    timestamp: "2026-09-24T10:00:00.000Z",
  };
}

describe("buildConversionMetrics", () => {
  it("counts contact stages and distinct sessions independently", () => {
    expect(buildConversionMetrics([
      event("1", "a", "contact_cta"),
      event("2", "a", "contact_cta"),
      event("3", "a", "contact_start"),
      event("4", "a", "contact_submit"),
      event("5", "b", "contact_cta"),
      event("6", "b", "contact_start"),
      event("7", "c", "experiment_conversion"),
    ])).toEqual({
      contactCtaCount: 3,
      contactStartCount: 2,
      contactSubmitCount: 1,
      contactCtaSessionCount: 2,
      contactStartSessionCount: 2,
      contactSubmitSessionCount: 1,
      projectHandoffStoredCount: 0,
      projectHandoffStoredSessionCount: 0,
      contactPreviewCount: 0,
      contactPreviewSessionCount: 0,
      emailComposeAttemptCount: 0,
      emailComposeAttemptSessionCount: 0,
    });
  });

  it("returns zero counts for an empty dataset", () => {
    expect(buildConversionMetrics([])).toEqual({
      contactCtaCount: 0,
      contactStartCount: 0,
      contactSubmitCount: 0,
      contactCtaSessionCount: 0,
      contactStartSessionCount: 0,
      contactSubmitSessionCount: 0,
      projectHandoffStoredCount: 0,
      projectHandoffStoredSessionCount: 0,
      contactPreviewCount: 0,
      contactPreviewSessionCount: 0,
      emailComposeAttemptCount: 0,
      emailComposeAttemptSessionCount: 0,
    });
  });
});

it("distinguishes commercial milestones from ordinary interactions", () => {
  function milestone(
    id: string,
    sessionId: string,
    type: AnalyticsEvent["type"],
    metadata: Record<string, unknown>,
  ): AnalyticsEvent {
    return {
      ...event(id, sessionId, type),
      context: { metadata },
    };
  }

  const metrics = buildConversionMetrics([
    milestone("1", "a", "form_interaction", {
      target: "project-builder",
      action: "handoff-stored",
    }),
    milestone("2", "a", "form_interaction", {
      target: "project-builder",
      action: "handoff-stored",
    }),
    milestone("3", "b", "form_interaction", {
      target: "project-builder",
      action: "handoff-failed",
    }),
    milestone("4", "a", "form_interaction", {
      target: "contact",
      action: "preview-opened",
    }),
    milestone("5", "b", "form_interaction", {
      target: "contact",
      action: "editing",
    }),
    milestone("6", "a", "contact_cta", {
      target: "compose-email",
    }),
    milestone("7", "a", "contact_cta", {
      target: "compose-email",
    }),
    milestone("8", "b", "contact_cta", {
      target: "contact",
    }),
    event("9", "c", "form_interaction"),
    {
      ...event("10", "c", "form_interaction"),
      context: {},
    },
    milestone("11", "c", "click", {
      target: "project-builder",
      action: "handoff-stored",
    }),
  ]);

  expect(metrics).toEqual({
    contactCtaCount: 3,
    contactCtaSessionCount: 2,
    contactStartCount: 0,
    contactStartSessionCount: 0,
    contactSubmitCount: 0,
    contactSubmitSessionCount: 0,
    projectHandoffStoredCount: 2,
    projectHandoffStoredSessionCount: 1,
    contactPreviewCount: 1,
    contactPreviewSessionCount: 1,
    emailComposeAttemptCount: 2,
    emailComposeAttemptSessionCount: 1,
  });
});
