"use client";

import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { ConfirmationDialog } from "@/ui/primitives/dialog/confirmation-dialog";
import { Button } from "@/ui/primitives/button";
import type { ProjectBuilderContent } from "../content";
import { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectPreview } from "../preview/project-preview";
import { ProjectPreviewDialog } from "./project-preview-dialog";
import { ProjectScopeSteps } from "./project-scope-steps";
import { ProjectDesignSteps } from "./project-design-steps";
import { ProjectRequirementSteps } from "./project-requirement-steps";
import { ProjectReviewEditor } from "./project-review-editor";
import { ProjectReview } from "./project-review";
import { ProjectHandoffAction } from "./project-handoff-action";

interface ProjectBuilderWorkspaceProps {
  content: ProjectBuilderContent;
  contactHref: string;
}

export function ProjectBuilderWorkspace({
  content,
  contactHref,
}: ProjectBuilderWorkspaceProps) {
  const builder = useProjectBuilder();
  const [resetOpen, setResetOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const {
    draft, displayNavigation: navigation, goTo,
    next, back, reset, editing, editingStep,
  } = builder;

  const reviewing = navigation.step === "review";
  const singleColumn = reviewing && draft.visual === false;
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(navigation.step);

  useEffect(() => {
    if (previousStep.current === navigation.step) return;
    previousStep.current = navigation.step;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView?.({ block: "start" });
  }, [navigation.step]);

  return (
    <div className={`mt-3 grid min-h-0 min-w-0 flex-1 gap-3 ${
      singleColumn
        ? "lg:grid-cols-1"
        : "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    }`}>
      <section className="flex min-h-0 min-w-0 flex-col rounded-sm border border-border bg-surface">
        <header className="shrink-0 space-y-3 border-b border-border p-3">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h2
              ref={heading}
              tabIndex={-1}
              className="min-w-0 scroll-mt-[calc(var(--site-header-height)+1rem)] text-lg font-semibold tracking-tight text-fg focus:outline-none"
            >
              {content.steps[navigation.step]}
            </h2>

            {draft.visual === true ? (
              <button
                type="button"
                aria-haspopup="dialog"
                data-analytics-id="project-builder.preview.open"
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm border border-border px-3 text-sm font-medium text-accent focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
              >
                <Eye aria-hidden="true" className="size-4" />
                {content.preview.title}
              </button>
            ) : null}
          </div>

          <div className="flex min-w-0 items-center gap-3">
            <progress
              aria-label={content.title}
              value={navigation.position + 1}
              max={navigation.total}
              className="h-1 min-w-0 flex-1 appearance-none overflow-hidden bg-border accent-accent [&::-webkit-progress-bar]:bg-border [&::-webkit-progress-value]:bg-accent [&::-moz-progress-bar]:bg-accent"
            />
            <span className="shrink-0 font-mono text-xs tabular-nums text-fg-secondary">
              {String(navigation.position + 1).padStart(2, "0")} / {String(navigation.total).padStart(2, "0")}
            </span>
            <button
              type="button"
              data-analytics-id="project-builder.reset.open"
              onClick={() => setResetOpen(true)}
              className="min-h-11 shrink-0 border-l sm:min-h-9 border-border pl-3 text-xs text-fg-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              {content.actions.reset}
            </button>
          </div>
        </header>

        <div
          key={navigation.step}
          className="motion-step min-h-0 min-w-0 flex-1 p-3 lg:overflow-y-auto lg:overscroll-contain"
        >
          {reviewing ? (
            <ProjectReview
              draft={draft}
              content={content}
              onEdit={goTo}
              editingStep={editingStep}
              editor={editing ? <ProjectReviewEditor builder={builder} content={content} /> : null}
            />
          ) : (
            <>
              <ProjectScopeSteps builder={builder} content={content} />
              <ProjectDesignSteps builder={builder} content={content} />
              <ProjectRequirementSteps builder={builder} content={content} />
            </>
          )}
        </div>

        {!editing ? (
          <footer className="sticky bottom-0 z-30 flex shrink-0 flex-wrap items-center gap-2 border-t border-border bg-surface px-3 pt-3 pb-[max(0.75rem,var(--site-safe-bottom))] lg:static lg:pb-3">
            <Button
              type="button"
              variant="secondary"
              data-analytics-id="project-builder.back"
              disabled={!navigation.previous}
              onClick={back}
              className="flex-1"
            >
              {content.actions.back}
            </Button>

            {navigation.next ? (
              <Button
                type="button"
                data-analytics-id={`project-builder.step.${navigation.step}.continue`}
                disabled={!navigation.canContinue}
                onClick={next}
                className="flex-[2]"
              >
                {content.actions.next}
              </Button>
            ) : (
              <ProjectHandoffAction draft={draft} content={content} contactHref={contactHref} />
            )}
          </footer>
        ) : null}
      </section>

      {!singleColumn ? (
        <aside className="hidden min-h-0 min-w-0 flex-col lg:flex">
          {draft.visual === false ? (
            <section className="min-h-0 flex-1 overflow-y-auto rounded-sm border border-border bg-surface p-3">
              <h2 className="font-semibold">{content.steps.review}</h2>
              <ProjectReview draft={draft} content={content} compact />
            </section>
          ) : (
            <ProjectPreview draft={draft} content={content.preview} />
          )}
        </aside>
      ) : null}

      {previewOpen ? (
        <ProjectPreviewDialog
          draft={draft}
          content={content}
          onClose={() => setPreviewOpen(false)}
        />
      ) : null}

      {resetOpen ? (
        <ConfirmationDialog
          title={content.actions.reset}
          description={content.actions.confirmReset}
          confirmLabel={content.actions.reset}
          cancelLabel={content.actions.cancel}
          onCancel={() => setResetOpen(false)}
          onConfirm={() => {
            setResetOpen(false);
            reset();
          }}
        />
      ) : null}
    </div>
  );
}
