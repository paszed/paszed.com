import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Loading from "@/app/[locale]/loading";

vi.mock("@/i18n/locale-provider", () => ({
  useFeedbackContent: () => ({ loading: "Loading" }),
}));

describe("Page loading presentation", () => {
  it("renders the branded full-page loading state with accessible status", () => {
    render(<Loading />);

    const status = screen.getByRole("status");

    expect(status).toHaveAttribute("aria-busy", "true");
    expect(within(status).getByText("Loading")).toBeVisible();
    expect(status.querySelector(".system-state-animated")).toBeInTheDocument();
    expect(status.querySelector(".system-state-mark")?.tagName.toLowerCase()).toBe("svg");
    expect(status.querySelector(".system-state-mark")).toHaveClass("size-28", "sm:size-36");
  });
});
