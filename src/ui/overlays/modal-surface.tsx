"use client";

import * as Dialog from "@radix-ui/react-dialog";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ModalSurfaceProps = ComponentProps<typeof Dialog.Content> & {
  overlayClassName?: string;
};

export function ModalSurface({
  overlayClassName,
  children,
  ...props
}: ModalSurfaceProps) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className={cn(
          "fixed inset-0 z-[100] bg-black/75 backdrop-blur-[3px]",
          overlayClassName,
        )}
      />
      <Dialog.Content {...props}>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
