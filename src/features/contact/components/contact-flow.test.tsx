import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ContactFlow } from "@/features/contact/components/contact-flow";
import { getContact } from "@/content/contact";

const content = getContact("en");

afterEach(cleanup);

describe("ContactFlow", () => {
  it("starts on the contact routes", () => {
    render(<ContactFlow />);
    for (const route of Object.values(content.routes)) {
      expect(screen.getByRole("button", {
        name: new RegExp(route.label),
      })).toBeInTheDocument();
    }
  });

  it("opens the composer when a topic is chosen", () => {
    render(<ContactFlow />);
    fireEvent.click(screen.getByRole("button", { name: /Technology/ }));
    expect(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.technical.label}`,
    })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Edvard Pasz")).toBeInTheDocument();
    expect(screen.getByText("edvard@paszed.com")).toBeInTheDocument();
  });

  it("opens a preselected topic directly", () => {
    render(<ContactFlow initialTopic="sponsors" />);
    expect(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.sponsors.label}`,
    })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByLabelText(content.message.name)).toBeInTheDocument();
  });

  it("switches topics without losing the draft", () => {
    render(<ContactFlow initialTopic="general" />);

    const fields = [
      [content.message.name, "Test User"],
      [content.message.email, "test@example.com"],
      [content.message.subject, "A question"],
      [content.message.messageLabel, "Hello there"],
    ] as const;

    for (const [label, value] of fields) {
      fireEvent.change(screen.getByLabelText(label), {
        target: { value },
      });
    }

    fireEvent.click(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.general.label}`,
    }));
    fireEvent.click(screen.getByRole("button", {
      name: content.routes.technical.label,
    }));

    expect(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.technical.label}`,
    })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText(content.routes.technical.description))
      .toBeVisible();

    for (const [label, value] of fields) {
      expect(screen.getByLabelText(label)).toHaveValue(value);
    }

    expect(screen.getByRole("button", { name: content.message.openEmail }))
      .toBeEnabled();
  });
});
