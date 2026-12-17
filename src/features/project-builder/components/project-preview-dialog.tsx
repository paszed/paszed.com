"use client";

import { useId } from "react";
import { X } from "lucide-react";
import { Dialog } from "@/ui/primitives/dialog/dialog";
import type { ProjectDraft } from "../domain/types";
import type { ProjectBuilderContent } from "../content";
import { ProjectPreview } from "../preview/project-preview";

interface ProjectPreviewDialogProps {
  draft: ProjectDraft;
  content: ProjectBuilderContent;
  onClose: () => void;
}

export function ProjectPreviewDialog({
  draft,
  content,
  onClose,
}: ProjectPreviewDialogProps) {
  const titleId = useId();

  return (
    <Dialog
      labelledBy={titleId}
      onDismiss={onClose}
      className="flex h-[100dvh] max-h-[100dvh] w-full max-w-none flex-col rounded-none border-0 pt-[var(--site-safe-top)] pb-[var(--site-safe-bottom)] sm:m-auto sm:h-[90dvh] sm:max-w-4xl sm:rounded-sm sm:border"
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border p-3">
        <h2 id={titleId} className="text-lg font-semibold">
          {content.preview.title}
        </h2>
        <button
          type="button"
          data-dialog-initial-focus
          data-analytics-id="project-builder.preview.close"
          aria-label={content.actions.close}
          onClick={onClose}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-border focus-visible:outline-2 focus-visible:outline-accent"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-2">
        <ProjectPreview draft={draft} content={content.preview} hideHeader />
      </div>
    </Dialog>
  );
}
