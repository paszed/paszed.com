import { ArrowRight, type LucideIcon } from "lucide-react";

import type { ComponentType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type DocumentEntry = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type DocumentDirectoryProps = {
  title: string;
  description: string;
  entries: readonly DocumentEntry[];
};

type DocumentDirectoryViewProps = DocumentDirectoryProps & {
  LinkComponent: ComponentType<{
    href: string;
    children: ReactNode;
    className?: string;
  }>;
  hoverClassName?: string;
  iconBackgroundClassName?: string;
};

export function DocumentDirectoryView({
  title,
  description,
  entries,
  LinkComponent,
  hoverClassName = "hover:bg-fg/5",
  iconBackgroundClassName = "bg-background",
}: DocumentDirectoryViewProps) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>

      <nav aria-label={title} className="mt-8 grid gap-4">
        {entries.map(({ icon: Icon, ...entry }) => (
          <LinkComponent
            key={entry.href}
            href={entry.href}
            className={cn(
              "group flex min-w-0 items-center gap-5 rounded-xl border border-border bg-surface p-5 sm:p-6 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              hoverClassName,
            )}
          >
            <span className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-lg border border-border",
              iconBackgroundClassName,
            )}>
              <Icon className="size-7 text-accent" aria-hidden="true" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold tracking-tight text-fg">
                {entry.title}
              </span>
              <span className="mt-1.5 block text-base leading-7 text-fg-secondary">
                {entry.description}
              </span>
            </span>

            <ArrowRight
              className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </LinkComponent>
        ))}
      </nav>
    </section>
  );
}
