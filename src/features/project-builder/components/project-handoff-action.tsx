"use client";

import { useState } from "react";
import { trackFormInteraction } from "@/analytics";
import { useRouter } from "next/navigation";
import { Button } from "@/ui/primitives/button";
import type { ProjectDraft } from "../domain/types";
import type { ProjectBuilderContent } from "../content";
import { createProjectHandoff } from "../lib/create-project-handoff";
import { storeProjectHandoff, type ProjectHandoff } from "../lib/project-handoff";

interface ProjectHandoffActionProps {
  draft: ProjectDraft;
  content: ProjectBuilderContent;
  contactHref: string;
}

export function ProjectHandoffAction({
  draft,
  content,
  contactHref,
}: ProjectHandoffActionProps) {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const handoff = createProjectHandoff(draft, content);

  function continueToContact(handoff: ProjectHandoff) {
    if (!storeProjectHandoff(handoff)) {
      setFailed(true);
      return;
    }

    trackFormInteraction("project-builder", {
      action: "handoff-stored",
    });

    router.push(contactHref);
  }

  return (
    <div className="space-y-4">
      <Button data-analytics-id="project-builder.handoff" type="button" disabled={!handoff} onClick={handoff ? () => continueToContact(handoff) : undefined}>
        {content.actions.contact}
      </Button>
      {failed && handoff ? (
        <div role="alert" className="space-y-3 text-sm text-fg-secondary">
          <p>{content.handoff.failed}</p>
          <p>{content.handoff.manual}</p>
          <textarea
            aria-label={content.steps.review}
            readOnly
            value={handoff.brief}
            onFocus={(event) => event.target.select()}
            className="min-h-48 w-full resize-none text-base rounded-sm border border-border bg-background p-3"
          />
          <a data-analytics-id="project-builder.handoff.manual" href={contactHref.replace("&source=project", "")} className="underline underline-offset-4">
            {content.actions.contact}
          </a>
        </div>
      ) : null}
    </div>
  );
}
