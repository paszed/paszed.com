import { createContactMailto, openContactMailto } from "./contact-mailto";
import { contactLimits } from "./contact-limits";
import { trackContactCta } from "@/analytics";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ContactMessageStep } from "./contact-message-step";
import type { ContactDraft } from "./contact-types";
import { getContact } from "@/content/contact";
import { contactRoutes } from "@/config/contact";

const content = getContact("en");

const draft: ContactDraft = {
  topic: "technical",
  name: "Test User",
  email: "test@example.com",
  subject: "Technical question",
  message: "Hello & thank you!",
};

vi.mock("./contact-mailto", async (importOriginal) => ({
  ...await importOriginal<typeof import("./contact-mailto")>(),
  openContactMailto: vi.fn(),
}));

vi.mock("@/analytics", () => ({
  trackContactCta: vi.fn(),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function setup(overrides: Partial<ContactDraft> = {}) {
  const onChange = vi.fn();

  render(<ContactMessageStep
    draft={{ ...draft, ...overrides }}
    content={content}
    onChange={onChange}
  />);

  return { onChange };
}

function emailAction() {
  return screen.getByRole("button", {
    name: content.message.openEmail,
  });
}

describe("Contact message step", () => {
  it.each(contactRoutes)("displays the selected $value route", route => {
    setup({ topic: route.value });

    expect(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes[route.value].label}`,
    })).toHaveAttribute("aria-expanded", "false");

    expect(screen.getByText(route.owner)).toBeInTheDocument();
    expect(screen.getByText(route.email)).toBeInTheDocument();

    for (const use of content.routes[route.value].goodFor) {
      expect(
        screen.getAllByText(use).filter(
          (element) => !element.closest("[aria-hidden=true]"),
        ),
      ).toHaveLength(1);
    }
  });

  it("displays the default route without enabling delivery when no topic is selected", () => {
    setup({ topic: null });

    expect(screen.getByText("edvard@paszed.com")).toBeInTheDocument();
    expect(emailAction()).toBeDisabled();
  });

  it.each(["name", "email", "subject", "message"] as const)(
    "disables delivery when %s is incomplete",
    field => {
      setup({ [field]: "   " });

      expect(emailAction()).toBeDisabled();
    },
  );

  it("submits valid correspondence through the email launcher", () => {
    setup();

    const button = emailAction();
    expect(button).toBeEnabled();
    expect(button).toHaveAttribute("type", "submit");
    expect(button.closest("form")).not.toBeNull();

    fireEvent.click(button);

    expect(openContactMailto).toHaveBeenCalledExactlyOnceWith(
      createContactMailto(draft),
    );
    expect(trackContactCta).toHaveBeenCalledExactlyOnceWith("compose-email");
  });

  it("does not deliver an invalid email address", () => {
    setup({ email: "invalid" });

    expect(emailAction()).toBeDisabled();
    fireEvent.click(emailAction());

    expect(openContactMailto).not.toHaveBeenCalled();
    expect(trackContactCta).not.toHaveBeenCalled();
  });

  it("rejects invalid drafts even when submission is triggered directly", () => {
    setup({ subject: "   " });

    fireEvent.submit(emailAction().closest("form")!);

    expect(openContactMailto).not.toHaveBeenCalled();
    expect(trackContactCta).not.toHaveBeenCalled();
  });

  it.each([
    ["name", content.message.name],
    ["email", content.message.email],
    ["subject", content.message.subject],
    ["message", content.message.messageLabel],
  ] as const)("enforces the character limit for %s", (field, label) => {
    setup();

    expect(screen.getByLabelText(label)).toHaveAttribute(
      "maxlength",
      String(contactLimits[field]),
    );
  });

  it.each([
    ["name", content.message.name],
    ["email", content.message.email],
    ["subject", content.message.subject],
    ["message", content.message.messageLabel],
  ] as const)("forwards changes to %s", (field, label) => {
    const { onChange } = setup();

    fireEvent.change(screen.getByLabelText(label), {
      target: { value: "updated" },
    });

    expect(onChange).toHaveBeenCalledExactlyOnceWith({
      [field]: "updated",
    });
  });

  it("allows switching topics directly", () => {
    const { onChange } = setup();

    fireEvent.click(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.technical.label}`,
    }));
    fireEvent.click(screen.getByRole("button", {
      name: content.routes.general.label,
    }));

    expect(onChange).toHaveBeenCalledExactlyOnceWith({
      topic: "general",
    });
  });
});

describe("Contact message field validation", () => {
  it.each([
    ["name", content.message.name],
    ["email", content.message.email],
    ["subject", content.message.subject],
    ["message", content.message.messageLabel],
  ] as const)("validates %s after blur", (field, label) => {
    setup({ [field]: "" });
    const input = screen.getByLabelText(label);
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    fireEvent.blur(input);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(content.message.validation.required))
      .toBeInTheDocument();
  });

  it("does not display errors after blurring valid fields", () => {
    setup();
    for (const label of [
      content.message.name,
      content.message.email,
      content.message.subject,
      content.message.messageLabel,
    ]) {
      const input = screen.getByLabelText(label);
      fireEvent.blur(input);
      expect(input).not.toHaveAttribute("aria-invalid", "true");
    }
    expect(emailAction()).toBeEnabled();
  });

  it("displays the localized invalid email error", () => {
    setup({ email: "invalid" });
    const input = screen.getByLabelText(content.message.email);
    fireEvent.blur(input);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText(content.message.validation.invalidEmail))
      .toBeInTheDocument();
  });

  it("clears a touched field error after the draft is corrected", () => {
    const onChange = vi.fn();
    const view = render(<ContactMessageStep
      draft={{ ...draft, email: "invalid" }}
      content={content}
      onChange={onChange}
    />);
    const input = screen.getByLabelText(content.message.email);
    fireEvent.blur(input);
    expect(input).toHaveAttribute("aria-invalid", "true");
    view.rerender(<ContactMessageStep
      draft={draft}
      content={content}
      onChange={onChange}
    />);
    expect(input).not.toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(content.message.validation.invalidEmail))
      .not.toBeInTheDocument();
    expect(emailAction()).toBeEnabled();
  });
});
