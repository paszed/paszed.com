import { describe, expect, it } from "vitest";
import { resolveRecoveryState } from "./resolve-recovery-state";

describe("resolveRecoveryState", () => {
  it.each([
    ["unavailable", true, "unavailable", true, false],
    ["unavailable", false, "offline", true, true],
    ["not_found", true, "not_found", false, false],
    ["not_found", false, "not_found", false, true],
    ["rate_limited", true, "rate_limited", true, false],
    ["rate_limited", false, "offline", true, true],
    ["access_unavailable", true, "access_unavailable", true, false],
    ["access_unavailable", false, "offline", true, true],
    ["offline", true, "offline", true, false],
    ["offline", false, "offline", true, true],
  ] as const)(
    "resolves %s with online=%s",
    (reason, online, effectiveReason, showRetry, retryDisabled) => {
      expect(resolveRecoveryState(reason, online)).toEqual({
        effectiveReason,
        showRetry,
        retryDisabled,
      });
    },
  );
});
