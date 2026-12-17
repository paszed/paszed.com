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

  it("opens and dismisses the design preview without changing the draft", () => {
    setup(completed, "design");

    const trigger = screen.getByRole("button", {
      name: content.preview.title,
    });

    trigger.focus();
    fireEvent.click(trigger);

    let dialog = screen.getByRole("dialog", {
      name: content.preview.title,
    });

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(within(dialog).getAllByRole("heading", {
      name: content.preview.title,
    })).toHaveLength(1);

    const close = within(dialog).getByRole("button", {
      name: content.actions.close,
    });

    expect(close).toHaveFocus();
    expect(within(dialog).getByText(content.preview.disclaimer)).toBeInTheDocument();

    fireEvent.click(close);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    fireEvent.click(trigger);

    dialog = screen.getByRole("dialog", {
      name: content.preview.title,
    });

    fireEvent(dialog, new Event("cancel", { cancelable: true }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    expect(choice(content.steps.appearance, content.appearances[appearanceIds[0]]))
      .toHaveAttribute("aria-pressed", "true");
  });

  it.each(["web-app", "mobile-app", "community"] as const)(
    "offers relevant design options for %s and preserves legacy selections",
    (projectType) => {
      setup({
        ...completed,
        projectType,
        appearance: "editorial",
        color: "brand",
        colorAccent: "secondary",
      }, "design");

      expect(choice(content.steps.appearance, content.appearances.editorial))
        .toHaveAttribute("aria-pressed", "true");

      expect(choice(content.steps.color, content.colors.brand))
        .toHaveAttribute("aria-pressed", "true");

      select(content.steps.appearance, content.appearances.editorial);
      select(content.steps.color, content.colors.brand);

      expect(within(screen.getByRole("group", {
        name: content.steps.appearance,
      })).queryByText(content.appearances.editorial)).not.toBeInTheDocument();

      expect(within(screen.getByRole("group", {
        name: content.steps.color,
      })).queryByText(content.colors.brand)).not.toBeInTheDocument();

      select(content.steps.appearance, content.appearances.technical);
      select(content.steps.color, content.colors.neutral);

      expect(choice(content.steps.appearance, content.appearances.technical))
        .toHaveAttribute("aria-pressed", "true");

      expect(choice(content.steps.color, content.colors.neutral))
        .toHaveAttribute("aria-pressed", "true");

      select(content.steps.appearance, content.appearances.technical);
      select(content.steps.color, content.colors.neutral);

      expect(choice(content.steps.appearance, content.appearances.technical))
        .toHaveAttribute("aria-pressed", "false");

      expect(choice(content.steps.color, content.colors.neutral))
        .toHaveAttribute("aria-pressed", "false");

      expect(nextButton()).toBeEnabled();

      next();

      expect(screen.getByRole("heading", {
        name: content.steps.details,
      })).toBeInTheDocument();
    },
  );

  it("focuses and scrolls the active step heading on navigation", () => {
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLElement.prototype,
      "scrollIntoView",
    );

    const scroll = vi.fn();

    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: scroll,
    });

    try {
      setup(completed, "type");

      next();

      const heading = screen.getByRole("heading", {
        name: content.steps.scope,
      });

      expect(heading).toHaveFocus();
      expect(scroll).toHaveBeenCalledWith({ block: "start" });
    } finally {
      if (descriptor) {
        Object.defineProperty(HTMLElement.prototype, "scrollIntoView", descriptor);
      } else {
        Reflect.deleteProperty(HTMLElement.prototype, "scrollIntoView");
      }
    }
  });

  it("completes a visual project and prepares the contact handoff", () => {
    setup();

    expect(nextButton()).toBeDisabled();

    select(content.steps.type, content.types.website);
    expect(choice(content.steps.type, content.types.website))
      .toHaveAttribute("aria-pressed", "true");

    next();

    select(content.steps.objectives, content.objectives["generate-leads"]);
    expect(nextButton()).toBeEnabled();

    select(content.steps.objectives, content.objectives["generate-leads"]);
    expect(nextButton()).toBeDisabled();

    select(content.steps.objectives, content.objectives["generate-leads"]);

    select(content.steps.capabilities, content.capabilities.cms);

    expect(choice(content.steps.capabilities, content.capabilities.cms))
      .toHaveAttribute("aria-pressed", "true");

    next();

    expect(nextButton()).toBeEnabled();

    select(content.steps.appearance, content.appearances[appearanceIds[0]]);
    select(content.steps.color, content.colors[colorIds[0]]);

    next();

    const materials = screen.getByText(
      `${content.steps.materials} (${content.fields.optional})`,
    );

    fireEvent.click(materials);

    select(content.steps.materials, content.materials["brand-assets"]);

    expect(choice(content.steps.materials, content.materials["brand-assets"]))
      .toHaveAttribute("aria-pressed", "true");

    select(content.steps.materials, content.materials["brand-assets"]);

    expect(choice(content.steps.materials, content.materials["brand-assets"]))
      .toHaveAttribute("aria-pressed", "false");

    select(content.steps.materials, content.materials["design-file"]);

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
    expect(handoff?.brief).toContain(content.objectives["generate-leads"]);
    expect(handoff?.brief).toContain(content.capabilities.cms);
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

    const objectives = screen.getByRole("group", {
      name: content.steps.objectives,
    });

    fireEvent.click(within(objectives).getAllByRole("button")[0]);

    next();

    expect(screen.getByRole("heading", {
      name: content.steps.details,
    })).toBeInTheDocument();

    expect(screen.queryByRole("group", {
      name: content.steps.appearance,
    })).not.toBeInTheDocument();

    next();

    expect(screen.getByRole("button", {
      name: content.actions.contact,
    })).toBeEnabled();
  });

  it("edits review values in place and supports cancellation", () => {
    setup(completed, "review");

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.design,
    }));

    expect(screen.queryByRole("button", {
      name: content.actions.next,
    })).not.toBeInTheDocument();

    select(content.steps.color, content.colors[colorIds[1]]);
    save();

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.design,
    }));

    expect(choice(content.steps.color, content.colors[colorIds[1]]))
      .toHaveAttribute("aria-pressed", "true");

    select(content.steps.color, content.colors[colorIds[0]]);

    fireEvent.click(screen.getByRole("button", {
      name: content.actions.cancel,
    }));

    fireEvent.click(screen.getByRole("button", {
      name: content.steps.design,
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
    }, "details");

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
      name: content.steps.appearance,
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
