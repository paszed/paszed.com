import { setAnalyticsEnabled } from "@/privacy/analytics-policy";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { track } from "../../../../src/analytics/core/client";
import { createEventPayload } from "../../../../src/analytics/core/transport";

vi.mock("../../../../src/analytics/core/transport", () => ({
  createEventPayload: vi.fn(() => ({ id: "event-1" })),
}));

beforeEach(() => {
  setAnalyticsEnabled(true);
});

afterEach(() => {
  vi.unstubAllGlobals();
  setAnalyticsEnabled(false);
  window.localStorage.removeItem("paszed:privacy:analytics");
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

describe("track", () => {
  const input = { type: "page_view", path: "/" } as Parameters<typeof track>[0];

  it("posts the event payload with keepalive enabled", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal("fetch", fetchMock);

    await track(input);

    expect(createEventPayload).toHaveBeenCalledWith(input);
    expect(fetchMock).toHaveBeenCalledWith("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: "event-1" }),
      keepalive: true,
      signal: expect.any(AbortSignal),
    });
  });

  it("logs an unsuccessful HTTP response", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 503 }));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    await track(input);

    expect(error).toHaveBeenCalledWith("[analytics:delivery]", 503);
  });

  it("logs a network error without throwing", async () => {
    const failure = new Error("network unavailable");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(failure));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(track(input)).resolves.toBeUndefined();

    expect(error).toHaveBeenCalledWith("[analytics:delivery]", failure);
  });

  it("does not send events when window is unavailable", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("window", undefined);

    await track(input);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(createEventPayload).not.toHaveBeenCalled();
  });
});

it("does not transmit analytics without consent", async () => {
  setAnalyticsEnabled(false);
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);

  await track({ type: "page_view", path: "/" });

  expect(fetchMock).not.toHaveBeenCalled();
  expect(createEventPayload).not.toHaveBeenCalled();
});

it("does not deliver an event without a session", async () => {
  const fetchMock = vi.fn();
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", fetchMock);
  vi.mocked(createEventPayload).mockReturnValueOnce(null);

  await track({ type: "page_view", path: "/" });

  expect(fetchMock).not.toHaveBeenCalled();
  expect(error).not.toHaveBeenCalled();
});
