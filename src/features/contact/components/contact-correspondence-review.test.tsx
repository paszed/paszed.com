import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getContact } from "@/content/contact";
import { trackContactCta, trackCopy } from "@/analytics";
import { ContactCorrespondenceReview } from "./contact-correspondence-review";
import { createContactCorrespondence, openContactMailto } from "./contact-mailto";
import type { ContactDraft } from "./contact-types";

vi.mock("@/analytics", () => ({
  trackContactCta: vi.fn(),
  trackCopy: vi.fn(),
}));

vi.mock("./contact-mailto", async (importOriginal) => ({
  ...await importOriginal<typeof import("./contact-mailto")>(),
  openContactMailto: vi.fn(),
}));

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
const content = getContact("en");

const draft: ContactDraft = {
  topic: "general",
  name: "Test User",
  email: "test@example.com",
  subject: "Project inquiry",
  message: "I would like to discuss a project.",
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();

  if (originalClipboard) {
    Object.defineProperty(navigator, "clipboard", originalClipboard);
  } else {
    Reflect.deleteProperty(navigator, "clipboard");
  }
});

function setup(overrides: Partial<ContactDraft> = {}) {
  const correspondence = createContactCorrespondence({
    ...draft,
    ...overrides,
  })!;

  const onEdit = vi.fn();

  render(
    <ContactCorrespondenceReview
      content={content}
      correspondence={correspondence}
      onEdit={onEdit}
    />,
  );

  return { correspondence, onEdit };
}

function mockClipboard(writeText = vi.fn().mockResolvedValue(undefined)) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });

  return writeText;
}

describe("Contact correspondence review", () => {
  it("displays the message without automatically opening an email", () => {
    setup();

    expect(screen.getByRole("dialog", {
      name: content.correspondence.review,
    })).toBeInTheDocument();

    expect(screen.getByText(draft.subject)).toBeInTheDocument();
    expect(screen.getByText(content.correspondence.deliveryHint)).toBeInTheDocument();
    expect(openContactMailto).not.toHaveBeenCalled();
  });

  it("opens a complete email only when requested", () => {
    const { correspondence } = setup();

    fireEvent.click(screen.getByRole("button", {
      name: content.message.openEmail,
    }));

    expect(openContactMailto).toHaveBeenCalledExactlyOnceWith(correspondence.mailto);
    expect(trackContactCta).toHaveBeenCalledExactlyOnceWith("compose-email");
  });

  it("copies the complete message and reports success", async () => {
    const writeText = mockClipboard();
    const { correspondence } = setup();

    fireEvent.click(screen.getByRole("button", {
      name: content.correspondence.copy,
    }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(content.correspondence.copied);
      expect(trackCopy).toHaveBeenCalledExactlyOnceWith("contact-correspondence");
    });

    expect(writeText).toHaveBeenCalledExactlyOnceWith(correspondence.body);
    expect(openContactMailto).not.toHaveBeenCalled();
  });

  it("reports clipboard failure without losing the message", async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error("Clipboard unavailable")));

    setup();

    fireEvent.click(screen.getByRole("button", {
      name: content.correspondence.copy,
    }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent(content.correspondence.copyFailed);
    });

    expect(screen.getByText(draft.subject)).toBeInTheDocument();
  });

  it("uses the manual delivery flow for long correspondence", async () => {
    const writeText = mockClipboard();

    const { correspondence } = setup({
      projectBrief: "é".repeat(900),
    });

    expect(screen.getByText(content.correspondence.manualDeliveryHint)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", {
      name: content.correspondence.copy,
    }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledExactlyOnceWith(correspondence.body);
    });

    fireEvent.click(screen.getByRole("button", {
      name: content.correspondence.openDraft,
    }));

    expect(openContactMailto).toHaveBeenCalledExactlyOnceWith(correspondence.mailto);
  });

  it("returns to the existing draft without launching email", () => {
    const { onEdit } = setup();

    fireEvent.click(screen.getByRole("button", {
      name: content.correspondence.edit,
    }));

    expect(onEdit).toHaveBeenCalledOnce();
    expect(openContactMailto).not.toHaveBeenCalled();
  });
});
