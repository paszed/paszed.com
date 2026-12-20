// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button, buttonStyles, type ButtonVariant } from "./button";
import { buttonVariants } from "./button-presentation";

const variants: ButtonVariant[] = ["primary", "secondary", "ghost"];

describe("Button", () => {
  it("defaults to a non-submitting primary button", () => {
    render(<Button>Continue</Button>);

    const button = screen.getByRole("button", { name: "Continue" });

    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveClass("inline-flex", "min-h-12", "font-semibold");
    expect(button.className).toBe(buttonStyles("primary"));
    expect(buttonStyles()).toBe(buttonStyles("primary"));
  });

  it.each(variants)("supports the %s variant", (variant) => {
    render(<Button variant={variant}>Action</Button>);

    const button = screen.getByRole("button", { name: "Action" });

    expect([...button.classList]).toEqual(expect.arrayContaining(
      buttonVariants[variant].split(" "),
    ));
  });

  it("forwards attributes and permits explicit styling overrides", () => {
    render(
      <Button
        type="submit"
        id="submit"
        className="min-h-10 custom-button"
      >
        Submit
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Submit" });

    expect(button).toHaveAttribute("type", "submit");
    expect(button).toHaveAttribute("id", "submit");
    expect(button).toHaveClass("min-h-10", "custom-button");
    expect(button).not.toHaveClass("min-h-12");
  });

  it("prevents activation while disabled", () => {
    const onClick = vi.fn();

    render(<Button disabled onClick={onClick}>Retry</Button>);

    const button = screen.getByRole("button", { name: "Retry" });

    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("forwards activation when enabled", () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Retry</Button>);

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
