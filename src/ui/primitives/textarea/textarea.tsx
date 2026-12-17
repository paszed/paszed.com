"use client";

import type { ChangeEvent, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { normalizeMultilineText } from "@/lib/text/normalize-multiline-text";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  limitBlankLines?: boolean;
};

export function Textarea({
  className,
  limitBlankLines = false,
  onChange,
  ...props
}: TextareaProps) {
  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const element = event.currentTarget;

    if (limitBlankLines && !("isComposing" in event.nativeEvent && event.nativeEvent.isComposing)) {
      const original = element.value;
      const normalized = normalizeMultilineText(original);

      if (original !== normalized) {
        const start = normalizeMultilineText(original.slice(0, element.selectionStart)).length;
        const end = normalizeMultilineText(original.slice(0, element.selectionEnd)).length;
        const direction = element.selectionDirection;
        element.value = normalized;
        element.setSelectionRange(start, end, direction);
      }
    }

    onChange?.(event);
  }

  return (
    <textarea
      {...props}
      className={cn("ui-textarea", className)}
      onChange={handleChange}
    />
  );
}
