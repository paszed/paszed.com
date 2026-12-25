import { LanguageSwitcher } from "@/features/language-switcher";
import { ThemeToggle } from "@/ui/primitives/theme-toggle";

export function FooterPreferences({ label }: { label: string }) {
  return (
    <section className="mt-4 w-full border-t border-border pt-3 sm:mt-6 sm:pt-5">
      <h2 className="mb-4 font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-fg-muted">{label}</h2>
      <div role="group" aria-label={label} className="flex flex-wrap items-center gap-3">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </section>
  );
}
