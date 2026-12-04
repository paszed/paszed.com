import { LanguageSwitcher } from "@/features/language-switcher";
import { ThemeToggle } from "@/ui/primitives/theme-toggle";

export function FooterPreferences({ label }: { label: string }) {
  return (
    <section className="mt-6 w-full border-t border-border pt-5">
      <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-fg-muted">
        {label}
      </h2>
      <div className="flex flex-wrap items-center gap-4">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </section>
  );
}
