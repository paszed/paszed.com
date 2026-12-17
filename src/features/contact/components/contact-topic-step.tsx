import { contactTopicIcons } from "./contact-topic-icons";
import { contactRoutes, type ContactTopic } from "@/config/contact";
import type { ContactContent } from "@/content/contact";

interface ContactTopicStepProps {
  content: ContactContent;
  value: ContactTopic | null;
  onChange: (value: ContactTopic) => void;
  onContinue: (value: ContactTopic) => void;
}



export function ContactTopicStep({
  content,
  onChange,
  onContinue,
}: ContactTopicStepProps) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
      

      <div className="site-grid min-h-0 flex-1 auto-rows-fr md:grid-cols-2 lg:grid-rows-2">
        {contactRoutes.map((item) => {
          const copy = content.routes[item.value];
          const Icon = contactTopicIcons[item.value];

          return (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                onChange(item.value);
                onContinue(item.value);
              }}
              className="group flex min-w-0 flex-col gap-3 rounded-sm border border-border bg-surface p-6 sm:p-8 text-left motion-press hover:border-fg/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-editorial text-3xl font-normal tracking-tight text-fg">
                  {copy.label}
                </h2>
                <Icon
                  className="size-8 shrink-0 text-accent"
                  aria-hidden="true"
                />
              </div>

              <p className="text-base leading-6 text-fg-secondary">
                {copy.description}
              </p>

              <div className="flex flex-1 flex-col justify-center gap-2">
                {copy.goodFor.map((use) => (
                  <div
                    key={use}
                    className="flex items-center gap-3 text-base font-medium text-fg-secondary"
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full bg-fg"
                      aria-hidden="true"
                    />
                    {use}
                  </div>
                ))}
              </div>

              
            </button>
          );
        })}
      </div>
    </div>
  );
}
