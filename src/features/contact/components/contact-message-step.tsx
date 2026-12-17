import { ContactSidebar } from "./contact-sidebar";
import { useState } from "react";
import { validateContactField, type ContactFieldName } from "./contact-validation";
import { trackContactCta } from "@/analytics";
import { contactLimits } from "./contact-limits";
import { Button } from "@/ui/primitives/button";
import { ContactField } from "@/features/contact/components/contact-field";
import { createContactMailto, openContactMailto } from "@/features/contact/components/contact-mailto";
import { ContactTextarea } from "@/features/contact/components/contact-textarea";
import type { ContactDraft } from "@/features/contact/components/contact-types";
import type { ContactContent } from "@/content/contact";

interface ContactMessageStepProps {
  draft: ContactDraft;
  content: ContactContent;
  onChange: (patch: Partial<ContactDraft>) => void;
}

export function ContactMessageStep({
  draft,
  content,
  onChange,
}: ContactMessageStepProps) {
  const copy = content.message;
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});

  function touch(field: ContactFieldName) {
    setTouched((previous) => ({ ...previous, [field]: true }));
  }

  function fieldError(field: ContactFieldName): string | undefined {
    if (!touched[field]) return undefined;
    const error = validateContactField(field, draft[field]);
    return error ? copy.validation[error] : undefined;
  }

  const mailto = createContactMailto(draft);

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="site-grid flex-1 grid-cols-1 lg:grid-cols-[minmax(300px,0.38fr)_minmax(0,1fr)]">
        <ContactSidebar
          content={content}
          topic={draft.topic}
          onChange={(topic) => onChange({ topic })}
        />

        <div className="flex min-w-0 flex-col rounded-sm border border-border bg-surface p-5 xl:p-6">
          <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
            <div>
              <div className="text-sm font-semibold text-accent">
                {copy.yourMessage}
              </div>

              <h3 className="mt-1 text-3xl font-semibold tracking-tight">
                {copy.heading}
              </h3>
            </div>

            <div className="text-sm font-medium text-fg-secondary">
              {copy.allFieldsRequired}
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!mailto) return;
              trackContactCta("compose-email");
              openContactMailto(mailto);
            }}
            className="grid min-w-0 grid-rows-[auto_auto_auto_auto] pt-5 lg:min-h-0 lg:flex-1 lg:grid-rows-[auto_auto_minmax(180px,1fr)_auto]">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <ContactField
                label={copy.name}
                name="name"
                error={fieldError("name")}
                onBlur={() => touch("name")}
                maxLength={contactLimits.name}
                autoComplete="name"
                required
                value={draft.name}
                placeholder={copy.namePlaceholder}
                onChange={(event) => onChange({ name: event.target.value })}
              />

              <ContactField
                label={copy.email}
                name="email"
                error={fieldError("email")}
                onBlur={() => touch("email")}
                maxLength={contactLimits.email}
                type="email"
                autoComplete="email"
                required
                value={draft.email}
                placeholder={copy.emailPlaceholder}
                onChange={(event) => onChange({ email: event.target.value })}
              />
            </div>

            <div className="mt-5">
              <ContactField
                label={copy.subject}
                name="subject"
                error={fieldError("subject")}
                onBlur={() => touch("subject")}
                maxLength={contactLimits.subject}
                required
                value={draft.subject}
                placeholder={copy.subjectPlaceholder}
                onChange={(event) => onChange({ subject: event.target.value })}
              />
            </div>

            <div className="mt-3 min-h-[180px]">
              <ContactTextarea
                label={copy.messageLabel}
                name="message"
                error={fieldError("message")}
                onBlur={() => touch("message")}
                maxLength={contactLimits.message}
                required
                value={draft.message}
                placeholder={copy.messagePlaceholder}
                onChange={(event) => onChange({ message: event.target.value })}
              />
            </div>

          <div className="flex shrink-0 flex-col items-stretch gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-[13px] font-medium text-fg-secondary">
              {copy.opensEmailApp}
            </div>

            <Button type="submit" disabled={!mailto}>
              {copy.openEmail}
            </Button>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
}
