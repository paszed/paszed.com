"use client";

import type { ProjectBuilderContent } from "@/features/project-builder/content";

import { useState } from "react";
import { useContactProjectHandoff } from "./use-contact-project-handoff";
import { clearProjectHandoff } from "@/features/project-builder/lib/project-handoff";

import { ContactMessageStep } from "@/features/contact/components/contact-message-step";
import { ContactTopicStep } from "@/features/contact/components/contact-topic-step";
import type {
  ContactDraft,
  ContactEntryPreset,
  ContactStep,
} from "@/features/contact/components/contact-types";
import type { ContactTopic } from "@/config/contact";
import { getContact, type ContactContent } from "@/content/contact";

const initialDraft: ContactDraft = {
  topic: null,
  name: "",
  email: "",
  subject: "",
  message: "",
};

function getSuggestedSubject(
  topic: ContactTopic | null,
  preset: ContactEntryPreset | null,
  content: ContactContent,
): string {
  if (!topic) return "";

  return preset?.topic === topic
    ? preset.subject
    : content.correspondence.subjects[topic];
}

export function ContactFlow({
  initialTopic = null,
  projectSource = false,
  projectCopy,
  initialPreset = null,
  content = getContact("en"),
}: {
  initialTopic?: ContactTopic | null;
  initialPreset?: ContactEntryPreset | null;
  projectSource?: boolean;
  projectCopy?: ProjectBuilderContent["handoff"];
  content?: ContactContent;
}) {
  const [step, setStep] = useState<ContactStep>(
    initialTopic ? "message" : "topic",
  );
  const [draft, setDraft] = useState<ContactDraft>({
    ...initialDraft,
    topic: initialTopic,
    subject: getSuggestedSubject(initialTopic, initialPreset, content),
  });

  const [subjectEdited, setSubjectEdited] = useState(false);
  const handoff = useContactProjectHandoff(projectSource);
  const [acceptedHandoff, setAcceptedHandoff] = useState(false);

  if (handoff && !acceptedHandoff) {
    setAcceptedHandoff(true);
    setDraft((current) => ({
      ...current,
      subject: subjectEdited ? current.subject : handoff.subject,
      projectBrief: handoff.brief,
    }));
  }

  function updateDraft(patch: Partial<ContactDraft>) {
    if ("projectBrief" in patch && !patch.projectBrief) {
      clearProjectHandoff();
    }

    if ("subject" in patch) setSubjectEdited(true);

    setDraft((current) => {
      const next = { ...current, ...patch };

      if (
        !subjectEdited
        && !("subject" in patch)
        && !next.projectBrief
        && ("topic" in patch || "projectBrief" in patch)
      ) {
        next.subject = getSuggestedSubject(next.topic, initialPreset, content);
      }

      return next;
    });
  }

  return (
    <section key={step} className="motion-step flex min-h-0 min-w-0 flex-1 flex-col">
      {step === "topic" && (
        <ContactTopicStep
          content={content}
          value={draft.topic}
          onChange={(topic) => updateDraft({ topic })}
          onContinue={(topic) => {
            updateDraft({ topic });
            setStep("message");
          }}
        />
      )}

      {step === "message" && draft.topic && (
        <ContactMessageStep
          content={content}
          draft={{ ...draft, topic: draft.topic }}
          projectCopy={projectCopy}
          guidance={initialPreset?.topic === draft.topic ? initialPreset.guidance : undefined}
          onChange={updateDraft}
        />
      )}
    </section>
  );
}
