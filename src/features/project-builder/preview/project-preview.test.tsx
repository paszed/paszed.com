import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Specimen } from "./specimen/specimen";
import { getSpecimenStyle } from "./specimen/specimen-tokens";
import type { BuildTypeId, BuildFunctionId } from "./specimen/specimen-types";
import { appearanceIds, colorIds, colorAccentIds } from "../domain/catalog";
import { createProjectDraft } from "../domain/draft";
import { resolveProjectPreview } from "./resolve-project-preview";
import { ProjectPreview } from "./project-preview";
import { getProjectBuilder } from "@/content/project-builder";

const variants = {
  "landing-page": [
    "present-product", "present-service", "collect-leads",
    "drive-signups", "announce-something", "validate-idea",
  ],
  website: [
    "business-presence", "portfolio", "product-service-site",
    "directory", "information-site", "website-other",
  ],
  "web-app": [
    "dashboard", "customer-portal", "internal-tool",
    "data-manager", "booking-scheduling", "tracker-workflow",
  ],
  commerce: [
    "store-products", "store-services", "store-enquiry",
  ],
  "mobile-app": [
    "dashboard", "customer-portal", "internal-tool",
    "data-manager", "booking-scheduling", "tracker-workflow",
  ],
  form: [
    "contact-information", "application-information", "onboarding",
    "questionnaire", "signup", "request",
  ],
  calculator: [
    "estimate-cost", "calculate-total", "compare-values",
    "convert-values", "calculate-score", "show-result",
  ],
  other: [
    "other-interface", "other-automation", "other-integration",
    "other-prototype", "other-existing", "other-describe",
  ],
} as const satisfies Record<BuildTypeId, readonly BuildFunctionId[]>;

describe("Project preview compositions", () => {
  for (const [type, functions] of Object.entries(variants)) {
    const buildType = type as BuildTypeId;

    describe(buildType, () => {
      it.each<BuildFunctionId | undefined>([undefined, ...functions])(
        "renders the %s composition",
        (buildFunction) => {
          const { container } = render(
            <Specimen
              buildType={buildType}
              buildFunction={buildFunction}
              appearance="minimal"
              color="neutral"
              colorAccent="primary"
            />,
          );

          const specimen = container.querySelector(`[data-build="${buildType}"]`);

          expect(specimen).toBeInTheDocument();
          expect(specimen).toHaveAttribute("data-appearance", "minimal");
          expect(specimen).toHaveAttribute("data-color", "neutral");
          if (buildType === "mobile-app") {
            expect(specimen).not.toBeEmptyDOMElement();
            expect(specimen).toHaveTextContent(/\S/);
          } else {
            expect(specimen?.querySelector(".specimen-content")).not.toBeEmptyDOMElement();
          }
        },
      );
    });
  }
});

