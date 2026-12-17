"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DialogProps {
  children: ReactNode;
  labelledBy: string;
  describedBy?: string;
  role?: "dialog" | "alertdialog";
  className?: string;
  onDismiss: () => void;
}

export function Dialog({
  children,
  labelledBy,
  describedBy,
  role = "dialog",
  className,
  onDismiss,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // The dialog ref is attached before this mount effect runs.
    const element = ref.current!;

    const previous = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    if (typeof element.showModal === "function") {
      element.showModal();
    } else {
      element.setAttribute("open", "");
    }

    element.querySelector<HTMLElement>("[data-dialog-initial-focus]")?.focus();

    return () => {
      if (element.open) {
        if (typeof element.close === "function") {
          element.close();
        } else {
          element.removeAttribute("open");
        }
      }

      if (previous?.isConnected) previous.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      role={role}
      aria-modal="true"
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      className={cn(
        "fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-2xl overflow-auto rounded-sm border border-border bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </dialog>
  );
}
