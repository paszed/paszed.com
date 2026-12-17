import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Field } from "./field";

afterEach(cleanup);

describe("Field", () => {
  it("associates the label with its control", () => {
    render(<Field label="Name"><input /></Field>);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
  });

  it("keeps the counter outside the accessible field name", () => {
    render(
      <Field label="Name" length={4} maxLength={80}>
        <input />
      </Field>,
    );
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Name" })).toBeInTheDocument();
  });

  it("preserves an explicitly supplied control ID", () => {
    render(<Field label="Name"><input id="custom-name" /></Field>);
    expect(screen.getByLabelText("Name")).toHaveAttribute("id", "custom-name");
  });

  it("associates the counter with the field description", () => {
    render(
      <Field label="Name" length={4} maxLength={80} counterId="count">
        <input aria-describedby="count" />
      </Field>,
    );
    expect(screen.getByLabelText("Name")).toHaveAccessibleDescription("4 / 80");
  });

  it("does not render a counter without constraints", () => {
    const { container } = render(<Field label="Name"><input /></Field>);
    expect(container.querySelector(".ui-field-counter")).toBeNull();
  });
});

it("supports an explicitly supplied field association", () => {
  render(
    <Field label="Email" htmlFor="contact-email">
      <input />
    </Field>,
  );
  expect(screen.getByLabelText("Email")).toHaveAttribute("id", "contact-email");
});
