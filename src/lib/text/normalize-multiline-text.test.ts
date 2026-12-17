import { describe, expect, it } from "vitest";
import { normalizeMultilineText } from "./normalize-multiline-text";

describe("normalizeMultilineText", () => {
  it.each([
    ["", ""],
    ["Hello", "Hello"],
    ["A\nB", "A\nB"],
    ["A\n\nB", "A\n\nB"],
    ["A\n\n\n\nB", "A\n\nB"],
    ["A\n \n\t\nB", "A\n\nB"],
    ["A\r\n\r\nB", "A\n\nB"],
    ["A\rB", "A\nB"],
    ["A\n\n\n", "A\n\n"],
    ["\n\n\nA", "\n\nA"],
  ])("normalizes %j", (input, expected) => {
    expect(normalizeMultilineText(input)).toBe(expected);
  });
});
