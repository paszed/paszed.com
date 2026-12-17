import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { contactRoutes, type ContactTopic } from "@/config/contact";
import type { ContactContent } from "@/content/contact";
import { ContactTopicSwitcher } from "./contact-topic-switcher";

interface ContactSidebarProps {
  content: ContactContent;
  topic: ContactTopic | null;
  onChange: (topic: ContactTopic) => void;
}

export function ContactSidebar({
  content,
  topic,
  onChange,
}: ContactSidebarProps) {
  const copy = content.message;
  const detailsId = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const route =
    contactRoutes.find((item) => item.value === topic) ??
    contactRoutes[0];

  return (
    <aside className="flex min-w-0 flex-col rounded-sm border border-border bg-surface p-3 sm:p-5 xl:p-6">
      <ContactTopicSwitcher
        content={content}
        value={topic}
        onChange={onChange}
      />

      <button
        type="button"
        aria-expanded={detailsOpen}
        aria-controls={detailsId}
        onClick={() => setDetailsOpen((open) => !open)}
        className="mt-1 flex min-h-11 w-full items-center justify-between gap-2 text-left text-sm font-medium text-fg-secondary focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
      >
        {copy.useThisFor}
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 transition-transform motion-reduce:transition-none ${detailsOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        id={detailsId}
        className={`mb-3 mt-2 lg:mb-6 lg:mt-5 ${detailsOpen ? "grid" : "hidden lg:grid"}`}
      >
        {contactRoutes.map((item) => {
          const details = content.routes[item.value];
          const selected = route.value === item.value;

          return (
            <div
              key={item.value}
              aria-hidden={!selected}
              className={`col-start-1 row-start-1 min-w-0 ${
                selected ? "visible" : "invisible"
              }`}
            >
              <p className="text-base leading-6 text-fg-secondary">
                {details.description}
              </p>

              <div className="mt-3 border-t border-border pt-3 lg:mt-5 lg:pt-4">
                <div className="hidden text-sm font-semibold text-fg-secondary lg:block">
                  {copy.useThisFor}
                </div>

                <ul className="mt-3 space-y-2">
                  {details.goodFor.map((use) => (
                    <li
                      key={use}
                      className="flex items-start gap-3 text-base font-medium text-fg-secondary"
                    >
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-fg" />
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-2 border-t border-border pt-2 lg:mt-auto lg:pt-5">
        <div className="text-sm font-semibold text-fg-secondary">
          {copy.goesTo}
        </div>

        <div className="mt-1 text-sm font-semibold text-fg lg:mt-3 lg:text-lg">
          {route.owner}
        </div>

        <div className="mt-0.5 break-all text-sm text-fg-secondary lg:mt-1 lg:text-base">
          {route.email}
        </div>
      </div>
    </aside>
  );
}
