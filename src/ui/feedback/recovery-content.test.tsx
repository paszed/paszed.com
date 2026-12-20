// @vitest-environment jsdom

import Link from "next/link";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RecoveryContent } from "./recovery-content";

describe("RecoveryContent", () => {
  it("renders recovery information and supplied actions", () => {
    render(
      <RecoveryContent
        title="Service unavailable"
        description="Please try again."
        headingClassName="custom-heading"
        reference="ABC123"
        referenceLabel="Reference"
      >
        <button>Retry</button>
        <Link href="/">Home</Link>
      </RecoveryContent>,
    );

    expect(screen.getByRole("heading", {
      name: "Service unavailable",
      level: 1,
    })).toHaveClass("custom-heading");

    expect(screen.getByText("Please try again.")).toBeVisible();
    expect(screen.getByText("Reference: ABC123")).toBeVisible();
    expect(screen.getByRole("button", { name: "Retry" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  });

  it("omits an unspecified reference", () => {
    render(
      <RecoveryContent
        title="Page not found"
        description="This page does not exist."
        headingClassName="custom-heading"
        referenceLabel="Reference"
      >
        <Link href="/">Home</Link>
      </RecoveryContent>,
    );

    expect(screen.queryByText(/^Reference:/)).not.toBeInTheDocument();
  });
});
