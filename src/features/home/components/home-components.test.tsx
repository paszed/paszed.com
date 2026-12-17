import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HomeContent } from "../types/home";
import { ContactSection } from "./contact-section";
import { Hero } from "./hero";
import { IntroductionSection } from "./introduction-section";

const hero: HomeContent["hero"] = {
  eyebrow: "Hero eyebrow",
  title: "Edvard",
  titleEmphasis: "Pasz",
  description: "Hero description",
  primaryCta: { label: "Explore work", href: "/projects" },
};

const introduction: HomeContent["introduction"] = {
  eyebrow: "Introduction eyebrow",
  statement: "Independent",
  statementEmphasis: "engineering.",
  description: "Introduction description",
};

const contact: HomeContent["contact"] = {
  eyebrow: "Contact eyebrow",
  title: "Get in",
  titleEmphasis: "touch.",
  description: "Contact description",
  cta: { label: "Contact me", href: "/contact" },
};

describe("home components", () => {
  it("renders the hero and localizes its primary CTA", () => {
    render(<Hero content={hero} locale="de" />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Edvard\s*Pasz/);
    expect(screen.getByText("Hero eyebrow")).toBeInTheDocument();
    expect(screen.getByText("Hero description")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute(
      "href", "/de/projects",
    );
    expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute(
      "data-analytics-id", "home.hero.primary-cta",
    );
  });

  it("renders the introduction", () => {
    render(<IntroductionSection content={introduction} />);
    expect(screen.getByText("Introduction eyebrow")).toBeInTheDocument();
    expect(screen.getByText(/Independent/)).toHaveTextContent(
      "Independent engineering.",
    );
    expect(screen.getByText("Introduction description")).toBeInTheDocument();
  });

  it("renders the contact CTA with its analytics identifier", () => {
    render(<ContactSection content={contact} />);
    expect(screen.getByRole("heading", { level: 2 }))
      .toHaveTextContent("Get in touch.");
    expect(screen.getByText("Contact description")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Contact me" })).toHaveAttribute(
      "href", "/contact",
    );
    expect(screen.getByRole("link", { name: "Contact me" })).toHaveAttribute(
      "data-analytics-id", "home.contact.cta",
    );
  });

});
