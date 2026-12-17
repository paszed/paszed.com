import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useNavbarHidden } from "./use-navbar-hidden";

const originalScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");

function scroll(position: number) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    value: position,
  });

  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

describe("Navbar visibility", () => {
  beforeEach(() => {
    vi.spyOn(
      document.scrollingElement ?? document.documentElement,
      "scrollHeight",
      "get",
    ).mockReturnValue(4000);

    scroll(0);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();

    if (originalScrollY) {
      Object.defineProperty(window, "scrollY", originalScrollY);
    }
  });

  it("hides and returns in response to scrolling", () => {
    const { result } = renderHook(() => useNavbarHidden("/", false));

    expect(result.current).toBe(false);

    scroll(200);
    expect(result.current).toBe(true);

    scroll(190);
    expect(result.current).toBe(true);

    scroll(180);
    expect(result.current).toBe(false);
  });

  it("returns immediately after changing routes", () => {
    const { result, rerender } = renderHook(
      (path) => useNavbarHidden(path, false),
      { initialProps: "/" },
    );

    scroll(200);
    expect(result.current).toBe(true);

    rerender("/work");
    expect(result.current).toBe(false);
  });

  it("remains visible while navigation is locked open", () => {
    const { result, rerender } = renderHook(
      (locked) => useNavbarHidden("/", locked),
      { initialProps: false },
    );

    scroll(200);
    expect(result.current).toBe(true);

    rerender(true);
    expect(result.current).toBe(false);

    scroll(400);
    expect(result.current).toBe(false);

    rerender(false);
    expect(result.current).toBe(false);

    scroll(430);
    expect(result.current).toBe(true);
  });
});
