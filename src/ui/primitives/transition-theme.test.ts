// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { transitionTheme } from "./transition-theme";

const original = Object.getOwnPropertyDescriptor(document, "startViewTransition");

function installTransition(value: unknown) {
  Object.defineProperty(document, "startViewTransition", {
    configurable: true,
    writable: true,
    value,
  });
}

function mockMedia(matches: boolean) {
  vi.stubGlobal("matchMedia", vi.fn(() => ({ matches })));
}

describe("transitionTheme", () => {
  beforeEach(() => mockMedia(false));

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    if (original) {
      Object.defineProperty(document, "startViewTransition", original);
    } else {
      Reflect.deleteProperty(document, "startViewTransition");
    }
  });

  it("updates immediately without transition support", () => {
    installTransition(undefined);
    const update = vi.fn();
    transitionTheme(update);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("respects reduced motion", () => {
    const start = vi.fn();
    installTransition(start);
    mockMedia(true);
    const update = vi.fn();
    transitionTheme(update);
    expect(update).toHaveBeenCalledTimes(1);
    expect(start).not.toHaveBeenCalled();
  });

  it("updates immediately without media query support", () => {
    const start = vi.fn();
    installTransition(start);
    vi.stubGlobal("matchMedia", undefined);
    const update = vi.fn();
    transitionTheme(update);
    expect(update).toHaveBeenCalledTimes(1);
    expect(start).not.toHaveBeenCalled();
  });

  it("applies the theme only once during a transition", () => {
    const start = vi.fn((apply: () => void) => {
      apply();
      apply();
      return {
        ready: Promise.resolve(),
        updateCallbackDone: Promise.resolve(),
        finished: Promise.resolve(),
      };
    });
    installTransition(start);
    const update = vi.fn();
    transitionTheme(update);
    expect(start).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("falls back when starting a transition throws", () => {
    installTransition(() => { throw new Error("Unavailable"); });
    const update = vi.fn();
    transitionTheme(update);
    expect(update).toHaveBeenCalledTimes(1);
  });

  it("recovers from rejected transition promises", async () => {
    installTransition(() => ({
      ready: Promise.reject(new Error("Not ready")),
      updateCallbackDone: Promise.reject(new Error("Not applied")),
      finished: Promise.reject(new Error("Interrupted")),
    }));
    const update = vi.fn();
    transitionTheme(update);
    await vi.waitFor(() => expect(update).toHaveBeenCalledTimes(1));
  });

  it("does not repeat an applied update after rejection", async () => {
    installTransition((apply: () => void) => {
      apply();
      return {
        ready: Promise.resolve(),
        updateCallbackDone: Promise.reject(new Error("Interrupted")),
        finished: Promise.resolve(),
      };
    });
    const update = vi.fn();
    transitionTheme(update);
    await Promise.resolve();
    expect(update).toHaveBeenCalledTimes(1);
  });
});
