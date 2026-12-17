"use client";

import { useState } from "react";

import { ContactMessageStep } from "@/features/contact/components/contact-message-step";
import { ContactTopicStep } from "@/features/contact/components/contact-topic-step";
import type {
  ContactDraft,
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

export function ContactFlow({
  initialTopic = null,
  content = getContact("en"),
}: {
  initialTopic?: ContactTopic | null;
  content?: ContactContent;
}) {
  const [step, setStep] = useState<ContactStep>(
    initialTopic ? "message" : "topic",
  );
  const [draft, setDraft] = useState<ContactDraft>({
    ...initialDraft,
    topic: initialTopic,
  });

  function updateDraft(patch: Partial<ContactDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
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
          onChange={updateDraft}
        />
      )}
    </section>
  );
}
