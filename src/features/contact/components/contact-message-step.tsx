import { ContactProjectBrief } from "./contact-project-brief";
import type { ProjectBuilderContent } from "@/features/project-builder/content";
import { ContactSidebar } from "./contact-sidebar";
import { useRef, useState } from "react";
import { trackContactStart, trackFormInteraction } from "@/analytics";
import { validateContactField, type ContactFieldName } from "./contact-validation";
import { ContactCorrespondenceReview } from "./contact-correspondence-review";
import { hasValidProjectBrief } from "./contact-validation";
import { contactLimits } from "./contact-limits";
import { Button } from "@/ui/primitives/button";
import { ContactField } from "@/features/contact/components/contact-field";
import { createContactCorrespondence } from "@/features/contact/components/contact-mailto";
import { ContactTextarea } from "@/features/contact/components/contact-textarea";
import type { ContactDraft } from "@/features/contact/components/contact-types";
import type { ContactContent } from "@/content/contact";

interface ContactMessageStepProps {
  draft: ContactDraft;
  guidance?: string;
  projectCopy?: ProjectBuilderContent["handoff"];
  content: ContactContent;
  onChange: (patch: Partial<ContactDraft>) => void;
}

export function ContactMessageStep({
  draft,
  projectCopy,
  guidance,
  content,
  onChange,
}: ContactMessageStepProps) {
  const started = useRef(false);
  const copy = content.message;
  const [reviewing, setReviewing] = useState(false);
  const hasBrief = hasValidProjectBrief(draft.projectBrief);
  const messagePlaceholder = hasBrief
    ? content.correspondence.projectGuidance
    : guidance ?? (draft.topic
      ? content.correspondence.guidance[draft.topic]
      : copy.messagePlaceholder);
  const [touched, setTouched] = useState<Partial<Record<ContactFieldName, boolean>>>({});

  function touch(field: ContactFieldName) {
    setTouched((previous) => ({ ...previous, [field]: true }));
  }

  function fieldError(field: ContactFieldName): string | undefined {
    if (!touched[field]) return undefined;
    const error = validateContactField(
      field, draft[field], field !== "message" || !hasBrief,
    );
    return error ? copy.validation[error] : undefined;
  }

  const correspondence = createContactCorrespondence(draft, content.correspondence);


  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="site-grid flex-1 grid-cols-1 lg:grid-cols-[minmax(300px,0.38fr)_minmax(0,1fr)]">
        <ContactSidebar
          content={content}
          topic={draft.topic}
          onChange={(topic) => onChange({ topic })}
        />

        <div className="flex min-w-0 flex-col rounded-sm border border-border bg-surface p-4 sm:p-5 xl:p-6">
          <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {copy.heading}
              </h3>
            </div>

            <div className="text-sm font-medium text-fg-secondary">
              {hasBrief ? content.correspondence.requiredFields : copy.allFieldsRequired}
            </div>
          </div>

          {draft.projectBrief && projectCopy ? (
            <ContactProjectBrief
              brief={draft.projectBrief}
              title={projectCopy.attached}
              instruction={projectCopy.copyFallback}
              removeLabel={projectCopy.remove}
              onRemove={() => onChange({ projectBrief: undefined })}
            />
          ) : null}

          <form
            onFocusCapture={() => {
              if (started.current) return;
              started.current = true;
              trackContactStart();
            }}
            onSubmit={(event) => {
              event.preventDefault();
              if (!correspondence) return;
              trackFormInteraction("contact", {
                action: "preview-opened",
              });
              setReviewing(true);
            }}
            className="grid min-w-0 grid-rows-[auto_auto_auto_auto] pt-3 sm:pt-5 lg:min-h-0 lg:flex-1 lg:grid-rows-[auto_auto_minmax(180px,1fr)_auto]">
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

            <div className="mt-3 sm:mt-5">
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
                label={hasBrief ? content.correspondence.optionalMessage : copy.messageLabel}
                name="message"
                error={fieldError("message")}
                onBlur={() => touch("message")}
                maxLength={contactLimits.message}
                required={!hasBrief}
                value={draft.message}
                placeholder={messagePlaceholder}
                onChange={(event) => onChange({ message: event.target.value })}
              />
            </div>

          <div className="flex shrink-0 flex-col items-stretch gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-[13px] font-medium text-fg-secondary">
              {content.correspondence.reviewHint}
            </div>

            <Button data-analytics-id="contact.preview" type="submit" disabled={!correspondence}>
              {content.correspondence.review}
            </Button>
          </div>
          </form>
        </div>
      </div>
      {reviewing && correspondence ? (
        <ContactCorrespondenceReview
          content={content}
          correspondence={correspondence}
          onEdit={() => setReviewing(false)}
        />
      ) : null}
    </div>
  );
}
