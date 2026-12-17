import { PROJECT_BRIEF_MAX_LENGTH } from "@/features/project-builder/lib/project-handoff";
import { isValidEmail } from "@/lib/text/validate-email";
import {
  hasInvalidSingleLineText,
  hasInvalidMultilineText,
  hasExcessiveBlankLines,
} from "@/lib/text/validate-text";
import { contactRoutes } from "@/config/contact";
import { contactLimits } from "./contact-limits";
import type { ContactDraft } from "./contact-types";

export type ContactFieldName = keyof typeof contactLimits;
export type ContactFieldError = "required" | "tooLong" | "invalidEmail" | "invalidText" | "blankLines";

export function validateContactField(
  field: ContactFieldName,
  value: string,
  required = true,
): ContactFieldError | null {
  if (required && !value.trim()) return "required";
  if (value.length > contactLimits[field]) return "tooLong";

  if (field === "message") {
    if (hasInvalidMultilineText(value)) {
      return "invalidText";
    }
    if (hasExcessiveBlankLines(value)) {
      return "blankLines";
    }
  } else if (hasInvalidSingleLineText(value)) {
    return "invalidText";
  }

  if (field === "email" && !isValidEmail(value)) {
    return "invalidEmail";
  }

  return null;
}

export function hasValidProjectBrief(value?: string): boolean {
  return typeof value === "string"
    && value.trim().length > 0
    && value.length <= PROJECT_BRIEF_MAX_LENGTH
    && !hasInvalidMultilineText(value);
}

export function isContactDraftValid(draft: ContactDraft): boolean {
  return (draft.projectBrief === undefined || hasValidProjectBrief(draft.projectBrief))
    && contactRoutes.some((route) => route.value === draft.topic)
    && (Object.keys(contactLimits) as ContactFieldName[]).every(
      (field) => validateContactField(
        field,
        draft[field],
        field !== "message" || !hasValidProjectBrief(draft.projectBrief),
      ) === null,
    );
}
