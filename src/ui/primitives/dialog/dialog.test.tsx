import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog } from "./dialog";

const prototype = HTMLDialogElement.prototype;
const showModalDescriptor = Object.getOwnPropertyDescriptor(prototype, "showModal");
const closeDescriptor = Object.getOwnPropertyDescriptor(prototype, "close");

function restoreMethod(name: string, descriptor?: PropertyDescriptor) {
  if (descriptor) {
    Object.defineProperty(prototype, name, descriptor);
  } else {
    Reflect.deleteProperty(prototype, name);
  }
}

afterEach(() => {
  cleanup();
  restoreMethod("showModal", showModalDescriptor);
  restoreMethod("close", closeDescriptor);
  vi.restoreAllMocks();
});

function Harness({ onConfirm }: { onConfirm: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Start over</button>
      {open ? (
        <Dialog
          role="alertdialog"
          labelledBy="dialog-heading"
          describedBy="dialog-description"
          onDismiss={() => setOpen(false)}
        >
          <h2 id="dialog-heading">Discard project?</h2>
          <p id="dialog-description">Your changes will be lost.</p>
          <button data-dialog-initial-focus onClick={() => setOpen(false)}>
            Cancel
          </button>
          <button onClick={() => {
            onConfirm();
            setOpen(false);
          }}>
            Confirm
          </button>
        </Dialog>
      ) : null}
    </>
  );
}

function setup() {
  const onConfirm = vi.fn();

  render(<Harness onConfirm={onConfirm} />);

  const trigger = screen.getByRole("button", { name: "Start over" });

  trigger.focus();
  fireEvent.click(trigger);

  return {
    onConfirm,
    trigger,
    dialog: screen.getByRole("alertdialog", { name: "Discard project?" }),
  };
}

describe("Dialog", () => {
  it("opens a modal, focuses Cancel and restores focus on dismissal", () => {
    const showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute("open", "");
    });

    const close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute("open");
    });

    Object.defineProperty(prototype, "showModal", {
      configurable: true,
      value: showModal,
    });

    Object.defineProperty(prototype, "close", {
      configurable: true,
      value: close,
    });

    const { dialog, trigger, onConfirm } = setup();

    expect(showModal).toHaveBeenCalledOnce();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("Your changes will be lost.");
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(close).toHaveBeenCalledOnce();
    expect(trigger).toHaveFocus();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("supports dismissal through the native cancel event", () => {
    Object.defineProperty(prototype, "showModal", {
      configurable: true,
      value: undefined,
    });

    Object.defineProperty(prototype, "close", {
      configurable: true,
      value: undefined,
    });

    const { dialog, onConfirm } = setup();

    expect(dialog).toHaveAttribute("open");

    fireEvent(dialog, new Event("cancel", { cancelable: true }));

    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("confirms only through the explicit confirmation action", () => {
    Object.defineProperty(prototype, "showModal", {
      configurable: true,
      value: undefined,
    });

    const { onConfirm } = setup();

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });
});


describe("Dialog lifecycle safeguards", () => {
  it("does not close a dialog that has already been closed", () => {
    const close = vi.fn();

    Object.defineProperty(prototype, "showModal", {
      configurable: true,
      value: undefined,
    });

    Object.defineProperty(prototype, "close", {
      configurable: true,
      value: close,
    });

    const view = render(
      <Dialog labelledBy="heading" onDismiss={vi.fn()}>
        <h2 id="heading">Preview</h2>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog", { name: "Preview" });
    dialog.removeAttribute("open");

    view.unmount();

    expect(close).not.toHaveBeenCalled();
  });

  it("does not restore focus to a disconnected opener", () => {
    Object.defineProperty(prototype, "showModal", {
      configurable: true,
      value: undefined,
    });

    const opener = document.createElement("button");
    document.body.append(opener);
    opener.focus();

    const restoreFocus = vi.spyOn(opener, "focus");

    const view = render(
      <Dialog labelledBy="heading" onDismiss={vi.fn()}>
        <h2 id="heading">Preview</h2>
      </Dialog>,
    );

    opener.remove();
    view.unmount();

    expect(restoreFocus).not.toHaveBeenCalled();
  });
});


it("handles an opener outside the HTML element hierarchy", () => {
  Object.defineProperty(prototype, "showModal", {
    configurable: true,
    value: undefined,
  });

  const opener = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg",
  );

  opener.setAttribute("tabindex", "0");
  document.body.append(opener);

  try {
    opener.focus();
    expect(document.activeElement).toBe(opener);

    const view = render(
      <Dialog labelledBy="heading" onDismiss={vi.fn()}>
        <h2 id="heading">Preview</h2>
      </Dialog>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    view.unmount();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  } finally {
    opener.remove();
  }
});
