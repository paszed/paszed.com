import { describe, expect, it } from "vitest";
import { createNavbarScrollState, updateNavbarScroll } from "./navbar-scroll";

describe("Navbar scroll behavior", () => {
  it("starts visible", () => {
    expect(createNavbarScrollState().hidden).toBe(false);
  });

  it("remains visible near the top", () => {
    expect(updateNavbarScroll(createNavbarScrollState(), 80).hidden).toBe(false);
  });

  it("hides after deliberate downward movement", () => {
    expect(updateNavbarScroll(createNavbarScrollState(), 200).hidden).toBe(true);
  });

  it("does not react to minor downward movement", () => {
    expect(updateNavbarScroll(createNavbarScrollState(150), 160).hidden).toBe(false);
  });

  it("accumulates movement in the same direction", () => {
    const state = updateNavbarScroll(createNavbarScrollState(150), 160);
    expect(updateNavbarScroll(state, 174).hidden).toBe(true);
  });

  it("does not flicker on small upward movement", () => {
    const state = updateNavbarScroll(createNavbarScrollState(), 200);
    expect(updateNavbarScroll(state, 195).hidden).toBe(true);
  });

  it("returns after deliberate upward movement", () => {
    const state = updateNavbarScroll(createNavbarScrollState(), 200);
    expect(updateNavbarScroll(state, 188).hidden).toBe(false);
  });

  it("always returns at the top", () => {
    const state = updateNavbarScroll(createNavbarScrollState(), 200);
    expect(updateNavbarScroll(state, 0).hidden).toBe(false);
  });

  it("handles negative overscroll", () => {
    expect(updateNavbarScroll(createNavbarScrollState(), -30).position).toBe(0);
  });

  it("preserves state without movement", () => {
    const state = createNavbarScrollState(200);
    expect(updateNavbarScroll(state, 200)).toBe(state);
  });
});
