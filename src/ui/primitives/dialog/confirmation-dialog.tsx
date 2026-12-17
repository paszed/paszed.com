"use client";

import { useId } from "react";
import { Button } from "@/ui/primitives/button";
import { Dialog } from "./dialog";

interface ConfirmationDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmationDialog({
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmationDialogProps) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <Dialog
      role="alertdialog"
      labelledBy={titleId}
      describedBy={descriptionId}
      className="max-w-md"
      onDismiss={onCancel}
    >
      <div className="p-5 sm:p-6">
        <h2 id={titleId} className="text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p id={descriptionId} className="mt-3 text-sm leading-6 text-fg-secondary">
          {description}
        </p>
      </div>

      <footer className="flex flex-wrap justify-end gap-2 border-t border-border p-4 sm:p-5">
        <Button
          type="button"
          variant="secondary"
          data-dialog-initial-focus
          onClick={onCancel}
        >
          {cancelLabel}
        </Button>
        <Button type="button" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </footer>
    </Dialog>
  );
}
