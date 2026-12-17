"use client";

import { ChevronDown, Database, Trash2 } from "lucide-react";
import type { CookieContent, Section } from "./types";

type Props = {
  content: CookieContent;
  expanded: ReadonlySet<Section>;
  toggleSection: (section: Section) => void;
  row: string;
  hasSessionData: boolean;
  clearSession: () => void;
};

export function StorageSection({
  content,
  expanded,
  toggleSection,
  row,
  hasSessionData,
  clearSession,
}: Props) {
  return (
    <section className="border-b border-border">
      <button
        type="button"
        aria-expanded={expanded.has("storage")}
        onClick={() => toggleSection("storage")}
        className={row}
      >
        <span className="flex items-center gap-3">
          <ChevronDown
            className={
              "size-4 transition-[transform,color] duration-200 ease-out " +
              (expanded.has("storage")
                ? "text-accent"
                : "-rotate-90 text-fg-muted")
            }
            aria-hidden="true"
          />
          <Database className="size-4 text-fg-secondary" aria-hidden="true" />
          <span className="text-sm font-semibold">{content.storage.title}</span>
        </span>
        <span className="text-xs text-fg-muted">{content.storage.action}</span>
      </button>
      <div
        className="privacy-accordion"
        data-expanded={expanded.has("storage")}
      >
        <div className="space-y-4 pb-5 pl-7">
          <p className="text-xs leading-6 text-fg-secondary">
            {content.storage.description}
          </p>
          <div className="flex items-center justify-between gap-4 rounded-sm border border-border bg-surface p-3">
            <div>
              <p className="text-xs font-semibold text-fg">
                {content.storage.sessionTitle}
              </p>
              <p className="mt-1 text-xs text-fg-muted">
                {hasSessionData
                  ? content.storage.sessionPresent
                  : content.storage.sessionAbsent}
              </p>
            </div>
            <button
              type="button"
              disabled={!hasSessionData}
              onClick={clearSession}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-xs font-medium text-fg-secondary transition-colors hover:border-border hover:text-fg disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              {content.storage.clear}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
