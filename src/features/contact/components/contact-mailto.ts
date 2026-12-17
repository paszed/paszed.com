import { contactRoutes } from "@/config/contact";
import { isContactDraftValid } from "./contact-validation";
import type { ContactDraft } from "./contact-types";

export function createContactMailto(draft: ContactDraft): string | null {
  const route = contactRoutes.find((item) => item.value === draft.topic);
  if (!route) return null;
  if (!isContactDraftValid(draft)) return null;

  const message = draft.message.trim().replace(/\r\n|\r|\n/g, "\r\n");
  const body = [
    `Name: ${draft.name.trim()}`,
    `Email: ${draft.email.trim()}`,
    "",
    message,
  ].join("\r\n");

  const params = new URLSearchParams({
    subject: draft.subject.trim(),
    body,
  });

  return `mailto:${route.email}?${params.toString().replace(/\+/g, "%20")}`;
}

export function openContactMailto(mailto: string): void {
  window.location.href = mailto;
}
