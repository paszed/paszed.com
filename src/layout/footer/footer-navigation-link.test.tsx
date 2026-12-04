import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FooterNavigationLink } from "./footer-navigation-link";

const mocks = vi.hoisted(() => ({
  pathname: "/projects",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
}));

describe("FooterNavigationLink", () => {
  beforeEach(() => {
    mocks.pathname = "/projects";
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("scrolls to the top when navigating to the current page", () => {
    render(<FooterNavigationLink href="/projects">Projects</FooterNavigationLink>);

    fireEvent.click(screen.getByRole("link"));

    expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  });

  it.each([
    "/about",
    "/projects#details",
    "https://example.org/projects",
  ])("does not manually scroll for %s", (href) => {
    render(<FooterNavigationLink href={href}>Destination</FooterNavigationLink>);

    fireEvent.click(screen.getByRole("link"));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("respects a prevented click", () => {
    const onClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
    });

    render(
      <FooterNavigationLink href="/projects" onClick={onClick}>
        Projects
      </FooterNavigationLink>,
    );

    fireEvent.click(screen.getByRole("link"));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("leaves object destinations to Next.js", () => {
    render(
      <FooterNavigationLink href={{ pathname: "/projects" }}>
        Projects
      </FooterNavigationLink>,
    );

    fireEvent.click(screen.getByRole("link"));

    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});
