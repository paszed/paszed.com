import { site } from "@/config/site";
import type { Locale } from "@/i18n";
import { Mail } from "lucide-react";
import { SocialIcon } from "@/ui/primitives/social-icon";

const labels = {
  en: "Contact",
  de: "Kontakt",
  hu: "Kapcsolat",
} as const;

export function FooterContact({ locale }: { locale: Locale }) {
  return (
    <nav aria-label={labels[locale]}>
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg">
        {labels[locale]}
      </h2>
      <ul className="mt-5 space-y-3">
        <li>
          <a
            href={`mailto:${site.email}`}
            data-analytics-id="footer.contact.email"
            className="group inline-flex items-center gap-2.5 rounded-sm text-base leading-7 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Mail className="size-4 shrink-0 opacity-70 group-hover:opacity-100" aria-hidden="true" />
            Email
          </a>
        </li>
        <li>
          <a
            href={site.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-id="footer.contact.discord"
            title={site.discord}
            className="group inline-flex items-center gap-2.5 rounded-sm text-base leading-7 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <SocialIcon
              name="Discord"
              className="size-4 shrink-0 opacity-70 group-hover:opacity-100"
            />
            Discord
          </a>
        </li>
      </ul>
    </nav>
  );
}
