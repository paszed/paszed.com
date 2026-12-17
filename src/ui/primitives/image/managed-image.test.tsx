// @vitest-environment jsdom

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ManagedImage } from "./managed-image";

const props = {
  src: "/images/portrait.jpg",
  alt: "Portrait",
  width: 400,
  height: 500,
  unoptimized: true,
};

describe("ManagedImage", () => {
  it("starts in the loading state", () => {
    render(<ManagedImage {...props} />);
    expect(screen.getByRole("img")).toHaveAttribute("data-image-state", "loading");
  });

  it("marks successfully loaded images as ready", async () => {
    const onLoad = vi.fn();
    render(<ManagedImage {...props} onLoad={onLoad} />);
    const image = screen.getByRole("img");
    fireEvent.load(image);
    await waitFor(() => {
      expect(image).toHaveAttribute("data-image-state", "ready");
      expect(onLoad).toHaveBeenCalledTimes(1);
    });
  });

  it("preserves alternative text when loading fails", () => {
    const onError = vi.fn();
    render(<ManagedImage {...props} onError={onError} />);
    const image = screen.getByRole("img", { name: "Portrait" });
    fireEvent.error(image);
    expect(image).toHaveAttribute("data-image-state", "failed");
    expect(image).toHaveAttribute("title");
    expect(image).toHaveAttribute("alt", "Portrait");
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("supports a custom failure label", () => {
    render(<ManagedImage {...props} unavailableLabel="Preview unavailable" />);
    const image = screen.getByRole("img");
    fireEvent.error(image);
    expect(image).toHaveAttribute("title", "Preview unavailable");
  });

  it("resets the lifecycle when the source changes", () => {
    const { rerender } = render(<ManagedImage {...props} />);
    fireEvent.error(screen.getByRole("img"));
    rerender(<ManagedImage {...props} src="/images/replacement.jpg" />);
    expect(screen.getByRole("img")).toHaveAttribute("data-image-state", "loading");
  });

  it("preserves custom classes and titles", () => {
    render(<ManagedImage {...props} className="custom-image" title="Portrait title" />);
    const image = screen.getByRole("img");
    expect(image).toHaveClass("ui-managed-image", "custom-image");
    expect(image).toHaveAttribute("title", "Portrait title");
  });

  it("accepts static image data", () => {
    const src = { src: "/images/portrait.jpg", width: 400, height: 500 };
    render(<ManagedImage {...props} src={src} />);
    expect(new URL(screen.getByRole("img").getAttribute("src")!, document.baseURI).href)
      .toBe(new URL(src.src, document.baseURI).href);
  });

  it("accepts default-exported static image data", () => {
    const src = { default: { src: "/images/portrait.jpg", width: 400, height: 500 } };
    render(<ManagedImage {...props} src={src} />);
    expect(new URL(screen.getByRole("img").getAttribute("src")!, document.baseURI).href)
      .toBe(new URL(src.default.src, document.baseURI).href);
  });
});
