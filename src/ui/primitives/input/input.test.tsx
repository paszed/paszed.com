import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Input } from "./input";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Input", () => {
  it("preserves ordinary input and forwards attributes", () => {
    const onChange = vi.fn();

    render(
      <Input
        aria-label="Name"
        maxLength={100}
        className="custom-input"
        onChange={onChange}
      />,
    );

    const input = screen.getByRole("textbox");

    fireEvent.change(input, {
      target: { value: "Éva Müller" },
    });

    expect(input).toHaveValue("Éva Müller");
    expect(input).toHaveAttribute("maxlength", "100");
    expect(input).toHaveClass("ui-input", "custom-input");
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("sanitizes prohibited characters and preserves the selection", () => {
    const onChange = vi.fn(event => {
      expect(event.target.value).toBe("AB");
    });

    render(<Input aria-label="Name" onChange={onChange} />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const selection = vi.spyOn(input, "setSelectionRange");

    fireEvent.change(input, {
      target: {
        value: "A\u0000B",
        selectionStart: 2,
        selectionEnd: 3,
        selectionDirection: "forward",
      },
    });

    expect(input).toHaveValue("AB");
    expect(selection).toHaveBeenLastCalledWith(1, 2, "forward");
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("handles input types that do not support caret selection", () => {
    render(<Input type="email" aria-label="Email" />);

    const input = screen.getByRole("textbox") as HTMLInputElement;
    const selection = vi.spyOn(input, "setSelectionRange");

    fireEvent.change(input, {
      target: { value: "a\u0000@example.com" },
    });

    expect(input).toHaveValue("a@example.com");
    expect(selection).not.toHaveBeenCalled();
  });

  it("handles an unavailable selection direction", () => {
    render(<Input aria-label="Name" />);

    const input = screen.getByRole("textbox") as HTMLInputElement;

    vi.spyOn(input, "selectionDirection", "get").mockReturnValue(null);

    const selection = vi.spyOn(input, "setSelectionRange");

    fireEvent.change(input, {
      target: {
        value: "A\u0000B",
        selectionStart: 2,
        selectionEnd: 3,
      },
    });

    expect(input).toHaveValue("AB");
    expect(selection).toHaveBeenLastCalledWith(1, 2, "none");
  });

  it("does not interrupt composition events", () => {
    render(<Input aria-label="Name" />);

    const input = screen.getByRole("textbox");

    fireEvent.input(input, {
      target: { value: "A\u0000B" },
      isComposing: true,
    });

    expect(input).toHaveValue("A\u0000B");

    fireEvent.input(input, {
      target: { value: "A\u0000BC" },
      isComposing: false,
    });

    expect(input).toHaveValue("ABC");
  });

  it("preserves native date input behavior", () => {
    const onChange = vi.fn();

    render(
      <Input
        type="date"
        aria-label="Deadline"
        min="2027-01-01"
        onChange={onChange}
      />,
    );

    const input = screen.getByLabelText("Deadline");

    fireEvent.change(input, {
      target: { value: "2027-06-15" },
    });

    expect(input).toHaveValue("2027-06-15");
    expect(input).toHaveAttribute("min", "2027-01-01");
    expect(onChange).toHaveBeenCalledOnce();
  });
});
