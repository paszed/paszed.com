"use client";

import { ChevronDown, Activity } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { CookieContent, Section, Status } from "./types";

type Props = {
  content: CookieContent;
  expanded: ReadonlySet<Section>;
  toggleSection: (section: Section) => void;
  row: string;
  analytics: boolean;
  setAnalytics: Dispatch<SetStateAction<boolean>>;
  setStatus: Dispatch<SetStateAction<Status>>;
};

export function AnalyticsSection({
  content,
  expanded,
  toggleSection,
  row,
  analytics,
  setAnalytics,
  setStatus,
}: Props) {
  return (
    <section className="border-b border-border">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-expanded={expanded.has("analytics")}
          onClick={() => toggleSection("analytics")}
          className={row + " min-w-0 flex-1"}
        >
          <span className="flex items-center gap-3">
            <ChevronDown
              className={
                "size-4 transition-[transform,color] duration-200 ease-out " +
                (expanded.has("analytics")
                  ? "text-accent"
                  : "-rotate-90 text-fg-muted")
              }
              aria-hidden="true"
            />
            <Activity className="size-4 text-fg-secondary" aria-hidden="true" />
            <span className="text-sm font-semibold">
              {content.analytics.title}
            </span>
          </span>
        </button>
        <button
          type="button"
          role="switch"
          aria-label={content.analytics.switchLabel}
          aria-checked={analytics}
          onClick={() => {
            setAnalytics(!analytics);
            setStatus("idle");
          }}
          className={
            "relative h-6 w-11 shrink-0 rounded-full border transition-[background-color,border-color,box-shadow] duration-200 ease-out hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--accent)_4.5%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
            (analytics
              ? "border-fg bg-fg"
              : "border-border bg-surface")
          }
        >
          <span
            className={
              "absolute left-0.5 top-0.5 size-[18px] rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none " +
              (analytics ? "translate-x-5 bg-background" : "bg-fg-secondary")
            }
          />
        </button>
      </div>
      <div
        className="privacy-accordion"
        data-expanded={expanded.has("analytics")}
      >
        <div className="pb-5 pl-7 text-xs leading-6 text-fg-secondary">
          {content.analytics.description}
        </div>
      </div>
    </section>
  );
}
