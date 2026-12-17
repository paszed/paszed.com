import { LanguageSwitcher } from "@/features/language-switcher";
import { ThemeToggle } from "@/ui/primitives/theme-toggle";

export function FooterPreferences({ label }: { label: string }) {
  return (
    <div role="group" aria-label={label} className="mt-5 flex items-center gap-3">
      <LanguageSwitcher />
      <ThemeToggle />
    </div>
  );
}
