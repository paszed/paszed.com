"use client";

import { useId, useState } from "react";
import { ArrowLeft, Copy, Mail } from "lucide-react";
import { Dialog } from "@/ui/primitives/dialog/dialog";
import { Button } from "@/ui/primitives/button";
import { trackContactCta, trackCopy } from "@/analytics";
import type { ContactContent } from "@/content/contact";
import { createContactCorrespondence, openContactMailto } from "./contact-mailto";

interface ContactCorrespondenceReviewProps {
  content: ContactContent;
  correspondence: NonNullable<ReturnType<typeof createContactCorrespondence>>;
  onEdit: () => void;
}

export function ContactCorrespondenceReview({
  content,
  correspondence,
  onEdit,
}: ContactCorrespondenceReviewProps) {
  const copy = content.correspondence;
  const manual = correspondence.requiresManualBody;
  const titleId = useId();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(correspondence.body);
    } catch {
      setStatus("failed");
      return;
    }

    setStatus("copied");
    trackCopy("contact-correspondence");
  }

  return (
    <Dialog
      labelledBy={titleId}
      onDismiss={onEdit}
      className="max-w-[800px] overflow-hidden"
    >
      <div className="flex max-h-[calc(100dvh_-_2rem_-_2px)] min-h-0 min-w-0 flex-col sm:max-h-[min(80dvh,52rem)]">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border p-4 sm:p-5">
          <h2
            id={titleId}
            className="text-xl font-semibold tracking-tight"
          >
            {copy.review}
          </h2>
          <button
            type="button"
            data-analytics-id="contact.review.edit"
            data-dialog-initial-focus
            onClick={onEdit}
            className="inline-flex min-h-10 items-center gap-2 rounded-sm text-sm font-medium text-fg-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {copy.edit}
          </button>
        </header>

        <dl className="grid shrink-0 gap-3 border-b border-border px-5 py-4 text-sm">
          <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-3">
            <dt className="text-fg-secondary">{copy.recipient}</dt>
            <dd className="break-all font-medium">{correspondence.recipient}</dd>
          </div>
          <div className="grid grid-cols-[80px_minmax(0,1fr)] gap-3">
            <dt className="text-fg-secondary">{content.message.subject}</dt>
            <dd className="break-words font-medium">{correspondence.subject}</dd>
          </div>
        </dl>

        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background px-5 py-6 sm:px-7">
          <pre
            aria-label={content.message.messageLabel}
            className="select-text whitespace-pre-wrap [overflow-wrap:anywhere] font-sans text-sm leading-6 text-fg"
          >
            {correspondence.body}
          </pre>
        </div>

        <footer className="shrink-0 space-y-3 border-t border-border p-4 sm:p-5">
          <p className="text-xs leading-5 text-fg-secondary">
            {manual ? copy.manualDeliveryHint : copy.deliveryHint}
          </p>

          <p role="status" className={status === "idle" ? "sr-only" : "text-sm text-fg-secondary"}>
            {status === "copied" ? copy.copied : status === "failed" ? copy.copyFailed : ""}
          </p>

          <div className="flex flex-wrap justify-end gap-2">
            <Button data-analytics-id="contact.review.copy" type="button" variant={manual ? undefined : "secondary"} className="gap-2" onClick={copyMessage}>
              <Copy aria-hidden="true" className="size-4" />
              {copy.copy}
            </Button>
            <Button
              type="button"
              data-analytics-id="contact.review.compose-email"
              variant={manual ? "secondary" : undefined}
              className="gap-2"
              onClick={() => {
                trackContactCta("compose-email");
                openContactMailto(correspondence.mailto);
              }}
            >
              <Mail aria-hidden="true" className="size-4" />
              {manual ? copy.openDraft : content.message.openEmail}
            </Button>
          </div>
        </footer>
      </div>
    </Dialog>
  );
}
