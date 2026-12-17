"use client";

import { ConfirmationDialog } from "@/ui/primitives/dialog/confirmation-dialog";

import { useState } from "react";

import type { ProjectBuilderContent } from "../content";
import { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectPreview } from "../preview/project-preview";
import { ProjectScopeSteps } from "./project-scope-steps";
import { ProjectDesignSteps } from "./project-design-steps";
import { ProjectRequirementSteps } from "./project-requirement-steps";
import { ProjectReviewEditor } from "./project-review-editor";
import { ProjectReview } from "./project-review";
import { ProjectHandoffAction } from "./project-handoff-action";
import { Button } from "@/ui/primitives/button";

interface ProjectBuilderWorkspaceProps {
  content: ProjectBuilderContent;
  contactHref: string;
}

export function ProjectBuilderWorkspace({ content, contactHref }: ProjectBuilderWorkspaceProps) {
  const builder = useProjectBuilder();
  const [resetOpen, setResetOpen] = useState(false);
  const { draft, displayNavigation: navigation, goTo, next, back, reset, editing, editingStep } = builder;
  const reviewing = navigation.step === "review";

  return (
    <div className="mt-2 flex min-h-0 min-w-0 flex-1 flex-col gap-2">


      <div className="grid min-h-0 min-w-0 flex-1 gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(300px,32%)]">
        <div className="order-2 flex min-h-0 min-w-0 flex-col gap-3 lg:order-1">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            {draft.visual === false ? (
              <section className="flex min-h-0 flex-1 flex-col overflow-y-auto rounded-sm border border-border bg-surface p-3">
                <h2 className="font-semibold">{content.steps.review}</h2>
                <ProjectReview draft={draft} content={content} compact />
              </section>
            ) : (
              <ProjectPreview draft={draft} content={content.preview} />
            )}
          </div>

        </div>

        <section className="order-1 flex min-h-0 min-w-0 flex-col rounded-sm border border-border bg-surface lg:order-2">
          <header className="shrink-0 space-y-2 border-b border-border px-3 py-2.5">
            <h2 className="text-lg font-semibold tracking-tight text-fg">
              {content.steps[navigation.step]}
            </h2>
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
          className="shrink-0 border-l border-border pl-3 text-xs text-fg-secondary hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
        >
          {content.actions.reset}
        </button>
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
          </header>
          <div key={navigation.step} className="motion-step min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain p-3">
            {!reviewing ? (
              <>
                <ProjectScopeSteps builder={builder} content={content} />
                <ProjectDesignSteps builder={builder} content={content} />
                <ProjectRequirementSteps builder={builder} content={content} />
              </>
            ) : null}
            {reviewing ? (
              <ProjectReview
                draft={draft}
                content={content}
                onEdit={goTo}
                editingStep={editingStep}
                editor={editing ? <ProjectReviewEditor builder={builder} content={content} /> : null}
              />
            ) : null}
          </div>
          {!editing ? <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-border p-3">
            <Button type="button" variant="secondary" data-analytics-id="project-builder.back" disabled={!navigation.previous} onClick={back}>
              {content.actions.back}
            </Button>
            {navigation.next ? (
              <Button type="button" data-analytics-id={`project-builder.step.${navigation.step}.continue`} disabled={!navigation.canContinue} onClick={next}>
                {content.actions.next}
              </Button>
            ) : (
              <ProjectHandoffAction draft={draft} content={content} contactHref={contactHref} />
            )}
          </footer> : null}
        </section>
      </div>
    </div>
  );
}
