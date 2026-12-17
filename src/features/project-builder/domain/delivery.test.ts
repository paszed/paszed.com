import { describe, expect, it, vi } from "vitest";
import {
  getProjectToday,
  getDefaultProjectDeadline,
  isValidProjectDeadline,
} from "./validation";
import {
  projectBudgetRanges,
  isValidProjectBudget,
  formatProjectBudget,
} from "./budget";

describe("Project delivery dates", () => {
  it("uses a seven-day default and rejects expired dates", () => {
    vi.useFakeTimers();

    try {
      vi.setSystemTime(new Date(2026, 11, 28, 12));

      expect(getProjectToday()).toBe("2026-12-28");
      expect(getDefaultProjectDeadline()).toBe("2027-01-04");
      expect(isValidProjectDeadline("2026-12-27")).toBe(false);
      expect(isValidProjectDeadline("2026-12-28")).toBe(true);
      expect(isValidProjectDeadline("2027-02-30")).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Project budgets", () => {
  it.each(projectBudgetRanges)("formats $id", (range) => {
    expect(isValidProjectBudget(range.id)).toBe(true);
    expect(formatProjectBudget(range.id)).toBe(range.summary);
  });

  it("supports a custom USD amount", () => {
    expect(formatProjectBudget("usd:custom:2500")).toBe("USD 2,500");
  });

  it.each([
    "usd:custom:",
    "usd:custom:-5",
    "usd:custom:1.5",
    "usd:custom:1e6",
    "usd:custom:123456789",
    "usd:unknown",
  ])("rejects invalid structured budget %s", (value) => {
    expect(isValidProjectBudget(value)).toBe(false);
    expect(formatProjectBudget(value)).toBe("");
  });

  it("preserves existing saved budgets without conversion", () => {
    expect(formatProjectBudget("EUR 5,000")).toBe("EUR 5,000");
  });

  it("allows an unspecified budget", () => {
    expect(isValidProjectBudget("")).toBe(true);
    expect(formatProjectBudget("")).toBe("");
  });
});
