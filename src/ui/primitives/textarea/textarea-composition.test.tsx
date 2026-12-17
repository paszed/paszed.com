import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Textarea } from "./textarea";

describe("Textarea composition", () => {
  it("preserves text while an input method is composing", () => {
    const onChange = vi.fn();
    render(<Textarea aria-label="Message" limitBlankLines onChange={onChange} />);
    const control = screen.getByRole("textbox");
    const value = "First\n\n\nSecond";
    fireEvent.input(control, {
      target: { value },
      isComposing: true,
    });
    expect(control).toHaveValue(value);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
