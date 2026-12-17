import { workOfferings } from "@/config/work";
import type { ContactEntryPreset } from "./contact-types";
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

    expect(screen.getByRole("button", { name: content.correspondence.review }))
      .toBeEnabled();
  });
});


describe("Contact subject defaults", () => {
  it("suggests the subject when entering through a topic", () => {
    render(<ContactFlow />);

    fireEvent.click(screen.getByRole("button", {
      name: /Technology/,
    }));

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(content.correspondence.subjects.technical);
  });

  it("updates an untouched subject when switching topics", () => {
    render(<ContactFlow initialTopic="general" />);

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(content.correspondence.subjects.general);

    fireEvent.click(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes.general.label}`,
    }));

    fireEvent.click(screen.getByRole("button", {
      name: content.routes.technical.label,
    }));

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(content.correspondence.subjects.technical);
  });
});


describe("Contact entry presets", () => {
  const offering = workOfferings[0];

  const preset: ContactEntryPreset = {
    id: offering.id,
    topic: offering.topic,
    subject: "Project inquiry",
    guidance: "Describe your project goals.",
  };

  const otherTopic = preset.topic === "general" ? "technical" : "general";

  function switchTopic(from: typeof preset.topic, to: typeof preset.topic) {
    fireEvent.click(screen.getByRole("button", {
      name: `${content.message.yourRoute}: ${content.routes[from].label}`,
    }));

    fireEvent.click(screen.getByRole("button", {
      name: content.routes[to].label,
    }));
  }

  it("uses the matching preset when entering directly", () => {
    render(
      <ContactFlow initialTopic={preset.topic} initialPreset={preset} />,
    );

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(preset.subject);
  });

  it("applies the preset only to its matching topic", () => {
    render(
      <ContactFlow initialTopic={otherTopic} initialPreset={preset} />,
    );

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(content.correspondence.subjects[otherTopic]);

    switchTopic(otherTopic, preset.topic);

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(preset.subject);

    switchTopic(preset.topic, otherTopic);

    expect(screen.getByLabelText(content.message.subject))
      .toHaveValue(content.correspondence.subjects[otherTopic]);
  });
});
