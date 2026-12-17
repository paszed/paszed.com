"use client";

import type { ProjectBuilderContent } from "../content";
import type { useProjectBuilder } from "../hooks/use-project-builder";
import { ProjectScopeSteps } from "./project-scope-steps";
import { ProjectDesignSteps } from "./project-design-steps";
import { ProjectRequirementSteps } from "./project-requirement-steps";
import { Button } from "@/ui/primitives/button";

interface ProjectReviewEditorProps {
  builder: ReturnType<typeof useProjectBuilder>;
  content: ProjectBuilderContent;
}

export function ProjectReviewEditor({ builder, content }: ProjectReviewEditorProps) {
  return (
    <section className="space-y-3 rounded-sm border border-border bg-background p-2.5">
      <h3 className="font-semibold text-fg">
        {content.steps[builder.navigation.step]}
      </h3>
      <ProjectScopeSteps builder={builder} content={content} />
      <ProjectDesignSteps builder={builder} content={content} />
      <ProjectRequirementSteps builder={builder} content={content} />
      <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-3">
        <Button type="button" variant="secondary" onClick={builder.back}>
          {content.actions.cancel}
        </Button>
        <Button type="button" disabled={!builder.navigation.canContinue} onClick={builder.next}>
          {content.actions.save}
        </Button>
      </div>
    </section>
  );
}
