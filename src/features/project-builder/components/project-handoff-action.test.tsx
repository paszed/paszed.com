import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getProjectBuilder } from "@/content/project-builder";
import {
  PROJECT_HANDOFF_KEY,
  readProjectHandoff,
  storeProjectHandoff,
} from "../lib/project-handoff";
import { createProjectDraft } from "../domain/draft";
import { ProjectHandoffAction } from "./project-handoff-action";
import type { ProjectDraft } from "../domain/types";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const content = getProjectBuilder("en");

const completed: ProjectDraft = {
  ...createProjectDraft(),
  projectType: "automation",
  visual: false,
  objectives: ["automate-workflows"],
};

function action(draft: ProjectDraft) {
  return (
    <ProjectHandoffAction
      draft={draft}
      content={content}
      contactHref="/contact?topic=support&source=project"
    />
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  sessionStorage.removeItem(PROJECT_HANDOFF_KEY);
  push.mockClear();
});

describe("Project handoff action", () => {
  it("disables delivery for incomplete projects", () => {
    render(action(createProjectDraft()));

    const button = screen.getByRole("button", {
      name: content.actions.contact,
    });

    expect(button).toBeDisabled();

    fireEvent.click(button);

    expect(push).not.toHaveBeenCalled();
  });

  it("does not attach a stale brief through the manual fallback", () => {
    const stale = {
      version: 1 as const,
      subject: "Previous project",
      brief: "Previous project requirements",
    };

    expect(storeProjectHandoff(stale)).toBe(true);

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    render(action(completed));

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.contact,
    }));

    expect(readProjectHandoff()).toEqual(stale);
    expect(push).not.toHaveBeenCalled();

    expect(screen.getByRole("link", {
      name: content.actions.contact,
    })).toHaveAttribute("href", "/contact?topic=support");
  });

  it("removes the manual fallback when the draft becomes incomplete", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    const { rerender } = render(action(completed));

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.contact,
    }));

    expect(screen.getByRole("alert")).toBeInTheDocument();

    rerender(action(createProjectDraft()));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("button", {
      name: content.actions.contact,
    })).toBeDisabled();
  });
});
