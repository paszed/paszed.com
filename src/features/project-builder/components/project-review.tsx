"use client";

import type { ReactNode } from "react";
import type { ProjectBuilderContent } from "../content";
import type { ProjectDraft, ProjectStepId } from "../domain/types";
import { getProjectSummary } from "../domain/summary";

interface ProjectReviewProps {
  draft: ProjectDraft;
  content: ProjectBuilderContent;
  onEdit?: (step: ProjectStepId) => void;
  compact?: boolean;
  editingStep?: ProjectStepId | null;
  editor?: ReactNode;
}

export function ProjectReview({ draft, content, onEdit, compact = false, editingStep, editor }: ProjectReviewProps) {
  const entries = getProjectSummary(draft, content).filter(
    (entry) => !compact || entry.value !== content.fields.unspecified,
  );

  const stages = [...new Set(entries.map((entry) => entry.step))];

  return (
    <div className="divide-y divide-border">
      {stages.map((step) => (
        <section key={step} className={compact ? "py-2" : "py-4"}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-fg">{content.steps[step]}</h3>
            {onEdit && !editingStep ? (
              <button
                type="button"
                aria-label={content.steps[step]}
                data-analytics-id={`project-builder.review.edit.${step}`}
                onClick={() => onEdit(step)}
                className="motion-press flex size-11 shrink-0 items-center justify-center rounded-sm border border-border text-fg-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                <EditIcon />
              </button>
            ) : null}
          </div>

          <dl className="mt-3 space-y-3">
            {entries.filter((entry) => entry.step === step).map((entry) => (
              <div key={entry.field}>
                <dt className="text-xs font-medium text-fg-muted">
                  {entry.label}
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm [overflow-wrap:anywhere] leading-6 text-fg">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>

          {editingStep === step ? <div className="mt-4">{editor}</div> : null}
        </section>
      ))}
    </div>
  );
}

function EditIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
      <path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
