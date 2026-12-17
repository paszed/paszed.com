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
  const route =
    contactRoutes.find((item) => item.value === topic) ??
    contactRoutes[0];

  return (
    <aside className="flex min-w-0 flex-col rounded-sm border border-border bg-surface p-5 xl:p-6">
      <ContactTopicSwitcher
        content={content}
        value={topic}
        onChange={onChange}
      />

      <div className="mb-6 mt-5 grid">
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

              <div className="mt-5 border-t border-border pt-4">
                <div className="text-sm font-semibold text-fg-secondary">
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

      <div className="mt-auto border-t border-border pt-5">
        <div className="text-sm font-semibold text-fg-secondary">
          {copy.goesTo}
        </div>

        <div className="mt-3 text-lg font-semibold text-fg">
          {route.owner}
        </div>

        <div className="mt-1 break-all text-base text-fg-secondary">
          {route.email}
        </div>
      </div>
    </aside>
  );
}
