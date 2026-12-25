"use client";

import { ModalSurface } from "@/ui/overlays/modal-surface";

import Link from "next/link";
import { localizePath, type Locale } from "@/i18n";
import { useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";

import * as Dialog from "@radix-ui/react-dialog";

import { useCookiePreferences } from "./cookie-preferences/use-cookie-preferences";
import { EssentialSection } from "./cookie-preferences/essential";
import { AnalyticsSection } from "./cookie-preferences/analytics";
import { StorageSection } from "./cookie-preferences/storage";

export function CookiePreferences({ locale }: { locale: Locale }) {
  const {
    content,
    open,
    setOpen,
    analytics,
    setAnalytics,
    hasSessionData,
    expanded,
    status,
    setStatus,
    dirty,
    refresh,
    save,
    clearSession,
    toggleSection,
    row,
  } = useCookiePreferences(locale);

  useEffect(() => {
    const openPreferences = () => {
      refresh();
      setOpen(true);
    };

    window.addEventListener("paszed:open-privacy-preferences", openPreferences);
    return () => window.removeEventListener("paszed:open-privacy-preferences", openPreferences);
  }, [refresh, setOpen]);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) refresh();
        setOpen(next);
      }}
    >
      <span className="sr-only" role="status" aria-live="polite">
        {status === "saved"
          ? content.status.saved
          : status === "cleared"
            ? content.status.cleared
            : status === "error"
              ? content.status.error
              : ""}
      </span>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group/cookie inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-sm text-fg-muted transition-colors duration-150 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ShieldCheck
            className="size-4 shrink-0 text-accent/75 transition-colors group-hover/cookie:text-accent"
            aria-hidden="true"
          />
          {content.trigger}
        </button>
      </Dialog.Trigger>

      <ModalSurface overlayClassName="cookie-overlay" className="cookie-dialog fixed left-1/2 top-1/2 z-[101] flex h-[min(640px,calc(100dvh-2rem))] w-[calc(100%-2rem)] max-w-[620px] flex-col overflow-hidden rounded-sm border border-border bg-background shadow-2xl">
          <header className="flex shrink-0 items-start justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-8 sm:py-6">
            <div className="flex min-w-0 items-start gap-2.5 sm:gap-3.5">
              <span className="hidden size-10 shrink-0 sm:flex items-center justify-center rounded-sm border border-border bg-surface">
                <ShieldCheck
                  className="size-[19px] text-accent"
                  aria-hidden="true"
                />
              </span>
              <div>
                <Dialog.Title className="text-lg font-bold tracking-tight text-fg sm:text-xl">
                  {content.title}
                </Dialog.Title>
                <Dialog.Description className="mt-1.5 text-sm leading-6 text-fg-secondary">
                  {content.description}
                </Dialog.Description>
              </div>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={content.closeLabel}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm text-fg-muted transition-colors hover:bg-fg/5 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X className="size-[18px]" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t shadow-[inset_0_-12px_14px_-18px_rgba(0,0,0,0.65)] border-border px-4 sm:px-8 [scrollbar-width:thin]">
            <div className="pt-5">
              <h3 className="text-sm font-semibold text-fg">
                {content.manage.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-fg-secondary">
                {content.manage.description}
              </p>
            </div>

            <EssentialSection
              content={content}
              expanded={expanded}
              toggleSection={toggleSection}
              row={row}
            />

            <AnalyticsSection
              content={content}
              expanded={expanded}
              toggleSection={toggleSection}
              row={row}
              analytics={analytics}
              setAnalytics={setAnalytics}
              setStatus={setStatus}
            />

            <StorageSection
              content={content}
              expanded={expanded}
              toggleSection={toggleSection}
              row={row}
              hasSessionData={hasSessionData}
              clearSession={clearSession}
            />

            <p className="py-5 text-xs leading-5 text-fg-muted">
              {content.notice}
            </p>
          </div>

          <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-8 sm:py-4">
            <Link
              href={localizePath("/privacy", locale)}
              className="text-xs text-fg-secondary underline decoration-border underline-offset-4 transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              {content.privacyPolicy}
            </Link>
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
              <button
                type="button"
                onClick={() => save(false)}
                className="min-h-11 rounded-sm border border-border px-3.5 py-2.5 text-xs font-semibold text-fg-secondary transition-[background-color,border-color,color,transform] duration-200 hover:border-border hover:bg-surface hover:text-fg active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-accent"
              >
                {content.reject}
              </button>
              <button
                type="button"
                disabled={!dirty}
                onClick={() => save(analytics)}
                className="min-h-11 rounded-sm bg-fg px-4 py-2.5 text-xs font-semibold text-background transition-[opacity,transform,box-shadow] duration-200 hover:-translate-y-px hover:shadow-[0_6px_20px_color-mix(in_srgb,var(--accent)_14%,transparent)] active:translate-y-0 active:scale-[0.985] disabled:cursor-default disabled:opacity-35 disabled:shadow-none disabled:hover:translate-y-0 motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none"
              >
                {content.save}
              </button>
            </div>
          </footer>
        </ModalSurface>
    </Dialog.Root>
  );
}
