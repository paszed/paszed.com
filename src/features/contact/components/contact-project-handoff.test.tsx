import {
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getContact } from "@/content/contact";
import { getProjectBuilder } from "@/content/project-builder";
import {
  PROJECT_HANDOFF_KEY,
  storeProjectHandoff,
  readProjectHandoff,
  type ProjectHandoff,
} from "@/features/project-builder/lib/project-handoff";
import { ContactFlow } from "./contact-flow";
import { useContactProjectHandoff } from "./use-contact-project-handoff";

const content = getContact("en");
const projectCopy = getProjectBuilder("en").handoff;

const handoff: ProjectHandoff = {
  version: 1,
  subject: "Project brief: Website",
  brief: "Project brief\n\nProject type: Website\n\nObjectives:\n- Manage data",
};

beforeEach(() => {
  sessionStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  sessionStorage.clear();
});

function subjectField() {
  return screen.getByRole("textbox", {
    name: content.message.subject,
  });
}

function flow(projectSource: boolean) {
  return (
    <ContactFlow
      content={content}
      initialTopic="support"
      projectSource={projectSource}
      projectCopy={projectCopy}
    />
  );
}

describe("Contact project handoff", () => {
  it("loads the completed brief and subject from the builder", () => {
    expect(storeProjectHandoff(handoff)).toBe(true);

    render(flow(true));

    expect(subjectField()).toHaveValue(handoff.subject);

    const brief = screen.getByDisplayValue(handoff.brief, { normalizer: (value) => value });

    expect(brief).toHaveAttribute("readonly");
    expect(readProjectHandoff()).toEqual(handoff);

    const details = brief.closest("details")!;
    const summary = details.querySelector("summary")!;

    fireEvent.click(summary);

    const selectText = vi.spyOn(HTMLTextAreaElement.prototype, "select");
    fireEvent.focus(brief);

    expect(selectText).toHaveBeenCalled();
  });

  it("removes the brief and restores the default subject", () => {
    storeProjectHandoff(handoff);

    render(flow(true));

    const brief = screen.getByDisplayValue(handoff.brief, { normalizer: (value) => value });
    const removeButton = brief.closest("section")!.querySelector("button")!;

    fireEvent.click(removeButton);

    expect(screen.queryByDisplayValue(handoff.brief, { normalizer: (value) => value })).not.toBeInTheDocument();
    expect(readProjectHandoff()).toBeNull();
    expect(subjectField()).toHaveValue(content.correspondence.subjects.support);
  });

  it("does not overwrite a manually edited subject when a handoff arrives", () => {
    storeProjectHandoff(handoff);

    const { rerender } = render(flow(false));

    expect(screen.queryByDisplayValue(handoff.brief, { normalizer: (value) => value })).not.toBeInTheDocument();

    fireEvent.change(subjectField(), {
      target: { value: "My own subject" },
    });

    rerender(flow(true));

    expect(subjectField()).toHaveValue("My own subject");
    expect(screen.getByDisplayValue(handoff.brief, { normalizer: (value) => value })).toBeInTheDocument();
  });

  it("preserves a manually edited subject when removing a brief", () => {
    storeProjectHandoff(handoff);

    render(flow(true));

    fireEvent.change(subjectField(), {
      target: { value: "Updated project subject" },
    });

    const brief = screen.getByDisplayValue(handoff.brief, { normalizer: (value) => value });

    fireEvent.click(brief.closest("section")!.querySelector("button")!);

    expect(subjectField()).toHaveValue("Updated project subject");
    expect(readProjectHandoff()).toBeNull();
  });
});

describe("Project handoff loading", () => {
  it("does not load stored information when disabled", () => {
    storeProjectHandoff(handoff);

    const { result } = renderHook(() => useContactProjectHandoff(false));

    expect(result.current).toBeNull();
  });

  it("loads a valid stored handoff when enabled", () => {
    storeProjectHandoff(handoff);

    const { result } = renderHook(() => useContactProjectHandoff(true));

    expect(result.current).toEqual(handoff);
  });

  it.each(["invalid JSON", "{}", "null"])(
    "handles invalid session data",
    value => {
      sessionStorage.setItem(PROJECT_HANDOFF_KEY, value);

      const { result } = renderHook(() => useContactProjectHandoff(true));

      expect(result.current).toBeNull();
    },
  );

  it("handles absent session data", () => {
    const { result } = renderHook(() => useContactProjectHandoff(true));

    expect(result.current).toBeNull();
  });

  it("handles unavailable session storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    const { result } = renderHook(() => useContactProjectHandoff(true));

    expect(result.current).toBeNull();
  });
});
