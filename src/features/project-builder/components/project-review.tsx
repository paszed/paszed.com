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

  return (
    <dl className="divide-y divide-border">
      {entries.map((entry, index) => (
        <div key={`${entry.step}:${entry.label}`} className={`${compact ? "py-1.5" : "py-2.5"}`}>
          <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <dt className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
              {entry.label}
            </dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-fg">
              {entry.value}
            </dd>
          </div>
          {onEdit && !editingStep ? (
            <button
              type="button"
              aria-label={entry.label}
              onClick={() => onEdit(entry.step)}
              className="motion-press shrink-0 rounded-sm border border-border p-2.5 text-fg-secondary hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <EditIcon />
            </button>
          ) : null}
          </div>
          {editingStep === entry.step
            && entries.findIndex((item) => item.step === entry.step) === index ? (
              <dd className="mt-2">{editor}</dd>
            ) : null}
        </div>
      ))}
    </dl>
  );
}

function EditIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4">
      <path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
