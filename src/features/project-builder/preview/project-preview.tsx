import type { ProjectDraft } from "../domain/types";
import { resolveProjectPreview } from "./resolve-project-preview";
import { Specimen } from "./specimen/specimen";

interface ProjectPreviewProps {
  draft: ProjectDraft;
  hideHeader?: boolean;
  content: {
    title: string;
    empty: string;
    disclaimer: string;
  };
}

export function ProjectPreview({ draft, content, hideHeader = false }: ProjectPreviewProps) {
  const preview = resolveProjectPreview(draft);

  return (
    <section
      aria-label={content.title}
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-sm border border-border bg-surface"
    >
      {!hideHeader ? <header className="flex shrink-0 items-center justify-between border-b border-border px-3 py-2">
        <h2 className="text-sm font-medium text-fg">{content.title}</h2>
      </header> : null}

      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-background p-2 sm:p-3">
        <div className={`relative min-w-0 flex-1 overflow-hidden rounded-sm lg:[@media(min-height:850px)]:min-h-0 ${
          preview ? "min-h-[360px]" : "min-h-36 lg:min-h-[360px]"
        }`}>
          <div className="absolute inset-0">
            {preview ? (
              <Specimen {...preview} capabilities={draft.capabilities} />
            ) : (
              <div className="flex h-full items-center justify-center rounded-sm border border-dashed border-border p-4 text-center sm:p-8">
                <p className="max-w-sm text-sm leading-7 text-fg-secondary">
                  {content.empty}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="shrink-0 border-t border-border px-3 py-2">
        <p className="text-xs leading-5 text-fg-secondary">{content.disclaimer}</p>
      </footer>
    </section>
  );
}
