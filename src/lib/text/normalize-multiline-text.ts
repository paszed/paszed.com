export function normalizeMultilineText(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/\n(?:[ \t]*\n){2,}/g, "\n\n");
}
