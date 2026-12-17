import { SlidersHorizontal } from "lucide-react";
import { ButtonLink } from "@/ui/primitives/button/button-link";
import type { WorkContent } from "../types";

interface WorkBuilderEntryProps {
  content: WorkContent["builder"];
  href: string;
}

export function WorkBuilderEntry({ content, href }: WorkBuilderEntryProps) {
  return (
    <section
      data-analytics-discovery="work.project-builder"
      data-analytics-discovery-type="offer_view"
      className="mt-5 rounded-sm border border-border bg-surface p-4 sm:p-6">
      <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center">
        <div className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 sm:gap-x-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-accent/10 text-accent lg:row-span-2 lg:size-11">
            <SlidersHorizontal aria-hidden="true" className="size-6" />
          </span>
          <h2 className="min-w-0 self-center text-xl font-semibold tracking-tight text-fg sm:text-2xl">{content.title}</h2>
          <p className="col-span-2 max-w-2xl leading-6 text-fg-secondary lg:col-span-1 lg:col-start-2 lg:leading-7">{content.description}</p>
        </div>
        <ButtonLink data-analytics-id="work.builder.open" href={href} className="w-full shrink-0 lg:w-auto">{content.action}</ButtonLink>
      </div>
    </section>
  );
}
