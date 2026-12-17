// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendEventBeacon } from "./transport";
import { isAnalyticsEnabled } from "@/privacy/analytics-policy";
import { getSessionId } from "../session";

vi.mock("@/privacy/analytics-policy", () => ({
  isAnalyticsEnabled: vi.fn(),
}));
vi.mock("../session", () => ({ getSessionId: vi.fn() }));
vi.mock("../context/browser", () => ({
  getBrowserContext: vi.fn(() => ({})),
}));

const event = { type: "session_start", path: "/en" } as const;
const original = Object.getOwnPropertyDescriptor(navigator, "sendBeacon");

function installBeacon(value: unknown) {
  Object.defineProperty(navigator, "sendBeacon", {
    configurable: true, value,
  });
}

describe("sendEventBeacon", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(isAnalyticsEnabled).mockReturnValue(true);
    vi.mocked(getSessionId).mockReturnValue("session-id");
  });

  afterEach(() => {
    if (original) {
      Object.defineProperty(navigator, "sendBeacon", original);
    } else {
      Reflect.deleteProperty(navigator, "sendBeacon");
    }
  });

  it("does not transmit without consent", () => {
    const beacon = vi.fn();
    installBeacon(beacon);
    vi.mocked(isAnalyticsEnabled).mockReturnValue(false);
    expect(sendEventBeacon(event)).toBe(false);
    expect(beacon).not.toHaveBeenCalled();
  });

  it("handles unsupported beacon transport", () => {
    installBeacon(undefined);
    expect(sendEventBeacon(event)).toBe(false);
  });

  it.each([true, false])("preserves the transport result: %s", (result) => {
    const beacon = vi.fn(() => result);
    installBeacon(beacon);
    expect(sendEventBeacon(event)).toBe(result);
    expect(beacon).toHaveBeenCalledExactlyOnceWith(
      "/api/analytics", expect.any(Blob),
    );
  });

  it("isolates transport exceptions", () => {
    installBeacon(() => { throw new Error("Transport unavailable"); });
    expect(sendEventBeacon(event)).toBe(false);
  });

  it("isolates payload initialization failures", () => {
    const beacon = vi.fn();
    installBeacon(beacon);
    vi.mocked(getSessionId).mockImplementation(() => {
      throw new Error("Session unavailable");
    });
    expect(sendEventBeacon(event)).toBe(false);
    expect(beacon).not.toHaveBeenCalled();
  });
});
