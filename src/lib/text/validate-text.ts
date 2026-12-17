import { normalizeMultilineText } from "./normalize-multiline-text";

export function hasInvalidSingleLineText(value: string): boolean {
  return /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(value);
}

export function hasInvalidMultilineText(value: string): boolean {
  return /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f\u2028\u2029]/.test(value);
}

export function hasExcessiveBlankLines(value: string): boolean {
  return normalizeMultilineText(value) !== value.replace(/\r\n?/g, "\n");
}
