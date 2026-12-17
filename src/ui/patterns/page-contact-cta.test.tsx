import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PageContactCta } from "./page-contact-cta";

afterEach(cleanup);

const content = {
  lead: "Have a project in mind?",
  description: "Explore working together.",
  cta: "Get in touch",
};

describe("PageContactCta", () => {
  it("renders the editorial presentation with optional content", () => {
    render(
      <PageContactCta
        content={{
          ...content,
          eyebrow: "Contact",
          emphasis: "Let us talk.",
        }}
        href="/contact"
        analyticsId="about.contact.cta"
      />,
    );

    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getByText("Let us talk.")).toBeInTheDocument();
    expect(screen.getByText(content.description)).toBeInTheDocument();

    const link = screen.getByRole("link", { name: content.cta });

    expect(link).toHaveAttribute("href", "/contact");
    expect(link).toHaveAttribute("data-analytics-id", "about.contact.cta");
  });

  it("renders the compact presentation with a custom destination", () => {
    render(
      <PageContactCta
        content={content}
        href="/de/work"
        analyticsId="projects.work.cta"
        variant="compact"
        className="mt-6"
      />,
    );

    expect(screen.getByText(content.lead)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: content.cta }))
      .toHaveAttribute("href", "/de/work");

    expect(screen.getByText(content.lead).closest("section"))
      .toHaveClass("mt-6", "border-t");
  });
});
