// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "./use-reduced-motion";

describe("useReducedMotion", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([true, false])("reads the motion preference: %s", (matches) => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(matches);
  });

  it("defaults to reduced motion without matchMedia", () => {
    vi.stubGlobal("matchMedia", undefined);
    const { result, unmount } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
    unmount();
  });

  it("responds to preference changes and removes its listener", () => {
    const media = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal("matchMedia", vi.fn(() => media));
    const { result, unmount } = renderHook(() => useReducedMotion());
    const listener = media.addEventListener.mock.calls[0][1];

    act(() => {
      media.matches = true;
      listener();
    });

    expect(result.current).toBe(true);
    unmount();
    expect(media.removeEventListener).toHaveBeenCalledWith("change", listener);
  });

  it("supports legacy media query listeners", () => {
    const media = {
      matches: false,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    };
    vi.stubGlobal("matchMedia", vi.fn(() => media));
    const { result, unmount } = renderHook(() => useReducedMotion());
    const listener = media.addListener.mock.calls[0][0];

    act(() => {
      media.matches = true;
      listener();
    });

    expect(result.current).toBe(true);
    unmount();
    expect(media.removeListener).toHaveBeenCalledWith(listener);
  });

  it("handles media queries without subscription support", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches: true })));
    const { result, unmount } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
    unmount();
  });
});
