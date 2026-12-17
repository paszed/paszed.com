import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProjectBuilder } from "@/content/project-builder";
import { projectDeliveryCopy } from "@/content/project-builder/delivery";
import { ProjectBuilderWorkspace } from "./project-builder-workspace";
import { createProjectDraft } from "../domain/draft";
import {
  appearanceIds,
  colorIds,
  colorAccentIds,
  projectCapabilities,
} from "../domain/catalog";
import {
  projectBudgetRanges,
} from "../domain/budget";
import {
  getProjectToday,
  getDefaultProjectDeadline,
} from "../domain/validation";
import { writeWorkspace } from "../lib/project-workspace-store";
import { readProjectHandoff } from "../lib/project-handoff";
import type { ProjectDraft, ProjectStepId } from "../domain/types";

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const content = getProjectBuilder("en");
const delivery = projectDeliveryCopy.en;
const contactHref = "/contact?topic=support&source=project";

const completed: ProjectDraft = {
  ...createProjectDraft(),
  projectType: "website",
  visual: true,
  objectives: ["manage-data"],
  appearance: appearanceIds[0],
  color: colorIds[0],
};

beforeEach(() => {
  writeWorkspace(null);
  sessionStorage.clear();
  push.mockClear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  writeWorkspace(null);
  sessionStorage.clear();
});

function setup(draft?: ProjectDraft, current: ProjectStepId = "type") {
  if (draft) {
    writeWorkspace({ draft, current, editing: null });
  }

  return render(
    <ProjectBuilderWorkspace
      content={content}
      contactHref={contactHref}
    />,
  );
}

function choice(group: string, label: string) {
  const parent = screen.getAllByRole("group", { name: group })
    .find(element => within(element).queryByText(label, { exact: true }));

  expect(parent).toBeDefined();

  const button = within(parent!)
    .getByText(label, { exact: true })
    .closest("button");

  expect(button).not.toBeNull();

  return button!;
}

function select(group: string, label: string) {
  fireEvent.click(choice(group, label));
}

function nextButton() {
  return screen.getByRole("button", {
    name: content.actions.next,
  });
}

function next() {
  expect(nextButton()).toBeEnabled();
  fireEvent.click(nextButton());
}

function save() {
  fireEvent.click(screen.getByRole("button", {
    name: content.actions.save,
  }));
}

