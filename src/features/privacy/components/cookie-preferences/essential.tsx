"use client";

import { ChevronDown, LockKeyhole } from "lucide-react";
import type { CookieContent, Section } from "./types";

type Props = {
  content: CookieContent;
  expanded: ReadonlySet<Section>;
  toggleSection: (section: Section) => void;
  row: string;
};

export function EssentialSection({
  content,
  expanded,
  toggleSection,
  row,
}: Props) {
  return (
    <section className="mt-3 border-b border-border">
      <button
        type="button"
        aria-expanded={expanded.has("essential")}
        onClick={() => toggleSection("essential")}
        className={row}
      >
        <span className="flex items-center gap-3">
          <ChevronDown
            className={
              "size-4 transition-[transform,color] duration-200 ease-out " +
              (expanded.has("essential")
                ? "text-accent"
                : "-rotate-90 text-fg-muted")
            }
            aria-hidden="true"
          />
          <LockKeyhole
            className="size-4 text-fg-secondary"
            aria-hidden="true"
          />
          <span className="text-sm font-semibold">
            {content.essential.title}
          </span>
        </span>
        <span className="text-xs font-medium text-fg-secondary">
          {content.essential.status}
        </span>
      </button>
      <div
        className="privacy-accordion"
        data-expanded={expanded.has("essential")}
      >
        <div className="pb-5 pl-7 text-xs leading-6 text-fg-secondary">
          {content.essential.description}
        </div>
      </div>
    </section>
  );
}
