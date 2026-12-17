"use client";

import type { ChangeEvent, InputHTMLAttributes } from "react";
import { sanitizeSingleLineText } from "@/lib/text/sanitize-text";
import { cn } from "@/lib/utils";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, onChange, ...props }: InputProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const element = event.currentTarget;
    const composing = "isComposing" in event.nativeEvent && event.nativeEvent.isComposing;

    if (!composing && ["text", "email", "search", "tel", "url"].includes(element.type)) {
      const original = element.value;
      const normalized = sanitizeSingleLineText(original);

      if (original !== normalized) {
        const start = element.selectionStart;
        const end = element.selectionEnd;
        const direction = element.selectionDirection;
        element.value = normalized;

        if (start !== null && end !== null) {
          element.setSelectionRange(
            sanitizeSingleLineText(original.slice(0, start)).length,
            sanitizeSingleLineText(original.slice(0, end)).length,
            direction ?? "none",
          );
        }
      }
    }

    onChange?.(event);
  }

  return (
    <input
      {...props}
      className={cn("ui-input", className)}
      onChange={handleChange}
    />
  );
}
