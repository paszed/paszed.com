import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactField } from "./contact-field";
import { ContactTextarea } from "./contact-textarea";

describe.each([ContactField, ContactTextarea])("Contact control attributes", (Control) => {
  it("supports an explicit ID without a controlled value", () => {
    render(<Control id="custom-control" label="Custom field" />);
    const control = screen.getByLabelText("Custom field");
    expect(control).toHaveAttribute("id", "custom-control");
    expect(control).toHaveValue("");
    expect(control).not.toHaveAttribute("aria-describedby");
  });

  it("preserves externally supplied accessibility attributes", () => {
    render(<Control label="Custom field" aria-invalid="true" aria-describedby="hint" />);
    const control = screen.getByLabelText("Custom field");
    expect(control).toHaveAttribute("aria-invalid", "true");
    expect(control).toHaveAttribute("aria-describedby", "hint");
  });
});
