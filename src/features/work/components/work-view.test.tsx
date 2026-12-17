import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getWork } from "@/content/work";
import { workOfferings } from "@/config/work";
import { localizePath } from "@/i18n";
import { WorkView } from "./work-view";

afterEach(cleanup);

describe("WorkView", () => {
  it.each(["en", "de", "hu"] as const)(
    "renders localized offerings and contextual links in %s",
    locale => {
      const content = getWork(locale);

      render(<WorkView content={content} locale={locale} />);

      expect(screen.getByRole("heading", {
        name: content.title,
      })).toBeInTheDocument();

      expect(screen.getByRole("heading", {
        name: content.process.title,
        level: 2,
      })).toBeInTheDocument();

      for (const step of content.process.steps) {
        expect(screen.getByRole("heading", {
          name: step.title,
          level: 3,
        })).toBeInTheDocument();
        expect(screen.getByText(step.description)).toBeInTheDocument();
      }

      for (const { id, topic } of workOfferings) {
        const offering = content.offerings[id];

        expect(screen.getByRole("heading", {
          name: offering.title,
        })).toBeInTheDocument();

        expect(screen.getByText(offering.description)).toBeInTheDocument();

        for (const capability of offering.capabilities) {
          expect(screen.getAllByText(capability).length).toBeGreaterThan(0);
        }

        expect(screen.getByRole("link", {
          name: `${content.inquire}: ${offering.title}`,
        })).toHaveAttribute(
          "href",
          `${localizePath("/contact", locale)}?topic=${topic}&offering=${id}`,
        );
      }

      expect(screen.getByRole("link", {
        name: content.builder.action,
      })).toHaveAttribute("href", localizePath("/work/project", locale));

      expect(screen.getByRole("link", {
        name: content.correspondence.action,
      })).toHaveAttribute("href", localizePath("/contact", locale));
    },
  );
});
