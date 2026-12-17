import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Loading from "@/app/[locale]/loading";

vi.mock("@/i18n/locale-provider", () => ({
  useFeedbackContent: () => ({ loading: "Loading" }),
}));

describe("Page loading presentation", () => {
  it("renders a brand-only loading state with accessible status", () => {
    render(<Loading />);

    const status = screen.getByRole("status");

    expect(status).toHaveAttribute("aria-busy", "true");
    expect(within(status).getByText("Loading")).toHaveClass("sr-only");
    expect(status.querySelector(".paszed-loading-mark")).toBeInTheDocument();
  });
});
