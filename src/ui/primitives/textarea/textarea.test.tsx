import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Textarea } from "./textarea";

afterEach(cleanup);

describe("Textarea", () => {
  it("preserves ordinary multiline content", () => {
    render(<Textarea limitBlankLines />);
    const field = screen.getByRole("textbox");
    fireEvent.change(field, { target: { value: "A\n\nB" } });
    expect(field).toHaveValue("A\n\nB");
  });

  it("normalizes excessive blank lines", () => {
    render(<Textarea limitBlankLines />);
    const field = screen.getByRole("textbox");
    fireEvent.change(field, { target: { value: "A\n\n\n\nB" } });
    expect(field).toHaveValue("A\n\nB");
  });

  it("does not restrict unrestricted textareas", () => {
    render(<Textarea />);
    const field = screen.getByRole("textbox");
    fireEvent.change(field, { target: { value: "A\n\n\nB" } });
    expect(field).toHaveValue("A\n\n\nB");
  });

  it("forwards normalized content to consumers", () => {
    const onChange = vi.fn();
    render(<Textarea limitBlankLines onChange={(event) => onChange(event.currentTarget.value)} />);
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "A\n\n\nB" },
    });
    expect(onChange).toHaveBeenCalledExactlyOnceWith("A\n\nB");
  });

  it("preserves native character constraints", () => {
    render(<Textarea maxLength={1000} required />);
    const field = screen.getByRole("textbox");
    expect(field).toHaveAttribute("maxlength", "1000");
    expect(field).toBeRequired();
  });
});
