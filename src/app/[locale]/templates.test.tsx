// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AboutTemplate from "./(standard)/about/template";
import ContactTemplate from "./(standard)/contact/template";
import CookiesTemplate from "./(documents)/cookies/template";
import ImprintTemplate from "./(documents)/imprint/template";
import LegalTemplate from "./(documents)/legal/template";
import PrivacyTemplate from "./(documents)/privacy/template";
import ProjectsTemplate from "./(standard)/projects/template";
import SpecsTemplate from "./(standard)/specs/template";

const templates = [
  ["about", AboutTemplate],
  ["contact", ContactTemplate],
  ["cookies", CookiesTemplate],
  ["imprint", ImprintTemplate],
  ["legal", LegalTemplate],
  ["privacy", PrivacyTemplate],
  ["projects", ProjectsTemplate],
  ["specs", SpecsTemplate],
] as const;

describe("localized route templates", () => {
  it.each(templates)(
    "%s preserves content within the transition",
    (_, Template) => {
      render(
        <Template>
          <h1>Page content</h1>
        </Template>,
      );
      const heading = screen.getByRole("heading", { name: "Page content" });
      expect(heading.parentElement).toHaveClass("motion-page");
    },
  );
});
