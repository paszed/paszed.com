// @vitest-environment jsdom

import * as Dialog from "@radix-ui/react-dialog";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ModalSurface } from "./modal-surface";

describe("ModalSurface", () => {
  it("renders accessible modal content and configurable styling", () => {
    render(
      <Dialog.Root defaultOpen>
        <ModalSurface
          className="custom-dialog"
          overlayClassName="custom-overlay"
        >
          <Dialog.Title>Preferences</Dialog.Title>
          <Dialog.Description>Manage your settings.</Dialog.Description>
        </ModalSurface>
      </Dialog.Root>,
    );

    const dialog = screen.getByRole("dialog", { name: "Preferences" });

    expect(dialog).toHaveClass("custom-dialog");
    expect(dialog).toHaveAccessibleDescription("Manage your settings.");
    expect(document.querySelector(".custom-overlay")).toHaveClass("fixed", "inset-0");
  });

  it("dismisses on Escape and restores trigger focus", async () => {
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open preferences</Dialog.Trigger>
        <ModalSurface>
          <Dialog.Title>Preferences</Dialog.Title>
          <Dialog.Description>Manage your settings.</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </ModalSurface>
      </Dialog.Root>,
    );

    const trigger = screen.getByRole("button", { name: "Open preferences" });

    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    });
  });

  it("forwards custom focus restoration handlers", async () => {
    const onCloseAutoFocus = vi.fn();

    render(
      <Dialog.Root defaultOpen>
        <ModalSurface onCloseAutoFocus={onCloseAutoFocus}>
          <Dialog.Title>Preferences</Dialog.Title>
          <Dialog.Description>Manage your settings.</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </ModalSurface>
      </Dialog.Root>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    await waitFor(() => {
      expect(onCloseAutoFocus).toHaveBeenCalledTimes(1);
    });
  });
});
