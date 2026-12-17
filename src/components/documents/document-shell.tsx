import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import Link from "next/link";

type DocumentShellProps = {
  title: string;
  description: string;
  current: string;
  icon: LucideIcon;
  pages: readonly { href: string; label: string }[];
  shell: {
    eyebrow: string;
    documents: string;
    navigationLabel: string;
  };
  children: ReactNode;
};

export function DocumentShell({
  title,
  description,
  current,
  icon: Icon,
  pages,
  shell,
  children,
}: DocumentShellProps) {
  return (
    <div className="flex min-h-[var(--site-viewport-height)] flex-col bg-background text-fg">

      <div className="mx-auto flex min-h-0 w-full max-w-[var(--site-container-width)] flex-1 flex-col lg:flex-row">
        <aside className="shrink-0 border-b border-border px-6 py-6 sm:px-10 lg:w-72 lg:border-b-0 lg:border-r lg:py-10">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-fg-muted">
            {shell.documents}
          </p>

          <nav
            aria-label={shell.navigationLabel}
            className="flex flex-wrap gap-1.5 lg:flex-col"
          >
            {pages.map((page) => {
              const active = current === page.href;

              return (
                <Link
                  key={page.href}
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "group flex items-center justify-between gap-3 rounded-sm border-l-2 px-3 py-3 text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
                    (active
                      ? "border-accent bg-surface font-bold text-accent"
                      : "border-transparent text-fg-secondary hover:bg-fg/5 hover:text-fg")
                  }
                >
                  <span>{page.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="min-h-0 min-w-0 flex-1">
          <div className="mx-auto max-w-[920px] px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
            <div className="border-b border-border pb-8">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    {shell.eyebrow} /{" "}
                    {pages.find((page) => page.href === current)?.label}
                  </p>

                  <h1 className="mt-4 font-editorial text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
                    {title}
                  </h1>
                </div>

                <div className="flex size-14 shrink-0 items-center justify-center rounded-sm border border-border bg-surface">
                  <Icon className="size-8 text-accent" aria-hidden="true" />
                </div>
              </div>

              <p className="mt-5 max-w-[75ch] text-base leading-7 text-fg-secondary">
                {description}
              </p>
            </div>

            <article className="space-y-10 py-10 text-base leading-8 text-fg-secondary [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-fg [&_p+p]:mt-3 [&_p+ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li::marker]:text-fg-muted [&_a:not(nav_a)]:text-accent [&_a:not(nav_a)]:underline [&_a:not(nav_a)]:underline-offset-4">
              {children}
            </article>
          </div>
        </div>
      </div>

    </div>
  );
}
