import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WebsiteComposition } from "./compositions/website";
import { HeroModule } from "./modules/hero";
import { SPECIMEN_CONTENT } from "./content/specimen-content";

afterEach(cleanup);

describe("Website specimen variants", () => {
  it("renders the lead generation form", () => {
    render(
      <WebsiteComposition buildFunction="website-lead-generation" />,
    );

    expect(screen.getByText("Build something better")).toBeInTheDocument();
    expect(screen.getByText("Start a conversation")).toBeInTheDocument();
    expect(screen.getByText("Your project")).toBeInTheDocument();
    expect(screen.getByText("Send inquiry")).toBeInTheDocument();
  });

  it("renders the registration form", () => {
    render(
      <WebsiteComposition buildFunction="website-registration" />,
    );

    expect(screen.getByText("Your next chapter starts here")).toBeInTheDocument();
    expect(screen.getByText("Join Northstar")).toBeInTheDocument();
    expect(screen.getByText("Password")).toBeInTheDocument();
    expect(screen.getByText("Register")).toBeInTheDocument();
  });

  it("renders the directory layout", () => {
    render(<WebsiteComposition buildFunction="directory" />);

    expect(screen.getByText("Find the right connection")).toBeInTheDocument();
    expect(screen.getByText("Search directory")).toBeInTheDocument();
    expect(screen.getByText("Engineering")).toBeInTheDocument();
  });

  it("falls back to the business presence layout for incompatible functions", () => {
    render(<WebsiteComposition buildFunction="calculate-score" />);

    expect(screen.getByText("Built with purpose")).toBeInTheDocument();
    expect(screen.getByText("Discover our work")).toBeInTheDocument();
  });

  it("uses the business presence layout by default", () => {
    render(<WebsiteComposition />);

    expect(screen.getByText("Built with purpose")).toBeInTheDocument();
  });
});

describe("Hero specimen variants", () => {
  it("renders both actions in the standard layout", () => {
    render(<HeroModule />);

    expect(screen.getByText(SPECIMEN_CONTENT.headline)).toBeInTheDocument();
    expect(screen.getByText(SPECIMEN_CONTENT.primaryAction)).toBeInTheDocument();
    expect(screen.getByText(SPECIMEN_CONTENT.secondaryAction)).toBeInTheDocument();
  });

  it("omits the secondary action in the compact layout", () => {
    render(<HeroModule compact />);

    expect(screen.getByText(SPECIMEN_CONTENT.headline)).toBeInTheDocument();
    expect(screen.getByText(SPECIMEN_CONTENT.primaryAction)).toBeInTheDocument();
    expect(screen.queryByText(SPECIMEN_CONTENT.secondaryAction)).not.toBeInTheDocument();
  });
});
