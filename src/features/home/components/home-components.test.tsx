import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { HomeContent } from "../types/home";
import { ContactSection } from "./contact-section";
import { Hero } from "./hero";
import { IntroductionSection } from "./introduction-section";

const hero: HomeContent["hero"] = {
  eyebrow: "Hero eyebrow",
  title: "Edvard",
  titleEmphasis: "Pasz",
  role: "Founder & Software Engineer",
  description: "Hero description",
  primaryCta: { label: "Explore work", href: "/work" },
  secondaryCta: { label: "About me", href: "/about" },
};

const introduction: HomeContent["introduction"] = {
  eyebrow: "Introduction eyebrow",
  statement: "Independent",
  statementEmphasis: "engineering.",
  description: "Introduction description",
  builderTitle: "Project Builder",
  builderDescription: "Prepare your project brief",
  builderSteps: [
    "Define your project",
    "Explore requirements and design",
    "Prepare your brief",
  ],
  builderCta: { label: "Configure your project", href: "/work/project" },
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
    expect(screen.getByText("Founder & Software Engineer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About me" })).toHaveAttribute(
      "href", "/de/about",
    );
    expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute(
      "href", "/de/work",
    );
    expect(screen.getByRole("link", { name: "Explore work" })).toHaveAttribute(
      "data-analytics-id", "home.hero.primary-cta",
    );
  });

  it("renders the introduction", () => {
    render(<IntroductionSection content={introduction} locale="hu" />);
    expect(screen.getByText("Introduction eyebrow")).toBeInTheDocument();
    expect(screen.getByText(/Independent/)).toHaveTextContent(
      "Independent engineering.",
    );
    expect(screen.getByText("Introduction description")).toBeInTheDocument();
    expect(screen.getByText("Prepare your project brief")).toBeInTheDocument();

    const builder = screen.getByRole("region", { name: "Project Builder" });

    expect(
      within(builder).getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual(introduction.builderSteps);

    expect(within(builder).getByRole("link")).toHaveAttribute(
      "data-analytics-id", "home.builder.cta",
    );
    expect(screen.getByRole("link", { name: "Configure your project" })).toHaveAttribute(
      "href", "/hu/work/project",
    );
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
