import { describe, expect, it } from "vitest";
import {
  isValidProjectBudget,
  formatProjectBudget,
  projectBudgetRanges,
} from "./budget";
import { projectLimits } from "./limits";

describe("Project budget boundaries", () => {
  it.each(projectBudgetRanges)("formats the $id range", range => {
    expect(isValidProjectBudget(range.id)).toBe(true);
    expect(formatProjectBudget(range.id)).toBe(range.summary);
  });

  it.each([
    "usd:unknown",
    "usd:custom:",
    "usd:custom:-1",
    "usd:custom:12.50",
    "usd:custom:123456789",
    "usd:custom:abc",
    "Invalid\nbudget",
    "a".repeat(projectLimits.budget + 1),
  ])("rejects invalid budget values", value => {
    expect(isValidProjectBudget(value)).toBe(false);
    expect(formatProjectBudget(value)).toBe("");
  });

  it("supports optional budgets and existing free-text values", () => {
    expect(isValidProjectBudget("")).toBe(true);
    expect(formatProjectBudget("")).toBe("");
    expect(formatProjectBudget("  Discuss later  ")).toBe("Discuss later");
    expect(formatProjectBudget("usd:custom:2500")).toBe("USD 2,500");
    expect(formatProjectBudget("usd:custom:0")).toBe("USD 0");
    expect(formatProjectBudget("usd:custom:99999999")).toBe("USD 99,999,999");
  });
});
