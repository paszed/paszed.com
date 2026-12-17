import { contactRoutes } from "@/config/contact";
import {
  correspondenceTemplates,
  type CorrespondenceTemplate,
} from "@/content/contact/correspondence";
import { isContactDraftValid } from "./contact-validation";
import type { ContactDraft } from "./contact-types";

export const MAX_CONTACT_MAILTO_LENGTH = 1800;

function buildMailto(
  recipient: string,
  parameters: Record<string, string>,
): string {
  const params = new URLSearchParams(parameters);
  return `mailto:${recipient}?${params.toString().replace(/\+/g, "%20")}`;
}

export function createContactCorrespondence(
  draft: ContactDraft,
  template: CorrespondenceTemplate = correspondenceTemplates.en,
) {
  const route = contactRoutes.find((item) => item.value === draft.topic);
  if (!route || !isContactDraftValid(draft)) return null;

  const recipient = route.email;
  const subject = draft.subject.trim();
  const brief = draft.projectBrief?.trim();
  const message = draft.message.trim();

  const body = [
    template.greeting,
    brief ? template.projectIntroduction : "",
    message,
    brief,
    `${template.closing}\n${draft.name.trim()}\n${draft.email.trim()}`,
  ]
    .filter(Boolean)
    .join("\n\n")
    .replace(/\r\n|\r|\n/g, "\r\n");

  const fullMailto = buildMailto(recipient, { subject, body });
  const requiresManualBody = fullMailto.length > MAX_CONTACT_MAILTO_LENGTH;

  return {
    recipient,
    subject,
    body,
    requiresManualBody,
    mailto: requiresManualBody
      ? buildMailto(recipient, { subject })
      : fullMailto,
  };
}

export function createContactMailto(
  draft: ContactDraft,
  template?: CorrespondenceTemplate,
): string | null {
  const correspondence = createContactCorrespondence(draft, template);

  return correspondence && !correspondence.requiresManualBody
    ? correspondence.mailto
    : null;
}

export function openContactMailto(mailto: string): void {
  window.location.href = mailto;
}
