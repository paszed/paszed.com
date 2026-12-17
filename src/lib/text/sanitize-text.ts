import { normalizeMultilineText } from "./normalize-multiline-text";

export function sanitizeSingleLineText(value: string): string {
  return value
    .replace(/[\r\n\t\u2028\u2029]+/g, " ")
    .replace(/[\x00-\x1f\x7f-\x9f]/g, "");
}

export function sanitizeMultilineText(value: string): string {
  return normalizeMultilineText(
    value
      .replace(/[\u2028\u2029]/g, "\n")
      .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/g, ""),
  );
}
