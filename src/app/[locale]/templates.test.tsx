// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutTemplate from "./about/template";
import ContactTemplate from "./contact/template";
import CookiesTemplate from "./cookies/template";
import ImprintTemplate from "./imprint/template";
import PrivacyTemplate from "./privacy/template";
import ProjectsTemplate from "./projects/template";
import SpecsTemplate from "./specs/template";

const templates = [
  ["about", AboutTemplate],
  ["contact", ContactTemplate],
  ["cookies", CookiesTemplate],
  ["imprint", ImprintTemplate],
  ["privacy", PrivacyTemplate],
  ["projects", ProjectsTemplate],
  ["specs", SpecsTemplate],
] as const;

describe("localized route templates", () => {
  it.each(templates)("%s preserves content within the transition", (_, Template) => {
    render(<Template><h1>Page content</h1></Template>);
    const heading = screen.getByRole("heading", { name: "Page content" });
    expect(heading.parentElement).toHaveClass("motion-page");
  });
});