describe("Project preview design tokens", () => {
  it("provides complete defaults", () => {
    const style = getSpecimenStyle();

    expect(style["--specimen-canvas"]).toBeTruthy();
    expect(style["--specimen-accent"]).toBeTruthy();
    expect(style["--specimen-accent-fg"]).toBeTruthy();
  });

  for (const appearance of appearanceIds) {
    for (const color of colorIds) {
      it.each(colorAccentIds)(`${appearance} / ${color} / %s`, (accent) => {
        const style = getSpecimenStyle(appearance, color, accent);

        expect(style["--specimen-canvas"]).toMatch(/^#[0-9a-f]{6}$/i);
        expect(style["--specimen-fg"]).toMatch(/^#[0-9a-f]{6}$/i);
        expect(style["--specimen-surface"]).toMatch(/^#[0-9a-f]{6}$/i);
        expect(style["--specimen-border"]).toMatch(/^#[0-9a-f]{6}$/i);
        expect(style["--specimen-accent"]).toMatch(/^#[0-9a-f]{6}$/i);
        expect(style["--specimen-accent-fg"]).toMatch(/^#[0-9a-f]{6}$/i);
      });
    }
  }
});

describe("Project preview resolution", () => {
  it("does not render a specimen before a type is selected", () => {
    expect(resolveProjectPreview(createProjectDraft())).toBeNull();
  });

  it("does not render a visual specimen for nonvisual projects", () => {
    expect(resolveProjectPreview({
      ...createProjectDraft(),
      projectType: "automation",
      visual: false,
    })).toBeNull();
  });

  it.each([
    ["landing-page", "landing-page"],
    ["website", "website"],
    ["commerce", "commerce"],
    ["web-app", "web-app"],
    ["mobile-app", "mobile-app"],
    ["community", "web-app"],
    ["form", "form"],
    ["calculator", "calculator"],
    ["custom", "other"],
  ] as const)("maps %s to %s", (projectType, buildType) => {
    expect(resolveProjectPreview({
      ...createProjectDraft(),
      projectType,
      visual: true,
    })).toMatchObject({ buildType });
  });

  it("maps the selected calculator objective", () => {
    expect(resolveProjectPreview({
      ...createProjectDraft(),
      projectType: "calculator",
      visual: true,
      objectives: ["measure-performance"],
    })).toMatchObject({
      buildType: "calculator",
      buildFunction: "calculate-score",
    });
  });

  it("renders the empty preview before configuration", () => {
    const content = getProjectBuilder("en").preview;

    render(<ProjectPreview draft={createProjectDraft()} content={content} />);

    expect(screen.getByText(content.empty)).toBeInTheDocument();
  });
});


describe("Project preview capability integration", () => {
  const content = getProjectBuilder("en").preview;

  it("shows a product storefront for commerce projects", () => {
    render(<ProjectPreview
      content={content}
      draft={{
        ...createProjectDraft(),
        projectType: "commerce",
        visual: true,
        objectives: ["sell-products"],
      }}
    />);

    expect(screen.getByText("Studio essentials")).toBeInTheDocument();
    expect(screen.queryByText("Order summary")).not.toBeInTheDocument();
    expect(screen.queryByText("Membership")).not.toBeInTheDocument();
  });

  it("shows services, checkout and membership when selected", () => {
    render(<ProjectPreview
      content={content}
      draft={{
        ...createProjectDraft(),
        projectType: "commerce",
        visual: true,
        objectives: ["sell-services"],
        capabilities: ["cart-checkout", "subscriptions"],
      }}
    />);

    expect(screen.getByText("Find the right service")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Consultation" })).toBeInTheDocument();
    expect(screen.getByText("Order summary")).toBeInTheDocument();
    expect(screen.getByText("Checkout")).toBeInTheDocument();
    expect(screen.getByText("Membership")).toBeInTheDocument();
  });

  it("supports checkout when payments are requested independently", () => {
    render(<ProjectPreview
      content={content}
      draft={{
        ...createProjectDraft(),
        projectType: "commerce",
        visual: true,
        capabilities: ["payments"],
      }}
    />);

    expect(screen.getByText("Checkout")).toBeInTheDocument();
  });

  it("renders selected mobile application capabilities", () => {
    const { container } = render(<ProjectPreview
      content={content}
      draft={{
        ...createProjectDraft(),
        projectType: "mobile-app",
        visual: true,
        capabilities: ["authentication", "payments", "subscriptions"],
      }}
    />);

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("View payment methods")).toBeInTheDocument();
    expect(screen.getByText("Manage membership")).toBeInTheDocument();
    expect(container.querySelector("header .lucide-user-round"))
      .toBeInTheDocument();
  });

  it("omits unselected mobile application capabilities", () => {
    render(<ProjectPreview
      content={content}
      draft={{
        ...createProjectDraft(),
        projectType: "mobile-app",
        visual: true,
      }}
    />);

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.queryByText("View payment methods")).not.toBeInTheDocument();
    expect(screen.queryByText("Manage membership")).not.toBeInTheDocument();
  });
});