describe("Project builder workspace", () => {
  it("completes a visual project and prepares the contact handoff", () => {
    setup();

    expect(nextButton()).toBeDisabled();

    select(content.steps.type, content.types.website);
    expect(choice(content.steps.type, content.types.website))
      .toHaveAttribute("aria-pressed", "true");

    next();

    select(content.steps.objectives, content.objectives["manage-data"]);
    select(content.steps.objectives, content.objectives["improve-operations"]);
    select(content.steps.objectives, content.objectives["improve-operations"]);

    next();

    const summary = screen.getByText(content.groups.operations)
      .closest("summary")!;

    fireEvent.click(summary);

    const capability = projectCapabilities.operations[0];

    select(content.groups.operations, content.capabilities[capability]);

    expect(choice(content.groups.operations, content.capabilities[capability]))
      .toHaveAttribute("aria-pressed", "true");

    next();

    expect(nextButton()).toBeDisabled();

    select(content.steps.appearance, content.appearances[appearanceIds[0]]);
    next();

    select(content.steps.color, content.colors[colorIds[0]]);
    select(content.steps.color, content.accents[colorAccentIds[1]]);
    next();

    select(content.steps.materials, content.materials["brand-assets"]);
    select(content.steps.materials, content.materials.nothing);

    expect(choice(content.steps.materials, content.materials.nothing))
      .toHaveAttribute("aria-pressed", "true");
    expect(choice(content.steps.materials, content.materials["brand-assets"]))
      .toHaveAttribute("aria-pressed", "false");

    select(content.steps.materials, content.materials["design-file"]);
    next();

    select(content.steps.delivery, content.timelines["specific-deadline"]);

    const date = screen.getByLabelText(content.fields.deadline, {
      exact: false,
    });

    expect(date).toHaveAttribute("min", getProjectToday());
    expect(date).toHaveValue(getDefaultProjectDeadline());

    fireEvent.change(date, {
      target: { value: "2000-01-01" },
    });

    expect(date).toHaveValue("");
    expect(nextButton()).toBeDisabled();

    fireEvent.change(date, {
      target: { value: getDefaultProjectDeadline() },
    });

    const budgetLabel = `${content.fields.budget} (${content.fields.optional})`;

    select(budgetLabel, delivery.custom);

    expect(nextButton()).toBeDisabled();

    const amount = screen.getByLabelText(delivery.amount, {
      exact: false,
    });

    fireEvent.change(amount, { target: { value: "2500" } });
    expect(amount).toHaveValue("2500");

    fireEvent.change(amount, { target: { value: "25x" } });
    expect(amount).toHaveValue("2500");

    select(budgetLabel, delivery.custom);
    expect(amount).toHaveValue("2500");

    next();

    const notes = screen.getByLabelText(content.fields.notes, {
      exact: false,
    });

    fireEvent.change(notes, {
      target: { value: "First requirement.\n\n\nSecond requirement." },
    });

    expect(notes).toHaveValue("First requirement.\n\nSecond requirement.");

    next();

    expect(screen.getByRole("heading", {
      name: content.steps.review,
    })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.contact,
    }));

    expect(push).toHaveBeenCalledExactlyOnceWith(contactHref);

    const handoff = readProjectHandoff();

    expect(handoff).not.toBeNull();
    expect(handoff?.brief).toContain(content.types.website);
    expect(handoff?.brief).toContain(content.materials["design-file"]);
    expect(handoff?.brief).toContain("Second requirement.");
  });

  it("supports custom nonvisual projects", () => {
    setup();

    select(content.steps.type, content.types.custom);

    expect(nextButton()).toBeDisabled();

    select(content.fields.visual, content.fields.yes);
    select(content.fields.visual, content.fields.no);

    next();

    select(content.steps.objectives, content.objectives["automate-workflows"]);
    next();
    next();

    expect(screen.getByRole("heading", {
      name: content.steps.materials,
    })).toBeInTheDocument();

    expect(screen.queryByRole("group", {
      name: content.steps.appearance,
    })).not.toBeInTheDocument();

    next();
    next();
    next();

    expect(screen.getByRole("button", {
      name: content.actions.contact,
    })).toBeEnabled();
  });

  it("edits review values in place and supports cancellation", () => {
    setup(completed, "review");

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.color,
    }));

    expect(screen.queryByRole("button", {
      name: content.actions.next,
    })).not.toBeInTheDocument();

    select(content.steps.color, content.colors[colorIds[1]]);
    save();

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.color,
    }));

    expect(choice(content.steps.color, content.colors[colorIds[1]]))
      .toHaveAttribute("aria-pressed", "true");

    select(content.steps.color, content.colors[colorIds[0]]);

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.cancel,
    }));

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.color,
    }));

    expect(choice(content.steps.color, content.colors[colorIds[1]]))
      .toHaveAttribute("aria-pressed", "true");
  });

  it("requires explicit confirmation before resetting", () => {
    setup(completed, "review");

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.reset,
    }));

    let dialog = screen.getByRole("alertdialog");

    fireEvent.click(within(dialog).getByRole("button", {
      name: content.actions.cancel,
    }));

    expect(screen.getByRole("button", {
      name: content.actions.contact,
    })).toBeEnabled();

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.reset,
    }));

    dialog = screen.getByRole("alertdialog");

    fireEvent.click(within(dialog).getByRole("button", {
      name: content.actions.reset,
    }));

    expect(screen.getByRole("group", {
      name: content.steps.type,
    })).toBeInTheDocument();

    expect(nextButton()).toBeDisabled();
  });

  it("supports legacy, preset and undecided budget values", () => {
    setup({
      ...completed,
      budget: "Discuss later",
      timeline: "flexible",
      deadline: getDefaultProjectDeadline(),
    }, "delivery");

    expect(screen.getByText("Discuss later")).toBeInTheDocument();

    const budgetLabel = `${content.fields.budget} (${content.fields.optional})`;

    select(budgetLabel, projectBudgetRanges[0].label);

    expect(choice(budgetLabel, projectBudgetRanges[0].label))
      .toHaveAttribute("aria-pressed", "true");

    select(budgetLabel, delivery.undecided);

    expect(choice(budgetLabel, delivery.undecided))
      .toHaveAttribute("aria-pressed", "true");

    select(content.steps.delivery, content.timelines["specific-deadline"]);

    expect(screen.getByLabelText(content.fields.deadline, {
      exact: false,
    })).toHaveValue(getDefaultProjectDeadline());

    select(content.steps.delivery, content.timelines["specific-deadline"]);

    expect(screen.queryByLabelText(content.fields.deadline, {
      exact: false,
    })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.back,
    }));

    expect(screen.getByRole("group", {
      name: content.steps.materials,
    })).toBeInTheDocument();
  });

  it("provides a manual handoff when session storage is unavailable", () => {
    setup(completed, "review");

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.contact,
    }));

    expect(push).not.toHaveBeenCalled();

    const alert = screen.getByRole("alert");

    expect(within(alert).getByText(content.handoff.failed)).toBeInTheDocument();

    const brief = within(alert).getByRole("textbox", {
      name: content.steps.review,
    });

    expect(brief).toHaveAttribute("readonly");

    const selectText = vi.spyOn(HTMLTextAreaElement.prototype, "select");

    fireEvent.focus(brief);

    expect(selectText).toHaveBeenCalled();

    expect(within(alert).getByRole("link", {
      name: content.actions.contact,
    })).toHaveAttribute("href", "/contact?topic=support");
  });
});
