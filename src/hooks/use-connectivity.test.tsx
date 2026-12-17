import { act, cleanup, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useConnectivity } from "./use-connectivity";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Connectivity", () => {
  it.each([true, false])("reads initial browser connectivity %s", online => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(online);

    const { result } = renderHook(useConnectivity);

    expect(result.current).toBe(online);
  });

  it("reacts to offline and online transitions", () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
    const { result } = renderHook(useConnectivity);

    expect(result.current).toBe(true);

    act(() => {
      online.mockReturnValue(false);
      window.dispatchEvent(new Event("offline"));
    });

    expect(result.current).toBe(false);

    act(() => {
      online.mockReturnValue(true);
      window.dispatchEvent(new Event("online"));
    });

    expect(result.current).toBe(true);
  });

  it("removes both event subscriptions on unmount", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");

    const { unmount } = renderHook(useConnectivity);

    const online = add.mock.calls.find(([event]) => event === "online");
    const offline = add.mock.calls.find(([event]) => event === "offline");

    expect(online).toBeDefined();
    expect(offline).toBeDefined();

    unmount();

    expect(remove).toHaveBeenCalledWith("online", online?.[1]);
    expect(remove).toHaveBeenCalledWith("offline", offline?.[1]);
  });

  it("uses a deterministic online snapshot during server rendering", () => {
    const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);

    function Probe() {
      return <span>{useConnectivity() ? "online" : "offline"}</span>;
    }

    expect(renderToString(<Probe />)).toBe("<span>online</span>");
    expect(online).not.toHaveBeenCalled();
  });
});
