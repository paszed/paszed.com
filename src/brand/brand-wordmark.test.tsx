import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { brand } from "./brand";
import { BrandWordmark } from "./brand-wordmark";

describe("BrandWordmark", () => {
  it("renders the emblem and wordmark in an accessible home link", () => {
    render(<BrandWordmark />);
    const link = screen.getByRole("link", { name: "Paszed home" });
    expect(link).toHaveAttribute("href", "/");
    expect(link).toHaveTextContent(brand.wordmark);
    expect(link.querySelector("[aria-hidden=true]")).toHaveClass("bg-accent");
    expect(link.querySelector("[aria-hidden=true]")).toHaveClass("size-10");
  });

  it("supports the large brand variant", () => {
    render(<BrandWordmark size="large" />);
    const link = screen.getByRole("link", { name: "Paszed home" });
    expect(link.querySelector("[aria-hidden=true]")).toHaveClass("size-14");
    expect(link).toHaveTextContent(brand.wordmark);
  });

  it("accepts a localized href and custom className", () => {
    render(<BrandWordmark href="/de" className="custom-wordmark" />);
    const link = screen.getByRole("link", { name: "Paszed home" });
    expect(link).toHaveAttribute("href", "/de");
    expect(link).toHaveClass("custom-wordmark");
  });
});
