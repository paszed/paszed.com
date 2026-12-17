"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { contactRoutes, type ContactTopic } from "@/config/contact";
import type { ContactContent } from "@/content/contact";
import { MenuPopover } from "@/ui/overlays";
import { contactTopicIcons } from "./contact-topic-icons";

interface ContactTopicSwitcherProps {
  content: ContactContent;
  value: ContactTopic | null;
  onChange: (topic: ContactTopic) => void;
}

function TopicIcon({ topic }: { topic: ContactTopic }) {
  const Icon = contactTopicIcons[topic];

  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-accent/10 text-accent">
      <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
    </span>
  );
}

export function ContactTopicSwitcher({
  content,
  value,
  onChange,
}: ContactTopicSwitcherProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const selected = value ?? contactRoutes[0].value;
  const label = content.message.yourRoute;

  return (
    <div
      ref={root}
      className="relative min-w-0 shrink-0 space-y-3"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (open && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
          event.preventDefault();

          const options = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button[aria-pressed]",
            ),
          );

          if (!options.length) return;

          const index = options.findIndex(
            (option) => option === document.activeElement,
          );

          const next =
            event.key === "Home" ? 0 :
            event.key === "End" ? options.length - 1 :
            index === -1 ? (event.key === "ArrowUp" ? options.length - 1 : 0) :
            (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;

          options[next]?.focus();
          return;
        }

        if (open && event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="text-sm font-semibold text-accent">{label}</div>
      <button
        ref={trigger}
        type="button"
        aria-label={`${label}: ${content.routes[selected].label}`}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((previous) => !previous)}
        className={`flex min-h-14 w-full sm:min-h-20 min-w-0 items-center gap-2.5 rounded-sm border bg-background p-3 text-left transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${open ? "border-accent" : "border-border"}`}
      >
        <TopicIcon topic={selected} />
        <span className="min-w-0 flex-1 whitespace-normal break-words text-sm font-semibold leading-5 text-fg">
          {content.routes[selected].label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-fg-secondary transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-30 mt-2">
          <MenuPopover className="rounded-sm border-border bg-background p-1.5">
            <div role="group" aria-label={label} className="grid gap-1">
              {contactRoutes.map((route) => {
                const active = route.value === selected;

                return (
                  <button
                    key={route.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      onChange(route.value);
                      setOpen(false);
                      trigger.current?.focus();
                    }}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-sm px-2 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-accent ${active ? "bg-accent/10 text-accent" : "text-fg hover:bg-surface"}`}
                  >
                    <TopicIcon topic={route.value} />
                    <span className="min-w-0 flex-1 text-sm font-semibold">
                      {content.routes[route.value].label}
                    </span>
                    <span className="flex size-4 shrink-0 items-center justify-center">
                      {active && <Check className="size-4" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </MenuPopover>
        </div>
      )}
    </div>
  );
}
