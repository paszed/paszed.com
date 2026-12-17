import { normalizeMultilineText } from "@/lib/text/normalize-multiline-text";
import { contactRoutes } from "@/config/contact";
import { contactLimits } from "./contact-limits";
import type { ContactDraft } from "./contact-types";

export type ContactFieldName = keyof typeof contactLimits;
export type ContactFieldError = "required" | "tooLong" | "invalidEmail" | "invalidText" | "blankLines";

export function validateContactField(
  field: ContactFieldName,
  value: string,
): ContactFieldError | null {
  if (!value.trim()) return "required";
  if (value.length > contactLimits[field]) return "tooLong";

  if (field === "message") {
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) {
      return "invalidText";
    }
    if (normalizeMultilineText(value) !== value.replace(/\r\n?/g, "\n")) {
      return "blankLines";
    }
  } else if (/[\x00-\x1f\x7f]/.test(value)) {
    return "invalidText";
  }

  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return "invalidEmail";
  }

  return null;
}

export function isContactDraftValid(draft: ContactDraft): boolean {
  return contactRoutes.some((route) => route.value === draft.topic)
    && (Object.keys(contactLimits) as ContactFieldName[]).every(
      (field) => validateContactField(field, draft[field]) === null,
    );
}
