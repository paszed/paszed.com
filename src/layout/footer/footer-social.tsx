"use client";

import { ArrowUpRight } from "lucide-react";

import { trackGithubClick } from "@/analytics";
import { footerSocials } from "@/config/footer";
import type { FooterContent } from "@/content/footer/types";
import { SocialIcon } from "@/ui/primitives/social-icon";

export function FooterSocial({ content }: { content: FooterContent }) {
  return (
    <nav aria-label={content.social.ariaLabel}>
      <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-fg">
        {content.social.title}
      </h2>

      <ul className="mt-6 space-y-4">
        {footerSocials.map((social) => (
          <li key={social.id}>
            <a
              data-analytics-id={`footer.social.${social.id}`}
              href={social.href}
              onClick={social.id === "github" ? () => trackGithubClick(social.href) : undefined}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group inline-flex items-center gap-2.5 rounded-sm text-sm leading-6 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <SocialIcon
                name={social.label}
                className="size-4 shrink-0 opacity-70 group-hover:opacity-100"
              />
              {social.label}
              <ArrowUpRight
                className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
