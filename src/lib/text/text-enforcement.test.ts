import { describe, expect, it } from "vitest";
import { sanitizeSingleLineText, sanitizeMultilineText } from "./sanitize-text";
import { hasInvalidSingleLineText, hasInvalidMultilineText, hasExcessiveBlankLines } from "./validate-text";

describe("text sanitization", () => {
  it("preserves international characters and punctuation", () => {
    const value = "Grüße, árvíztűrő tükörfúrógép! 日本語";
    expect(sanitizeSingleLineText(value)).toBe(value);
    expect(sanitizeMultilineText(value)).toBe(value);
  });

  it("normalizes single-line whitespace", () => {
    expect(sanitizeSingleLineText("A\r\nB\tC\u2028D\u2029E")).toBe("A B C D E");
  });

  it("removes invalid control characters", () => {
    expect(sanitizeSingleLineText("A\x00\x1b\x7f\x85B")).toBe("AB");
    expect(sanitizeMultilineText("A\x00\x1b\x7f\x85B")).toBe("AB");
  });

  it("preserves legitimate paragraphs", () => {
    expect(sanitizeMultilineText("A\n\nB")).toBe("A\n\nB");
  });

  it("normalizes excessive and alternative line breaks", () => {
    expect(sanitizeMultilineText("A\r\n\r\n\r\nB\u2028C\u2029D")).toBe("A\n\nB\nC\nD");
  });
});

describe("text validation", () => {
  it("rejects invalid single-line content", () => {
    expect(hasInvalidSingleLineText("A\nB")).toBe(true);
    expect(hasInvalidSingleLineText("A\x00B")).toBe(true);
    expect(hasInvalidSingleLineText("Ordinary text")).toBe(false);
  });

  it("permits legitimate multiline content", () => {
    expect(hasInvalidMultilineText("A\r\n\tB")).toBe(false);
    expect(hasInvalidMultilineText("A\x00B")).toBe(true);
  });

  it("rejects excessive blank lines", () => {
    expect(hasExcessiveBlankLines("A\n\n\nB")).toBe(true);
    expect(hasExcessiveBlankLines("A\n\nB")).toBe(false);
    expect(hasExcessiveBlankLines("A\r\nB")).toBe(false);
  });
});
